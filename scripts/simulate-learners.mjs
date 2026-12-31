// Offline release check. Ten scripted behaviours per grade, with rotated module order.
// Profiles 1–9 use known answers outside the behaviour under test. Profile 10
// tries combinations. No school data, browser profile or web requests are used.
// Run with node scripts/simulate-learners.mjs from the project root.
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {join} from "node:path";
import {runInContext,createContext} from "node:vm";
const root=join(import.meta.dirname,"..");
const read=p=>readFileSync(join(root,p),"utf8");
const contentFiles=["curriculum.js","learning-data.js",...[6,7,8,9,10].map(x=>"content/grade"+x+".js"),"content/learning-scaffolds.js","content/investigations.js","content/labs.js","content/performance.js","content/senior-curriculum.js","content/senior-projects.js","content/senior-labs.js","content/representation-lab.js","content/progression.js","content/student-readings.js","content/student-projects.js","content/v21-interactions.js","content/read-aloud.js","content/elementary-data.js","content/public-curriculum.js"];
function content(context){for(const f of contentFiles)runInContext(read(f),context,{filename:f});return runInContext("({ELEMENTARY_MODULES,STUDENT_PROJECTS,LESSONS,GRADES,STRANDS,TRACKS,LESSON_BY_ID,ACTIVITIES,DIAGNOSTICS,KNOWLEDGE,LEARNING_SCAFFOLDS,LEARNING_LABS,V21_APPLY,V21_TRANSFER,V21_SYNTHESIS,V21_GRADE_DEMAND})",context)}
const DATA=content(createContext({}));
let verified=0;
function checkTools(html){
 if(!/class="(lesson-panel|lesson-shell)"/.test(html))return;
 assert.equal(html.split('class="reading-tools ').length,2);
 for(let v of ['Text size','>Listen<','data-voice-stop hidden','<summary>Key words</summary>','id="voice-status"','class="module-id">'+id+'<','aria-label="Lesson stages"'])assert.ok(html.includes(v),id+" "+v);
 verified++;
}
function app(seed={},hash=""){
 const hooks={},el={innerHTML:""},store={...seed},location={hash},listeners={};
 const focusable={focus(){},tabIndex:0};
 const document={documentElement:{dataset:{}},title:"",querySelector(q){if(q==="#app")return el;if(q==="#guest-name"||q==="#profile-name")return {value:"Learner"};if(q==="#main-content"||q.includes("feedback")||q.endsWith(":checked")||q.startsWith("[data-"))return focusable;return null},addEventListener(k,fn){hooks[k]=fn},body:{appendChild(){}},createElement(){return {click(){},remove(){}}}};
 const window={location,history:{pushState(a,b,p){location.hash=p},replaceState(a,b,p){location.hash=p}},addEventListener(k,fn){listeners[k]=fn},scrollTo(){},renderEducators(){return '<main id="main-content"><h1 id="main-title">My Learning</h1></main>'},educatorOpenOverview(){},renderTeacherGuides(){return '<main id="main-content"><h1 id="main-title">Teaching Guides</h1></main>'},teacherGuidesReset(){}};
 const localStorage={getItem:k=>store[k]??null,setItem(k,v){store[k]=v},removeItem:k=>delete store[k]};
 const navigator={clipboard:{writeText:async()=>{}}};const URL={createObjectURL(){return "blob:test"},revokeObjectURL(){}};
 const ctx=createContext({window,document,localStorage,Date,console,Blob,URL,navigator,setTimeout:(fn)=>fn()});content(ctx);runInContext(read("content/certificate.js"),ctx);runInContext(read("content/student-mode.js"),ctx,{filename:"content/student-mode.js"});runInContext(read("app.js"),ctx,{filename:"app.js"});
 return {get html(){return el.innerHTML},get hash(){return location.hash},get storage(){return store},click:async ds=>{await hooks.click({target:{dataset:ds,tagName:"BUTTON",closest(){return this}}});checkTools(el.innerHTML)},change:t=>{hooks.change({target:t});checkTools(el.innerHTML)},back:hash=>{location.hash=hash;listeners.popstate?.()}};
}
function caseSelection(round,p,part=0){
 if(p<4){
  const i=round.claims[p];return [part?round.edits.indexOf(i):i,round.notes[i].verdict];
 }
 if(p<8){
  const i=round.edits[p-4];return [round.notes[i].pick,round.reasons[i].indexOf(i)];
 }
 return [0,3,round.claims.findIndex(i=>round.notes[i].verdict===2)];
}
const key="aicj-studio-v2", runs=[], longest=[], pauses=[],checks=[];
const elementarySource=read('elementary-app.js').replace(/^import .*?;/gm,'');
const gradeOf=id=>Number(id.split('-')[0]);
const labels=['','Quick first pass','Planning pace','Careful first pass','Reread the evidence','Missing or false?','Ask for help','Stop and return','Choose the longest','Skip the reflection','Trial and error'];
const list=(n)=>Array.from({length:n},(_,i)=>i);
const perms=a=>a.length?a.flatMap((x,i)=>perms(a.filter((y,j)=>i!==j)).map(b=>[x,...b])):[[]];
const combine=sizes=>sizes.reduce((a,n)=>a.flatMap(x=>list(n).map(i=>x.concat(i))),[[]]);
let profile, grade, h, U, item, save, seen, id, blind, closed;
const logRun=(name,title)=>{
 id=name;blind=profile===10;closed=false;
 item={grade,id,title,pid:'G'+grade+'-'+String(profile).padStart(2,'0'),profile,pattern:labels[profile],done:false,events:0,submits:0,miss:0,caseMiss:0,casePass:0,reloads:0,extraWords:0,help:0,actions:0,lengthRight:0,lengthTries:0,priority:[]};
};
const words=t=>(t.match(/[\p{Letter}\d]+(?:[’'-][\p{Letter}\d]+)*/gu)||[]).length;
const named=(strings,actual,tag)=>{
 const len=strings.map(s=>s.trim().length),max=Math.max(...len),i=len.indexOf(max),tie=len.filter(l=>l===max).length>1;
 longest.push({grade,id,tag,cnt:strings.length,actual,i,tie,hit:i===actual,strings});
 item.lengthTries++;item.lengthRight+=+(i===actual);
 return i;
};
function checked(ok,area){
 item.submits++;
 if(!ok){item.miss++;if(area==='case')item.caseMiss++;}
 else if(area==='case')item.casePass++;
}
async function tap(op,data={}){
 const ds=op==='lesson'?{lesson:id}:{action:op,...data};
 const can=op==='lesson'?h.html.includes('data-lesson="'+id+'"'):h.html.includes('data-action="'+op+'"');
 assert.ok(can,id+' missing '+op+' '+profile+' '+h.html.slice(-320));
 const buttons=h.html.match(/<button\b[^>]*>/g);
 const attrs=Object.entries(ds).map(([k,v])=>'data-'+k+'="'+v+'"');
 assert.ok(buttons.some(b=>attrs.every(a=>b.includes(a))&&!/\sdisabled\b/.test(b)),id+" "+attrs+" missing or disabled");
 item.events++;await h.click(ds);
}
function choose(name,n){
 assert.ok(h.html.includes('name="'+name+'" value="'+n+'"'),id+' '+name+' '+n);
 item.events++;h.change({name,value:String(n)});
}
const r=()=>JSON.parse(h.storage[key]).records[id];
const go=async()=>{await tap('lesson')};
function reloadSec(where){const a=r();save=h.storage;h=app(save,"#/student/"+grade);item.reloads++;pauses.push({id,where,grade,step:a.project?.step||0});}
const chooseLongest=(options,correct,tag)=>profile===8?named(options,correct,tag):correct;
async function ordinary(tag,name,btn,strings,correct,success){
 const trial=blind?list(strings.length):[chooseLongest(strings,correct,tag),correct];
 for(const n of trial){
  choose(name,n);await tap(btn);
  const ok=success();checked(ok,tag);
  if(ok)return;
 }
 throw new Error(id+' failed '+tag);
}
async function quiz(phase,a){
 const practice=phase==='practice',btn=practice?'check':'check-application',act=practice?'move':'apply-move';
 const correctVal=()=>practice?r().practicePassed:r().applied;
 let options=[],prev=[],solution=[],kind=a.kind;
 const scalar=!['sort','multi','sequence'].includes(kind);
 if(scalar){
  const name=practice?'activity-choice':'apply-choice';
  const ok=blind?null:practice?a.correct:a.options.findIndex(o=>o[1]===1);
  options=blind?list(a.options.length):[(practice&&profile===6)?(ok+1)%a.options.length:chooseLongest(a.options.map(o=>o[0]),ok,phase),ok];
 }else if(kind==='sort'){
  solution=blind?[]:a.items.map(z=>z[1]);
  options=blind?combine(a.items.map(_=>a.categories.length)):[solution];
  if(practice&&profile===6)options.unshift([(solution[0]+1)%a.categories.length,...solution.slice(1)]);
 }else if(kind==='multi'){
  solution=blind?[]:a.options.map(o=>+!!o[1]);
  options=blind?combine(a.options.map(_=>2)).slice(1):[solution];
  prev=Array(a.options.length).fill(0);
 }else{
  const n=a.steps.length;
  // The blind run manipulates positions in the displayed list, ignoring the labels and correct order.
  prev=blind?list(n):practice?[...a.start]:[1,3,0,2];
  options=blind?perms(list(n)):[list(n)];
  if(practice&&profile===6)options.unshift([1,0,...list(n).slice(2)]);
 }
 for(const z of options){
  if(scalar)choose(practice?'activity-choice':'apply-choice',z);
  else if(kind==='sequence'){
   for(let i=0; i<z.length;i++){
    let j=prev.indexOf(z[i]);while(j>i){
     await tap(act,{index:String(j),dir:"-1"});[prev[j-1],prev[j]]=[prev[j],prev[j-1]];j--;
    }
   }
  }else{
   for(const [i,value] of z.entries()){
    if(prev[i]===value)continue;
    const field=kind==='multi'?'applyMulti':practice?'sort':'applySort';
    item.events++;h.change({dataset:{[field]:String(i)},value:String(value),checked:!!value});
   }
   prev=z.slice();
  }
  await tap(btn);
  const passed=correctVal();checked(passed,phase);
  if(passed)return;
  if(practice&&profile===6){
   await tap('coach-route',{route:'support'});assert.match(h.html,/id="coach-panel"/);item.help++;
   await tap("coach-revisit");assert.match(h.html,/Stage 2 of 5/);await tap("next");
  }
 }
 throw Error(id+' exhausted '+phase+' '+a.kind);
}
async function cases(part){
 const round=DATA.STUDENT_PROJECTS[id].rounds[part];
 for(let z0=0;z0<9;z0++){
  const step=part*9+z0,p=round.flow[z0];
  assert.ok(h.html.includes('data-step="'+step+'"'),id+' missing step '+step+' '+profile);
  // The trial-and-error path only needs the number of visible choices per group.
  const sizes=['a','b','c'].map(k=>h.html.split('name="case-'+k+'"').length-1).filter(x=>x>0);
  let tries;
  if(blind)tries=combine(sizes);
  else{
   const goal=caseSelection(round,p,part);
   if(p===8){goal[0]=(grade+profile+part)%4;goal[1]=(goal[0]+(profile%3)+1)%4;}
   tries=[goal];
   if(p<4&&profile===5)tries.unshift([goal[0],(goal[1]+1)%3],[goal[0],(goal[1]+2)%3]);
   if(p>=4&&p<=7&&profile===8){
    const n=round.notes[round.edits[p-4]];
    tries.unshift([named(n.options,goal[0],'case action'),goal[1]]);
   }
   if(p<4&&profile===4)item.extraWords+=words(round.notes[round.claims[p]].text);
  }
  let prev=[],passed=false;
  for(const z of tries){
   for(const [idx,n] of z.entries())if(prev[idx]!==n){choose('case-'+'abc'[idx],n);item.actions++;}
   prev=z.slice();
   await tap("case-check",{step:String(step)});
   passed=!h.html.includes('data-step="'+step+'"');
   checked(passed,'case');
   if(passed)break;
   assert.ok(h.html.includes('case-retry'));
   if(profile===5 && p<4){
    assert.ok(h.html.includes('The note doesn’t say enough'));
    assert.equal(r().project?.step||0,step);
    checks.push([id,step,z]);
   }
  }
  assert.ok(passed&&r().project.step===step+1,id+' '+step+' did not advance');
  if(profile===7&&[3,12].includes(step)){
   reloadSec('confirmed '+(step+1));await go();
   assert.ok(h.html.includes('data-step="'+(step+1)+'"'));
  }
 }
 assert.ok(r().project.priorities[part].length===2);
}
async function secondary(l){
 logRun(l.id,l.title);
 await go();
 const k=DATA.KNOWLEDGE[id];
 for(let i=0;i<2;i++)await tap('concept-next');
 await ordinary('learn','knowledge-choice','knowledge-check',k.check[1],blind?null:k.check[2],()=>r().knowledgePassed);
 await tap('next');await tap('model-reveal');await tap('next');
 if(DATA.LEARNING_LABS[id]){
   for(const mode of DATA.LEARNING_LABS[id].modes.slice(0,2))await tap('lab-mode',{mode:mode[0]});
 }
 await quiz('practice',DATA.ACTIVITIES[id]);await tap("next");
 await cases(0);await quiz("apply",DATA.V21_APPLY[id]);await tap("go-transfer");await cases(1);
 assert.ok(h.html.includes('name="decision-0"'),id);
 const ds=DATA.STUDENT_PROJECTS[id].decision;
 const submit=async answers=>{
  answers.forEach((val,k)=>choose('decision-'+k,val));
  await tap("check-decision");
  const ok=h.html.includes('name="transfer-choice"');checked(ok,'decision');return ok;
 };
 if(blind){
  if(!await submit([0,0])){
    assert.ok(h.html.includes('name="decision-2"'));
    for(const z of combine([3,3,3]))if(await submit(z))break;
  }
 }else{
  const correct=ds.items.map(q=>q.answer);
  if(profile===6){
    assert.ok(!await submit([(correct[0]+1)%3,correct[1]]));
    assert.ok(h.html.includes('name="decision-2"'));
  }
  await submit(correct.slice(0,profile===6?3:2));
 }
 assert.ok(r().decisionPassed&&h.html.includes('name="transfer-choice"'));
 const t=DATA.V21_TRANSFER[id],syn=DATA.V21_SYNTHESIS[id];
 await ordinary('transfer','transfer-choice','check-transfer',t.options.map(o=>o[0]),blind?null:t.options.findIndex(o=>o[1]),()=>h.html.includes('name="synthesis-choice"')||h.html.includes('data-action="complete-module"'));
 if(syn)await ordinary('synthesis','synthesis-choice','check-synthesis',syn.options.map(o=>o[0]),blind?null:syn.options.findIndex(o=>o[1]),()=>h.html.includes('data-action="complete-module"'));
 assert.ok(!r().completed&&!r().completedAt&&r().transferPassed);
 assert.ok(!h.html.includes("data-certificate"));
 if(profile===7){reloadSec('before confirmation');await go();}
 await tap("complete-module");
 assert.equal(h.hash,"#/student/"+grade);
 checkHome(h.html,lessonNumber===6);
 item.done=r().completed===true;item.recordedAttempts=r().attempts;item.reflected=r().reflected;item.priority=r().project.priorities;
 assert.ok(item.done&&item.casePass===18);
 assert.equal(r().reflected,false); assert.ok(r().transferPassed);
 runs.push(item);
}
function checkHome(html,final){
 assert.match(html,/>My Learning<\/h1>/);
 assert.ok(html.includes(id+" · "),id);
 assert.match(html,/Module complete/);
 assert.doesNotMatch(html,/next-panel|student-next-button|Next module|lesson-panel|lesson-shell/);
 assert.equal(html.includes("Wait for your teacher"),!final);
 assert.equal(html.includes('<details class="assigned-modules">'),!final);
 assert.equal(html.includes("data-certificate"),final);
}
function boot(store){
 const hooks={},el={innerHTML:'',querySelector:()=>null,addEventListener(k,fn){hooks[k]=fn}};
 const ctx=createContext({window:{scrollTo(){},addEventListener(){}},URLSearchParams,location:{search:'?grade='+grade},document:{getElementById:()=>el},localStorage:{getItem:k=>store[k],setItem:(k,v)=>store[k]=v},stopLearningVoice(){},MODULES:DATA.ELEMENTARY_MODULES});
 runInContext(read("content/read-aloud.js"),ctx);runInContext(read("content/certificate.js"),ctx);runInContext(read("content/student-mode.js"),ctx);runInContext(elementarySource,ctx);
 return {tap:d=>{item.events++;hooks.click({target:{closest:()=>({dataset:d})}});checkTools(el.innerHTML)},get html(){return el.innerHTML}};
}
function primary(m){
 logRun(grade+"-"+m.code,m.title);
 const get=()=>JSON.parse(save["aicj-elementary-v1-grade-"+grade])[m.code];
 U.tap({open:m.code});U.tap({next:1});
 for(let i=0;i<m.lab.items.length;i++)U.tap({lab:i});
 U.tap({next:1});U.tap({next:1});
 for(const [i,q] of m.questions.entries()){
  const choices=blind?list(q[1].length):[((profile===5&&i===0)||profile===6)?(q[2]+1)%3:chooseLongest(q[1],q[2],'early'),q[2]];
  if(profile===4)item.extraWords+=words(q[0])+words(q[1].join(' '));
  for(const n of choices){
   U.tap({choice:n});U.tap({check:1});
   const ok=U.html.includes('data-next');checked(ok,'early');
   if(ok)break;
   if(profile===6)item.help++;
  }
  assert.ok(get().passed[i]);U.tap({next:1});
  if(profile===7&&i===0){
   U=boot(save);U.tap({open:m.code});assert.ok(U.html.includes("Question 2 of 3"));item.reloads++;
   pauses.push({id,grade,where:'after Q1'});
  }
 }
 assert.ok(!get().completed&&!get().completedAt);
 assert.ok(!U.html.includes("data-certificate"));
 if(profile===7){
  U=boot(save);U.tap({open:m.code});item.reloads++;
  pauses.push({id,grade,where:"before confirmation"});
 }
 assert.ok(U.html.includes('data-complete>Complete module'));
 U.tap({complete:1});
 assert.ok(get().completed&&get().completedAt);
 checkHome(U.html,lessonNumber===4);
 item.done=true;runs.push(item);
}
let lessonNumber=0;
function reorder(arr){
 const offset=profile%arr.length;
 return [...arr.slice(offset),...arr.slice(0,offset)];
}
for(grade=4;grade<=12;grade++){
 const lessons=DATA.LESSONS.filter(l=>l.grade===grade).sort((x,y)=>x.id.localeCompare(y.id));
 for(profile=1;profile<=10;profile++){
  save={};lessonNumber=0;
  if(grade<6){U=boot(save);for(const m of reorder(DATA.ELEMENTARY_MODULES.filter(m=>m.grade===grade))){lessonNumber++;primary(m)}}
  else{
    h=app({},'#/student/'+grade);
    for(const l of reorder(lessons)){lessonNumber++;await secondary(l)}
    assert.equal(Object.keys(JSON.parse(h.storage[key]).records).length,6);
  }
 }
 console.log('Grade',grade,'verified. Total runs',runs.length);
}

assert.equal(checks.length,672);assert.equal(runs.length,500);assert.equal(pauses.length,142);
const atFinish=pauses.filter(p=>p.where==="before confirmation");
assert.equal(atFinish.length,50);
assert.equal(new Set(atFinish.map(p=>p.id)).size,50);
console.log(checks.length,'wrong verdicts rejected,',pauses.length,'resumes,',runs.length,'runs passed');

console.log("Verified after",verified,"lesson interactions");

assert.equal(new Set(runs.map(x=>x.pid)).size,90);
const finals=new Set();
for(const x of runs){
 assert.ok(x.done);
}
for(const profile of new Set(runs.map(x=>x.pid))){
 const course=runs.filter(x=>x.pid===profile);
 assert.equal(new Set(course.map(x=>x.id)).size,course[0].grade<6?4:6);
 finals.add(course.at(-1).id);
}
assert.equal(finals.size,50);
console.log("Each of the 50 modules was the final module in at least one grade journey.");
