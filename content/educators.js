/* AI Capacity × Judgement — educator pathway V4.
 * 2h total: 4 Capacity + 4 Judgement modules, each 15 min.
 * Five instructional stages, five selected-response tasks per module; no writing.
 * Public preview progress is local to this browser, not a competence credential.
 */
(function(){
"use strict";
const DATA=window.EDUCATOR_V4;
if(!DATA){window.renderEducators=()=>'<main id="main-content"><h1 id="main-title">Educator Course</h1><p>Educator course data is unavailable. Please reload the page.</p></main>';return;}
const COURSES=DATA.courses,STAGES=DATA.stages,LABELS=DATA.stageLabels;
const KEY="aicj-educator-progress-v41";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let progress={},saveFailed=false;try{const p=JSON.parse(localStorage.getItem(KEY)||"{}");progress=p&&typeof p==="object"&&!Array.isArray(p)?p:{}}catch(_){progress={};saveFailed=true}
let selected=null,receipt=null;
const plan={learn:"learn",model:"look",practise:"practice",apply:"apply",transfer:"followup"};
const keys=["learn","look","p0","p1","apply","followup"];
const original=["learn","model","p0","p1","apply","followup","transfer"];
function save(openId){
 if(openId)selected=openId;
 try{
  const stored=JSON.parse(localStorage.getItem(KEY)||"{}");
  if(!stored||Array.isArray(stored)||typeof stored!=="object")throw Error("Invalid progress");
  for(const course of COURSES)for(const m of course.modules){
   const other=stored[m.id];
   if(!other||typeof other!=="object")continue;
   if(m.id!==selected||openId){if(!saveFailed)progress[m.id]=other;continue}
   // Another tab may have finished a check while this page was open.
   const local=record(m.id);
   for(const key of keys){
    if(other.tasks?.[key]?.passed&&!local.tasks[key]?.passed)local.tasks[key]=other.tasks[key];
   }
   if(other.confirmed){local.confirmed=true;local.completedAt=other.completedAt}
  }
  if(selected){
   record(selected);
   localStorage.setItem(KEY,JSON.stringify({...stored,...progress}));
   saveFailed=false;
  }
 }catch(_){saveFailed=true}
}
function moduleData(id){for(const course of COURSES)for(let i=0;i<course.modules.length;i++)if(course.modules[i].id===id)return {course,module:course.modules[i],index:i};return null}
function record(id){
 if(!progress[id]||typeof progress[id]!=="object")progress[id]={stage:0,tasks:{},edition:2};
 const r=progress[id];
 if(!r.tasks||typeof r.tasks!=="object")r.tasks={};
 if(r.edition!==2){
  // Existing V4.1 learners keep every stage already passed and every completed module.
  if(r.tasks.model?.passed===true)r.tasks.look={passed:true,carried:true};
  r.confirmed=original.every(key=>r.tasks[key]?.passed===true);
  r.edition=2;
 }
 // Keep prior credit without displaying a selection made for a different question.
 if(r.lookRevision!==1){
  if(r.tasks.look?.passed)r.tasks.look={passed:true,carried:true};
  else delete r.tasks.look;
  r.lookRevision=1;
 }
 // The follow-up used to share a stage with the application.
 if(r.shortCourse!==true){
  r.shortCourse=true;
  const m=moduleData(id).module;
  const first=STAGES.findIndex(stage=>!stageDone(m,r,stage));
  r.stage=first===-1?4:first;
 }
 return r;
}
function stageTasks(m,stage){
 const key=stage==="practise"?m.practiceKey:plan[stage];
 const task=m.tasks[key];
 return [{key,task:key==="apply"?{...task,prompt:m.applications[role]}:task}];
}
function startOrder(task){return task.start.slice()}
function taskRecord(r,key,task){let v=r.tasks[key];if(!v||typeof v!=="object")v=r.tasks[key]={single:null,multi:{},classify:{},order:[],passed:false,attempts:0,feedback:null};if(!v.multi||typeof v.multi!=="object")v.multi={};if(!v.classify||typeof v.classify!=="object")v.classify={};if(!Array.isArray(v.order))v.order=[];if(task.kind==="order"&&(v.order.length!==task.steps.length||[...v.order].sort().join("")!=="0123"))v.order=startOrder(task);return v}
function stageDone(m,r,stage){return stageTasks(m,stage).every(({key,task})=>taskRecord(r,key,task).passed===true)}
function ready(m,r){return STAGES.every(stage=>stageDone(m,r,stage))}
function moduleDone(m,r){return r.confirmed===true&&ready(m,r)}
function awardRecords(){return COURSES.flatMap(c=>c.modules.map(m=>{
 const r=record(m.id);
 return {completed:moduleDone(m,r),completedAt:r.completedAt};
}))}
function award(){return window.GradeCertificate?.panel("educator",awardRecords())||""}

function canVisit(m,r,i){return STAGES.slice(0,i).every(stage=>stageDone(m,r,stage))}
function completed(c){return c.modules.filter(m=>moduleDone(m,record(m.id))).length}
function moduleCard(c,m,i){const r=record(m.id),done=moduleDone(m,r),count=STAGES.filter(stage=>stageDone(m,r,stage)).length,started=r.stage>0||Object.values(r.tasks).some(v=>v.attempts||v.passed||v.single!=null||Object.keys(v.multi||{}).length||Object.keys(v.classify||{}).length||v.moved);return '<button type="button" class="educator-module-card" data-educator-open="'+esc(m.id)+'"><span class="educator-number">'+String(i+1).padStart(2,"0")+'</span><span class="educator-module-copy"><strong>'+esc(m.title)+'</strong><small>'+esc(m.focus)+'</small><small class="educator-module-time">About 15 minutes · '+count+'/5 stages complete</small></span><span class="educator-status">'+(done?"✓ Completed":count===5?"Confirm completion":started?"Resume →":"Start →")+'</span></button>'}
function courseCard(c){const n=completed(c);return '<section class="educator-course-card '+(c.id==="judgement"?"educator-judgement":"educator-capacity")+'"><div class="eyebrow">'+(c.id==="capacity"?"Part 01":"Part 02")+' · 60 minutes</div><h2>'+esc(c.title)+'</h2><p>'+esc(c.subtitle)+'</p><div class="educator-course-progress"><span>'+n+' of 4 modules complete</span><div class="educator-meter" role="progressbar" aria-label="'+esc(c.title)+' completion" aria-valuemin="0" aria-valuemax="4" aria-valuenow="'+n+'"><span style="width:'+(n/4*100)+'%"></span></div></div><div class="educator-module-list">'+c.modules.map((m,i)=>moduleCard(c,m,i)).join("")+'</div></section>'}
const roles=["Elementary","Secondary"];
const roleKey="aicj-educator-context";
let role=0;
try{const saved=Number(localStorage.getItem(roleKey));if(Number.isInteger(saved)&&roles[saved])role=saved}catch(_){}
function contextChoice(){
 return '<div class="edu-context"><label for="edu-context">Choose your division</label><select id="edu-context" aria-describedby="edu-context-help">'+
 roles.map((name,i)=>'<option value="'+i+'" '+(i===role?'selected':'')+'>'+name+'</option>').join("")+
 '</select><p id="edu-context-help">Your division sets the examples. Switch without losing progress. No AI account or prior experience is needed.</p></div>';
}
function prediction(m){
 return '<aside class="educator-case edu-prediction"><strong>'+roles[role]+' · Predict</strong><p>'+esc(m.openings[role])+'</p><p>'+esc(m.predictions[role])+'</p></aside>';
}
const matrixChecks={
 c1:["Evaluation","A made-up citation calls for an independent source. A missing instruction calls for a clearer request. If the tool cannot inspect the source, change tools or verify it yourself."],
 c2:["Context","Give the language demands and the learning goal. Compare the original and adapted tasks. Which thinking still belongs to the learner?"],
 c3:["Purpose","Try giving an approved tool only a fictional assignment brief. If the draft already meets the criteria, add a choice that depends on evidence gathered in class."],
 c4:["Delegation","Try this request with a fictional topic. “Suggest two exit questions about shadows. One should reveal why a shadow moves.” Decide which answer would change your plan tomorrow."],
 j1:["Direction","Compare “Give me a solution” with “Ask me which step I would try first and wait.” Predict how each might affect the next unaided attempt."],
 j2:["Tool fit","A tool that counts words cannot tell why a learner paused. Ask the learner privately what helped and what got in the way."],
 j3:["Ownership","Before using an AI draft, identify one pattern in the work yourself. Tell learners what you used AI for and invite them to challenge the feedback."],
 j4:["Implementation","Choose one upcoming task. Agree what help is allowed, what must be disclosed and what students must decide. After the lesson, compare two samples with a colleague and change one instruction."]
};
function matrixPractice(m){
 const [title,activity]=matrixChecks[m.id];
 return '<details class="educator-case"><summary>Matrix · '+esc(title)+'</summary><p>'+esc(activity)+'</p><p><a href="#/effectiveness-matrix" target="_blank" rel="noopener">Open the seven conditions in a new tab</a></p></details>';
}
const families=[
 ["How do you know who did the work?","I ask each learner to show a decision they made and what changed it. We can look at your child’s first plan and revision together."],
 ["Where does my child’s information go?","Let’s check which tool was used and what was shared. I’ll confirm who can see it, how long it stays and who can help with deletion before we use it again."],
 ["Did AI assess my child?","“I read the work and decided what to assess. AI helped me draft comments. Here is one I changed after looking at your child’s method. Is there anything we should revisit?” Use this only if it accurately describes your process."],
 ["Will children still learn to think?","We practise with hints, then try a different problem without those hints. Learners keep the supports they need to communicate."],
 ["Do we need a paid account?","For this project the paper map and the digital map count equally. Both need a route choice backed by evidence. No purchase is needed."]
];
function familyPractice(){
 return '<aside class="educator-case"><strong>Try one family question</strong><p>Think of your reply, then compare. Adapt it to school policy and offer translation if needed.</p>'+
 families.map(([q,a])=>'<details><summary>'+esc(q)+'</summary><p>'+esc(a)+'</p></details>').join("")+'</aside>';
}
function overview(){
 const total=COURSES.reduce((n,c)=>n+completed(c),0);
 const finished=receipt&&moduleData(receipt);
 const confirmation=finished?'<section class="educator-finish" role="status"><h2 id="edu-receipt" tabindex="-1">Module completed</h2><p>'+esc(finished.module.title)+'</p><p>'+(saveFailed?'Keep this page open. Progress could not be saved.':total===8?'You have completed both parts.':'Your work is saved in this browser. You can stop here.')+'</p></section>':"";
 return '<main id="main-content" class="page max section educator-page"><div class="eyebrow">Professional learning · AISG</div><h1 id="main-title" tabindex="-1">Educator Course</h1>'+
 '<p class="educator-lead">Eight focused modules in one course. Spend one hour on AI Capacity and one on AI Judgement.</p>'+
 '<div class="educator-pathway-summary"><span>'+total+' / 8 modules completed</span><span>About 15 minutes each</span><span>2 hours total</span><span>No written responses</span></div>'+
 confirmation+award()+contextChoice()+
 '<p class="educator-philosophy">Choose the module you need. You can finish in any order. Select <strong>Complete module</strong> after the final check to return here. Your progress stays in this browser on this device.</p>'+
 '<details class="educator-purpose"><summary>Planning your time</summary><p>Allow 2 minutes to predict, 3 to explore, 3 to apply, 4 to challenge a decision and 3 to reflect. These estimates include thinking through the evidence and explaining a choice to yourself or a partner. There is no timer. Use any spare time for the optional classroom exercise at the end of each module. What might you gain by using AI, and what might you lose the capacity to do yourself?</p><p>All cases are invented. Use the examples here and keep personal information private. Earlier checkpoints keep their credit.</p></details>'+
 '<div class="educator-course-grid">'+COURSES.map(courseCard).join("")+'</div>'+
 '<section class="educator-finish"><h2>Your learning record</h2><strong>'+total+' / 8 modules completed</strong><p>Each module has five decisions. You can pause after any choice. Return to this page and reopen that module to resume.</p><p>After all eight modules, download a private AISG certificate here. It records completion of this practice course. There is no school reporting or professional accreditation.</p></section></main>';
}
function taskReady(task,v){
 if(task.kind==="single")return Number.isInteger(v.single)&&v.single>=0&&v.single<task.options.length;
 if(task.kind==="multi")return task.options.some((_,i)=>v.multi[i]===true);
 if(task.kind==="classify")return task.items.every((_,i)=>Number.isInteger(v.classify[i]));
 if(task.kind==="order")return v.order.length===task.steps.length;
 return false;
}
function taskPassed(task,v){
 if(task.kind==="single")return task.options[v.single]?.[1]===1;
 if(task.kind==="multi")return task.options.every((o,i)=>(v.multi[i]===true)===(o[1]===1));
 if(task.kind==="classify")return task.items.every((o,i)=>v.classify[i]===o[1]);
 if(task.kind==="order")return task.steps.every((_,i)=>v.order[i]===i);
 return false;
}
function taskFeedback(task,v){
 const details=[];
 if(task.kind==="single"&&v.single!==null)details.push(task.options[v.single]?.[2]||"Consider the target learning and evidence.");
 if(task.kind==="multi")task.options.forEach((o,i)=>{if((v.multi[i]===true)!==(o[1]===1))details.push(o[2]);});
 if(task.kind==="classify")task.items.forEach((o,i)=>{if(v.classify[i]!==o[1])details.push("Item "+(i+1)+": "+o[2]);});
 if(task.kind==="order"&&!taskPassed(task,v)){
  const pos=v.order.findIndex((n,i)=>n!==i);
  details.push("Look at step "+(pos+1)+". What needs to happen before “"+task.steps[v.order[pos]]+"” can work? "+task.hint);
 }
 return details;
}
function taskHtml(task,key,r){
 const v=taskRecord(r,key,task),id="edu-"+key;
 let body="";
 if(task.kind==="single")body='<div class="educator-choices" role="group" aria-label="Choose the strongest response">'+task.options.map((o,i)=>'<button type="button" class="educator-choice '+(v.single===i?"selected":"")+'" aria-pressed="'+(v.single===i)+'" data-edu-single="'+i+'" data-edu-task="'+key+'">'+String.fromCharCode(65+i)+'. '+esc(o[0])+'</button>').join("")+'</div>';
 if(task.kind==="multi")body='<p class="small muted">Choose all that apply.</p><div class="v2-multi-list educator-multi-list">'+task.options.map((o,i)=>'<label class="v2-multi-option"><input type="checkbox" data-edu-multi="'+i+'" data-edu-task="'+key+'" '+(v.multi[i]?"checked":"")+'><span>'+esc(o[0])+'</span></label>').join("")+'</div>';
 if(task.kind==="classify")body='<div class="sort-list">'+task.items.map((o,i)=>'<div class="sort-item"><div class="item-number">'+(i+1)+'</div><div class="sort-question"><p id="'+id+'-label-'+i+'">'+esc(o[0])+'</p><select aria-labelledby="'+id+'-label-'+i+'" data-edu-classify="'+i+'" data-edu-task="'+key+'"><option value="">Choose a category…</option>'+task.categories.map((c,n)=>'<option value="'+n+'" '+(v.classify[i]===n?"selected":"")+'>'+esc(c)+'</option>').join("")+'</select></div></div>').join("")+'</div>';
 if(task.kind==="order")body='<p class="small muted">Use the arrows to reorder the steps.</p><ol class="sequence-list">'+v.order.map((pos,i)=>'<li class="sequence-item"><span class="sequence-number">'+(i+1)+'</span><span class="sequence-text">'+esc(task.steps[pos])+'</span><div class="move-actions"><button type="button" class="move-btn" data-edu-move="'+i+'" data-dir="-1" data-edu-task="'+key+'" '+(i===0?"disabled":"")+' aria-label="Move '+esc(task.steps[pos])+' up">↑</button><button type="button" class="move-btn" data-edu-move="'+i+'" data-dir="1" data-edu-task="'+key+'" '+(i===v.order.length-1?"disabled":"")+' aria-label="Move '+esc(task.steps[pos])+' down">↓</button></div></li>').join("")+'</ol>';
 const fb=v.feedback?'<div class="educator-feedback '+(v.feedback.passed?"feedback-good":"feedback-retry")+'" role="status" aria-live="polite" id="feedback-'+key+'" tabindex="-1"><strong>'+(v.feedback.passed?"Understanding checked":v.passed?"Review and try again. Your earlier credit is saved.":"Review and try again")+'</strong><p>'+esc(v.feedback.passed?(task.takeaway||"Your decision reflects the learning principle."):(taskFeedback(task,v)[0]||"Reconsider the evidence and trade-offs."))+'</p>'+(v.feedback.passed?"":taskFeedback(task,v).length>1?'<ul>'+taskFeedback(task,v).slice(1).map(d=>'<li>'+esc(d)+'</li>').join("")+'</ul>':"")+'</div>':"";
 return '<section class="educator-check" aria-labelledby="'+id+'-title">'+(task.story?'<div class="edu-evidence"><strong>'+esc(task.heading)+'</strong><p>'+esc(task.story)+'</p></div>':'')+'<h3 id="'+id+'-title">'+esc(task.prompt)+'</h3>'+body+fb+'<button type="button" class="btn btn-small educator-check-button" data-edu-check="'+key+'" '+(!taskReady(task,v)?"disabled":"")+'>'+(v.passed?"Check again":"Check decision")+' →</button>'+(v.carried?'<p>Credit saved from your earlier work. You can revisit this case without losing credit.</p>':'')+'</section>';
}
function contentHtml(m,r,stage){
 let body="";
 if(stage==="learn"){
  body=prediction(m);
 }
 if(stage==="model"){
  body='<details class="educator-case"><summary>Teaching notes</summary><div class="educator-ideas">'+m.ideas.map(([label,idea])=>'<article class="educator-idea"><h3>'+esc(label)+'</h3><p>'+esc(idea)+'</p></article>').join("")+'</div></details>';
 }
 for(const {key,task} of stageTasks(m,stage)){
  if(key==="followup")body+='<div class="educator-new-evidence"><strong>New evidence · ' +roles[role]+'</strong></div>';
  body+=taskHtml(task,key,r);
  if(!taskRecord(r,key,task).passed)break;
  if(key==="look"&&m.id==="j1")body+='<p><a href="https://doi.org/10.1073/pnas.2422633122" target="_blank" rel="noopener noreferrer">Read Bastani et al. (2025) on high school maths practice (opens in a new tab)</a></p>';

 }
 if(stage==="model"&&m.id==="j4"&&stageDone(m,r,stage))body+=familyPractice();
 if(stage==="practise")body=matrixPractice(m)+body;
 if(stage==="transfer"&&stageDone(m,r,stage)){

  body+='<aside class="educator-case"><strong>Return to your prediction · '+roles[role]+'</strong><p>'+esc(m.reflection)+'</p><details><summary>Try it in your next lesson · optional</summary><p>'+esc(m.rehearsal)+'</p></details></aside>';
 }
 return body;
}
const nextStep={
 c1:"Start by learning what AI can and cannot do.",
 c2:"Next, use AI carefully to make challenging learning accessible for more students.",
 c3:"Now focus on student creativity, real-world questions and useful work.",
 c4:"Finish Capacity by deciding how teams can use AI without losing their shared thinking.",
 j1:"Start Judgement by protecting the thinking students must do themselves.",
 j2:"Next, use careful evidence to decide what extra support may help.",
 j3:"Then focus on what truly shows student learning and how feedback helps.",
 j4:"Bring the eight modules together to plan, notice evidence and improve learning."
};
function moduleView(){
 const match=moduleData(selected);if(!match)return overview();
 const {module:m,course:c,index}=match,r=record(m.id);let stageIndex=Number.isInteger(r.stage)?r.stage:0;stageIndex=Math.max(0,Math.min(STAGES.length-1,stageIndex));if(!canVisit(m,r,stageIndex))stageIndex=STAGES.findIndex(s=>!stageDone(m,r,s));if(stageIndex<0)stageIndex=4;r.stage=stageIndex;
 const stage=STAGES[stageIndex],done=stageDone(m,r,stage),finished=moduleDone(m,r),next=STAGES[stageIndex+1],pending=ready(m,r)&&!finished;
 const glossary=m.glossary?.length?'<details class="educator-glossary"><summary>Key words</summary><dl>'+m.glossary.map(([term,definition])=>'<div><dt>'+esc(term)+'</dt><dd>'+esc(definition)+'</dd></div>').join("")+'</dl></details>':"";
 const nav=STAGES.map((s,i)=>{const completed=stageDone(m,r,s),enabled=canVisit(m,r,i);return '<button type="button" class="educator-stage-pill '+(i===stageIndex?"current":"")+' '+(completed?"done":"")+'" data-edu-stage="'+i+'" '+(enabled?"":"disabled")+' aria-current="'+(i===stageIndex?"step":"false")+'"><span>'+String(i+1).padStart(2,"0")+'</span>'+LABELS[i]+(completed?' <span aria-hidden="true">✓</span>':"")+'</button>'}).join("");
 return '<main id="main-content" class="page max section educator-page"><button type="button" class="back" data-educator-back="1">← All educator modules</button><div class="eyebrow">'+esc(m.id.toUpperCase())+' · '+esc(c.title)+' · Module '+(index+1)+' of 4 · about 15 minutes</div><h1 id="main-title" tabindex="-1">'+esc(m.title)+'</h1><p class="educator-question">'+esc(m.question)+'</p><details class="educator-purpose"><summary>Learning focus</summary><p class="educator-learning-step"><strong>How this fits:</strong> '+esc(nextStep[m.id]||"")+'</p><div class="educator-intro"><p>'+esc(m.focus)+'</p></div></details><nav class="educator-stages" aria-label="Module learning stages">'+nav+'</nav>'+readingTools(glossary,document.documentElement.dataset.reading==="comfortable")+'<section class="educator-task educator-stage-body"><div class="eyebrow">Stage '+(stageIndex+1)+' of 5 · '+LABELS[stageIndex]+' · About '+[2,3,3,4,3][stageIndex]+' min</div><h2>'+({learn:"What do you expect?",model:"Compare the choices",practise:"Try it",apply:"Plan your response",transfer:"What would you change now?"}[stage])+'</h2>'+contentHtml(m,r,stage)+'</section>'+
 '<div class="educator-stage-next">'+(stageIndex?'<button type="button" class="btn btn-outline" data-edu-previous>← '+LABELS[stageIndex-1]+'</button>':"")+
 (done&&next?'<button type="button" class="btn" data-edu-next="1">Continue to '+LABELS[stageIndex+1]+' →</button>':"")+'</div>'+
 (pending&&stage==="transfer"?'<section class="educator-finish"><h2>All checks passed</h2><p>Confirm completion to save this module and return to the educator course.</p><button class="btn" type="button" data-edu-finish>Complete module</button></section>':"")+
 (finished?'<section class="educator-finish" role="status"><strong>✓ Module completed</strong><p>Your credit stays in place when you practise again.</p><button type="button" class="btn" data-edu-home>Return to educator course</button></section>':"")+'</main>';
}
function rerender(selector){
 // Keep support material in place during selections, reordering and feedback on the same stage.
 const panels=()=>Array.from(document.querySelectorAll?.(".educator-page details")||[]);
 const expanded=selected&&selector!=="#main-title"?panels().filter(el=>el.open).map(el=>el.querySelector("summary")?.textContent):[];
 if(typeof window.refreshEducators==="function")window.refreshEducators();
 if(expanded.length)for(const el of panels())if(expanded.includes(el.querySelector("summary")?.textContent))el.open=true;
 if(selector==="#main-title"&&typeof window.scrollTo==="function")window.scrollTo({top:0,behavior:"auto"});
 if(!selector)return;
 const target=document.querySelector(selector);
 if(target?.focus){
  try{target.focus({preventScroll:true})}catch(_){target.focus()}
  if(selector.startsWith("[data-edu-move"))target.scrollIntoView?.({block:"nearest"});
 }
}
function attempt(key){
 if(!selected)return;const match=moduleData(selected);if(!match)return;
 const {module:m}=match,r=record(selected),stage=STAGES[r.stage]||"learn";
 const entry=stageTasks(m,stage).find(x=>x.key===key);if(!entry)return;
 const v=taskRecord(r,key,entry.task);if(!taskReady(entry.task,v))return;
 const passed=taskPassed(entry.task,v),details=passed?[]:taskFeedback(entry.task,v);
 v.attempts=(v.attempts||0)+1;v.passed=passed||v.passed===true;v.feedback={passed,details};save();rerender('#feedback-'+key);
 const result=document.querySelector('#feedback-'+key);
 result?.scrollIntoView?.({block:"nearest"});
}
function resetAnswer(key){const r=record(selected);if(r.tasks[key]){r.tasks[key].feedback=null}}
window.renderEducators=function(){
 const html=selected?moduleView():overview();
 return saveFailed?html.replace("</h1>",'</h1><p role="alert" class="profile-feedback">This browser cannot save your progress. Keep this page open while you work.</p>'):html;
};
window.educatorOpenOverview=function(){selected=null;receipt=null;save()};
document.addEventListener("click",function(e){
 const t=e.target.closest("[data-edu-home],[data-edu-certificate],[data-edu-finish],[data-edu-previous],[data-educator-open],[data-educator-back],[data-edu-stage],[data-edu-next],[data-edu-single],[data-edu-check],[data-edu-move]");if(!t)return;
 e.preventDefault();
 if(t.dataset.eduCertificate!==undefined){window.GradeCertificate?.open("educator",awardRecords());return}
 if(t.dataset.educatorBack!==undefined||t.dataset.eduHome!==undefined){receipt=null;selected=null;save();rerender("#main-title");return;}
 if(t.dataset.educatorOpen&&moduleData(t.dataset.educatorOpen)){
  receipt=null;save(t.dataset.educatorOpen);
  const progressRecord=record(selected);
  if(!progressRecord.confirmed&&ready(moduleData(selected).module,progressRecord))progressRecord.stage=4;
  rerender("#main-title");return;
 }
 if(!selected)return;const match=moduleData(selected);if(!match)return;
 const {module:m}=match,r=record(selected);
 if(t.dataset.eduFinish!==undefined){
  if(r.stage!==4||!ready(m,r)||r.confirmed)return;
  r.confirmed=true;r.completedAt=Date.now();save();receipt=m.id;selected=null;
  rerender("#edu-receipt");document.querySelector("#edu-receipt")?.scrollIntoView?.({block:"center"});return;
 }
 if(t.dataset.eduPrevious!==undefined&&r.stage>0){r.stage--;save();rerender("#main-title");return}
 if(t.dataset.eduStage!==undefined){const n=Number(t.dataset.eduStage);if(Number.isInteger(n)&&n>=0&&n<5&&canVisit(m,r,n)){r.stage=n;save();rerender("#main-title")}return;}
 if(t.dataset.eduNext!==undefined){const next=r.stage+1;if(next<5&&stageDone(m,r,STAGES[r.stage])){r.stage=next;save();rerender("#main-title")}return;}
 if(t.dataset.eduCheck!==undefined){attempt(t.dataset.eduCheck);return;}
 const key=t.dataset.eduTask;if(!key)return;const stage=STAGES[r.stage],entry=stageTasks(m,stage).find(x=>x.key===key);if(!entry)return;const v=taskRecord(r,key,entry.task);
 if(t.dataset.eduSingle!==undefined){v.single=+t.dataset.eduSingle;resetAnswer(key);save();rerender('[data-edu-single="'+t.dataset.eduSingle+'"][data-edu-task="'+key+'"]');return;}
 if(t.dataset.eduMove!==undefined){const i=+t.dataset.eduMove,j=i+(+t.dataset.dir);if(j>=0&&j<v.order.length){const q=v.order[i];v.order[i]=v.order[j];v.order[j]=q;v.moved=true;resetAnswer(key);save();rerender('[data-edu-move="'+Math.max(0,Math.min(v.order.length-1,j))+'"][data-dir="'+(j===0?1:j===v.order.length-1?-1:t.dataset.dir)+'"][data-edu-task="'+key+'"]')}return;}
});
document.addEventListener("change",function(e){
 const t=e.target;
 if(t.id==="edu-context"&&roles[t.value]){
  role=Number(t.value);
  try{localStorage.setItem(roleKey,String(role))}catch(_){}
  return;
 }
 if(!selected)return;
 const key=t.dataset?.eduTask;if(!key)return;const match=moduleData(selected);if(!match)return;const r=record(selected);
 const entry=stageTasks(match.module,STAGES[r.stage]).find(x=>x.key===key);if(!entry)return;const v=taskRecord(r,key,entry.task);
 if(t.dataset.eduMulti!==undefined){v.multi[+t.dataset.eduMulti]=!!t.checked;resetAnswer(key);save();rerender('[data-edu-multi="'+t.dataset.eduMulti+'"][data-edu-task="'+key+'"]');return;}
 if(t.dataset.eduClassify!==undefined){if(t.value==="")delete v.classify[+t.dataset.eduClassify];else v.classify[+t.dataset.eduClassify]=+t.value;resetAnswer(key);save();rerender('[data-edu-classify="'+t.dataset.eduClassify+'"][data-edu-task="'+key+'"]');return;}
});
})();