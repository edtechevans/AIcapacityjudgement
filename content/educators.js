/* AI Capacity × Judgement — educator pathway V4.
 * 4h total: 4 Capacity + 4 Judgement modules, each 30 min.
 * Five instructional stages, ten selected-response tasks per module; no writing.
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
const plan={
 learn:["learn"],model:["model","look"],practise:["p0","p1"],
 apply:["apply","followup","trial"],transfer:["transfer","rethink"]
};
const keys=Object.values(plan).flat();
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
  for(const [old,key] of [["model","look"],["followup","trial"],["transfer","rethink"]]){
   if(r.tasks[old]?.passed===true)r.tasks[key]={passed:true,carried:true};
  }
  r.confirmed=original.every(key=>r.tasks[key]?.passed===true);
  r.edition=2;
 }
 // Keep prior credit without displaying a selection made for a different question.
 if(r.lookRevision!==1){
  if(r.tasks.look?.passed)r.tasks.look={passed:true,carried:true};
  else delete r.tasks.look;
  r.lookRevision=1;
 }
 return r;
}
function stageTasks(m,stage){
 return plan[stage].map(key=>({key,task:key==="p0"||key==="p1"?m.tasks.practice[+key[1]]:m.tasks[key]||m.cases[key]}));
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
function moduleCard(c,m,i){const r=record(m.id),done=moduleDone(m,r),count=STAGES.filter(stage=>stageDone(m,r,stage)).length,started=r.stage>0||Object.values(r.tasks).some(v=>v.attempts||v.passed||v.single!=null||Object.keys(v.multi||{}).length||Object.keys(v.classify||{}).length||v.moved);return '<button type="button" class="educator-module-card" data-educator-open="'+esc(m.id)+'"><span class="educator-number">'+String(i+1).padStart(2,"0")+'</span><span class="educator-module-copy"><strong>'+esc(m.title)+'</strong><small>'+esc(m.focus)+'</small><small class="educator-module-time">About 30 minutes · '+count+'/5 stages complete</small></span><span class="educator-status">'+(done?"✓ Completed":count===5?"Confirm completion":started?"Resume →":"Start →")+'</span></button>'}
function courseCard(c){const n=completed(c);return '<section class="educator-course-card '+(c.id==="judgement"?"educator-judgement":"educator-capacity")+'"><div class="eyebrow">'+(c.id==="capacity"?"Pathway 01":"Pathway 02")+' · About 2 hours</div><h2>'+esc(c.title)+'</h2><p>'+esc(c.subtitle)+'</p><div class="educator-course-progress"><span>'+n+' of 4 modules complete</span><div class="educator-meter" role="progressbar" aria-label="'+esc(c.title)+' completion" aria-valuemin="0" aria-valuemax="4" aria-valuenow="'+n+'"><span style="width:'+(n/4*100)+'%"></span></div></div><div class="educator-module-list">'+c.modules.map((m,i)=>moduleCard(c,m,i)).join("")+'</div></section>'}
const roles=["Elementary","Secondary","Specialists and student support","School leaders"];
const roleKey="aicj-educator-context";
let role=0;
try{const saved=Number(localStorage.getItem(roleKey));if(Number.isInteger(saved)&&roles[saved])role=saved}catch(_){}
function contextChoice(){
 return '<div class="edu-context"><label for="edu-context">Choose your teaching context</label><select id="edu-context" aria-describedby="edu-context-help">'+
 roles.map((name,i)=>'<option value="'+i+'" '+(i===role?'selected':'')+'>'+name+'</option>').join("")+
 '</select><p id="edu-context-help">This changes the opening prediction in each module. Everyone works through the same decisions. Switch at any time without losing progress.</p></div>';
}
function prediction(m){
 return '<aside class="educator-case edu-prediction"><strong>'+roles[role]+' · Make a prediction</strong><p>'+esc(m.predictions[role])+'</p><p>'+esc(m.reflection)+'</p></aside>';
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
 return '<details class="educator-case"><summary>Use the AI Effectiveness Matrix · '+esc(title)+'</summary><p>'+esc(activity)+'</p><p><a href="#/effectiveness-matrix" target="_blank" rel="noopener">Open the seven conditions in a new tab</a></p></details>';
}
const families=[
 ["How do you know who did the work?","I ask each learner to show a decision they made and what changed it. We can look at your child’s first plan and revision together."],
 ["Where does my child’s information go?","Let’s check which tool was used and what was shared. I’ll confirm who can see it, how long it stays and who can help with deletion before we use it again."],
 ["Did AI assess my child?","“I read the work and decided what to assess. AI helped me draft comments. Here is one I changed after looking at your child’s method. Is there anything we should revisit?” Use this only if it accurately describes your process."],
 ["Will children still learn to think?","We practise with hints, then try a different problem without those hints. Learners keep the supports they need to communicate."],
 ["Do we need a paid account?","For this project the paper map and the digital map count equally. Both need a route choice backed by evidence. No purchase is needed."]
];
function familyPractice(){
 return '<aside class="educator-case"><strong>Rehearse one family conversation</strong><p>Choose one question. Think through your reply before opening it. Check the wording against your own practice and school policy. Offer a translation or interpreter if needed.</p>'+
 families.map(([q,a])=>'<details><summary>'+esc(q)+'</summary><p>'+esc(a)+'</p></details>').join("")+'</aside>';
}
function overview(){
 const total=COURSES.reduce((n,c)=>n+completed(c),0);
 const finished=receipt&&moduleData(receipt);
 const confirmation=finished?'<section class="educator-finish" role="status"><h2 id="edu-receipt" tabindex="-1">Module completed</h2><p>'+esc(finished.module.title)+'</p><p>'+(saveFailed?'Keep this page open. Progress could not be saved.':total===8?'You have completed both pathways.':'Your work is saved in this browser. You can stop here.')+'</p></section>':"";
 return '<main id="main-content" class="page max section educator-page"><div class="eyebrow">Professional learning · AISG</div><h1 id="main-title" tabindex="-1">Educator Course</h1>'+
 '<p class="educator-lead">Eight focused modules. In each one, make a classroom decision, look at new evidence and decide whether to change your mind.</p>'+
 '<div class="educator-pathway-summary"><span>'+total+' / 8 modules completed</span><span>About 30 minutes each</span><span>4 hours planned</span><span>No written responses</span></div>'+
 confirmation+award()+contextChoice()+
 '<p class="educator-philosophy">Choose the module you need. You can finish in any order. Select <strong>Complete module</strong> after the final check to return here. Your progress stays in this browser on this device.</p>'+
 '<details class="educator-purpose"><summary>Planning your time</summary><p>Allow 5 minutes to predict, 6 to explore, 6 to apply, 8 to challenge a decision and 5 to reflect in a new situation. These estimates include thinking through the evidence and explaining a choice to yourself or a partner. There is no timer.</p><p>All cases are invented. Use the examples here and keep personal information private. Earlier checkpoints keep their credit.</p></details>'+
 '<div class="educator-course-grid">'+COURSES.map(courseCard).join("")+'</div>'+
 '<section class="educator-finish"><h2>Your learning record</h2><strong>'+total+' / 8 modules completed</strong><p>Each module includes seven core decisions and three short cases. You can pause after any choice. Return to this page and reopen that module to resume.</p><p>After all eight modules, download a private AISG certificate here. It records completion of this practice course. There is no school reporting or professional accreditation.</p></section></main>';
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
const teachingQuestions={
 "c1": ["model", "The log records height. A colleague wants to teach a lesson about sprouting. What could you teach tomorrow and what would you need to check first?", "You can use the log to compare heights. Ask for a count of seeds planted and seeds sprouted before comparing sprouting rates."],
 "c2": ["model", "Compare two sentence starters. “I notice …” and “When the number of prey falls, the predators …” Which leaves the learner to identify the link? How could a learner show it without a full written sentence?", "“I notice …” leaves the choice open. A learner might draw arrows on the food web and point to the figures that support their explanation."],
 "c3": ["followup", "The canteen team says the proposed swap takes too long at lunch. Which part of the plan would you change? What would count as a real reduction in waste?", "Try a second return point where the canteen team suggests. Compare the number of cups thrown away per 100 lunches on similar days."],
 "c4": ["model", "Rehearse with fictional records only. Removing names can still leave a child recognisable in a small group. Before using real data, confirm the approved environment and level of grouping with the school data lead. What information could you leave out?", "A team can specify the teaching decision and the minimum information it needs. Unnecessary records stay out of the activity."],
 "j1": ["model", "Compare “Use the diary to challenge the official report. What supports your claim?” with “Which account would you trust more here? Which details led you there?” Which prompt leaves the student to weigh the sources?", "The first prompt has already chosen a side. The second lets a reader decide. Offer both accounts in an accessible format."],
 "j2": ["followup", "What would you change for everyone first? What evidence from this learner, in a language they know well, would make you reconsider?", "Try a diagram with the whole class. Ask the learner to show how the materials differ. At the next practical, check whether the diagram helped them explain why."],
 "j3": ["transfer", "Before asking a tool for feedback, what did you notice in the student’s choice of scale? How would that change your next lesson?", "Ask the student to label the first two ticks on a fresh axis. If they start at zero automatically, compare two graphs of the same data with different starting points."],
 "j4": ["followup", "Trace one student suggestion through the final proposal. Whose contribution changed the plan? How else could a learner contribute?", "Look for a visible change. For example, a student circles the times on the chart and the group agrees to take both readings at the same time tomorrow."]
};
function teachingQuestion(moduleId,key){
 const [at,question,evidence]=teachingQuestions[moduleId];
 if(at!==key)return "";
 return '<aside class="educator-case"><strong>Think it through or discuss with a colleague</strong><p>'+esc(question)+'</p><details><summary>What to look for</summary><p>'+esc(evidence)+'</p></details></aside>';
}
function taskHtml(task,key,r){
 const v=taskRecord(r,key,task),id="edu-"+key;
 let body="";
 if(task.kind==="single")body='<div class="educator-choices" role="group" aria-label="Choose the strongest response">'+task.options.map((o,i)=>'<button type="button" class="educator-choice '+(v.single===i?"selected":"")+'" aria-pressed="'+(v.single===i)+'" data-edu-single="'+i+'" data-edu-task="'+key+'">'+String.fromCharCode(65+i)+'. '+esc(o[0])+'</button>').join("")+'</div>';
 if(task.kind==="multi")body='<div class="v2-multi-list educator-multi-list">'+task.options.map((o,i)=>'<label class="v2-multi-option"><input type="checkbox" data-edu-multi="'+i+'" data-edu-task="'+key+'" '+(v.multi[i]?"checked":"")+'><span>'+esc(o[0])+'</span></label>').join("")+'</div><p class="small muted">Choose every action that helps. More than one is correct.</p>';
 if(task.kind==="classify")body='<div class="sort-list">'+task.items.map((o,i)=>'<div class="sort-item"><div class="item-number">'+(i+1)+'</div><div class="sort-question"><p id="'+id+'-label-'+i+'">'+esc(o[0])+'</p><select aria-labelledby="'+id+'-label-'+i+'" data-edu-classify="'+i+'" data-edu-task="'+key+'"><option value="">Choose a category…</option>'+task.categories.map((c,n)=>'<option value="'+n+'" '+(v.classify[i]===n?"selected":"")+'>'+esc(c)+'</option>').join("")+'</select></div></div>').join("")+'</div>';
 if(task.kind==="order")body='<p class="small muted">Use the arrow buttons to place the steps in order. Dragging is not needed.</p><ol class="sequence-list">'+v.order.map((pos,i)=>'<li class="sequence-item"><span class="sequence-number">'+(i+1)+'</span><span class="sequence-text">'+esc(task.steps[pos])+'</span><div class="move-actions"><button type="button" class="move-btn" data-edu-move="'+i+'" data-dir="-1" data-edu-task="'+key+'" '+(i===0?"disabled":"")+' aria-label="Move '+esc(task.steps[pos])+' up">↑</button><button type="button" class="move-btn" data-edu-move="'+i+'" data-dir="1" data-edu-task="'+key+'" '+(i===v.order.length-1?"disabled":"")+' aria-label="Move '+esc(task.steps[pos])+' down">↓</button></div></li>').join("")+'</ol>';
 const fb=v.feedback?'<div class="educator-feedback '+(v.feedback.passed?"feedback-good":"feedback-retry")+'" role="status" aria-live="polite" id="feedback-'+key+'" tabindex="-1"><strong>'+(v.feedback.passed?"Understanding checked":v.passed?"Review and try again. Your earlier credit is saved.":"Review and try again")+'</strong><p>'+esc(v.feedback.passed?(task.takeaway||"Your decision reflects the learning principle."):(taskFeedback(task,v)[0]||"Reconsider the evidence and trade-offs."))+'</p>'+(v.feedback.passed?"":taskFeedback(task,v).length>1?'<ul>'+taskFeedback(task,v).slice(1).map(d=>'<li>'+esc(d)+'</li>').join("")+'</ul>':"")+'</div>':"";
 return '<section class="educator-check" aria-labelledby="'+id+'-title"><div class="eyebrow">Decision '+(keys.indexOf(key)+1)+' of 10</div>'+(task.story?'<div class="edu-evidence"><strong>'+esc(task.heading)+'</strong><p>'+esc(task.story)+'</p></div>':'')+'<h3 id="'+id+'-title">'+esc(task.prompt)+'</h3>'+body+fb+'<button type="button" class="btn btn-small educator-check-button" data-edu-check="'+key+'" '+(!taskReady(task,v)?"disabled":"")+'>'+(v.passed?"Check again":"Check decision")+' →</button>'+(v.carried?'<p>Credit saved from your earlier work. This new case is optional for you.</p>':'')+'</section>'+(v.passed?teachingQuestion(selected,key):'');
}
function contentHtml(m,r,stage){
 let body="";
 if(stage==="learn"){
  body=prediction(m)+'<div class="educator-case"><strong>'+esc(m.headline)+'</strong><p>'+esc(m.opening)+'</p></div><div class="educator-ideas">'+m.ideas.map(([label,idea],i)=>'<article class="educator-idea"><span class="educator-idea-num">0'+(i+1)+'</span><h3>'+esc(label)+'</h3><p>'+esc(idea)+'</p></article>').join("")+'</div>';
 }
 if(stage==="model"){
  body='<p>'+esc(m.model.scenario)+'</p><div class="educator-example-grid">'+m.model.responses.map((text,i)=>'<div class="educator-example"><strong>Approach '+(i+1)+'</strong><p>'+esc(text)+'</p></div>').join("")+'</div>';
 }
 for(const {key,task} of stageTasks(m,stage)){
  if(key==="followup")body+='<div class="educator-new-evidence"><strong>What changed?</strong></div>';
  body+=taskHtml(task,key,r);
  if(!taskRecord(r,key,task).passed)break;
  if(key==="look"&&m.id==="j1")body+='<p><a href="https://doi.org/10.1073/pnas.2422633122" target="_blank" rel="noopener noreferrer">Read Bastani et al. (2025) on high school maths practice (opens in a new tab)</a></p>';
  if(key==="model")body+='<p class="educator-rationale">'+esc(m.model.why)+'</p>';
 }
 if(stage==="apply"&&m.id==="j4")body=familyPractice()+body;
 if(stage==="practise")body=matrixPractice(m)+body;
 if(stage==="transfer"&&stageDone(m,r,stage)){

  body+='<aside class="educator-case"><strong>Return to your prediction · '+roles[role]+'</strong><p>'+esc(m.predictions[role])+'</p><p>'+esc(m.reflection)+'</p><p>What might we gain through AI, and what might we gradually lose the capacity to do ourselves?</p></aside>';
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
 return '<main id="main-content" class="page max section educator-page"><button type="button" class="back" data-educator-back="1">← All educator modules</button><div class="eyebrow">'+esc(m.id.toUpperCase())+' · '+esc(c.title)+' · Module '+(index+1)+' of 4 · about 30 minutes</div><h1 id="main-title" tabindex="-1">'+esc(m.title)+'</h1><p class="educator-question">'+esc(m.question)+'</p><details class="educator-purpose"><summary>Learning focus</summary><p class="educator-learning-step"><strong>How this fits:</strong> '+esc(nextStep[m.id]||"")+'</p><div class="educator-intro"><p>'+esc(m.focus)+'</p></div></details><nav class="educator-stages" aria-label="Module learning stages">'+nav+'</nav>'+readingTools(glossary,document.documentElement.dataset.reading==="comfortable")+'<section class="educator-task educator-stage-body"><div class="eyebrow">Stage '+(stageIndex+1)+' of 5 · '+LABELS[stageIndex]+' · About '+[5,6,6,8,5][stageIndex]+' min</div><h2>'+({learn:"What do you expect to happen?",model:"Compare the choices",practise:"Apply the idea to your work",apply:"Reconsider your plan as evidence changes",transfer:"Test your thinking in a new context"}[stage])+'</h2>'+contentHtml(m,r,stage)+'</section>'+
 '<div class="educator-stage-next">'+(stageIndex?'<button type="button" class="btn btn-outline" data-edu-previous>← '+LABELS[stageIndex-1]+'</button>':"")+
 (done&&next?'<button type="button" class="btn" data-edu-next="1">Continue to '+LABELS[stageIndex+1]+' →</button>':"")+'</div>'+
 (pending&&stage==="transfer"?'<section class="educator-finish"><h2>All checks passed</h2><p>Confirm completion to save this module and return to the educator course.</p><button class="btn" type="button" data-edu-finish>Complete module</button></section>':"")+
 (finished?'<section class="educator-finish" role="status"><strong>✓ Module completed</strong><p>Your credit stays in place when you practise again.</p><button type="button" class="btn" data-edu-home>Return to educator course</button></section>':"")+'</main>';
}
function rerender(selector){if(typeof window.refreshEducators==="function")window.refreshEducators();if(selector==="#main-title"&&typeof window.scrollTo==="function")window.scrollTo({top:0,behavior:"auto"});if(selector){const target=document.querySelector(selector);if(target&&typeof target.focus==="function")try{target.focus({preventScroll:true})}catch(_){target.focus()}}}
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