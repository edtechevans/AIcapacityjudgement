import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {join} from "node:path";
import {runInContext,createContext} from "node:vm";
const root=join(import.meta.dirname,"..");
const read=p=>readFileSync(join(root,p),"utf8");
const contentFiles=["curriculum.js","learning-data.js",...[6,7,8,9,10].map(x=>"content/grade"+x+".js"),"content/learning-scaffolds.js","content/investigations.js","content/labs.js","content/performance.js","content/senior-curriculum.js","content/senior-projects.js","content/senior-labs.js","content/representation-lab.js","content/progression.js","content/student-readings.js","content/student-projects.js","content/v21-interactions.js","content/read-aloud.js","content/elementary-data.js","content/public-curriculum.js"];
function content(context){for(const f of contentFiles)runInContext(read(f),context,{filename:f});return runInContext("({STUDENT_READINGS,STUDENT_CASES,STUDENT_PROJECTS,LESSONS,GRADES,STRANDS,TRACKS,LESSON_BY_ID,ACTIVITIES,DIAGNOSTICS,KNOWLEDGE,LEARNING_SCAFFOLDS,LEARNING_LABS,V21_APPLY,V21_TRANSFER,V21_SYNTHESIS,V21_GRADE_DEMAND})",context)}
const DATA=content(createContext({}));
function app(seed={},hash=""){
 const hooks={},el={innerHTML:""},store={...seed},location={hash},listeners={};
 const focusable={focus(){},tabIndex:0};
 const document={documentElement:{dataset:{}},title:"",querySelector(q){if(q==="#app")return el;if(q==="#guest-name"||q==="#profile-name")return {value:"Learner"};if(q==="#main-content"||q.includes("feedback")||q.endsWith(":checked")||q.startsWith("[data-"))return focusable;return null},addEventListener(k,fn){hooks[k]=fn},body:{appendChild(){}},createElement(){return {click(){},remove(){}}}};
 const window={location,history:{pushState(a,b,p){location.hash=p},replaceState(a,b,p){location.hash=p}},addEventListener(k,fn){listeners[k]=fn},scrollTo(){},renderEducators(){return '<main id="main-content"><h1 id="main-title">Educator Course</h1></main>'},educatorOpenOverview(){},renderTeacherGuides(){return '<main id="main-content"><h1 id="main-title">Teaching Guides</h1></main>'},teacherGuidesReset(){}};
 const localStorage={getItem:k=>store[k]??null,setItem(k,v){store[k]=v},removeItem:k=>delete store[k]};
 const navigator={clipboard:{writeText:async()=>{}}};const URL={createObjectURL(){return "blob:test"},revokeObjectURL(){}};
 const ctx=createContext({window,document,localStorage,Date,console,Blob,URL,navigator,setTimeout:(fn)=>fn()});content(ctx);runInContext(read("content/certificate.js"),ctx);runInContext(read("content/effectiveness-matrix.js"),ctx);runInContext(read("content/student-mode.js"),ctx,{filename:"content/student-mode.js"});runInContext(read("app.js"),ctx,{filename:"app.js"});
 return {get html(){return el.innerHTML},get hash(){return location.hash},get storage(){return store},click:async ds=>hooks.click({target:{dataset:ds,tagName:"BUTTON",closest(){return this}}}),change:t=>hooks.change({target:t}),back:hash=>{location.hash=hash;listeners.popstate?.()}};
}
async function exploreLab(h,id){const lab=DATA.LEARNING_LABS[id];if(!lab)return;for(const [mode] of lab.modes.slice(0,2))await h.click({action:"lab-mode",mode});}
async function completePractice(h,l){
 const a=DATA.ACTIVITIES[l.id];await exploreLab(h,l.id);
 if(a.kind==="sort")a.items.forEach((item,i)=>h.change({dataset:{sort:String(i)},value:String(item[1])}));
 else if(a.kind==="sequence"){const order=a.start.slice();for(let n=0;n<a.steps.length;n++){let j=order.indexOf(n);while(j>n){await h.click({action:"move",index:String(j),dir:"-1"});const q=order[j];order[j]=order[j-1];order[j-1]=q;j--;}}}
 else h.change({name:"activity-choice",value:String(a.correct)});
 await h.click({action:"check"});
}
function caseSelection(round,p,part=0){
 p=round.flow[p];
 if(p<4){
  const i=round.claims[p];return [part?round.edits.indexOf(i):i,round.notes[i].verdict];
 }
 if(p<8){
  const i=round.edits[p-4];return [round.notes[i].pick,round.reasons[i].indexOf(i)];
 }
 return [0,3,round.claims.findIndex(i=>round.notes[i].verdict===2)];
}
async function attemptCase(h,step,values){
 values.forEach((v,i)=>h.change({name:"case-"+"abc"[i],value:String(v)}));
 await h.click({action:"case-check",step:String(step)});
}
async function projectRound(h,l,part){
 const round=DATA.STUDENT_PROJECTS[l.id].rounds[part];
 for(let p=0;p<9;p++){
  const step=part*9+p;
  assert.ok(h.html.includes('data-step="'+step+'"'),l.id+" project step "+step);
  assert.doesNotMatch(h.html,/undefined|NaN|<textarea/);
  const vals=caseSelection(round,p,part);
  vals.forEach((v,i)=>assert.ok(h.html.includes('name="case-'+"abc"[i]+'" value="'+v+'"')));
  await attemptCase(h,step,vals);
  const r=JSON.parse(h.storage["aicj-studio-v2"]).records[l.id];
  assert.equal(r.project.step,step+1,l.id);
  assert.ok(!r.completed);
 }
}
async function completeApplication(h,l){
 await projectRound(h,l,0);
 const a=DATA.V21_APPLY[l.id];
 if(a.kind==="single")h.change({name:"apply-choice",value:String(a.options.findIndex(x=>x[1]===1))});
 else if(a.kind==="multi")a.options.forEach((x,i)=>{if(x[1]===1)h.change({dataset:{applyMulti:String(i)},checked:true})});
 else if(a.kind==="sort")a.items.forEach((x,i)=>h.change({dataset:{applySort:String(i)},value:String(x[1])}));
 else if(a.kind==="sequence"){const order=a.start.slice();for(let n=0;n<a.steps.length;n++){let j=order.indexOf(n);while(j>n){await h.click({action:"apply-move",index:String(j),dir:"-1"});const q=order[j];order[j]=order[j-1];order[j-1]=q;j--;}}}
 await h.click({action:"check-application"});
 assert.ok(h.html.includes(a.explanation),l.id+" missing application explanation");
 await h.click({action:"go-transfer"});await projectRound(h,l,1);
 const decision=DATA.STUDENT_PROJECTS[l.id].decision;
 assert.ok(h.html.includes('name="decision-0"'));
 decision.items.slice(0,2).forEach((q,i)=>h.change({name:"decision-"+i,value:String(q.answer)}));
 await h.click({action:"check-decision"});
 assert.ok(h.html.includes('name="transfer-choice"'),l.id);
 assert.ok(h.html.includes(DATA.STUDENT_READINGS[l.id].transferBridge),l.id+" missing transition to transfer");

}
async function finish(h,l){
 const k=DATA.KNOWLEDGE[l.id];await h.click({lesson:l.id});await h.click({action:"concept-next"});await h.click({action:"concept-next"});
 h.change({name:"knowledge-choice",value:String(k.check[2])});await h.click({action:"knowledge-check"});await h.click({action:"next"});await h.click({action:"model-reveal"});await h.click({action:"next"});
 await completePractice(h,l);await h.click({action:"next"});await completeApplication(h,l);
 const t=DATA.V21_TRANSFER[l.id];h.change({name:"transfer-choice",value:String(t.options.findIndex(x=>x[1]===1))});await h.click({action:"check-transfer"});
 const syn=DATA.V21_SYNTHESIS[l.id];if(syn){h.change({name:"synthesis-choice",value:String(syn.options.findIndex(x=>x[1]===1))});await h.click({action:"check-synthesis"});}
 const get=()=>JSON.parse(h.storage["aicj-studio-v2"]).records[l.id];
 assert.ok(!get().completed&&!get().completedAt&&get().transferPassed,l.id);
 assert.equal((h.html.match(/>Complete module<\/button>/g)||[]).length,1);
 assert.doesNotMatch(h.html,/data-action="next"|data-certificate|data-lesson=|data-action="courses"/);
 await h.click({action:"complete-module"});
 assert.ok(get().completed&&get().completedAt,l.id);
 assert.match(h.html,/>My Learning<\/h1>/);
 assert.match(h.html,/Wait for your teacher/);
 assert.match(h.html,/<details class="assigned-modules">/);
 assert.doesNotMatch(h.html,/student-next-button|Choose a module|Next module|step-track/);
 assert.ok(h.html.includes(l.id+" · "));
 const original=get().completedAt;
 await h.click({action:"complete-module"});
 assert.equal(get().completedAt,original);
}
test("curriculum contains 42 complete modules across seven recommended grades",()=>{
 assert.equal(DATA.LESSONS.length,42);assert.equal(Object.keys(DATA.KNOWLEDGE).length,42);
 for(const grade of [6,7,8,9,10,11,12]){assert.equal(DATA.LESSONS.filter(l=>l.grade===grade).length,6);assert.equal(DATA.DIAGNOSTICS[grade].length,6)}
 for(const l of DATA.LESSONS){const k=DATA.KNOWLEDGE[l.id];assert.ok(k&&DATA.ACTIVITIES[l.id],"Missing "+l.id);assert.equal(k.core.length,3);assert.equal(k.contexts.length,2)}
});
test("V2.1 contains no lesson or educator free-text response fields",()=>{
 const appJs=read("app.js"),educators=read("content/educators.js");
 assert.equal((appJs.match(/<textarea/gi)||[]).length,0);assert.equal((educators.match(/<textarea/gi)||[]).length,0);
 assert.ok(!appJs.includes("practice-reason"));assert.ok(!appJs.includes("data-plan-field"));assert.ok(!appJs.includes("data-reflect-field"));assert.ok(!educators.match(/type=["']text["']/i));
});
test("all 42 Apply and all 42 Transfer experiences are module-specific",()=>{
 assert.equal(Object.keys(DATA.V21_APPLY).length,42);assert.equal(Object.keys(DATA.V21_TRANSFER).length,42);
 assert.equal(new Set(Object.values(DATA.V21_APPLY).map(x=>x.prompt)).size,42,"Every Apply prompt must be unique");
 assert.equal(new Set(Object.values(DATA.V21_TRANSFER).map(x=>x.context)).size,42,"Every Transfer context must be unique");
 for(const l of DATA.LESSONS){const a=DATA.V21_APPLY[l.id],t=DATA.V21_TRANSFER[l.id];
   assert.doesNotMatch(a.prompt,/progression move|demonstrate Grade|misconception/i);
   assert.ok(t.prompt.endsWith("?")&&!t.prompt.includes(t.context));
   assert.ok(t.reason.length>=30);
   assert.equal(t.options.filter(x=>x[1]===1).length,1);
   assert.ok(l.studentGoal.startsWith("I can "));
   assert.equal(DATA.KNOWLEDGE[l.id].more.length,3);
   assert.ok(DATA.KNOWLEDGE[l.id].core.every(x=>x.split(/\s+/).length<50));
   assert.equal(DATA.KNOWLEDGE[l.id].glossary.length,2);
   if(a.kind==="multi")assert.ok([2,3].includes(a.options.filter(x=>x[1]).length));
   if(a.kind==="single")assert.equal(a.options.filter(x=>x[1]).length,1);
 }
});
test("each grade gets varied Apply interactions and explicit grade-calibrated demand",()=>{
 for(const grade of [6,7,8,9,10,11,12]){
  const lessons=DATA.LESSONS.filter(x=>x.grade===grade),kinds=new Set(lessons.map(x=>DATA.V21_APPLY[x.id].kind));
  assert.ok(kinds.size>=3,"Grade "+grade+" needs at least three Apply interaction families");
  assert.ok(DATA.V21_GRADE_DEMAND[grade].verb.length>8);
 }
});
test("cumulative synthesis appears after the third and sixth modules in every grade",()=>{
 assert.equal(Object.keys(DATA.V21_SYNTHESIS).length,14);
 for(const grade of [6,7,8,9,10,11,12])for(const strand of ["A3","B3"])assert.ok(DATA.V21_SYNTHESIS[grade+"-"+strand],grade+"-"+strand+" needs synthesis");
});
test("V2.1 keeps ordering keyboard-operable and supports four structured interaction families",()=>{
 const v=read("content/v21-interactions.js"),appJs=read("app.js");
 for(const kind of ["single","multi","sort","sequence"])assert.ok(v.includes('"'+kind+'"'));
 assert.ok(appJs.includes('data-action="apply-move"'));assert.ok(!appJs.includes("draggable=true"));
});
test("four-hour educator pathway preserves deep learning and interactive decision formats",()=>{
 const e=read("content/educators.js"),d=read("content/educator-v4-data.js");
 for(const kind of ["single","multi","classify","order"])assert.ok(d.includes('"kind": "'+kind+'"'));
 for(const phrase of ["Understand the Capacity","Personalisation for All","Creativity and Authenticity","Collaborative Capacity","Agency and Intellectual Ownership","Evidence Before Intervention","Assessment, Feedback and Trust","From Judgement to Taking Action"])assert.ok(d.includes(phrase),phrase);
 for(const phrase of ["Engagement for All","Tier 1","student","evidence"])assert.ok(d.includes(phrase),phrase);
 assert.ok(e.includes("STAGES"),"Educator runtime should support five stages");
 assert.ok(e.includes("moduleDone"),"Educator completion must reflect stage checks");
 assert.ok(!d.match(/<textarea/gi),"Educator content must never require a text field");
});
test("all 42 student modules complete end-to-end with selected responses only",async()=>{
 for(const l of DATA.LESSONS){const h=app();await h.click({action:"pick-grade",pick:String(l.grade)});await finish(h,l);assert.equal(h.hash,"#/home")}
});
test("wrong transfer answer cannot complete a module",async()=>{
 const l=DATA.LESSON_BY_ID["6-B2"],h=app();await h.click({action:"pick-grade",pick:"6"});const k=DATA.KNOWLEDGE[l.id];
 await h.click({lesson:l.id});await h.click({action:"concept-next"});await h.click({action:"concept-next"});h.change({name:"knowledge-choice",value:String(k.check[2])});await h.click({action:"knowledge-check"});await h.click({action:"next"});await h.click({action:"model-reveal"});await h.click({action:"next"});await completePractice(h,l);await h.click({action:"next"});await completeApplication(h,l);
 h.change({name:"transfer-choice",value:"1"});await h.click({action:"check-transfer"});
 await h.click({action:"complete-module"});assert.doesNotMatch(h.html,/data-action="complete-module"/);
 assert.notEqual(JSON.parse(h.storage["aicj-studio-v2"]).records[l.id].completed,true);assert.ok(h.html.includes(DATA.V21_TRANSFER[l.id].hint));
 assert.ok(!h.html.includes(DATA.V21_TRANSFER[l.id].reason));assert.match(h.html,/Try again/);
});
test("A3 and B3 cannot complete until cumulative synthesis is passed",async()=>{
 const l=DATA.LESSON_BY_ID["8-A3"],h=app();await h.click({action:"pick-grade",pick:"8"});const k=DATA.KNOWLEDGE[l.id];
 await h.click({lesson:l.id});await h.click({action:"concept-next"});await h.click({action:"concept-next"});h.change({name:"knowledge-choice",value:String(k.check[2])});await h.click({action:"knowledge-check"});await h.click({action:"next"});await h.click({action:"model-reveal"});await h.click({action:"next"});await completePractice(h,l);await h.click({action:"next"});await completeApplication(h,l);
 h.change({name:"transfer-choice",value:String(DATA.V21_TRANSFER[l.id].options.findIndex(x=>x[1]))});await h.click({action:"check-transfer"});assert.notEqual(JSON.parse(h.storage["aicj-studio-v2"]).records[l.id].completed,true);
 h.change({name:"synthesis-choice",value:String(DATA.V21_SYNTHESIS[l.id].options.findIndex(x=>x[1]))});await h.click({action:"check-synthesis"});
 assert.ok(!JSON.parse(h.storage["aicj-studio-v2"]).records[l.id].completed);
 const reopened=app(h.storage,"#/student/8/A3");
 assert.match(reopened.html,/data-action="complete-module"/);
 await reopened.click({action:"complete-module"});
 assert.equal(JSON.parse(reopened.storage["aicj-studio-v2"]).records[l.id].completed,true);
});
test("public curriculum and educator learning remain available before grade selection",async()=>{const h=app();await h.click({action:"educators"});assert.equal(h.hash,"#/educators");assert.match(h.html,/Educator Course/);await h.click({action:"curriculum"});assert.equal(h.hash,"#/curriculum")});
test("progress backup stores checkpoints rather than response content",()=>{const appJs=read("app.js");assert.ok(appJs.includes('format:"AI-CJ-local-progress"'));assert.ok(!appJs.includes("LEARNING NOTES"));assert.ok(!appJs.includes("downloadPlan"))});
test("V2.1 assets load before the application",()=>{const html=read("index.html"),v=html.indexOf("content/v21-interactions.js"),edu=html.indexOf("content/educators.js"),appPos=html.indexOf('src="./app.js');assert.ok(v>=0&&edu>v&&appPos>edu);assert.match(html,/content\/v21-interactions\.js\?v=[\w-]+/)});


test("educator V4.1 has eight accessible 30-minute modules and 80 decisions including 24 distinct cases",()=>{
 const context=createContext({window:{}});
 runInContext(read("content/educator-v4-data.js"),context,{filename:"content/educator-v4-data.js"});
 const data=context.window.EDUCATOR_V4;
 assert.equal(data.version,"4.1");
 assert.deepEqual(Array.from(data.courses,c=>c.modules.length),[4,4]);
 assert.equal(data.courses.reduce((n,c)=>n+c.minutes,0),240);
 const modules=Array.from(data.courses).flatMap(c=>Array.from(c.modules));
 assert.equal(new Set(modules.map(m=>m.title)).size,8);
 const counts=[0,0,0],patterns=new Set(),multis=new Set(),stories=new Set();let total=0;
 for(const module of modules){
  assert.equal(module.minutes,30);
  assert.equal(module.glossary.length,3,"Plain-English glossary missing in "+module.id);
  assert.ok(module.ideas.every(x=>x[1].length>90),"Substantive teaching missing in "+module.id);
  const tasks=[module.tasks.learn,module.tasks.model,...Array.from(module.tasks.practice),module.tasks.apply,module.tasks.followup,module.tasks.transfer];
  assert.equal(tasks.length,7,module.id+" must have a follow-up decision");
  for(const key of ["look","trial","rethink"]){
   const t=module.cases[key];
   assert.ok(t.heading&&t.story&&t.takeaway);
   stories.add(t.story);
   tasks.push(t);
  }
  total+=tasks.length;
  for(const task of tasks){
   assert.ok(["single","multi","classify","order"].includes(task.kind),module.id+" interaction family");
   assert.ok(task.prompt.length>25,module.id+" prompt is too thin");
   if(task.kind==="single"){
    assert.equal(task.options.length,3);
    assert.equal(task.options.filter(o=>o[1]===1).length,1);
    assert.ok(task.options.every(o=>o[2]?.length>25),"Each answer needs explanatory feedback");
    counts[task.options.findIndex(o=>o[1]===1)]++;
   }
   if(task.kind==="multi"){
    const key=task.options.filter(o=>o[1]===1).length;
    assert.ok(key>=2&&key<task.options.length,"Multi-select needs plausible alternatives");
    multis.add(key+"/"+task.options.length);
   }
   if(task.kind==="classify"){
    assert.ok(task.items.every(o=>o[1]===0||o[1]===1));
    patterns.add(Array.from(task.items,x=>x[1]).join(""));
   }
   if(task.kind==="order")assert.equal(task.steps.length,4);
  }
 }
 assert.equal(total,80);
 assert.equal(stories.size,24);
 assert.deepEqual(counts,[19,19,19],"Single-choice answer positions must be balanced");
 assert.ok(patterns.size>=5,"Classification answer positions must vary");
 assert.ok(multis.size>=3,"Select-all questions must not share a predictable answer count");
});
test("educator V4.1 has plain-language support and never asks for writing",()=>{
 const runtime=read("content/educators.js"),data=read("content/educator-v4-data.js");
 assert.ok(runtime.includes("educator-glossary"));
 assert.ok(runtime.includes("educator-new-evidence"));
 assert.ok(runtime.includes("aicj-educator-progress-v41"));
 assert.ok(!runtime.match(/<textarea/gi));
 assert.ok(!data.match(/<textarea/gi));
 const context=createContext({window:{}});
 runInContext(data,context);
 const modules=Array.from(context.window.EDUCATOR_V4.courses).flatMap(c=>Array.from(c.modules));
 const teaching=modules.map(m=>m.ideas.map(x=>x[1]).join(" ")).join(" ");
 for(const word of ["epistemic trust","construct-irrelevant","triangulate"]){
  assert.ok(!teaching.includes(word),"An unexplained jargon phrase remains in teaching: "+word);
 }
 assert.ok(teaching.includes("Multi-Tiered System of Supports"));
 assert.ok(teaching.includes("Universal Design for Learning"));
});

test("Grade 6 student-only entry loads from a direct link and returns from a module",async()=>{
 const h=app({},"#/student");
 assert.match(h.html,/<h1 id="main-title" tabindex="-1">My Learning<\/h1>/);
 assert.equal((h.html.match(/class="student-work-card /g)||[]).length,6);
 assert.ok(!h.html.includes('class="topbar"'),"Student page must omit the general navigation");
 await h.click({lesson:"6-A1"});
 assert.match(h.html,/<article class="lesson-panel">/);
 await h.click({action:"courses"});
 assert.match(h.html,/<h1 id="main-title" tabindex="-1">My Learning<\/h1>/);
 assert.equal(h.hash,"#/student/6");
});
test("teacher Student View preview returns without saving temporary progress",async()=>{
 const h=app();
 await h.click({action:"pick-grade",pick:"8"});
 const before=h.storage["aicj-studio-v2"];
 await h.click({action:"student-preview"});
 assert.match(h.html,/Grade 6 · Preview/);
 assert.match(h.html,/My Learning/);
 await h.click({action:"student-exit"});
 assert.equal(h.storage["aicj-studio-v2"],before);
 assert.match(h.html,/Grade 8/);
});

test("six consistent primary navigation links appear on every teacher-facing page",async()=>{
 const expected=["home","curriculum","teacher-guides","educators","effectiveness-matrix","about"];
 const h=app();
 await h.click({action:"pick-grade",pick:"6"});
 for(const page of ["home","courses","snapshot","stages","curriculum","teacher-guides","educators","effectiveness-matrix","about"]){
  await h.click({action:page});
  const match=h.html.match(/<nav class="top-actions" aria-label="Primary navigation">([\s\S]*?)<\/nav>/);
  assert.ok(match,"Missing desktop navigation on "+page);
  const actions=Array.from(match[1].matchAll(/class="navlink [^"]*" data-action="([^"]+)"/g),m=>m[1]);
  assert.deepEqual(actions,expected,"Inconsistent desktop navigation on "+page);
  assert.ok(match[1].match(/data-action="educators"[^>]*>Educator Course<\/button>/),"Teacher learning label missing on "+page);
  assert.ok(!match[1].includes('class="avatar"'),"Profile avatar should not clutter navigation");
  const mobile=h.html.match(/<nav class="mobile-menu-links" aria-label="Mobile navigation">([\s\S]*?)<\/nav>/);
  assert.ok(mobile,"Missing mobile navigation on "+page);
  const mobileActions=Array.from(mobile[1].matchAll(/data-action="([^"]+)"/g),m=>m[1]).filter(x=>x!=="reading");
  assert.deepEqual(mobileActions,expected,"Inconsistent mobile navigation on "+page);
  assert.ok(mobile[1].match(/data-action="educators"[^>]*>Educator Course<\/button>/),"Mobile teacher learning label missing on "+page);
 }
 await h.click({action:"home"});
 assert.match(h.html,/data-action="courses">Choose a module/);
 assert.match(h.html,/data-action="snapshot">My progress/);
 assert.match(h.html,/data-action="switch-grade">Change grade/);
});

test("floating Student View grade picker previews every grade and restores teacher state",async()=>{
 for(const grade of [6,7,8,9,10,11,12]){
  const h=app();
  await h.click({action:"pick-grade",pick:"8"});
  const before=h.storage["aicj-studio-v2"];
  assert.ok(h.html.includes('data-action="student-preview-menu"'));
  await h.click({action:"student-preview-menu"});
  for(const option of [6,7,8,9,10,11,12])assert.ok(h.html.includes('data-student-grade="'+option+'"'));
  await h.click({action:"student-preview",studentGrade:String(grade)});
  assert.equal(h.hash,"#/preview/"+grade);
  assert.ok(h.html.includes("Grade "+grade+" · Preview"));
  assert.ok(h.html.includes('data-lesson="'+grade+'-A1"'));
  assert.equal((h.html.match(/class="student-work-card /g)||[]).length,6);
  await h.click({lesson:grade+"-A1"});
  assert.ok(h.html.includes('class="module-id">'+grade+"-A1<"));
  assert.equal(h.hash,"#/preview/"+grade+"/A1");
  await h.click({action:"courses"});
  assert.ok(h.html.includes('id="main-title" tabindex="-1">My Learning</h1>'));
  await h.click({action:"student-exit"});
  assert.equal(h.hash,"#/grade/8");
  assert.equal(h.storage["aicj-studio-v2"],before);
 }
});

test("Grade 6 through 12 student direct routes show only the requested grade",()=>{
 for(const grade of [6,7,8,9,10,11,12]){
  const h=app({},"#/student/"+grade);
  assert.ok(h.html.includes("Grade "+grade));
  assert.ok(h.html.includes('data-lesson="'+grade+'-B3"'));
  assert.equal((h.html.match(/class="student-work-card /g)||[]).length,6);
  assert.ok(!h.html.includes('class="topbar"'));
 }
});


test("student My Learning groups A1–A3 in Capacity and B1–B3 in Judgement for all grades",()=>{
 for(const grade of [6,7,8,9,10,11,12]){
  const h=app({},"#/student/"+grade);
  const left=h.html.indexOf('class="student-pathway-column student-pathway-capacity"');
  const right=h.html.indexOf('class="student-pathway-column student-pathway-judgement"');
  assert.ok(left>=0&&right>left,"Both ordered pathway columns required for Grade "+grade);
  assert.match(h.html,/student-pathway-heading"><h3>AI Capacity<\/h3>/);
  assert.match(h.html,/student-pathway-heading"><h3>AI Judgement<\/h3>/);
  let lastLeft=left,lastRight=right;
  for(let strand=1;strand<=3;strand++){
   const a=h.html.indexOf('data-lesson="'+grade+'-A'+strand+'"',left);
   const b=h.html.indexOf('data-lesson="'+grade+'-B'+strand+'"',right);
   assert.ok(a>lastLeft&&a<right,"A"+strand+" belongs in left column of Grade "+grade);
   assert.ok(b>lastRight,"B"+strand+" belongs in right column of Grade "+grade);
   lastLeft=a;lastRight=b;
  }
  assert.ok(h.html.includes('class="student-work-grid student-pathway-columns"'));
 }
});
test("completed student modules stay in their Capacity or Judgement column",()=>{
 const key="aicj-studio-v2";
 const records={"9-A1":{knowledgePassed:true,completed:true,lastStage:4},"9-B2":{knowledgePassed:true,completed:true,lastStage:4}};
 const h=app({[key]:JSON.stringify({grade:9,recommendedGrade:9,gradeChosen:true,name:"Learner",records})},"#/student/9");
 const todo=h.html.slice(h.html.indexOf('id="student-work-title"'),h.html.indexOf('<details class="student-completed">'));
 assert.ok(!todo.includes('data-lesson="9-A1"'));
 assert.ok(!todo.includes('data-lesson="9-B2"'));
 assert.ok(todo.includes('data-lesson="9-A2"'));
 assert.ok(todo.includes('data-lesson="9-B1"'));
 const done=h.html.slice(h.html.indexOf('<details class="student-completed">'));
 const left=done.indexOf('class="student-pathway-column student-pathway-capacity"');
 const right=done.indexOf('class="student-pathway-column student-pathway-judgement"');
 assert.ok(left>=0&&right>left);
 const a=done.indexOf('data-lesson="9-A1"',left);
 const b=done.indexOf('data-lesson="9-B2"',right);
 assert.ok(a>left&&a<right&&b>right,"Completed modules remain in their correct columns");
});

test("loading and recovery messages align logo and copy in a centred row",()=>{
 const html=read("index.html");
 const css=html.match(/<style>([\s\S]*?)<\/style>/)?.[1]||"";
 const layout=css.match(/#app\s*>\s*\.initial-loading\s*\{([^}]*)\}/)?.[1]||"";
 assert.match(layout,/display:\s*flex\s*;/);
 assert.match(layout,/flex-direction:\s*row\s*;/);
 assert.match(layout,/align-items:\s*center\s*;/);
 assert.match(layout,/justify-content:\s*center\s*;/);
 assert.match(html,/class="initial-loading" role="status" aria-live="polite"/);
 assert.match(html,/This learning experience could not start\. Please reload the page\./);
});

test("public curriculum includes nine grade levels, 50 modules and embedded elementary strands without changing learner state",async()=>{
 const h=app({}, "#/curriculum");assert.equal((h.html.match(/class="curriculum-year-tab /g)||[]).length,9);assert.match(h.html,/50<\/strong>/);assert.match(h.html,/AI or not AI\?/);assert.equal((h.html.match(/class="catalogue-module catalogue-module--/g)||[]).length,4);
 await h.click({action:"curriculum-grade",curGrade:"5"});assert.match(h.html,/How does AI learn\?/);assert.equal((h.html.match(/class="catalogue-module catalogue-module--/g)||[]).length,4);
 await h.click({action:"curriculum-strand",curStrand:"A3"});assert.match(h.html,/Embedded in [45]-A2/);assert.equal((h.html.match(/class="curriculum-progression-step /g)||[]).length,9);
 await h.click({action:"curriculum-grade",curGrade:"6"});assert.equal((h.html.match(/class="catalogue-module catalogue-module--/g)||[]).length,6);assert.match(h.html,/trustworthy garden/);assert.equal(Object.keys(h.storage).length,0);
});

test("final decisions have varied keys and unique cases",()=>{
 for(const set of [DATA.V21_TRANSFER,DATA.V21_SYNTHESIS]){
   const values=Object.values(set);
   assert.equal(new Set(values.map(x=>x.prompt)).size,values.length);
   assert.equal(new Set(values.map(x=>x.options.findIndex(o=>o[1]))).size,3);
   for(const item of values)assert.equal(item.options.filter(o=>o[1]).length,1);
 }
});
test("earlier completions and Apply checkpoints survive a wording update",async()=>{
 const records={"6-A1":{knowledgePassed:true,modelSeen:true,practicePassed:true,applied:true,completed:true,lastStage:4},"6-A2":{knowledgePassed:true,modelSeen:true,practicePassed:true,applied:true,lastStage:3}};
 const h=app({"aicj-studio-v2":JSON.stringify({gradeChosen:true,grade:6,recommendedGrade:6,records})},"#/student/6");
 await h.click({lesson:"6-A2"});
 assert.match(h.html,/data-action="go-transfer"/);
 await h.click({action:"go-transfer"});
 assert.match(h.html,/Stage 5 of 5/);
 assert.equal(JSON.parse(h.storage["aicj-studio-v2"]).records["6-A1"].completed,true);
});

test("all 50 guides have a class plan, an estimate and a separate application task",()=>{
 const ctx=createContext({window:{location:{search:""},addEventListener(){}},URLSearchParams});
 content(ctx);
 runInContext(read("content/teacher-guides.js"),ctx);
 const directory=ctx.window.renderTeacherGuides();
 const ids=[...directory.matchAll(/data-teacher-id="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(new Set(ids).size,50);
 for (const id of ids){
   ctx.window.teacherGuidesAction("teacher-open",{dataset:{teacherId:id}});
   const guide=ctx.window.renderTeacherGuides();
   const [grade,code]=id.split("-");
   const link=Number(grade)<6?"./elementary.html?grade="+grade+"&amp;module="+code:"./#/student/"+grade+"/"+code;
   assert.ok(guide.includes('data-link="'+link+'"'),id);
   assert.ok(guide.includes("Preview as a student"),id);
   assert.match(guide,/Share one module at a time.*Complete module/);
   assert.ok(guide.includes("guideModule="+id),id);
   assert.ok(guide.includes(Number(grade)<6?"preview=1":"#/preview/"+grade+"/"+code),id);
   assert.ok(guide.includes("Plan a 40-minute lesson"),id);
   assert.match(guide,/Online estimate · [0-9]+–[0-9]+ minutes/);
   assert.doesNotMatch(guide,/undefined|NaN/);
   if(DATA.STUDENT_PROJECTS[id]){
    assert.ok(guide.includes("40-minute lesson online"));
    assert.ok(guide.includes("40 case choices"));
    const mins=Number(guide.match(/Allow about (\d+) minutes/)[1]);
    assert.ok(mins>=35&&mins<=45,id);
    const row=read("docs/STUDENT_TIMING.md").split("\n").find(line=>line.startsWith("| ["+id+"]")).split(" | ");
    const words=Number(row[2]),checks=Number(row[3]),multi=Number(row[4]),lab=row[5]==="Yes";
    const planned=Math.round(words/90+(45*checks+45*multi+(lab?75:0)+30*40)/60);
    assert.equal(planned,mins,id);
    assert.equal(row[7],"**"+mins+"**",id);
    assert.ok(guide.includes("about "+Math.round(words/10)*10+" words"),id);
    assert.ok(guide.includes("Online estimate · "+row[6]+"–"+parseInt(row[8],10)+" minutes"),id);
   }
   const plan=guide.split('class="tg-time"')[1].split('</ol>')[0];
   const minutes=[...plan.matchAll(/<b>(\d+) min ·/g)].map(m=>+m[1]);
   assert.equal(minutes.reduce((a,b)=>a+b,0),40,id);
 }
});
test("every elementary lesson can resume, finish and reopen for review",()=>{
 const data=createContext({});content(data);
 const source=read("elementary-app.js").replace(/^import .*?;/gm,"");
 for(const m of data.ELEMENTARY_MODULES){
  const store={},key="aicj-elementary-v1-grade-"+m.grade;
  const start=()=>{
    const hooks={},el={innerHTML:"",querySelector:()=>null,addEventListener(k,fn){hooks[k]=fn}};
    const ctx=createContext({window:{scrollTo(){},addEventListener(){}},URLSearchParams,location:{search:"?grade="+m.grade+"&module="+m.code},document:{getElementById:()=>el},localStorage:{getItem:k=>store[k],setItem:(k,v)=>store[k]=v},stopLearningVoice(){},MODULES:data.ELEMENTARY_MODULES});
    runInContext(read("content/read-aloud.js"),ctx);
    runInContext(read("content/certificate.js"),ctx);runInContext(read("content/effectiveness-matrix.js"),ctx);runInContext(read("content/student-mode.js"),ctx);runInContext(source,ctx);
    const verify=()=>verifyLesson(el.innerHTML,m.grade+"-"+m.code,true);
    verify();
    return {tap:dataset=>{hooks.click({target:{closest:()=>({dataset})}});if(!dataset.complete)verify()},get html(){return el.innerHTML}};
  };
  let ui=start();
  assert.ok(m.opening && ui.html.includes(m.opening),m.grade+"-"+m.code+" opening");
  assert.match(ui.html,/data-listen>Listen/);
  ui.tap({complete:1});
  assert.ok(!JSON.parse(store[key])[m.code].completed);
  ui.tap({next:1});
  for(let n=0;n<3;n++)ui.tap({lab:n});
  ui.tap({next:1});ui.tap({next:1});
  for(const [n,q] of m.questions.entries()){
   ui.tap({choice:(q[2]+1)%3});ui.tap({check:1});
   assert.match(ui.html,/Try again/);
   ui.tap({choice:q[2]});ui.tap({check:1});ui.tap({next:1});
   if(n===0){ui=start();assert.match(ui.html,/Question 2 of 3/);}
  }
  assert.ok(!JSON.parse(store[key])[m.code].completed);
  assert.match(ui.html,/data-complete>Complete module/);
  ui=start();
  assert.match(ui.html,/data-complete>Complete module/);
  ui.tap({complete:1});
  assert.match(ui.html,/>My Learning<\/h1>/);
  assert.match(ui.html,/Wait for your teacher/);
  assert.match(ui.html,/<details class="assigned-modules">/);
  assert.doesNotMatch(ui.html,/next-panel|lesson-shell|data-certificate/);
  assert.ok(JSON.parse(store[key])[m.code].completed);
  const saved=store[key];ui=start();assert.match(ui.html,/Review mode/);assert.equal(store[key],saved);
 }
});

test("all secondary cases have two different rounds and checkable evidence",()=>{
 const stories=Object.values(DATA.STUDENT_PROJECTS);
 assert.equal(stories.length,42);
 assert.equal(new Set(stories.map(x=>x.title)).size,42);
 assert.equal(new Set(stories.map(x=>x.reply)).size,42);
 const claims=new Set();
 for(const story of stories){
  assert.equal(story.rounds.length,2);
  assert.notEqual(story.rounds[0].brief,story.rounds[1].brief);
  for(const r of story.rounds){
   assert.equal(r.notes.length,4);
   assert.equal(new Set(r.notes.map(n=>n.verdict)).size,3);
   assert.equal(r.notes.filter(n=>n.verdict===2).length,1);
   for(const seq of [r.claims,r.edits,...r.reasons])assert.equal([...seq].sort().join(""),"0123");
   for(const n of r.notes){
    claims.add(n.claim);
    assert.ok(n.options[n.pick]&&n.text&&n.reason);
    assert.notEqual(n.options[0],n.options[1]);
   }
  }
 }
 assert.equal(claims.size,336);
});
test("wrong choices, duplicates and premature actions cannot skip a case, and a reload resumes it",async()=>{
 const l=DATA.LESSON_BY_ID["6-A1"],round=DATA.STUDENT_PROJECTS[l.id].rounds[0];
 const records={[l.id]:{knowledgePassed:true,modelSeen:true,practicePassed:true,lastStage:3}};
 const seed={"aicj-studio-v2":JSON.stringify({gradeChosen:true,grade:6,recommendedGrade:6,records})};
 let h=app(seed,"#/student");await h.click({lesson:l.id});
 const initial=caseSelection(round,0);
 await attemptCase(h,0,[]);assert.match(h.html,/each group/);
 await attemptCase(h,0,[(initial[0]+1)%4,initial[1]]);assert.match(h.html,/case-retry/);
 await attemptCase(h,0,[initial[0],(initial[1]+1)%3]);assert.match(h.html,/case-retry/);
 await h.click({action:"check-application"});await h.click({action:"go-transfer"});
 await h.click({action:"stage",stage:"4"});await h.click({action:"check-transfer"});
 assert.match(h.html,/data-step="0"/);
 await attemptCase(h,0,initial);await h.click({action:"case-check",step:"0"});
 h=app(h.storage,"#/student");await h.click({lesson:l.id});
 assert.match(h.html,/data-step="1"/);
 for(let i=1;i<8;i++)await attemptCase(h,i,caseSelection(round,i));
 await attemptCase(h,8,[2,2,0]);assert.match(h.html,/different actions/);
 await attemptCase(h,8,caseSelection(round,8));
 assert.match(h.html,/My choices/);
});
test("a returning learner can try the new case without giving up completion",async()=>{
 const id="6-B2";
 const records={[id]:{knowledgePassed:true,modelSeen:true,practicePassed:true,applied:true,lastStage:4,completed:true}};
 const h=app({"aicj-studio-v2":JSON.stringify({gradeChosen:true,grade:6,recommendedGrade:6,records})},"#/student");
 await h.click({lesson:id});assert.match(h.html,/already have credit/);
 await h.click({action:"review-case"});
 for(let step=0;step<18;step++){
  const round=DATA.STUDENT_PROJECTS[id].rounds[Math.floor(step/9)];
  await attemptCase(h,step,caseSelection(round,step%9,Math.floor(step/9)));
  assert.equal(JSON.parse(h.storage["aicj-studio-v2"]).records[id].completed,true);
 }
 assert.match(h.html,/Module complete/);assert.doesNotMatch(h.html,/data-action="review-case"/);
});

test("the note must contradict a claim to mark it wrong, and missing facts stay open",async()=>{
 // Expected verdicts are independent of the answer key. Start with a saved checkpoint.
 const scenarios=[
  ["6-A1",0,"Timer",/only takes a photo when something moves/,1,/garden is empty/],
  ["6-B2",1,"Park list",/exactly 23 individual butterflies/,2,/What does 23 count/],
  ["6-B2",1,"Old leaflet",/Last year’s walk covered three paths/,1,/last June/],
  ["6-B2",1,"News post",/link opens a survey by a different team/,1,/Whose list/],
  ["7-A2",0,"Reading list",/search found all five titles/,1,/could still exist/],
  ["7-A3",0,"Notebook",/cancel the late bus/,1,/change about the bus/],
  ["8-A2",0,"Spreadsheet",/original sheet shows a wait of zero/,1,/empty cell/]
 ];
 for(const [id,part,name,claim,expected,clue] of scenarios){
  const round=DATA.STUDENT_PROJECTS[id].rounds[part];
  const index=round.notes.findIndex(n=>n.name===name);
  assert.ok(index>=0,id);
  const step=9*part+round.claims.indexOf(index);
  const project={step,priorities:part?[[1,3]]:[]};
  const records={[id]:{knowledgePassed:true,modelSeen:true,practicePassed:true,applied:!!part,lastStage:3+part,project}};
  const key="aicj-studio-v2";
  const h=app({[key]:JSON.stringify({gradeChosen:true,grade:Number(id.split("-")[0]),records})},"#/student/"+id.split("-")[0]);
  await h.click({lesson:id});
  assert.match(h.html,claim);
  assert.match(h.html,/The note agrees.*The note disagrees.*The note doesn’t say enough/s);
  const pair=part?round.edits.indexOf(index):index;
  for(const wrong of [0,1,2].filter(v=>v!==expected)){
   await attemptCase(h,step,[pair,wrong]);
   assert.match(h.html,/id="case-retry"/);
   assert.match(h.html.split('id="case-retry"')[1],clue);
   assert.deepEqual(JSON.parse(h.storage[key]).records[id].project,project);
  }
  await attemptCase(h,step,[pair,expected]);
  assert.deepEqual(JSON.parse(h.storage[key]).records[id].project,{...project,step:step+1});
 }
});
test("the park review accepts the missing butterfly total and keeps the learner’s priorities",async()=>{
 const id="6-B2",key="aicj-studio-v2",project={step:17,priorities:[[2,0]]};
 const records={[id]:{knowledgePassed:true,modelSeen:true,practicePassed:true,applied:true,lastStage:4,project}};
 const h=app({[key]:JSON.stringify({gradeChosen:true,grade:6,records})},"#/student");
 await h.click({lesson:id});
 const round=DATA.STUDENT_PROJECTS[id].rounds[1];
 const slot=round.claims.findIndex(i=>round.notes[i].name==="Park list");
 assert.ok(slot>=0);
 for(const c of [0,1,2,3].filter(i=>i!==slot)){
  await attemptCase(h,17,[0,1,c]);
  assert.match(h.html,/id="case-retry"/);
 }
 await attemptCase(h,17,[0,1,slot]);
 assert.deepEqual(JSON.parse(h.storage[key]).records[id].project,{step:18,priorities:[[2,0],[0,1]]});
});

function verifyLesson(html,id,early=false){
 assert.equal(html.split('class="reading-tools ').length,2,id);
 for(const marker of ['>Text size<','>Listen<','data-voice-stop hidden','<summary>Key words</summary>','id="voice-status"','class="module-id">'+id+'<','aria-label="Lesson stages"']){
  assert.ok(html.includes(marker),id+" missing "+marker);
 }
 assert.doesNotMatch(html,/undefined|NaN/);
 if(!early){
  assert.equal((html.match(/data-action="stage"/g)||[]).length,5,id);
  assert.equal((html.match(/class="step-dot active"/g)||[]).length,1,id);
 }
}

test("each shared module restores every idea without credit and keeps preview isolated",async()=>{
 const key="aicj-studio-v2";
 for(const l of DATA.LESSONS){
  const url="#/student/"+l.grade+"/"+l.strand;
  let h=app({},url);
  for(let i=0;i<3;i++){
   if(i)await h.click({action:"concept-next"});
   h=app(h.storage,url);
   verifyLesson(h.html,l.id);
   assert.ok(h.html.includes("Idea "+(i+1)+" of 3"),l.id);
   const r=JSON.parse(h.storage[key]).records[l.id];
   assert.equal(r.topicIndex,i);assert.ok(!r.knowledgePassed&&!r.completed);
   assert.ok(h.html.includes('data-stage="1" disabled'));
   if(l.id==="6-B2"){
    if(i===0)assert.match(h.html,/A source tells us/);
    if(i===1)assert.match(h.html,/How many different kinds[?][\s\S]*only two species/);
   }
  }
  await h.click({action:"concept",index:"1"});
  await h.click({action:"courses"});
  assert.ok(h.html.includes('class="student-next-button" data-lesson="'+l.id+'"'));
  assert.ok(h.html.includes("Idea 2 of 3"));
  const before=h.storage[key];
  h=app(h.storage,url.replace("student","preview"));
  await h.click({action:"concept-next"});await h.click({action:"concept-next"});
  verifyLesson(h.html,l.id);
  assert.equal(h.storage[key],before);
  h=app(h.storage,url);
  assert.match(h.html,/Idea 2 of 3/);
  assert.ok(!h.html.includes('data-index="2" disabled'));
 }
});

test("every action and answer keeps the lesson code, controls and stage on all secondary modules",async()=>{
 for(const l of DATA.LESSONS){
  const h=app({},"#/student/"+l.grade);
  assert.ok(!h.html.includes("student-next-button"));
  const check=()=>verifyLesson(h.html,l.id);
  const traced={
   get html(){return h.html}, get storage(){return h.storage},
   async click(data){await h.click(data);if(data.action!=="complete-module")check()},
   change(data){h.change(data);check()}
  };
  await finish(traced,l);
  assert.equal(h.hash,"#/student/"+l.grade);
  assert.ok(!h.html.includes("student-next-button"));
 }
});

test("the nine grades, public courses and all 42 optional check-in questions share the controls",async()=>{
 for(let grade=6;grade<=12;grade++){
  const h=app();
  assert.equal((h.html.match(/class="grade-entry-card"/g)||[]).length,9);
  await h.click({action:"pick-grade",pick:String(grade)});
  assert.equal((h.html.match(/class="module-id"/g)||[]).length,6);
  assert.ok(!h.html.includes("course-featured"));
  await h.click({action:"diagnostic"});
  for(let i=0;i<6;i++){
   assert.ok(h.html.includes("Question "+(i+1)+" of 6"));
   h.change({name:"diagnostic-choice",value:"0"});
   assert.match(h.html,/reading-tools/);assert.match(h.html,/Key words/);
   await h.click({action:"diag-next"});
  }
  assert.equal(h.hash,"#/grade/"+grade+"/snapshot");
 }
});

test("all 80 educator decisions keep the reading tools through choices, retries and completion",()=>{
 const window={addEventListener(){},scrollTo(){}},hooks={},store={};
 const document={documentElement:{dataset:{}},querySelector(){return null},addEventListener(k,f){hooks[k]=f}};
 const ctx=createContext({window,document,localStorage:{getItem:k=>store[k],setItem:(k,v)=>store[k]=v}});
 for(const name of ["read-aloud","educator-v4-data","educators"])runInContext(read("content/"+name+".js"),ctx);
 let checks=0;
 const show=()=>{
  const html=window.renderEducators();
  for(const marker of ["reading-tools",">Text size<",">Listen<","data-voice-stop hidden","<summary>Key words</summary>"])assert.ok(html.includes(marker),marker);
  assert.equal((html.match(/data-edu-stage="/g)||[]).length,5);
  return html;
 };
 const click=dataset=>{hooks.click({preventDefault(){},target:{closest:()=>({dataset})}});return show()};
 const change=target=>{hooks.change({target});show()};
 for(const course of window.EDUCATOR_V4.courses)for(const m of course.modules){
  click({educatorOpen:m.id});
  const tasks=m.tasks;
  for(const [key,task] of [["learn",tasks.learn],["model",tasks.model],["look",m.cases.look],["p0",tasks.practice[0]],["p1",tasks.practice[1]],["apply",tasks.apply],["followup",tasks.followup],["trial",m.cases.trial],["transfer",tasks.transfer],["rethink",m.cases.rethink]]){
   const base={eduTask:key};
   if(task.kind==="single"){
    click({...base,eduSingle:String(task.options.findIndex(x=>!x[1]))});
    assert.match(click({eduCheck:key}),/Review and try again/);
    click({...base,eduSingle:String(task.options.findIndex(x=>x[1]))});
   }else if(task.kind==="multi"){
    task.options.forEach((x,i)=>{if(x[1])change({dataset:{...base,eduMulti:String(i)},checked:true})});
   }else if(task.kind==="classify"){
    task.items.forEach((x,i)=>change({dataset:{...base,eduClassify:String(i)},value:String(x[1])}));
   }else{
    assert.equal(task.kind,"order");
    const order=JSON.parse(store["aicj-educator-progress-v41"])[m.id].tasks[key]?.order ?? task.start.slice();
    for(let n=0;n<order.length;n++){
     for(let i=order.indexOf(n);i>n;i--){
      click({...base,eduMove:String(i),dir:"-1"});
      [order[i-1],order[i]]=[order[i],order[i-1]];
     }
    }
   }
   click({eduCheck:key});
   assert.ok(JSON.parse(store["aicj-educator-progress-v41"])[m.id].tasks[key].passed,m.id+" "+key);
   checks++;
   if(["learn","look","p1","trial"].includes(key))click({eduNext:"1"});
  }
  assert.match(show(),/data-edu-finish>Complete module/);
  hooks.click({preventDefault(){},target:{closest:()=>({dataset:{eduFinish:""}})}});
  assert.match(window.renderEducators(),/id="edu-receipt"/);
  assert.equal(JSON.parse(store["aicj-educator-progress-v41"])[m.id].confirmed,true);
 }
 assert.equal(checks,80);
});

test("each grade award requires every module, regardless of the last one completed",()=>{
 const window={};runInContext(read("content/certificate.js"),createContext({window}));
 const {panel,details}=window.GradeCertificate;
 for(let g=4;g<=12;g++){
  const n=g<6?4:6;
  for(let last=0;last<n;last++){
   const records=Array.from({length:n},()=>({completed:true}));
   const original="2025-09-06T17:30:00Z";
   records[last].completed=false;
   assert.equal(panel(g,records),"");
   records[last].completed=true;
   assert.match(details(g,records).date,/^Issued on /);
   records[last].completedAt=Date.parse(original);
   records[last].lastOpenedAt=Date.now();
   assert.equal(details(g,records).date,"Completed on 7 September 2025");
   assert.match(panel(g,records),/data-certificate/);
   assert.equal(panel(g,records.slice(1)),"");
  }
 }
});
test("retries persist across reload and finish requires the new checks in all 42 modules",async()=>{
 const key="aicj-studio-v2";
 for(const l of DATA.LESSONS){
  const {id,grade}=l,story=DATA.STUDENT_PROJECTS[id],d=story.decision;
  assert.equal(d.items.length,3);
  for(const q of d.items){assert.equal(new Set(q.options).size,3);assert.ok(q.options[q.answer]);}
  for(const round of story.rounds){
   assert.equal([...round.flow].sort().join(""),"012345678");
   assert.equal(round.flow[8],8);
   assert.equal([...round.display].sort().join(""),"0123");
  }
  const records={[id]:{knowledgePassed:true,modelSeen:true,practicePassed:true,applied:true,lastStage:4,project:{step:18,priorities:[[0,2],[2,3]]}}};
  let h=app({[key]:JSON.stringify({grade,gradeChosen:true,records})},"#/student/"+grade);
  await h.click({lesson:id});
  await h.click({action:"check-decision"});assert.match(h.html,/each question first/);
  const submit=async (list)=>{list.forEach((val,i)=>h.change({name:"decision-"+i,value:String(val)}));await h.click({action:"check-decision"});};
  const right=d.items.map(x=>x.answer);
  await submit([(right[0]+1)%3,right[1]]);
  assert.match(h.html,/name="decision-2"/);
  h=app(h.storage,"#/student/"+grade);
  await h.click({lesson:id});assert.match(h.html,/name="decision-2"/);
  await submit(right.slice(0,2));assert.match(h.html,/each question first/);
  h.change({name:"transfer-choice",value:String(DATA.V21_TRANSFER[id].options.findIndex(x=>x[1]))});
  await h.click({action:"check-transfer"});
  assert.ok(!JSON.parse(h.storage[key]).records[id].completed);
  await submit(right);assert.match(h.html,/name="transfer-choice"/);
  assert.deepEqual(JSON.parse(h.storage[key]).records[id].project,records[id].project);
 }
});
test("a saved grade shows its certificate after a reload and no award leaks to previews",async()=>{
 const key="aicj-studio-v2";
 for(let grade=6;grade<=12;grade++){
  const records=Object.fromEntries(DATA.LESSONS.filter(l=>l.grade===grade).map(l=>[l.id,{knowledgePassed:true,modelSeen:true,practicePassed:true,applied:true,completed:true,lastStage:4}]));
  const seed={[key]:JSON.stringify({grade,gradeChosen:true,records})};
  const h=app(seed,"#/student/"+grade);
  assert.match(h.html,/data-certificate/);
  assert.doesNotMatch(app(seed,"#/preview/"+grade).html,/data-certificate/);
  await h.click({lesson:Object.keys(records)[0]});
  assert.match(h.html,/Module complete/);assert.match(h.html,/Issued on /);
  assert.ok(Object.values(JSON.parse(h.storage[key]).records).every(r=>r.completed&&!r.completedAt));
 }
});

test("finishing one assignment suppresses a different, older unfinished module, including after reload",async()=>{
 const key="aicj-studio-v2",grade=6;
 const records={"6-B2":{topicIndex:1,lastOpenedAt:1},"6-A1":{knowledgePassed:true,modelSeen:true,practicePassed:true,applied:true,lastStage:4,project:{step:18,priorities:[[1,3],[2,0]]},decisionPassed:true,transferPassed:true}};
 const h=app({[key]:JSON.stringify({grade,gradeChosen:true,records})},"#/student/6/A1");
 await h.click({action:"complete-module"});
 assert.equal(h.hash,"#/student/6");
 for(const landing of [h,app(h.storage,h.hash),app(h.storage,"#/home")]){
  assert.match(landing.html,/6-A1 · What is AI/);
  assert.doesNotMatch(landing.html,/student-next-button|Continue ·|Next module|Choose a module/);
  assert.match(landing.html,/<details class="assigned-modules">/);
  assert.deepEqual(JSON.parse(landing.storage[key]).records["6-B2"],records["6-B2"]);
 }
 const shared=app(h.storage,"#/student/6/B2");
 assert.match(shared.html,/Idea 2 of 3/);
 assert.ok(JSON.parse(shared.storage[key]).records["6-A1"].completed);
});

test("a separate teacher link cannot roll back another module's progress",async()=>{
 const key="aicj-studio-v2", a=app({},"#/student/6/A1"), b=app(a.storage,"#/student/6/B3");
 await b.click({action:"concept-next"});
 a.storage[key]=b.storage[key];
 await a.click({action:"concept-next"});
 const records=JSON.parse(a.storage[key]).records;
 assert.equal(records["6-A1"].topicIndex,1);
 assert.equal(records["6-B3"]?.topicIndex,1);
});
test("an unreadable backup cannot erase valid work and a valid one keeps older activity",async()=>{
 const key="aicj-studio-v2",original={grade:6,gradeChosen:true,records:{"6-A2":{topicIndex:1},"7-A1":{topicIndex:2}}};
 const h=app({[key]:JSON.stringify(original)},"#/profile");
 const restore=async records=>{
  const data={format:"AI-CJ-local-progress",schemaVersion:3,grade:6,records,legacyDone:{"6-B1":true}};
  h.change({id:"import-progress",files:[{size:500,text:async()=>JSON.stringify(data)}],dataset:{}});
  await new Promise(resolve=>setImmediate(resolve));
  return JSON.parse(h.storage[key]);
 };
 for(const bad of [[],{"6-B2":null},{"7-A1":{}},{"6-B1":{completed:"false"}}]){
  const saved=await restore(bad);
  assert.deepEqual(saved.records,original.records);
 }
 const restored=await restore({"6-A1":{topicIndex:2}});
 assert.equal(restored.legacyDone["6-B1"],true);
 assert.equal(restored.records["7-A1"].topicIndex,2);
 assert.equal(restored.records["6-A1"].topicIndex,2);
});

test("each first check responds to the actual choice before allowing progress",async()=>{
 let count=0;
 for(const {id,grade,strand} of DATA.LESSONS){
  const k=DATA.KNOWLEDGE[id],correct=k.check[2];
  assert.equal(k.replies.length,k.check[1].length,id);
  assert.equal(new Set(k.replies).size,k.check[1].length,id);
  const h=app({},"#/student/"+grade+"/"+strand);
  await h.click({action:"concept-next"});await h.click({action:"concept-next"});
  const distractors=k.check[1].map((_,i)=>i).filter(i=>i!==correct);
  for(const i of [...distractors,correct]){
   assert.ok(k.replies[i]?.length>10&&!k.core.includes(k.replies[i]),id);
   h.change({name:"knowledge-choice",value:String(i)});
   await h.click({action:"knowledge-check"});
   const box=h.html.split('id="knowledge-feedback"')[1]?.split('</div>')[0];
   assert.ok(box?.includes(k.replies[i]),id+" choice "+i);
   const r=JSON.parse(h.storage["aicj-studio-v2"]).records[id];
   assert.equal(!!r.knowledgePassed,i===correct,id);
   assert.equal(h.html.includes('data-action="next"'),i===correct,id);
   count++;
  }
 }
 assert.equal(count,126);
});

test("educators are warned before answering if the browser cannot save",()=>{
 for(const blockedRead of [false,true]){
  const hooks={},window={addEventListener(){},scrollTo(){}};
  const document={documentElement:{dataset:{}},querySelector(){return null},addEventListener(k,f){hooks[k]=f}};
  const localStorage={getItem(){if(blockedRead)throw Error("restricted");return null},setItem(){throw Error("no space")}};
  const ctx=createContext({window,document,localStorage});
  for(const name of ["read-aloud","educator-v4-data","educators"])runInContext(read("content/"+name+".js"),ctx);
  const click=dataset=>hooks.click({preventDefault(){},target:{closest:()=>({dataset})}});
  click({educatorOpen:"c1"});
  assert.match(window.renderEducators(),/role="alert"[^>]*>This browser cannot save/);
  const learn=window.EDUCATOR_V4.courses[0].modules[0].tasks.learn;
  click({eduSingle:String(learn.options.findIndex(x=>x[1])),eduTask:"learn"});click({eduCheck:"learn"});
  assert.match(window.renderEducators(),/Understanding checked/);
  click({educatorBack:"1"});
  assert.match(window.renderEducators(),/role="alert"[^>]*>This browser cannot save/);
 }
});

test("each student case connects its reading, worked example and practice, with separate hints and explanations",async()=>{
 for(const {id,grade} of DATA.LESSONS){
  const r=DATA.STUDENT_READINGS[id],h=app({},"#/student/"+grade);
  await h.click({lesson:id});
  assert.ok(h.html.includes(DATA.STUDENT_PROJECTS[id].rounds[0].brief),id);
  for(let n=0;n<3;n++){
   if(n)await h.click({action:"concept-next"});
   assert.ok(h.html.includes(r.core[n])&&h.html.includes(r.more[n]),id+" idea "+n);
  }
  h.change({name:"knowledge-choice",value:String(r.answer)});
  await h.click({action:"knowledge-check"});await h.click({action:"next"});
  assert.ok(h.html.includes(DATA.STUDENT_CASES[id])&&h.html.includes(r.example[0]),id);
  await h.click({action:"model-reveal"});
  assert.ok(h.html.includes(r.example[1])&&h.html.includes(r.modelWhy),id);
  await h.click({action:"next"});
  assert.ok(h.html.includes(r.practiceBridge),id);
  const a=DATA.V21_APPLY[id];
  assert.ok(a.clue&&a.explanation&&a.clue!==a.explanation,id);
  for(const task of [DATA.V21_TRANSFER[id],DATA.V21_SYNTHESIS[id]].filter(Boolean)){
   assert.ok(task.hint&&task.reason&&task.hint!==task.reason,id);
  }
 }
});
test("the garden camera explains why the timer and the animal guess belong together",()=>{
 const r=DATA.STUDENT_READINGS["6-A1"],p=DATA.STUDENT_PROJECTS["6-A1"];
 assert.match(p.rounds[0].brief,/camera.*tail.*leopard/);
 assert.match(r.core[0],/camera.*timer.*ten seconds.*leopard/);
 assert.match(r.core[1],/animal photos.*tail/);
 assert.match(DATA.STUDENT_CASES["6-A1"],/close-up/);
 assert.match(r.example[1],/whole photo/);
});

test("visible check-in letters vary without changing earlier snapshots",async()=>{
 const ctx=createContext({});
 content(ctx);
 const legacy=runInContext("ORIGINAL_CHECK_INS",ctx);
 for(let grade=6;grade<=12;grade++){
  const questions=DATA.DIAGNOSTICS[grade],positions=[0,0,0];
  const answers=Array.from(legacy[grade],item=>item[3]);
  const key="aicj-studio-v2";
  const old={grade,gradeChosen:true,records:{},diagnostics:{[grade]:{answers,completed:true}}};
  const h=app({[key]:JSON.stringify(old)},"#/grade/"+grade+"/snapshot");
  for(const q of legacy[grade])assert.ok(h.html.includes(q[2][q[3]]),q[0]);
  await h.click({action:"retake"});
  for(const [i,q] of questions.entries()){
   const order=Array.from(h.html.matchAll(/name="diagnostic-choice" value="(\d)"/g),m=>Number(m[1]));
   assert.deepEqual([...order].sort(),[0,1,2]);
   positions[order.indexOf(q[3])]++;
   assert.equal(q[3],answers[i]);
   h.change({name:"diagnostic-choice",value:String(q[3])});
   await h.click({action:"diag-next"});
  }
  assert.deepEqual(positions,[2,2,2]);
  const saved=JSON.parse(h.storage[key]).diagnostics[grade];
  assert.equal(saved.edition,2);
  assert.deepEqual(saved.answers,answers);
  for(const q of questions)assert.ok(h.html.includes(q[2][q[3]]),q[0]);
 }
});

test("examples, sequence starts and choice lengths do not signal a standard solution",()=>{
 const starts=new Set();
 for(const task of Object.values(DATA.V21_APPLY).filter(t=>t.kind==="sequence")){
  assert.deepEqual([...task.start].sort(),[0,1,2,3]);
  assert.notEqual(task.start.join(""),"0123");
  assert.ok(!starts.has(task.start.join("")));
  starts.add(task.start.join(""));
 }
 assert.equal(starts.size,11);
 const pairs=Object.values(DATA.STUDENT_READINGS).map(r=>r.example);
 const second=pairs.filter(([a,b])=>b.length>a.length).length;
 assert.ok(second>=14&&second<=28);
 const ctx=createContext({window:{}});
 runInContext(read("content/educator-v4-data.js"),ctx);
 const staff=Array.from(ctx.window.EDUCATOR_V4.courses).flatMap(c=>Array.from(c.modules))
  .flatMap(m=>Object.values(m.tasks).flat()).filter(t=>t.kind==="single")
  .map(t=>[t.options.map(o=>o[0]),t.options.findIndex(o=>o[1])]);
 const quiz=Object.values(DATA.DIAGNOSTICS).flat().map(q=>[q[2],q[3]]);
 for(const group of [staff,quiz]){
  for(const fn of [Math.max,Math.min]){
   const hits=group.filter(([choices,key])=>{
    const sizes=choices.map(s=>s.trim().length);
    return sizes.indexOf(fn(...sizes))===key;
   });
   assert.ok(hits.length<=group.length*0.45,"Review the lengths of the correct and alternative answers");
  }
 }
});

test("Effectiveness Matrix is a public reference with all seven conditions and matching missing-condition outcomes",async()=>{
 const h=app({},"#/effectiveness-matrix");
 assert.match(h.html,/<h1[^>]*>AI Effectiveness Matrix<\/h1>/);
 assert.match(h.html,/data-action="effectiveness-matrix" aria-current="page">Effectiveness Matrix/);
 const mapping=[
  ["purpose","My goal","Wasted effort"],["delegation","My role","Overreliance"],
  ["context","Key details","Faulty assumptions"],["direction","My instructions","Misalignment"],
  ["tool-fit","Choosing a tool","Unreliable results"],["evaluation","Checking the answer","False confidence"],
  ["ownership","My responsibility","Lack of accountability"]
 ];
 assert.equal((h.html.match(/class="matrix-condition"/g)||[]).length,7);
 assert.equal((h.html.match(/class="matrix-risk"/g)||[]).length,7);
 assert.equal((h.html.match(/class="matrix-subtitle"/g)||[]).length,7);
 assert.match(h.html,/data-action="matrix-all" aria-controls="matrix-rows">Expand all/);
 for(const [id,subtitle,outcome] of mapping){
  const card=h.html.split('id="matrix-'+id+'"')[1].split('</section>')[0];
  const reading=card.split('id="matrix-'+id+'-reading">')[1];
  assert.ok(reading.includes('<strong>'+outcome+'.</strong>'),id);
  assert.match(reading,/<p class="matrix-question">[^<]+<\/p><p>[^<]+<\/p><p>[^<]+<\/p>/);
  assert.match(reading,/If this condition is missing/);
  assert.ok(card.includes('aria-controls="matrix-'+id+'-reading"'));
  assert.ok(card.includes('class="matrix-subtitle">'+subtitle+'</span>'));
  assert.ok(card.includes('aria-expanded="false" aria-controls="matrix-'+id+'-panel"'));
  assert.ok(card.includes('id="matrix-'+id+'-panel" hidden'));
  assert.ok(card.includes('data-action="matrix-fold"'));
 }
 assert.match(h.html,/Informed action/);assert.match(h.html,/Deeper learning/);
 assert.equal((h.html.match(/<main /g)||[]).length,1);
 assert.equal((h.html.match(/<h1 /g)||[]).length,1);
 assert.doesNotMatch(h.html,/student-preview-picker|effectiveness-matrix\/student/);
 const ids=Array.from(h.html.matchAll(/ id="([^"]+)"/g),m=>m[1]);
 assert.equal(ids.length,new Set(ids).size);
 for(const [,id] of h.html.matchAll(/(?:aria-controls|aria-labelledby|data-matrix-target)="([^"]+)"/g)){
  assert.ok(ids.includes(id),"Missing matrix target "+id);
 }
 assert.equal((h.html.match(/data-action="matrix-listen"/g)||[]).length,11);
 assert.doesNotMatch(h.html,/example|matrix-story|matrix-sides|playground|East Gate|Friday|°C|matrix-teacher|matrix-student-item/i);
 assert.match(h.html,/Is this information mine to share\?/);
 assert.match(h.html,/Am I allowed to use AI for this task\?/);
 assert.match(h.html,/CC BY-NC-SA 4\.0/);
 assert.match(h.html,/Lippitt–Knoster Model/);
 assert.doesNotMatch(h.html,/Tim Evans|Developed by/);
 assert.doesNotMatch(h.html,/data-edu-check|data-edu-finish|data-action="check"|<input|<textarea/);
 assert.equal((h.html.match(/src="\.\/assets\/matrix\//g)||[]).length,1);
 assert.ok(h.html.includes('</header><div class="matrix-tools">'));
 assert.ok(h.html.indexOf('class="matrix-end"')>h.html.indexOf('id="matrix-conditions"'));
 assert.ok(h.html.indexOf('class="mx-poster"')>h.html.indexOf('class="matrix-end"'));
 assert.ok(h.html.includes('</figure><footer class="matrix-credit">'));
 assert.ok(h.html.includes('src="./assets/matrix/effectiveness-matrix.webp"'));
 assert.ok(h.html.includes('data-mx-return hidden'));
 for(const asset of ["effectiveness-matrix.webp","effectiveness-matrix-student.webp","AI-Effectiveness-Matrix.pdf"]){
  assert.ok(h.html.includes('href="./assets/matrix/'+asset+'"'));

  assert.ok(readFileSync(join(root,"assets/matrix",asset)).length>1000);
 }
 await h.click({action:"curriculum"});
 assert.equal(h.hash,"#/curriculum");
 await h.click({action:"effectiveness-matrix"});
 assert.equal(h.hash,"#/effectiveness-matrix");
 assert.match(h.html,/The seven conditions explained/);
 h.back("#/educators");assert.match(h.html,/Educator Course/);
 h.back("#/effectiveness-matrix");assert.match(h.html,/The seven conditions explained/);
 const g=app();await g.click({action:"pick-grade",pick:"8"});
 const progress=g.storage["aicj-studio-v2"];
 await g.click({action:"effectiveness-matrix"});
 assert.match(g.html,/The seven conditions explained/);
 assert.equal(g.storage["aicj-studio-v2"],progress);
});

test("Every full and compact Matrix cell links its condition to the correct outcome",()=>{
 const source=read("content/effectiveness-matrix.js");
 const window={};
 const ctx=createContext({window});
 runInContext(source.replace("window.mountEffectivenessMatrix=", "window.inspectCell=explain; window.inspectRow=compactRow; window.mountEffectivenessMatrix="),ctx);
 const html=window.renderEffectivenessMatrix();
 const table=html.split('<table role="grid"')[1].split("</table>")[0];
 const names=["Purpose","Delegation","Context","Direction","Tool fit","Evaluation","Ownership"];
 const risks=["Informed action","Wasted effort","Overreliance","Faulty assumptions","Misalignment","Unreliable results","False confidence","Lack of accountability"];
 assert.equal((table.match(/tabindex="-1"/g)||[]).length,71);
 assert.equal((table.match(/data-mx-row=/g)||[]).length,72);
 assert.equal((table.match(/class="mx-tile mx-missing"/g)||[]).length,7);
 for(let r=-1;r<8;r++){
  const compact=r>=0?window.inspectRow(r):"";
  if(r>=0)assert.equal((compact.match(/data-mx-col=/g)||[]).length,8);
  for(let k=0;k<8;k++){
   const mark='data-mx-row="'+r+'" data-mx-col="'+k+'"';
   const cell=table.split(mark)[1].split('</button>')[0];
   const info=window.inspectCell(r,k);
   assert.equal(info.title,names[k]||(r<0?"Possible outcome":risks[r]));
   assert.ok(info.copy.length>55&&!info.copy.includes("undefined"));
   if(r<0)continue;
   assert.equal(info.state,r===0?"All seven in place":names[r-1]+" missing");
   assert.ok((info.title+info.copy).includes(risks[r]));
   const small=compact.split(mark)[1].split("</button>")[0];
   const plan=r===0&&k<7;
   if(plan){
    assert.ok(small.includes('class="mx-plan"'));
    assert.ok(small.includes(names[k])&&small.includes("?"));
    assert.ok(html.includes('value="risk-'+(k+1)+'">'+risks[k+1]));
   }
   for(const fragment of plan?[cell]:[cell,small]){
    assert.ok(fragment.includes(risks[r]));
    if(k!==7)assert.ok(fragment.includes(k+1===r?"mx-missing":"mx-present"));
   }
  }
 }
});

test("Matrix rows open independently, stop hidden audio and support reading all seven",()=>{
 const all={textContent:"Expand all",closest:q=>q===".matrix-index"?guide:null};
 let focused,stops=0;
 const rows=Array.from({length:7},(_,id)=>({
  expanded:"false",panel:{hidden:true,stop:{hidden:true},querySelector(){return this.stop}},
  getAttribute(k){return k==="aria-controls"?id:this.expanded},
  setAttribute(k,value){assert.equal(k,"aria-expanded");this.expanded=value},
  closest(q){return q===".matrix-index"?guide:{querySelector:()=>this}},
  focus(){focused=this},getBoundingClientRect(){return {top:100,bottom:180}}
 }));
 const guide={querySelector:()=>all,querySelectorAll:()=>rows};
 const window={innerHeight:800};
 const ctx=createContext({window,document:{getElementById:id=>rows[id].panel},stopLearningVoice(){stops++}});
 runInContext(read("content/effectiveness-matrix.js"),ctx);
 const toggle=window.toggleMatrixCondition;
 for(const row of rows){
  toggle(row);assert.equal(row.expanded,"true");assert.equal(row.panel.hidden,false);assert.equal(focused,row);
 }
 assert.equal(all.textContent,"Collapse all");
 rows[2].panel.stop.hidden=false;
 toggle({closest:q=>rows[2].closest(q)});
 assert.equal(stops,1);assert.equal(focused,rows[2]);assert.equal(rows[2].panel.hidden,true);
 assert.equal(rows.filter(r=>!r.panel.hidden).length,6);
 assert.equal(all.textContent,"Expand all");
 toggle(all);assert.ok(rows.every(r=>!r.panel.hidden));
 toggle(all);assert.ok(rows.every(r=>r.panel.hidden&&r.expanded==="false"));
 assert.equal(all.textContent,"Expand all");
});

test("the shared guide reads only the selected passage and stops when switching sections",()=>{
 const makeGroup=()=>{
  const status={isConnected:true,textContent:""},stop={hidden:true};
  return {status,stop,querySelector:s=>s==="[data-voice-stop]"?stop:status};
 };
 const first=makeGroup(),second=makeGroup(),lesson=makeGroup(),spoken=[];
 const speech={getVoices:()=>[{lang:"en",localService:false}],speak:part=>spoken.push(part),cancel(){}};
 const window={addEventListener(){},speechSynthesis:speech,SpeechSynthesisUtterance:class{constructor(text){this.text=text}}};
 const document={getElementById:()=>lesson.status,querySelector:()=>lesson.stop};
 const ctx=createContext({window,document});
 runInContext(read("content/read-aloud.js"),ctx);
 ctx.readLearningStep({innerText:"Test"},first);
 assert.match(first.status.textContent,/No English voice/);
 assert.equal(spoken.length,0);
 speech.getVoices=()=>[{lang:"en-GB",localService:true}];
 ctx.readLearningStep({innerText:"One. Extra."},first);
 assert.equal(first.stop.hidden,false);
 ctx.readLearningStep({innerText:"Two."},second);
 assert.equal(first.stop.hidden,true);assert.equal(first.status.textContent,"");
 assert.equal(second.stop.hidden,false);
 spoken[0].onend();
 assert.deepEqual(spoken.map(s=>s.text),["One.","Two."]);
 ctx.stopLearningVoice();
 assert.equal(second.stop.hidden,true);assert.equal(second.status.textContent,"");
 ctx.readLearningStep({innerText:"Lesson."});
 assert.equal(lesson.stop.hidden,false);spoken.at(-1).onend();
 assert.equal(lesson.stop.hidden,true);
});
