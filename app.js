/* AI Capacity x Judgement — V2.1 interactive learning experience.
 * Static-first formative learning. No student accounts or server-side gradebook.
 * No lesson requires written responses. Progress records selected-response checkpoints only.
 */
(function startLearning(){
"use strict";
// An older cached index can load the previous student controls beside this file.
if(!window.StudentModeUI?.latestFinish){
 import("./content/student-mode.js?v=finish-20261231").then(()=>{
  if(!window.StudentModeUI?.latestFinish)throw Error("Student controls unavailable");
  startLearning();
 }).catch(()=>{
  document.querySelector("#app").textContent="My Learning could not open. Reload the page to try again.";
 });
 return;
}
function elementaryRoute(){const m=(window.location?.hash||"").match(/^#\/(?:student|grade)\/(4|5)$/);if(!m)return false;window.location.replace("./elementary.html?grade="+m[1]);return true;}
if(elementaryRoute())return;
const KEY="aicj-studio-v2";
const OLD_KEY="aicj-studio-v1";
const $=(selector)=>document.querySelector(selector);
const STORAGE_SCHEMA=3;
const esc=(value)=>String(value??"").replace(/[&<>"']/g,(c)=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function saved(key){try{return JSON.parse(localStorage.getItem(key))||{}}catch(_){return {}}}
const legacy=saved(OLD_KEY);
const previously=saved(KEY);
let lastSaved=JSON.stringify(previously);
const defaults={name:"",grade:6,recommendedGrade:6,gradeChosen:false,track:"all",records:{},diagnostics:{},legacyDone:legacy.done||{},reading:"standard",page:"welcome",lessonId:""};
const state=Object.assign({},defaults,previously);
// Existing learners keep their previously selected grade.
state.gradeChosen=typeof previously.gradeChosen==="boolean"?previously.gradeChosen:!!previously.name;
state.records=state.records||{};
state.diagnostics=state.diagnostics||{};
state.legacyDone=state.legacyDone||{};
// Preserve prior activity as exploration, not as a claim of completing a deeper course.
let migratedLegacy=false;
Object.entries(state.records).forEach(([id,r])=>{if(r&&r.completed&&!r.knowledgePassed){state.legacyDone[id]=true;r.completed=false;r.reflected=false;migratedLegacy=true;}});
state.grade=Object.prototype.hasOwnProperty.call(GRADES,String(state.grade))?+state.grade:+Object.keys(GRADES)[0];
state.recommendedGrade=GRADES[previously.recommendedGrade]?+previously.recommendedGrade:state.grade;
state.track=["all","capacity","judgement"].includes(state.track)?state.track:"all";
state.reading=["standard","comfortable"].includes(state.reading)?state.reading:"standard";
state.page=state.gradeChosen?"home":"welcome";
let practice={};
let diagnosticRun=null;
let notice="";
let confirmClear=false;
let pendingSharedLesson="";
let curriculumView={grade:Number((window.location?.search||"").match(/[?&]curriculumGrade=(4|5|6|7|8|9|10|11|12)(?:&|$)/)?.[1]||4),strand:(window.location?.search||"").match(/[?&]curriculumStrand=([AB][1-3])(?:&|$)/)?.[1]||"A1"};
function updateCurriculumAddress(){
 if(!window.history?.replaceState||!window.location?.pathname)return;
 const query=new URLSearchParams(window.location.search);
 query.set("curriculumGrade",String(curriculumView.grade));
 query.set("curriculumStrand",curriculumView.strand);
 window.history.replaceState({},"","?"+query.toString()+"#/curriculum");
}
// The student view is a single-purpose UI; real account entitlements require school SSO.
let studentMode=false,studentPreview=false,studentActiveLesson=false,studentViewBackup=null,studentPickerOpen=false;
function enterStudentView(fromTeacherButton=false,grade=6){
 const chosen=Number(grade);
 if(studentMode||!Object.prototype.hasOwnProperty.call(GRADES,String(chosen)))return;
 if(fromTeacherButton)studentViewBackup={state:{...state},practice,diagnosticRun,hash:window.location?.hash||"#/home"};
 studentMode=true;studentPreview=!!fromTeacherButton;studentActiveLesson=false;studentPickerOpen=false;
 state.page="student";state.lessonId="";state.grade=chosen;state.recommendedGrade=chosen;state.gradeChosen=true;state.track="all";
 if(fromTeacherButton){state.name="Learner";state.records={};state.diagnostics={};state.legacyDone={};practice={};diagnosticRun=null;}
 else if(!state.name)state.name="Learner";
 notice="";
}
function studentPreviewPicker(){
 if(state.page==="effectiveness-matrix")return "";
 return '<div class="student-preview-picker '+(studentPickerOpen?'is-open':'')+'">'+
 '<button type="button" id="student-preview-trigger" class="student-preview-fab" data-action="student-preview-menu" aria-controls="student-preview-options" aria-expanded="'+studentPickerOpen+'" aria-label="Choose the grade for Student View">Student View <span aria-hidden="true">⌃</span></button>'+
 '<div class="student-preview-options" id="student-preview-options" role="group" aria-label="Select grade to preview">'+
 '<div class="student-preview-caption">Preview student learning</div>'+
 [4,5,6,7,8,9,10,11,12].map(g=>'<button type="button" class="student-preview-option" data-action="student-preview" data-student-grade="'+g+'">Grade '+g+' <span aria-hidden="true">↗</span></button>').join('')+
 '</div></div>';
}
// Keep the disclosure and its announced state in sync, including after
// Escape. Changing the picker must not rebuild the lesson or an open menu.
function displayPicker(visible){
 $(".student-preview-picker")?.classList?.toggle("is-open",visible);
 $("#student-preview-trigger")?.setAttribute?.("aria-expanded",String(visible));
}
function dismissPicker(){
 studentPickerOpen=false;
 displayPicker(false);
}
document.addEventListener("pointerover",e=>{
 const box=e.target.closest?.(".student-preview-picker");
 if(box&&e.pointerType==="mouse"&&!box.contains(e.relatedTarget))displayPicker(true);
});
document.addEventListener("pointerout",e=>{
 const box=e.target.closest?.(".student-preview-picker");
 if(box&&!studentPickerOpen&&e.pointerType==="mouse"&&!box.contains(e.relatedTarget)&&!$("#student-preview-options")?.contains(document.activeElement))displayPicker(false);
});
document.addEventListener("focusin",e=>{
 if(!e.target.closest?.(".student-preview-picker"))dismissPicker();
});
function exitStudentPreview(){
 if(!studentPreview||!studentViewBackup)return;
 const backup=studentViewBackup;
 Object.assign(state,backup.state);practice=backup.practice;diagnosticRun=backup.diagnosticRun;
 studentMode=false;studentPreview=false;studentActiveLesson=false;studentViewBackup=null;notice="";
 try{syncProgress();}catch(_){saveFailed=true;}
 const hash=backup.hash||"#/home";
 if(window.history?.replaceState)window.history.replaceState({},"",hash);
 else if(window.location)window.location.hash=hash;
 render(true);if(window.scrollTo)window.scrollTo({top:0,behavior:"auto"});
}

function showNotice(message){notice=message;const el=$("#global-announcer");if(el){el.textContent=message;el.classList?.add("is-visible");}}
let saveFailed=false;
// A teacher link often opens a second tab. Merge only the checkpoints that
// changed there, keeping this tab's lesson, focus and unsaved answers intact.
function syncProgress(){
 const raw=localStorage.getItem(KEY);
 if(!raw||raw===lastSaved)return false;
 const newer=JSON.parse(raw),before=JSON.parse(lastSaved);
 let changed=false;
 for(const key of ["records","diagnostics","legacyDone"]){
  const old=before[key]||{},fresh=newer[key]||{};
  for(const id of new Set([...Object.keys(old),...Object.keys(fresh)])){
   const prior=JSON.stringify(old[id]),incoming=fresh[id],here=state[key][id];
   if(JSON.stringify(incoming)===prior)continue;
   if(JSON.stringify(here)!==prior&&!(incoming?.completed&&!here?.completed))continue;
   if(incoming===undefined)delete state[key][id];else state[key][id]=incoming;
   if(key==="records"&&id!==state.lessonId)delete practice[id];
   changed=true;
  }
 }
 if(newer.name!==before.name&&state.name===before.name)state.name=newer.name||"Learner";
 lastSaved=raw;
 return changed;
}
function persist(){
 if(studentPreview)return;
 try{
  syncProgress();
  const data={schemaVersion:STORAGE_SCHEMA,name:state.name,grade:state.grade,recommendedGrade:state.recommendedGrade,gradeChosen:state.gradeChosen,track:state.track,reading:state.reading,records:state.records,diagnostics:state.diagnostics,legacyDone:state.legacyDone};
  const raw=JSON.stringify(data);
  localStorage.setItem(KEY,raw);lastSaved=raw;saveFailed=false;
 }catch(_){saveFailed=true;notice="Progress cannot be saved in this browser. Avoid private or restricted browsing modes.";}
}
window.addEventListener("storage",event=>{
 if(event.key!==KEY&&event.key!==null)return;
 if(event.newValue===null){
  // Do not let a stale tab put cleared work back on a shared device.
  // Changing only the hash would let the student router save the old state.
  lastSaved="{}";
  if(!studentPreview)resetLocalProfile();
  else if(studentViewBackup){
   Object.assign(studentViewBackup.state,{...defaults,records:{},legacyDone:{},diagnostics:{}});
   studentViewBackup.practice={};studentViewBackup.diagnosticRun=null;studentViewBackup.hash="#/welcome";
  }
  return;
 }
 if(studentPreview)return;
 try{
  if(syncProgress()&&(!studentActiveLesson&&state.page==="student"||state.page==="home"||state.page==="courses")&&!$("dialog[open]"))render(false);
 }catch(_){saveFailed=true;}
});
if(migratedLegacy)persist();
function count(grade){const a=LESSONS.filter(l=>l.grade===+grade);return {done:a.filter(l=>state.records[l.id]?.completed).length,total:a.length}}
function summary(grade){const k=count(grade);return Math.round(k.done/k.total*100)}
function currentLesson(){return LESSON_BY_ID[state.lessonId]}
function getRecord(id){if(!state.records[id])state.records[id]={attempts:0,practicePassed:false,reflected:false,completed:false,lastStage:0};return state.records[id]}
function stageName(record){
 if(!record)return "Not started";
 if(record.completed)return "Completed";
 if(record.transferPassed&&record.currentStage===4)return "Ready to finish";
 if(record.currentStage===0&&Number.isInteger(record.topicIndex))return "Idea "+(record.topicIndex+1)+" of 3";
 if(record.currentStage===1)return "Compare responses";
 if(record.currentStage===2)return "Practice";
 if(record.currentStage>=3){
  const n=cleanProject(record.project).step;
  if(record.currentStage===3)return !record.applied&&n<9?"Case 1 · Step "+(n+1)+" of 9":"Apply";
  return n<18?"Case 2 · Step "+(Math.max(0,n-9)+1)+" of 9":record.decisionPassed?"Final check":"Use the evidence";
 }
 if(record.applied)return "Ready to transfer";if(record.practicePassed)return "Ready to apply";if(record.knowledgePassed&&record.modelSeen)return "Practising";if(record.knowledgePassed)return "Exploring examples";if(Number.isInteger(record.topicIndex))return "Idea "+(record.topicIndex+1)+" of 3";return "Not started";}
function hasLearningCheckpoint(record){return !!(record&&(Number.isInteger(record.topicIndex)||record.knowledgePassed||record.modelSeen||record.practicePassed||(record.lastStage||0)>=1));}
function resumeLesson(grade){return LESSONS.filter(l=>{const record=state.records[l.id];return l.grade===+grade&&record&&!record.completed&&hasLearningCheckpoint(record);}).sort((a,b)=>(state.records[b.id].lastOpenedAt||0)-(state.records[a.id].lastOpenedAt||0))[0]||null;}
function checkpoint(id,stage){const record=getRecord(id);record.lastStage=Math.max(record.lastStage||0,stage);
 const w=practice[id];
 if(w&&stage===0){record.topicIndex=w.topicIndex;record.maxTopic=w.maxTopic;}
 if(!record.completed)record.currentStage=stage;
 record.lastOpenedAt=Date.now();persist();}
function gradeLane(grade,track){const n=pathInfo(grade,track);const pct=Math.round(n.done/n.total*100);return '<div class="lane lane-'+track+'"><div class="lane-top"><span>'+trackLabel(track)+'</span><strong>'+n.done+' / '+n.total+'</strong></div>'+progressBar(pct,trackLabel(track)+' modules practised')+'</div>';}
function ideaIndex(n){return Number.isInteger(n)?Math.min(2,Math.max(0,n)):0;}
function getPractice(id){if(!practice[id]){const act=ACTIVITIES[id];const r=state.records[id]||{};const maxStage=r.completed||r.applied?4:r.practicePassed?3:r.knowledgePassed?(r.modelSeen?2:1):0;const savedStage=Number.isInteger(r.currentStage)&&!r.completed?r.currentStage:Number.isInteger(r.lastStage)?r.lastStage:0;
 const topic=Number.isInteger(r.topicIndex)?ideaIndex(r.topicIndex):r.knowledgePassed?2:0;
 practice[id]={stage:Math.max(0,Math.min(savedStage,maxStage)),selected:null,sort:{},order:act&&act.kind==="sequence"?act.start.slice():[],checked:false,feedback:null,topicIndex:topic,maxTopic:r.knowledgePassed?2:Math.max(topic,ideaIndex(r.maxTopic)),knowledgeAnswer:null,knowledgeFeedback:null,modelSeen:!!r.modelSeen,coachMode:"independent",labMode:null,labModesSeen:[],labTuning:{},seniorMilestones:{},knowledgeMisses:0,context:0,applyChoice:null,applyMulti:{},applySort:{},applyOrder:[],applyFeedback:null,transferChoice:null,transferFeedback:null,synthesisChoice:null,synthesisFeedback:null};}return practice[id]}
function pathInfo(grade,track){const a=LESSONS.filter(l=>l.grade===+grade && l.track===track);return {done:a.filter(l=>state.records[l.id]?.completed).length,total:a.length}}
function score(grade){const d=state.diagnostics[grade];if(!d||!d.completed)return null;const correct={};d.answers.forEach((answer,i)=>{correct[DIAGNOSTICS[grade][i][0]]=answer===DIAGNOSTICS[grade][i][3]});const cap=["A1","A2","A3"].filter(s=>correct[s]).length;const jud=["B1","B2","B3"].filter(s=>correct[s]).length;return {correct,capacity:cap,judgement:jud};}
function recs(grade){const s=score(grade);return ["capacity","judgement"].map(track=>{
 const options=LESSONS.filter(l=>l.grade===grade && l.track===track).map(l=>{
 const r=state.records[l.id];const tried=r?.practicePassed;const done=r?.completed;
 const needs=s?!s.correct[l.strand]:true;
 const needsSupport=(r?.attempts||0)>=2&&!tried;
 const priority=(done?10:0)+(tried?3:0)+(needs?0:1)-(needsSupport?2:0);
 return {lesson:l,priority,reason:done?"Revisit to apply your learning in a new context":needsSupport?"Return to this lesson with a different support choice. Earlier attempts are information, not a grade.":s?(needs?"Your starting snapshot suggests practice here could help.":"Build on what you already noticed in your starting snapshot."):"A useful starting point in this pathway."};
 }).sort((a,b)=>a.priority-b.priority);
 return options[0];
});}
function pickNext(grade,track="all"){const options=recs(grade).filter(x=>track==="all"||x.lesson.track===track);const incomplete=options.filter(x=>!state.records[x.lesson.id]?.completed);if(!incomplete.length)return options[0];return incomplete.sort((a,b)=>{const da=pathInfo(grade,a.lesson.track).done,db=pathInfo(grade,b.lesson.track).done;if(da!==db)return da-db;const s=score(grade);if(s){const sa=a.lesson.track==="capacity"?s.capacity:s.judgement,sb=b.lesson.track==="capacity"?s.capacity:s.judgement;return sa-sb;}return 0;})[0];}
const progressBar=(percent,label="Modules practised")=>'<div class="progress-line" role="progressbar" aria-label="'+esc(label)+'" aria-valuenow="'+percent+'" aria-valuemin="0" aria-valuemax="100"><div class="progress-fill" style="width:'+percent+'%"></div></div>';
function trackLabel(track){return track==="capacity"?"AI Capacity":"AI Judgement"}
const stageTitle=g=>GRADES[g]?.headline||"Learning stage";
const stageLabel=g=>stageTitle(g)+" · Recommended Grade "+g;
const BRAND_MARK='<img src="./assets/brand/mark.svg?v=aisg-grey-20261116f" alt="" class="brand-emblem" width="48" height="48" decoding="async">';
// The same six primary links are used across every teacher-facing page.
const PRIMARY_PAGES=[["home","Home"],["curriculum","Curriculum"],["teacher-guides","Teaching Guides"],["educators","Educator Course"],["effectiveness-matrix","Effectiveness Matrix"],["about","About"]];
function siteMenuItems(item){return PRIMARY_PAGES.map(([page,label])=>item(page,label)).join("");}
function mobileMenu(){
 const item=(action,label)=>'<button type="button" data-action="'+action+'" '+(state.page===action?'aria-current="page"':'')+'>'+label+'</button>';
 return '<details class="mobile-menu"><summary aria-label="Open navigation menu">☰</summary><nav class="mobile-menu-links" aria-label="Mobile navigation">'+
 siteMenuItems(item)+
 '<button type="button" data-action="reading" aria-pressed="'+(state.reading==="comfortable")+'">'+(state.reading==="comfortable"?"Standard reading size":"Larger reading size")+'</button></nav></details>';
}
function nav(){
 const comfort='<button class="comfort-toggle" data-action="reading" aria-pressed="'+(state.reading==="comfortable")+'" title="Toggle comfortable reading size" aria-label="'+(state.reading==="comfortable"?"Use standard text size":"Use larger text for reading")+'">Aa</button>';
 const item=(page,label)=>'<button class="navlink '+(state.page===page?"active":"")+'" data-action="'+page+'" '+(state.page===page?'aria-current="page"':'')+'>'+label+'</button>';
 return '<header class="topbar"><a href="'+(state.gradeChosen?"#/home":"#/welcome")+'" class="brand" data-action="'+(state.gradeChosen?"home":"enter")+'">'+BRAND_MARK+'<span class="brand-wordmark"><strong>AI Capacity <i>×</i> Judgement</strong></span><span class="brand-wordmark-short">AI C<span>×</span>J</span><span class="sr-only">Home</span></a><nav class="top-actions" aria-label="Primary navigation">'+siteMenuItems(item)+comfort+'</nav>'+mobileMenu()+'</header>';
}
function foot(){return '<footer class="footer"><div class="row">'+BRAND_MARK+'<span class="footer-signature"><strong>AI Capacity × Judgement</strong><small>Growing capacity. Practising judgement.</small></span></div><span class="license">'+(state.page==="effectiveness-matrix"?"CC BY-NC-SA 4.0":"© 2026 Tim Evans · CC BY-NC-SA 4.0")+'</span></footer>';}
function linkLesson(l,why){const record=state.records[l.id]||{},started=hasLearningCheckpoint(record),previously=!!state.legacyDone[l.id]&&!record.completed&&!started,stage=previously?"Previously explored":stageName(record),st=STRANDS.find(s=>s.id===l.strand),action=record.completed?"Revisit":started?"Continue":"Explore";return '<button type="button" class="lesson-card track-'+l.track+'" data-lesson="'+l.id+'"><div class="lesson-tag"><span>'+'<b class="module-id">'+esc(l.id)+'</b> · '+esc(st.name)+'</span><span class="lesson-status '+(record.completed?"complete":previously?"legacy":started?"in-progress":"")+'">'+(record.completed?"✓ ":"")+stage+'</span></div><h3>'+esc(l.title)+'</h3><p>'+esc(l.studentGoal || l.objective)+'</p>'+(why?'<p class="recommend-reason">'+esc(why)+'</p>':"")+'<div class="end"><span>'+trackLabel(l.track)+'</span><span aria-hidden="true">'+action+' module ↗</span></div></button>';}


function progressionBridgeHtml(l){
 const p=SCOPE_SEQUENCE[l.grade],now=p?.strands[l.strand],prior=SCOPE_SEQUENCE[l.grade-1]?.strands[l.strand],next=SCOPE_SEQUENCE[l.grade+1]?.strands[l.strand];
 if(!now)return "";
 return '<details class="learning-progression"><summary>Why this matters now: '+esc(SPIRAL_LABELS[l.strand])+'</summary><div class="learning-progression-body">'+
 '<p><strong>New thinking:</strong> '+esc(now[0])+'</p>'+
 (prior?'<p><strong>Optional earlier connection (Grade '+(l.grade-1)+'):</strong> '+esc(prior[0])+'</p>':'')+
 '<p><strong>A misconception to challenge:</strong> '+esc(now[1])+'</p>'+
 (next?'<p><strong>Next level (Grade '+(l.grade+1)+'):</strong> '+esc(next[0])+'</p>':'')+
 '<p class="small muted">Earlier grades are not prerequisites. Show your reasoning in this lesson.</p></div></details>';
}
function gradeMissionHtml(grade){
 const m=SCOPE_SEQUENCE[grade]?.challenge;if(!m)return "";
 return '<section class="grade-mission" aria-labelledby="grade-mission-heading"><div class="eyebrow">Independent challenge · Both pathways together</div>'+
 '<h2 id="grade-mission-heading">'+esc(m.title)+'</h2><p class="grade-mission-question">'+esc(m.question)+'</p>'+
 '<details class="grade-mission-details"><summary>Open task, evidence and feedback guidance</summary><div>'+
 '<h3>Investigate and create</h3><p>'+esc(m.task)+'</p>'+
 '<h3>What you must demonstrate</h3><p>'+esc(m.evidence)+'</p><h3>Success criteria</h3><ul>'+m.criteria.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul>'+
 '<h3>Seek critique and revise</h3><p>'+esc(m.feedback)+'</p>'+
 '<h3>Try somewhere unfamiliar</h3><p>'+esc(m.transfer)+'</p>'+
 '<p class="small muted">Keep actual student work in approved school storage. A teacher or audience must review evidence; this is not an automatically assessed task.</p>'+
 '</div></details></section>';
}
function scopeSequenceHtml(){
 return '<section class="scope-sequence" aria-labelledby="scope-heading"><div class="eyebrow">The seven-year progression</div>'+
 '<h2 id="scope-heading">From recognising AI to shaping its consequences.</h2>'+
 '<p>The same six strands develop across grades. Students can enter at their own level; earlier grades are never required prerequisites.</p>'+
 '<ol class="scope-grade-list">'+Object.entries(SCOPE_SEQUENCE).map(([g,p])=>
 '<li class="scope-grade-item"><div class="scope-grade-number"><small>GRADE</small><strong>'+g+'</strong></div>'+
 '<div><strong>'+esc(GRADES[g].headline)+' · '+esc(p.stage)+'</strong><p>'+esc(p.step)+'</p>'+
 '<span class="small muted">Core idea: '+esc(p.concept)+'</span><p class="scope-evidence"><strong>Performance challenge:</strong> '+esc(p.challenge.title)+'</p></div></li>').join("")+'</ol>'+
 '<details class="scope-strands"><summary>Explore all six strand progressions, G6–12</summary>'+
 '<div class="scope-strand-grid">'+STRANDS.map(strand=>'<section><h3>'+esc(strand.id+' · '+strand.name)+'</h3>'+
 '<ol>'+Object.entries(SCOPE_SEQUENCE).map(([g,p])=>'<li><strong>G'+g+'</strong> '+esc(p.strands[strand.id][0])+'</li>').join("")+'</ol></section>').join("")+'</div></details></section>';
}
function seniorStudioBanner(){
 if(state.grade<11)return "";
 const final=state.grade===12,project=final?"12-A3":"11-A3";
 const stages=final?["Define the need","Investigate alternatives","Prototype and test","Revise from evidence","Defend impact"]:["Frame the research","Evaluate evidence","Design a response","Test and revise","Defend conclusions"];
 const record=state.records[project]||{},label=record.completed?"Revisit your project":record.knowledgePassed?"Continue your investigation":"Begin your independent project";
 return '<section class="senior-studio" aria-label="Diploma inquiry and design">'+
 '<div class="senior-studio-heading"><div><div class="eyebrow">DIPLOMA PROGRAMME · DP'+(state.grade-10)+' · GRADE '+state.grade+'</div>'+
 '<h2>'+esc(GRADES[state.grade].headline)+': independent inquiry</h2>'+
 '<p>'+esc(GRADES[state.grade].subtitle)+' Investigate independently, make defensible choices and gather evidence of genuine work.</p></div>'+
 '<button class="btn btn-outline" data-lesson="'+project+'">'+project+' · '+label+' →</button></div>'+
 '<div class="senior-milestone-strip" aria-label="Suggested inquiry stages">'+stages.map((name,i)=>'<span class="senior-milestone-chip"><small>'+(i+1)+'</small>'+esc(name)+'</span>').join("")+'</div>'+
 '<details class="senior-bridge"><summary>New to AI Capacity × Judgement? Start with the foundations</summary>'+
 '<p>You do not need to complete earlier grades. Begin by considering how AI can fail, how claims are verified and when human judgement or non-use matters. The six-question check-in can suggest where to focus, while lessons offer hints and offline alternatives.</p>'+
 '<button class="btn btn-outline btn-small" data-action="diagnostic">Try the Grade '+state.grade+' starting snapshot →</button></details>'+
 '<p class="small muted">An interdisciplinary learning resource, not an IB-endorsed course or credential. Authentic project evidence requires educator and stakeholder review.</p></section>';
}
function seniorPortfolioHtml(l,w){
 if(l.grade<11||!CAPSTONE_GUIDES[l.id])return "";
 const guide=CAPSTONE_GUIDES[l.id],checks=w.seniorMilestones||{},total=guide.phases.length,marked=guide.phases.filter((x,i)=>checks[i]).length;
 return '<section class="senior-portfolio" aria-label="Independent evidence portfolio">'+
 '<div class="eyebrow">Project portfolio · Milestone evidence</div><h3>Keep track of your project</h3>'+
 '<p>Tick a step when you have something to show your teacher. These ticks are for you. They clear when you reload the page.</p>'+
 '<p class="senior-portfolio-progress" role="status">'+marked+' of '+total+' planning milestones marked · human review still required</p>'+
 '<div class="senior-portfolio-checklist">'+guide.phases.map((phase,i)=>'<label class="senior-portfolio-check"><input type="checkbox" data-senior-milestone="'+i+'" '+(checks[i]?"checked":"")+'><span><strong>Phase '+(i+1)+'</strong>'+esc(phase)+'</span></label>').join("")+'</div>'+
 '<p class="small muted">Keep your files and feedback in the place your school recommends.</p></section>';
}
function studentHome(justFinished){
 return window.StudentModeUI.home(LESSONS,state.records,studentPreview,state.grade,GRADES[state.grade].headline,hasLearningCheckpoint,stageName,saveFailed,!studentMode,justFinished);
}
function home(){
 if(window.StudentModeUI.latestFinish(LESSONS.filter(l=>l.grade===state.grade),state.records))return studentHome();
 const n=count(state.grade),pct=summary(state.grade),resume=resumeLesson(state.grade),taken=score(state.grade);
 const target=resume?'data-lesson="'+resume.id+'"':'data-action="courses"';
 const label=resume?'Continue '+esc(resume.id):'Choose a module';
 return '<main id="main-content" class="page dashboard-home">'+
 '<section class="dashboard-hero max"><div class="dashboard-copy"><div class="eyebrow">Grade '+state.grade+'</div>'+
 '<h1 id="main-title" tabindex="-1">My Learning</h1>'+
 '<p class="hero-lead">'+(resume?esc(resume.title)+' · '+stageName(state.records[resume.id]):n.done===n.total?'All six modules are complete. You can open any of them again.':'Choose the module your teacher gave you.')+'</p>'+
 '<div class="hero-buttons"><button class="btn" '+target+'>'+label+' →</button></div>'+
 '<div class="dashboard-secondary-links" aria-label="Other learning routes">'+(resume?'<button class="btn btn-text" data-action="courses">All modules</button>':'')+
 '<button class="btn btn-text" data-action="switch-grade">Change grade</button><button class="btn btn-text" data-action="snapshot">My progress</button></div></div>'+
 '<a class="dashboard-meter dashboard-meter--action" href="'+(resume?'#/lesson/'+resume.id:'#/grade/'+state.grade)+'" '+target+'>'+
 '<div class="progress-orbit" style="--progress:'+pct+'%"><div class="orbit-inner"><strong>'+n.done+'<span> / '+n.total+'</span></strong><small>Modules completed</small></div></div><span class="dashboard-meter-action">'+label+' →</span></a></section>'+
 (n.done===n.total?'<div class="max">'+certificate()+'</div>':"")+seniorStudioBanner()+'<section class="dashboard-main max" aria-label="Your modules">'+
 '<div class="dashboard-lanes"><button class="dashboard-lane capacity-lane" data-action="track" data-track="capacity"><span class="lane-tag">PATHWAY 01 <span aria-hidden="true">◇</span></span><h3>AI Capacity</h3><p>Understand, work with and create using AI.</p>'+gradeLane(state.grade,"capacity")+'<span class="lane-link">Explore Capacity →</span></button>'+
 '<button class="dashboard-lane judgement-lane" data-action="track" data-track="judgement"><span class="lane-tag">PATHWAY 02 <span aria-hidden="true">✳</span></span><h3>AI Judgement</h3><p>Question, evaluate and decide when AI belongs.</p>'+gradeLane(state.grade,"judgement")+'<span class="lane-link">Explore Judgement →</span></button></div>'+

 '<button class="btn btn-outline" data-action="'+(taken?"snapshot":"diagnostic")+'">'+(taken?"View my learning snapshot":"Optional check-in · 6 questions")+'</button></section></main>';
}
function trackCards(){return '<div class="track-grid">'+Object.entries(TRACKS).map(([track,t])=>'<div class="track-card '+t.color+'"><div class="track-label">Pathway '+(track==="capacity"?"01":"02")+'</div><h2>'+esc(t.name)+'</h2><p>'+esc(t.tagline)+'</p><button class="btn btn-small" data-action="track" data-track="'+track+'">Explore '+(track==="capacity"?"capacity":"judgement")+' →</button></div>').join("")+'</div>';}
function courses(){const g=GRADES[state.grade],k=count(state.grade),s=score(state.grade),resuming=resumeLesson(state.grade),showResume=resuming&&(state.track==="all"||state.track===resuming.track),all=LESSONS.filter(l=>l.grade===state.grade&&(state.track==="all"||l.track===state.track)),total=LESSONS.filter(l=>l.grade===state.grade).length;return '<main id="main-content" class="course-page max page"><section class="course-intro"><div class="course-heading-row"><div><div class="eyebrow">Grade '+state.grade+(state.grade>=11?' · DP'+(state.grade-10):'')+'</div><h1 id="main-title" tabindex="-1" class="course-title">'+esc(g.headline)+'</h1><p class="stage-recommendation">Choose the module your teacher gave you.</p></div><div class="course-progress"><strong>'+k.done+' <small>/ '+total+'</small></strong><span>Modules practised</span>'+progressBar(summary(state.grade))+'</div></div><div class="course-grade-scope"><span aria-hidden="true">◈</span> Six modules · Allow about 40 minutes online for each</div><button type="button" class="btn btn-outline btn-small" data-action="switch-grade">Change grade →</button></section><nav class="course-switcher" aria-label="Module pathways">'+[["all","All modules",total],["capacity","AI Capacity",LESSONS.filter(l=>l.grade===state.grade&&l.track==="capacity").length],["judgement","AI Judgement",LESSONS.filter(l=>l.grade===state.grade&&l.track==="judgement").length]].map(x=>'<button data-action="track" data-track="'+x[0]+'" class="course-filter '+(state.track===x[0]?"selected":"")+'" aria-pressed="'+(state.track===x[0])+'">'+x[1]+' <span>'+x[2]+'</span></button>').join("")+'</nav>'+
 certificate()+(showResume?'<button type="button" class="btn resume-module" data-lesson="'+resuming.id+'">Continue '+resuming.id+' · '+esc(resuming.title)+' →</button>':'')+
 '<section class="course-library" aria-labelledby="all-lessons-heading"><div class="section-top compact"><div><h2 id="all-lessons-heading" class="smaller-heading">'+(state.track==="all"?"All "+total+" modules":trackLabel(state.track))+'</h2></div><span class="small muted">'+all.filter(l=>state.records[l.id]?.completed).length+' of '+all.length+' practised</span></div>'+["capacity","judgement"].filter(track=>state.track==="all"||state.track===track).map(track=>'<div class="strand-heading">'+(track==="capacity"?"01 · AI Capacity":"02 · AI Judgement")+' <span class="strand-count">'+pathInfo(state.grade,track).done+' / 3 practised</span></div><div class="lesson-grid">'+all.filter(l=>l.track===track).map(l=>linkLesson(l)).join("")+'</div>').join("")+'</section><button class="btn btn-outline btn-small" data-action="'+(s?"snapshot":"diagnostic")+'">'+(s?"See my snapshot":"Optional check-in · 6 questions")+'</button>'+seniorStudioBanner()+gradeMissionHtml(state.grade)+'<div class="course-privacy"><span class="privacy-icon" aria-hidden="true">⌁</span> '+(saveFailed?"Your progress could not be saved.":"Your progress stays in this browser.")+'</div></main>';}
function beginDiagnostic(){diagnosticRun={grade:state.grade,index:0,answers:Array(6).fill(null)};goto("diagnostic")}
// These are display positions only. Saved snapshots still use the original option index.
const checkInPositions={6:[2,0,1,0,2,1],7:[0,2,2,1,0,1],8:[1,2,0,1,0,2],9:[1,0,2,2,1,0],10:[2,1,0,0,1,2],11:[0,2,1,2,0,1],12:[1,0,0,2,2,1]};
function checkInOrder(grade,index,key){
 const start=(key-checkInPositions[grade][index]+3)%3;
 return [start,(start+1)%3,(start+2)%3];
}
function diagnostic(){if(!diagnosticRun||diagnosticRun.grade!==state.grade){diagnosticRun={grade:state.grade,index:0,answers:Array(6).fill(null)}}const d=diagnosticRun,idx=d.index,q=DIAGNOSTICS[d.grade][idx],strand=STRANDS.find(s=>s.id===q[0]);return '<main id="main-content" class="lesson-layout page"><button class="back" data-action="courses">← Back to modules</button><div class="lesson-panel"><div class="eyebrow">Grade '+d.grade+' · Starting snapshot</div><h1 id="main-title" tabindex="-1">Which ideas could you practise?</h1><div class="check-progress"><span>Question '+(idx+1)+' of 6</span><span>'+trackLabel(strand.track)+'</span></div><div class="step-meter" role="progressbar" aria-label="Check-in question progress" aria-valuemin="0" aria-valuemax="6" aria-valuenow="'+(idx+1)+'"><div style="width:'+((idx+1)/6*100)+'%"></div></div>'+readingTools(wordHelp(KNOWLEDGE[d.grade+"-"+q[0]]),state.reading==="comfortable")+'<div class="step-content"><fieldset class="challenge-box"><legend id="diagnostic-question" tabindex="-1">'+esc(q[1])+'</legend><p class="small muted">Choose one answer.</p><div class="option-list">'+checkInOrder(d.grade,idx,q[3]).map((i,position)=>'<label class="option '+(d.answers[idx]===i?"chosen":"")+'"><input type="radio" name="diagnostic-choice" value="'+i+'" '+(d.answers[idx]===i?"checked":"")+'><span class="option-letter">'+String.fromCharCode(65+position)+'</span><span>'+esc(q[2][i])+'</span></label>').join("")+'</div></fieldset></div><div class="step-controls"><button class="btn btn-outline" data-action="diag-prev" '+(idx===0?"disabled":"")+'>← Previous</button><button class="btn" data-action="diag-next" '+(d.answers[idx]===null?"disabled":"")+'>'+(idx===5?"See my learning snapshot →":"Continue →")+'</button></div><p class="privacy-note">Only your choices and the resulting practice suggestions are saved to this browser. You can retake the snapshot whenever you want.</p></div></main>';}
function quadrant(){
 const areas=[
 ["low-high","Build practical capacity","Use thoughtful decisions as a springboard to experiment and create."],
 ["high-high","Transfer into new challenges","Combine capability and discernment in situations that matter."],
 ["low-low","Explore the foundations","Learn how AI works, practise with examples and ask curious questions."],
 ["high-low","Pause, question and verify","Pair technical fluency with evidence, purpose and consequences."]
 ];
 return '<div class="quadrant-map" role="group" aria-label="Four possible learning moves across AI Capacity and AI Judgement"><div class="quad-axis-top">Growing judgement ↑</div><div class="quadrant">'+areas.map(([id,name,desc])=>'<div class="quad quad-'+id+'"><h3>'+esc(name)+'</h3><p>'+esc(desc)+'</p></div>').join("")+'</div><div class="quad-bottom">← Building capacity <span>Growing capacity →</span></div></div>';
}
function reviewAnswers(grade){const d=state.diagnostics[grade];if(!d||!d.completed)return "";return '<details class="answer-review"><summary>Review my six starting decisions and feedback</summary><ol>'+(d.edition===2?DIAGNOSTICS:ORIGINAL_CHECK_INS)[grade].map((q,i)=>'<li><strong>'+esc(q[1])+'</strong><p class="small">Your choice: '+esc(q[2][d.answers[i]])+'</p><p class="small '+(d.answers[i]===q[3]?"complete":"")+'">Most defensible choice: '+esc(q[2][q[3]])+'</p><p class="small muted">'+esc(q[4])+'</p></li>').join("")+'</ol></details>';}
function snapshot(){
 const results=score(state.grade),total=count(state.grade),recommended=recs(state.grade);
 const checkIn=results?
 '<section class="learning-evidence" aria-label="Optional starting check-in evidence"><div class="section-top compact"><div><div class="eyebrow">A snapshot, not a grade</div><h2>Your six starting choices</h2></div><button class="btn btn-outline btn-small" data-action="retake">Retake check-in</button></div>'+
 '<p class="small muted">Three questions in each pathway offer a starting clue. They do not measure your overall ability or determine where you belong.</p>'+
 '<div class="learning-evidence-grid"><div class="info-card"><h3>AI Capacity</h3><p class="learning-sample-number">'+results.capacity+' <span>of 3 starting choices</span></p><p class="small muted">Responses that aligned with the modelled approach.</p></div><div class="info-card"><h3>AI Judgement</h3><p class="learning-sample-number">'+results.judgement+' <span>of 3 starting choices</span></p><p class="small muted">Responses that aligned with the modelled approach.</p></div></div>'+
 '<div class="info-card learning-strands"><h3>Six strands, six starting clues</h3><div class="strand-results">'+STRANDS.map(st=>'<div><span>'+st.id+' · '+esc(st.name)+'</span><strong class="'+(results.correct[st.id]?"complete":"")+'">'+(state.records[state.grade+"-"+st.id]?.practicePassed?"✓ Practice check passed":results.correct[st.id]?"✓ Encouraging starting answer":"↗ Worth revisiting")+'</strong></div>').join("")+'</div></div>'+
 reviewAnswers(state.grade)+'</section>'+
 '<section class="snapshot-map"><div class="section-top compact"><div><div class="eyebrow">A lens for reflection</div><h2>Many ways to grow</h2></div></div>'+quadrant()+'<p class="quad-disclaimer">The quadrant is a conversation tool, not a placement system. Stronger evidence comes from explaining decisions, trying real tasks and applying what you learn in another context.</p></section>':
 '<section class="learning-checkin-panel"><div><div class="eyebrow">Optional starting check-in</div><h2>Curious where to focus next?</h2><p>Six low-stakes questions can suggest skills to practise. You can start any lesson without taking the check-in, and its results are never a grade.</p></div><button class="btn" data-action="diagnostic">Try six questions →</button></section>';
 return '<main id="main-content" class="max section page learning-page">'+
 '<div class="eyebrow">Your learning · '+esc(stageLabel(state.grade))+'</div><h1 id="main-title" tabindex="-1">Your learning is taking shape.</h1>'+
 '<p class="hero-lead learning-intro">You grow by understanding, trying things, questioning your choices and improving your work. These markers show practice, not grades.</p>'+
 '<section class="learning-progress-section" aria-label="Module progress"><div class="section-top compact"><div><div class="eyebrow">Your two pathways</div><h2>Progress at a glance</h2></div><span class="learning-total">'+total.done+' of '+total.total+' modules practised</span></div>'+
 '<div class="learning-progress-grid">'+["capacity","judgement"].map(track=>'<article class="learning-progress-card learning-progress-'+track+'"><div class="eyebrow">'+(track==="capacity"?"Pathway 01":"Pathway 02")+'</div><h3>'+trackLabel(track)+'</h3><p>'+(track==="capacity"?"Understand, experiment and create with AI.":"Question, verify and make thoughtful choices.")+'</p>'+gradeLane(state.grade,track)+'<button class="btn btn-outline btn-small" data-action="track" data-track="'+track+'">Explore '+trackLabel(track)+' →</button></article>').join("")+'</div></section>'+
 checkIn+
 '<section class="learning-next-section"><div class="section-top compact"><div><div class="eyebrow">Keep developing</div><h2>What could you try next?</h2></div></div><div class="lesson-grid">'+recommended.map(x=>linkLesson(x.lesson,x.reason)).join("")+'</div></section>'+
 '<div class="learning-return"><button class="btn btn-outline" data-action="courses">See all Grade '+state.grade+' modules →</button></div></main>';
}
function activityDescription(a){return a.intro||""}
function lessonSteps(){return ["Learn","Model","Practise","Apply","Transfer"];}
function coachingOptions(l,w,r){
 const guide=LEARNING_SCAFFOLDS[l.id];
 const needsSupport=!!(w.feedback&&!w.feedback.passed)||(r.attempts||0)>=2&&!r.practicePassed;
 const suggested=needsSupport?"support":r.practicePassed?"stretch":"independent";
 const messages={support:"Try a smaller step. Read the clue, then try again.",stretch:"You passed. Try the idea in a harder situation.",independent:"Try it yourself or choose a clue."};
 const choices=[["independent","Work it out"],["support","Use a clue"],["stretch","Go further"]];
 const selector='<div class="learning-coach-choices" role="group" aria-label="Choose your learning pathway">'+choices.map(([mode,label])=>'<button type="button" class="learning-coach-choice '+(w.coachMode===mode?"is-active":"")+'" data-action="coach-route" data-route="'+mode+'" aria-pressed="'+(w.coachMode===mode)+'">'+label+(suggested===mode?'<span class="learning-coach-suggested">Suggested</span>':"")+'</button>').join("")+'</div>';
 let panel='';
 if(w.coachMode==="support"){
  panel='<div class="learning-coach-panel" id="coach-panel" tabindex="-1"><h4>A smaller step</h4><p>'+esc(guide.support)+'</p><p><strong>Your goal</strong><br>'+esc(guide.criteria[0])+'</p><p><strong>Key word</strong><br> '+esc(guide.notice)+'</p><button type="button" class="btn btn-outline btn-small" data-action="coach-revisit">Look at the worked example again</button></div>';
 }else if(w.coachMode==="stretch"){
  panel='<div class="learning-coach-panel learning-coach-panel--stretch" id="coach-panel" tabindex="-1"><h4>Try a deeper challenge</h4><p>'+esc(guide.stretch)+'</p><p><strong>Try another example</strong><br>'+esc(guide.transfer)+'</p><p class="small muted">Try this on your own or with a partner.</p></div>';
 }
 return '<section class="learning-coach" aria-label="Choose learning support"><div class="learning-coach-top"><h3>Want a clue?</h3><p class="small" id="coach-recommendation">'+esc(messages[suggested])+'</p></div>'+selector+panel+'</section>';
}

function labSettingChoices(key,label,values,current){
 return '<div class="lab-control"><p class="lab-control-label">'+esc(label)+'</p><div class="lab-control-buttons" role="group" aria-label="'+esc(label)+'">'+values.map(([value,title])=>
 '<button type="button" class="lab-adjust-choice '+(current===value?"selected":"")+'" data-action="lab-adjust" data-setting="'+key+'" data-value="'+value+'" aria-pressed="'+(current===value)+'">'+esc(title)+'</button>').join("")+'</div></div>';
}
function labTuningHtml(l,w){
 const lab=LEARNING_LABS[l.id];if(!lab||!w.labMode)return "";
 const mode=w.labMode;
 const settings=w.labTuning?.[mode]||{};
 let controls="";
 if(lab.kind==="discriminate"){
  controls=labSettingChoices("changed","Change the input, then compare the response",[[0,"First input"],[1,"Change the input"]],settings.changed??0);
 }else if(lab.kind==="classifier"){
  const initial=mode==="balanced"?1:0;
  controls=labSettingChoices("oakShade","Add an oak example in dim light",[[0,"Leave out"],[1,"Include"]],settings.oakShade??initial)+
   labSettingChoices("mapleBright","Add a maple example in bright light",[[0,"Leave out"],[1,"Include"]],settings.mapleBright??initial)+
   labSettingChoices("lightingWeight","How strongly does the toy model use lighting?",[[0,"Ignore lighting"],[1,"Normal"],[2,"Twice as much"],[3,"Three times"]],settings.lightingWeight??2);
 }else if(lab.kind==="feed"&&mode==="evidence"){
  controls=labSettingChoices("evidenceWeight","How much should evidence count compared with different voices?",[[20,"20% evidence"],[50,"50% evidence"],[65,"65% evidence"],[90,"90% evidence"]],settings.evidenceWeight??65);
 }else if(lab.kind==="evaluation"){
  controls=labSettingChoices("errorCost","How should we account for the consequences of different failures?",[[0,"Count every failure equally"],[1,"Consider higher-stakes harm"]],settings.errorCost??0);
 }else if(lab.kind==="decision"){
  controls=labSettingChoices("priority","What matters most for this school?",[["inclusion","Inclusive access"],["privacy","Information privacy"],["speed","Time to deliver"]],settings.priority??"inclusion");
 }
 if(["benchmark","provenance","workflow","governance"].includes(lab.kind))controls=seniorLabTuning(lab.kind,settings,mode,labSettingChoices);
 return controls?'<div class="lab-tuning" aria-label="Adjust the investigation"><h4>Change the conditions</h4><p class="small muted">Change one setting. What do you think will happen?</p>'+controls+'</div>':"";
}
function learningLabHtml(l,w){
 const lab=LEARNING_LABS[l.id];if(!lab)return "";
 const seen=w.labModesSeen||[],mode=w.labMode,settings=w.labTuning?.[mode]||{};
 const choices='<div class="lab-choices" role="group" aria-label="Choose the laboratory condition">'+lab.modes.map(([id,label])=>
 '<button type="button" class="lab-choice '+(mode===id?"selected":"")+'" data-action="lab-mode" data-mode="'+id+'" aria-pressed="'+(mode===id)+'">'+esc(label)+'</button>').join("")+'</div>';
 let result="";
 if(mode){
  if(lab.kind==="representation"){
   const out=labRepresentation(mode);
   result='<p><strong>'+out.matches+' of '+out.total+' invented labels match</strong>'+(out.unknown?' · '+out.unknown+' cases need more information':'')+'.</p>'+
    '<div class="lab-table-wrap" role="region" tabindex="0" aria-label="Scrollable representation experiment"><table class="lab-results-table"><caption>Same fictional leaf cases, different available features</caption><thead><tr><th scope="col">Case</th><th scope="col">Selected feature</th><th scope="col">Reference label</th><th scope="col">Toy prediction</th></tr></thead><tbody>'+
    out.rows.map(x=>'<tr><th scope="row">'+esc(x.name)+'</th><td>'+esc(x.observed)+'</td><td>'+esc(x.reference)+'</td><td class="'+(x.unknown?'':x.correct?'lab-correct':'lab-incorrect')+'">'+esc(x.predicted)+'</td></tr>').join("")+'</tbody></table></div>'+
    '<p class="lab-comparison"><strong>Interpretation:</strong> This activity uses a simple rule. The answer can change when you hide a detail.</p>';
   if(seen.includes("colour")&&seen.includes("texture"))result+='<p class="lab-comparison"><strong>Compare:</strong> Colour only: '+labRepresentation("colour").matches+'/4 matching. Texture available: '+labRepresentation("texture").matches+'/4 matching. The cases did not change, only the representation.</p>';
  }else if(lab.kind==="discriminate"){
   const example=labGrade6(mode,settings.changed===1);
   const symbols={timer:"01 · Fixed rule",classifier:"02 · Word sorter",unknown:"03 · Not enough evidence"};
   result='<div class="lab-grade6"><div class="lab-grade6-symbol" aria-hidden="true">'+(mode==="timer"?"◷":mode==="classifier"?"◎":"?")+'</div><div><strong>'+esc(symbols[mode])+'</strong><p>'+esc(example.output)+'</p><p class="lab-interpretation"><strong>What does that show?</strong> '+esc(example.interpretation)+'</p></div></div>';
  }else if(lab.kind==="classifier"){
   const defaults=mode==="balanced"?1:0;
   const extras=[settings.oakShade??defaults,settings.mapleBright??defaults].map((v,i)=>v?i:-1).filter(x=>x>=0);
   const weight=settings.lightingWeight??2;
   const info=labClassify(mode,{extraExamples:extras,lightingWeight:weight});
   result='<p><strong>'+info.trainingCount+' training examples · '+info.correct+' of '+info.total+' test cases matched</strong></p>'+
    '<p class="small muted">This model counts lighting '+weight+' times as much as leaf shape. Change the setting. Which guesses change?</p>'+
    '<div class="lab-table-wrap" role="region" aria-label="Scrollable classifier results" tabindex="0"><table class="lab-results-table"><caption>New leaf photos · Compare the guess with the correct name</caption><thead><tr><th scope="col">Test case</th><th scope="col">Known</th><th scope="col">Predicted</th><th scope="col">Result</th></tr></thead><tbody>'+
    info.rows.map(x=>'<tr><th scope="row">'+esc(x.name)+'</th><td>'+esc(x.expected)+'</td><td>'+esc(x.predicted)+'</td><td class="'+(x.correct?"lab-correct":"lab-incorrect")+'">'+(x.correct?"Match":"Mismatch")+'</td></tr>').join("")+'</tbody></table></div>';
   if(seen.includes("skewed")&&seen.includes("balanced")){
    const a=labClassify("skewed"),b=labClassify("balanced");
    result+='<p class="lab-comparison"><strong>At the start:</strong> Limited data: '+a.correct+'/'+a.total+' correct. More varied data: '+b.correct+'/'+b.total+' correct with the original settings. Four tests cannot show how well it works on all leaves.</p>';
   }
  }else if(lab.kind==="feed"){
   const weight=settings.evidenceWeight??65;
   result='<div class="lab-ranking"><p class="small muted">Ranking uses '+(mode==="attention"?"the fictional attention score.":weight+'% evidence quality and '+(100-weight)+'% representation quality. Both are deliberately invented scores.')+'</p>'+
    '<ol class="lab-feed-list">'+labRankFeed(mode,{evidenceWeight:weight}).map(x=>'<li><div><strong>'+esc(x.title)+'</strong><small>'+esc(x.voice)+'</small></div><span class="lab-score">Score '+x.score+'</span></li>').join("")+'</ol></div>';
   if(seen.includes("attention")&&seen.includes("evidence"))result+='<p class="lab-comparison"><strong>Compare the feeds:</strong> The same five posts appear in a different order. The rule changes which voices you see first.</p>';
  }else if(lab.kind==="evaluation"){
   const report=labEvaluate(mode,settings.errorCost===1);
   result='<p><strong>'+report.passed+' of '+report.total+' invented test cases passed</strong>. This is a tiny classroom sample, not a performance guarantee.</p>'+
    '<ul class="lab-case-list">'+report.cases.map(x=>'<li><span>'+esc(x.name)+'</span><strong class="'+(x.passed?"lab-correct":"lab-incorrect")+'">'+(x.passed?"Met case":"Failed case")+'</strong></li>').join("")+'</ul>'+
    '<p class="small muted">For discussion: '+report.failures.length+' failed cases; '+report.weightedRisk+' fictional concern points under this weighting. These are not medical, safety or model-performance measurements.</p>';
   if(seen.includes("easy")&&seen.includes("mixed"))result+='<p class="lab-comparison"><strong>Compare tests:</strong> The familiar-only test was 4/4; the broader fictional test was 5/8. Which headline would be misleading if shared without scope?</p>';
  }else if(lab.kind==="relationship"){
   const item=LAB_RELATIONSHIP_FEEDBACK[mode];
   result='<h4>'+esc(item.title)+'</h4><p>'+esc(item.message)+'</p><p><strong>Next step:</strong> '+esc(item.next)+'</p><p class="small muted">This is about a fictional chatbot. Do not share private personal experiences here.</p>';
  }else if(lab.kind==="decision"){
   const item=LAB_DESIGN_CHOICES[mode],priority=settings.priority??"inclusion";
   result='<h4>'+esc(item.title)+'</h4><dl class="lab-tradeoffs"><dt>Potential benefit</dt><dd>'+esc(item.strength)+'</dd><dt>Potential limitation</dt><dd>'+esc(item.risk)+'</dd><dt>How to strengthen it</dt><dd>'+esc(item.step)+'</dd></dl>'+
   '<p class="lab-interpretation"><strong>Under your priority:</strong> '+esc(LAB_DESIGN_PRIORITIES[priority])+'</p>';
  }
  if(["benchmark","provenance","workflow","governance"].includes(lab.kind))result=seniorLabRender(lab.kind,mode,settings,seen,esc);
  result='<div class="lab-result" id="lab-result" tabindex="-1" role="status" aria-label="Laboratory observation">'+result+'</div>';
 }
 return '<section class="learning-lab" aria-label="Interactive investigation"><div class="lab-eyebrow">Investigate · Interactive laboratory</div><h3>'+esc(lab.title)+'</h3><p>'+esc(lab.introduction)+'</p>'+
 '<p class="lab-question"><strong>Investigate:</strong> '+esc(lab.question)+'</p>'+choices+labTuningHtml(l,w)+
 (result||'<p class="small muted lab-start-hint">Choose an option. Look at the result. Try a different one.</p>')+
 '<p class="lab-progress" role="status">'+(seen.length>=2?'You tried two options. You can now check your answer below.':seen.length+' of 2 tried · Choose two different options to continue.')+'</p>'+
 '<div class="lab-observation-field"><strong>Compare the evidence</strong><p>What changed when you tried a different option?</p></div><p class="small muted">You can try each option more than once.</p>'+(OFFLINE_LAB_ALTERNATIVES[l.id]?'<details class="lab-offline"><summary>Try this on paper</summary><p>'+esc(OFFLINE_LAB_ALTERNATIVES[l.id])+'</p></details>':'')+'</section>';
}
function inquiryBriefHtml(l){
 const brief=INQUIRY_BRIEFS[l.id];if(!brief)return "";
 return '<section class="inquiry-brief" aria-label="Authentic investigation"><div class="eyebrow">Investigate and create</div><h3>'+esc(brief.title)+'</h3>'+
 '<p class="inquiry-driving-question">'+esc(brief.question)+'</p>'+
 '<div class="inquiry-grid"><div><strong>What to investigate</strong><p>'+esc(brief.try)+'</p></div>'+
 '<div><strong>What evidence to show</strong><p>'+esc(brief.evidence)+'</p></div></div>'+
 '<p class="inquiry-transfer"><strong>Transfer it:</strong> '+esc(brief.transfer)+'</p>'+
 '<p class="small muted">Use teacher-provided sources or approved tools; you can work without a live AI service.</p></section>';
}
function capstoneGuideHtml(l){
 const guide=CAPSTONE_GUIDES[l.id];if(!guide)return "";
 return '<details class="capstone-guide" open><summary>Project guide · '+esc(guide.name)+'</summary><div>'+
 '<h4>Design, test and revise</h4><ol>'+guide.phases.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ol>'+
 '<h4>Evidence to bring to a conference</h4><ul>'+guide.evidence.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul>'+
 '<p><strong>Question for review:</strong> '+esc(guide.review)+'</p>'+
 '<p class="small muted">Your project is reviewed by a teacher or audience using real work, not automatically graded by this website.</p></div></details>';
}
function classroomSupportHtml(l){
 const p=classroomPlan(l);
 return '<details class="classroom-support"><summary>Optional class project · '+esc(p.time)+'</summary><div class="classroom-support-inner"><h4>Prepare</h4><p>'+esc(p.prepare)+'</p><h4>Suggested sequence</h4><p>'+esc(p.setup)+'</p><h4>Without a live AI account</h4><p>'+esc(p.offline)+'</p><h4>Include every learner</h4><p>Accept speech, drawings, paper tables and home languages; support reading and accessibility. Focus on reasoning rather than speed.</p><p class="small muted">Timing is a classroom estimate, not an assessed student outcome.</p></div></details>';
}
function evidenceGuideHtml(l){
 const p=classroomPlan(l);
 return '<details class="performance-evidence"><summary>What your teacher can look for</summary><div class="performance-evidence-inner"><p><strong>Age-appropriate outcome:</strong> '+esc(p.response)+'</p><p><strong>Required evidence:</strong> '+esc(INQUIRY_BRIEFS[l.id].evidence)+'</p><div class="rubric-table-wrap" role="region" aria-label="Scrollable teacher-review rubric" tabindex="0"><table class="rubric-table"><caption>Teacher-reviewed learning evidence — not automatically scored</caption><thead><tr><th scope="col">Dimension</th><th scope="col">Developing</th><th scope="col">Applying</th><th scope="col">Transferring</th></tr></thead><tbody>'+Object.values(TEACHER_RUBRIC).map(c=>'<tr><th scope="row">'+esc(c.name)+'</th><td>'+esc(c.developing)+'</td><td>'+esc(c.applying)+'</td><td>'+esc(c.transferring)+'</td></tr>').join("")+'</tbody></table></div><p class="small muted">A teacher can use this guide to review work you have made. The website only checks your choices.</p></div></details>';
}
function applicationSpec(l){return V21_APPLY[l.id]}
function transferSpec(l){return V21_TRANSFER[l.id]}
function synthesisSpec(l){return V21_SYNTHESIS[l.id]||null}
function talkPrompt(l){
 return '<section class="review-question"><strong>Back to the story</strong><p>'+esc(STUDENT_READINGS[l.id].discuss)+'</p><p>Explain it in a language you know well. You can talk, point or draw.</p></section>';
}
function wordHelp(k){
 return '<details class="learning-support word-help"><summary>Key words</summary>'+k.glossary.map(([term,meaning])=>'<p><strong>'+esc(term)+'</strong> · '+esc(meaning)+'</p>').join("")+'</details>';
}
function applicationReady(l,w){
 const a=applicationSpec(l);
 if(a.kind==="single")return w.applyChoice!==null;
 if(a.kind==="multi")return Object.values(w.applyMulti||{}).some(Boolean);
 if(a.kind==="sort")return a.items.every((_,i)=>w.applySort?.[i]!==undefined);
 if(a.kind==="sequence")return (w.applyOrder||[]).length===a.steps.length;
 return false;
}
function applicationPassed(l,w){
 const a=applicationSpec(l);
 if(a.kind==="single")return a.options[w.applyChoice]?.[1]===1;
 if(a.kind==="multi")return a.options.every((x,i)=>!!w.applyMulti?.[i]===!!x[1]);
 if(a.kind==="sort")return a.items.every((x,i)=>w.applySort?.[i]===x[1]);
 if(a.kind==="sequence")return a.steps.every((_,i)=>w.applyOrder?.[i]===i);
 return false;
}
function applicationInteractionHtml(l,w){
 const a=applicationSpec(l);
 if(a.kind==="sequence"&&!(w.applyOrder||[]).length){
   w.applyOrder=a.start ? a.start.slice() : a.steps.map((_,i)=>i).reverse();
 }
 let controls="";
 if(a.kind==="single")controls='<div class="option-list">'+a.options.map((x,i)=>'<label class="option '+(w.applyChoice===i?"chosen":"")+'"><input type="radio" name="apply-choice" value="'+i+'" '+(w.applyChoice===i?"checked":"")+'><span class="option-letter">'+String.fromCharCode(65+i)+'</span><span>'+esc(x[0])+'</span></label>').join("")+'</div>';
 if(a.kind==="multi")controls='<div class="v2-multi-list">'+a.options.map((x,i)=>'<label class="v2-multi-option"><input type="checkbox" data-apply-multi="'+i+'" '+(w.applyMulti?.[i]===true?"checked":"")+'><span>'+esc(x[0])+'</span></label>').join("")+'</div>';
 if(a.kind==="sort")controls='<div class="sort-list">'+a.items.map((x,i)=>'<div class="sort-item"><div class="item-number">'+(i+1)+'</div><div class="sort-question"><p id="apply-sort-label-'+i+'">'+esc(x[0])+'</p><select aria-labelledby="apply-sort-label-'+i+'" data-apply-sort="'+i+'"><option value="">Choose…</option>'+a.categories.map((c,n)=>'<option value="'+n+'" '+(w.applySort?.[i]===n?"selected":"")+'>'+esc(c)+'</option>').join("")+'</select></div></div>').join("")+'</div>';
 if(a.kind==="sequence")controls='<p class="small muted">Use the up and down buttons. Put the first step at the top.</p><ol class="sequence-list">'+w.applyOrder.map((pos,i)=>'<li class="sequence-item"><span class="sequence-number">'+(i+1)+'</span><span class="sequence-text">'+esc(a.steps[pos])+'</span><div class="move-actions"><button class="move-btn" data-action="apply-move" data-index="'+i+'" data-dir="-1" aria-label="Move '+esc(a.steps[pos])+' up" '+(i===0?"disabled":"")+'>↑</button><button class="move-btn" data-action="apply-move" data-index="'+i+'" data-dir="1" aria-label="Move '+esc(a.steps[pos])+' down" '+(i===w.applyOrder.length-1?"disabled":"")+'>↓</button></div></li>').join("")+'</ol>';
 const feedback=w.applyFeedback?'<div id="application-feedback" class="feedback '+(w.applyFeedback.passed?"feedback-good":"feedback-retry")+'" role="status" tabindex="-1"><strong>'+(w.applyFeedback.passed?"Application check passed.":"Try again.")+'</strong><p>'+esc(w.applyFeedback.message)+'</p></div>':"";
 const instruction={single:"Choose one answer",multi:"Choose all that help. There is more than one answer.",sort:"Choose a group for each action",sequence:"Put the steps in order"}[a.kind];
 return '<section class="v2-application"><div class="eyebrow">'+instruction+'</div><h3>'+esc(a.prompt)+'</h3>'+controls+feedback+(w.applyFeedback?.passed||getRecord(l.id).applied?'<button class="btn" data-action="go-transfer">Continue to transfer →</button>':'<button class="btn" data-action="check-application" '+(!applicationReady(l,w)?"disabled":"")+'>Check my decision →</button>')+'</section>';
}
function checkApplication(){
 const l=currentLesson(),w=getPractice(l.id),r=getRecord(l.id),a=applicationSpec(l);
 if(w.stage!==3||!r.practicePassed||onProject(r,w))return;
 if(!applicationReady(l,w)){showNotice("Complete each part of the challenge before checking.");return;}
 const passed=applicationPassed(l,w),read=STUDENT_READINGS[l.id];
 let clue=a.clue||read.core[1];
 if(!passed){
   if(a.kind==="multi") {
     const pos=a.options.findIndex((opt,i)=>!!w.applyMulti[i]!==!!opt[1]);
     clue="Check choice "+(pos+1)+" again. "+clue;
   }
   if(a.kind==="sort") {
     const pos=a.items.findIndex((opt,i)=>w.applySort[i]!==opt[1]);
     clue="Look again at action "+(pos+1)+". "+clue;
   }
   if(a.kind==="sequence"){
     const pos=w.applyOrder.findIndex((v,i)=>i!==v);
     clue="Look at step "+(pos+1)+". "+clue;
   }
 }
 w.applyFeedback={passed,message:passed?(a.explanation||read.core[2]):clue};
 if(passed){r.applied=true;checkpoint(l.id,3);}
 persist();render(true,"application-feedback");
}
function finalQuestion(spec,key,choice,result){
 const extra=key==="synthesis";
 const title=extra?"Put the ideas together":"A new situation";
 const options=spec.options.map(([answer],i)=>'<label class="option '+(choice===i?'chosen':'')+'"><input type="radio" name="'+key+'-choice" value="'+i+'" '+(choice===i?'checked':'')+'><span class="option-letter">'+String.fromCharCode(65+i)+'</span><span>'+esc(answer)+'</span></label>').join('');
 const feedback=result?'<div class="feedback '+(result.passed?'feedback-good':'feedback-retry')+'" role="status" id="'+key+'-feedback" tabindex="-1"><strong>'+(result.passed?'Yes.':'Try again.')+'</strong><p>'+esc(result.passed?spec.reason:(spec.hint||spec.reason))+'</p></div>':'';
 return '<section class="'+(extra?'v21-synthesis':'unseen-transfer')+'"><div class="eyebrow">'+title+'</div>'+(spec.context?'<p>'+esc(spec.context)+'</p>':'')+'<h3 id="'+key+'-question">'+esc(spec.prompt)+'</h3><div class="option-list" role="radiogroup" aria-labelledby="'+key+'-question">'+options+'</div>'+feedback+(result?.passed?'':'<button class="btn" data-action="check-'+key+'" '+(choice===null?'disabled':'')+'>Check my answer →</button>')+'</section>';
}
function transferChallengeHtml(l,w){
 const syn=synthesisSpec(l);
 return finalQuestion(transferSpec(l),"transfer",w.transferChoice,w.transferFeedback)+
  (syn && w.transferFeedback?.passed?finalQuestion(syn,"synthesis",w.synthesisChoice,w.synthesisFeedback):"");
}
function gradeRecords(){
 return studentPreview?[]:LESSONS.filter(l=>l.grade===state.grade).map(l=>state.records[l.id]);
}
function certificate(){
 return window.GradeCertificate?.panel(state.grade,gradeRecords())||"";
}
// Passing the last check saves a checkpoint. Only Complete module awards credit.
function readyToFinish(r){
 return !r.completed&&r.transferPassed&&r.decisionPassed&&r.applied&&cleanProject(r.project).step===18;
}
function finishModule(){
 const l=currentLesson();
 if(!l||!(studentMode?studentActiveLesson:state.page==="lesson"))return;
 const r=getRecord(l.id);
 if(getPractice(l.id).stage!==4||!readyToFinish(r))return;
 r.completed=true;
 r.completedAt=Date.now();
 checkpoint(l.id,4);
 state.lessonId="";
 goto("home",{replace:true,finish:l});
}
function passedFinalCheck(l,r){
 // The oral reply is private. Only record the check that we actually marked.
 r.transferPassed=true;
 checkpoint(l.id,4);
 render(true,"stage-title");
 $("#stage-title")?.scrollIntoView?.({block:"start"});
}
// Two different questions about the same facts. After a mismatch a third
// reader asks about another detail. A reload keeps this extra check.
function decisionNotes(id){
 const pair={
  "7-B3":[["Lin · Printed stickers","You may sell them at the school fair."],["Jo · Online images","Share them for free and credit me."]],
  "8-B1":[["My estimate","4 × ¥20 = ¥80"],["The order","4 × ¥19 = ¥76"]]
 }[id];
 return pair?'<div class="worked-contrast">'+pair.map(([name,note])=>'<div class="response-example"><strong>'+esc(name)+'</strong><p>'+esc(note)+'</p></div>').join("")+'</div>':"";
}
function decisionHtml(l,w,r){
 const d=STUDENT_PROJECTS[l.id].decision, count=r.decisionRetry?3:2;
 const prompts=d.items.slice(0,count).map((q,i)=>
  '<fieldset class="case-group"><legend>'+(i+1)+'. '+esc(q.ask)+'</legend><div class="case-choices case-line">'+q.options.map((v,j)=>
   '<label><input type="radio" name="decision-'+i+'" value="'+j+'" '+(w.decisionAnswers?.[i]===j?'checked':'')+'><span>'+esc(v)+'</span></label>').join("")+'</div></fieldset>').join("");
 return '<section class="case-work"><h2 id="stage-title" tabindex="-1">'+esc(d.title)+'</h2>'+
  '<p class="case-opening">'+esc(d.brief)+'</p>'+decisionNotes(l.id)+'<p>Use the details above. Choose one answer for each question.</p>'+prompts+
  (w.decisionMessage?'<p class="case-retry" role="alert" id="decision-help" tabindex="-1">'+esc(w.decisionMessage)+'</p>':'')+
  '<div class="case-submit"><button class="btn" data-action="check-decision">Check my answers →</button></div></section>';
}
function checkDecision(){
 const l=currentLesson(),r=getRecord(l.id),w=getPractice(l.id);
 if(w.stage!==4||!r.applied||cleanProject(r.project).step!==18||r.decisionPassed||r.completed)return;
 const d=STUDENT_PROJECTS[l.id].decision,items=d.items.slice(0,r.decisionRetry?3:2);
 if(items.some((q,i)=>w.decisionAnswers?.[i]===undefined)){
  w.decisionMessage="Choose an answer to each question first.";
 }else if(items.every((q,i)=>w.decisionAnswers[i]===q.answer)){
  r.decisionPassed=true;w.decisionAnswers={};w.decisionMessage="";
 }else{
  const missed=items.flatMap((q,i)=>w.decisionAnswers[i]===q.answer?[]:[i+1]);
  w.decisionMessage="Check "+(missed.length===1?"question ":"questions ")+(missed.length===3?"1, 2 and 3":missed.join(" and "))+" again. "+d.hint+(r.decisionRetry?"":" Then try the new third question.");
  r.decisionRetry=true;
 }
 checkpoint(l.id,4);
 const target=r.decisionPassed?"stage-title":"decision-help";
 render(true,target);$("#"+target)?.scrollIntoView?.({block:"center"});
}
function checkTransfer(){
 const l=currentLesson(),w=getPractice(l.id),r=getRecord(l.id),t=transferSpec(l),syn=synthesisSpec(l);
 if(w.stage!==4||!r.applied||!r.decisionPassed||r.completed||cleanProject(r.project).step!==18||w.transferChoice===null)return;
 const passed=t.options[w.transferChoice]?.[1]===1;
 w.transferFeedback={passed};
 if(passed&&!syn)return passedFinalCheck(l,r);
 render(true,"transfer-feedback");
}
function checkSynthesis(){
 const l=currentLesson(),w=getPractice(l.id),r=getRecord(l.id),syn=synthesisSpec(l);
 if(w.stage!==4||!r.applied||cleanProject(r.project).step!==18||!r.decisionPassed||r.completed||!syn||w.synthesisChoice===null)return;
 const passed=syn.options[w.synthesisChoice]?.[1]===1;
 w.synthesisFeedback={passed};
 if(passed&&w.transferFeedback?.passed)return passedFinalCheck(l,r);
 render(true,"synthesis-feedback");
}
function activityHtml(l,w){const a=ACTIVITIES[l.id];if(!a)return '<p>Activity unavailable.</p>';let body='<div class="eyebrow">Interactive challenge · '+esc(a.kind==="sort"?"Sort the examples":a.kind==="sequence"?"Order the steps":a.kind==="prompt"?"Compare prompts":a.kind==="evidence"?"Check the evidence":"Make a decision")+'</div><h2>'+esc(a.title)+'</h2><p>'+esc(activityDescription(a))+'</p>';
if(a.kind==="sort")body+='<div class="sort-list">'+a.items.map((item,i)=>'<div class="sort-item"><div class="item-number">'+(i+1)+'</div><div class="sort-question"><p>'+esc(item[0])+'</p><label class="small" for="sort-'+i+'">Choose a group</label><select id="sort-'+i+'" data-sort="'+i+'"><option value="">Choose…</option>'+a.categories.map((x,n)=>'<option value="'+n+'" '+(w.sort[i]===n?"selected":"")+'>'+esc(x)+'</option>').join("")+'</select>'+(w.checked?'<div class="item-feedback '+(w.sort[i]===item[1]?"right":"try-again")+'">'+(w.sort[i]===item[1]?"✓ ":"↗ ")+esc(item[2])+'</div>':"")+'</div></div>').join("")+'</div>';
if(["prompt","decision","evidence"].includes(a.kind))body+='<div class="option-list">'+a.options.map((item,i)=>'<label class="option '+(w.selected===i?"chosen":"")+'"><input type="radio" name="activity-choice" value="'+i+'" '+(w.selected===i?"checked":"")+'><span class="option-letter">'+String.fromCharCode(65+i)+'</span><span>'+esc(item[0])+'</span></label>').join("")+'</div>'+(w.checked&&a.kind==="prompt"&&w.selected!==null?'<div class="example-output"><strong>Example answer</strong><p>'+esc(a.options[w.selected][1])+'</p></div>':"");

if(a.kind==="sequence")body+='<p class="small muted" style="margin-bottom:13px">Use the up and down buttons. Put the first step at the top, then check the order.</p><ol class="sequence-list">'+w.order.map((pos,i)=>'<li class="sequence-item"><span class="sequence-number">'+(i+1)+'</span><span class="sequence-text">'+esc(a.steps[pos])+'</span><div class="move-actions"><button class="move-btn" data-action="move" data-index="'+i+'" data-dir="-1" aria-label="Move '+esc(a.steps[pos])+' up" '+(i===0?"disabled":"")+'>↑</button><button class="move-btn" data-action="move" data-index="'+i+'" data-dir="1" aria-label="Move '+esc(a.steps[pos])+' down" '+(i===w.order.length-1?"disabled":"")+'>↓</button></div></li>').join("")+'</ol>';
if(w.feedback)body+='<div id="activity-feedback" class="feedback '+(w.feedback.passed?"feedback-good":"feedback-retry")+'" role="status" tabindex="-1"><strong>'+(w.feedback.passed?"Challenge passed.":"Try again.")+'</strong><p>'+esc(w.feedback.message)+'</p>'+(w.feedback.details?.length?'<ul class="feedback-details">'+w.feedback.details.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul>':"")+(w.feedback.nextStep?'<p class="feedback-next"><strong>Next</strong> · '+esc(w.feedback.nextStep)+'</p>':"")+(a.tip&&!w.feedback.passed?'<p class="small">'+esc(a.tip)+'</p>':"")+'</div>';
if(!getRecord(l.id).practicePassed||w.retrying)body+='<button class="btn" data-action="check" style="margin-top:20px" '+(LEARNING_LABS[l.id]&&(w.labModesSeen||[]).length<2?'disabled aria-describedby="lab-prerequisite"':"")+'>Check my thinking →</button>'+(LEARNING_LABS[l.id]&&(w.labModesSeen||[]).length<2?'<p class="small muted" id="lab-prerequisite">Choose two different options in the activity above first.</p>':"");else body+='<div class="mastery-note">✓ Next up · '+esc(STUDENT_PROJECTS[l.id].title)+'</div><button class="btn btn-outline btn-small" data-action="retry" style="margin-top:15px">Try challenge again</button>';
return body;}
function teachingChunks(text){
 return '<div class="knowledge-chunk"><p class="knowledge-claim">'+esc(text)+'</p></div>';
}
// Each project lives inside Apply and Transfer. Save only the completed step
// count and two student-selected priorities per round in the existing record.
function cleanProject(value){
 const step=Number.isInteger(value?.step)&&value.step>=0&&value.step<=18?value.step:0;
 const priorities=[];
 for(let i=0;i<Math.floor(step/9);i++){
  const pair=value?.priorities?.[i];
  if(!Array.isArray(pair)||pair.length!==2||pair[0]===pair[1]||
     pair.some(n=>!Number.isInteger(n)||n<0||n>3))return {step:i*9+8,priorities};
  priorities.push(pair.slice());
 }
 return {step,priorities};
}
function projectState(l,r){
 const saved=cleanProject(r.project);
 const part=Math.floor(saved.step/9),pos=saved.step%9;
 const project=STUDENT_PROJECTS[l.id],round=project.rounds[part];
 // Keep the original order for anyone already part-way through an older case.
 const slot=round&&(r.caseFlow||!saved.step)?round.flow[pos]:pos;
 const kind=slot<4?"source":slot<8?"plan":"review";
 const index=kind==="review"?null:round?.[kind==="source"?"claims":"edits"]?.[slot%4];
 return {project,saved,part,pos,kind,round,index,note:round?.notes[index]};
}
function onProject(r,w){
 if(r.completed&&!w.reviewProject)return false;
 const step=cleanProject(r.project).step;
 // A learner with a saved Transfer checkpoint from the previous release
 // starts the case there, without repeating Apply or losing credit.
 return w.stage===3&&r.practicePassed&&!r.applied&&step<9 ||
        w.stage===4&&r.applied&&step<18;
}
function projectRecap(l,r,show=false){
 const p=cleanProject(r.project);
 if(!p.priorities.length)return "";
 return '<details class="case-recap"'+(show?" open":"")+'><summary>My choices · '+esc(STUDENT_PROJECTS[l.id].title)+'</summary>'+
  p.priorities.map((pair,i)=>{
    const story=STUDENT_PROJECTS[l.id].rounds[i];
    return '<h3>'+esc(story.task)+'</h3><ol>'+pair.map(j=>{
     const n=story.notes[j];
     return '<li><strong>'+esc(n.options[n.pick])+'</strong> '+esc(n.reason)+'<br><span class="case-credit">'+esc(n.name)+' · '+esc(n.text)+'</span></li>';
    }).join("")+'</ol>';
  }).join("")+'</details>';
}
// The same verdict positions and wording apply whichever side of the pair is shown first.
const caseVerdicts=["The note agrees","The note disagrees","The note doesn’t say enough"];
function projectHtml(l,w,r){
 const {project,saved,round,part,pos,kind,note,index}=projectState(l,r);
 const a=w.caseAnswers||{},first=kind==="source",last=kind==="review";
 const label=first?(part?"Read the update":"Check a claim"):last?(part?"Which two choices matter most?":"What would you do first?"):round.task;
 function group(slot,question,labels,layout="",order=labels.map((_,i)=>i)){
  return '<fieldset class="case-group"><legend>'+esc(question)+'</legend><div class="case-choices '+layout+'">'+order.map(i=>
   '<label><input type="radio" name="case-'+slot+'" value="'+i+'" '+(a[slot]===i?"checked":"")+'><span>'+labels[i]+'</span></label>').join("")+'</div></fieldset>';
 }
 const cards=round.notes.map(n=>'<strong>'+esc(n.name)+'</strong> '+esc(n.text));
 const notes='<details class="case-files"><summary>Read the four notes again</summary>'+cards.map(c=>'<p>'+c+'</p>').join("")+'</details>';
 let body="";
 if(first){
  body=part?'<p class="case-source">'+cards[index]+'</p>'+
   group("a","Which claim can you check with this note, even if the claim is wrong?",round.edits.map(i=>esc(round.notes[i].claim)),"case-grid"):
   '<p class="case-claim">'+esc(note.claim)+'</p>'+
   group("a","Which note is about this claim?",cards,"case-grid",round.display);
  body+=group("b","Does the note support the whole claim?",caseVerdicts,"case-line")+
   '<details class="case-files"><summary>How do I choose?</summary><p>Start with the same detail in both places. A claim is something someone says is true.</p>'+
   '<ul><li><strong>Agrees</strong> means the note backs up every part of the claim.</li><li><strong>Disagrees</strong> means the note shows something in the claim is wrong.</li>'+
   '<li><strong>Doesn’t say enough</strong> means a detail is missing. The claim could still be true or false.</li></ul></details>';
 }else if(!last&&part){
  body='<p class="case-claim">'+esc(note.reason)+'</p>'+
   group("a","Which action fits the reason above?",note.options.map(esc),"case-grid")+
   group("b","Which note gives you evidence for that action?",round.reasons[index].map(i=>cards[i]),"case-grid");
 }else if(!last){
  body='<p class="case-source">'+cards[index]+'</p>'+
   group("a","Which choice fits this note?",note.options.map(esc),"case-grid")+
   group("b","Which reason best explains your choice?",round.reasons[index].map(i=>esc(round.notes[i].reason)),"case-grid");
 }else{
  const plans=round.notes.map(n=>esc(n.options[n.pick]));
  body='<p>Choose two different actions. You decide their order. Then find the claim that the notes leave open.</p>'+
   group("a","First",plans,"case-grid",round.display)+group("b","Next",plans,"case-grid",round.display)+
   group("c","Which claim do the notes leave open?",round.claims.map(i=>esc(round.notes[i].claim)),"case-grid")+notes;
 }
 const feedback=w.caseMessage?'<p class="case-retry" tabindex="-1" id="case-retry" role="alert">'+esc(w.caseMessage)+'</p>':"";
 return '<div class="case-work"><div class="case-brow"><span>Fictional story · Part '+(part+1)+' of 2</span><span>'+(pos+1)+' of 9</span></div>'+
  '<h2 id="stage-title" tabindex="-1">'+esc(project.title)+'</h2>'+
  (pos===0?'<p class="case-opening">'+esc(round.brief)+'</p>':'<details class="case-files"><summary>'+(part?'What changed?':'The story so far')+'</summary><p>'+esc(round.brief)+'</p></details>')+
  (part&&pos===0?projectRecap(l,r):"")+
  '<div id="case-task" tabindex="-1">'+
  (w.caseSuccess?'<p role="status" class="case-success">✓ Previous answer · '+esc(w.caseSuccess)+'</p>':"")+
  '<h3>'+esc(label)+'</h3>'+
  body+feedback+'<div class="case-submit"><button class="btn" data-action="case-check" data-step="'+saved.step+'">'+
  (last?"Keep my choices":first?"Check my evidence":"Check my choice")+' →</button><span>'+
  (studentPreview?"Preview only. Progress here is temporary.":"You can pause after a check and return in this browser.")+'</span></div></div></div>';
}
function checkProject(step){
 const l=currentLesson(),w=getPractice(l.id),r=getRecord(l.id);
 if(!onProject(r,w))return;
 const {saved,part,pos,kind,round,index,note}=projectState(l,r);
 if(step!==saved.step)return;
 const {a,b,c}=w.caseAnswers||{};
 w.caseMessage="";w.caseSuccess="";
 if(a===undefined||b===undefined||(kind==="review"&&c===undefined)){
  w.caseMessage="Choose one answer in each group before you check.";
 }else if(kind==="source"){
  if((part?round.edits[a]:a)!==index){
   w.caseMessage=part?"Check your first choice. Which claim is about “"+note.name+"”? Look for the same event or detail.":"Check your first choice. Find the note about the same detail as the claim, even if it says something different.";
  }else if(b!==note.verdict){
   w.caseMessage="You found the right pair. "+(note.hint||"Read “"+note.name+"” again. Does it show the claim is true, show it is wrong or leave a detail out?");
  }
  else w.caseSuccess=note.name+" · "+caseVerdicts[b]+".";
 }else if(kind==="plan"){
  if(a!==note.pick){
   w.caseMessage="Check your action first. "+(part?"Which action addresses the reason at the top?":"Read “"+note.name+"” again. "+note.reason);
  }else if(round.reasons[index][b]!==index){
   w.caseMessage="Keep your action. "+(part?"Which note is about the same detail as your action?":"Which reason explains how it helps with “"+note.name+"”?");
  }
  else w.caseSuccess="Added to your plan · "+note.options[a];
 }else{
  if(a===b)w.caseMessage="Pick two different actions. You decide the order.";
  else if(round.notes[round.claims[c]].verdict!==2)w.caseMessage="The notes tell us whether that claim is true or false. Which claim has a detail we still need to check?";
  else saved.priorities.push([a,b]);
 }
 let target="case-retry";
 if(!w.caseMessage){
  if(!saved.step)r.caseFlow=true;
  r.project={step:saved.step+1,priorities:saved.priorities};
  w.caseAnswers={};
  if(pos===8){w.caseSuccess="";if(saved.step===17)w.reviewProject=false;}
  if(!r.completed)checkpoint(l.id,w.stage);else persist();
  target=pos===8?"stage-title":"case-task";
 }
 render(true,target);
 $("#"+target)?.scrollIntoView?.({block:target==="case-retry"?"center":"start"});
}

// The first heading is the case title. These questions introduce the next two readings.
const ideaHeadings={
 "6-A1":["How did the app guess?", "Can we trust the headline?"],
 "6-A2":["What can your buddy see?", "How do you check the reply?"],
 "6-A3":["Which idea could you make today?", "Can people read your sign?"],
 "6-B1":["What would a useful hint sound like?", "Can you give your own reason?"],
 "6-B2":["How many different kinds?", "What does the number count?"],
 "6-B3":["What about a team photo?", "Who can help you decide?"],
 "7-A1":["Which clue did it learn?", "How fair is our test?"],
 "7-A2":["Where should we measure?", "Can we use those articles?"],
 "7-A3":["What feedback would help?", "Did the meaning change?"],
 "7-B1":["What kind of hint helps?", "Can you try a different topic?"],
 "7-B2":["What did the first person see?", "Who else could check?"],
 "7-B3":["What are the rules?", "Whose name goes on it?"],
 "8-A1":["How did it write the answer?", "Which time can we trust?"],
 "8-A2":["What does an empty box mean?", "Where did the number go?"],
 "8-A3":["Where do people stop?", "What should change first?"],
 "8-B1":["When would a tool help?", "What can you show?"],
 "8-B2":["What if the rule changed?", "Whose story is missing?"],
 "8-B3":["Who can fix a clash?", "What else does it cost?"],
 "9-A1":["What might go wrong?", "Where did the mistake start?"],
 "9-A2":["How long did checking take?", "Which method would you use?"],
 "9-A3":["Who gets to build?", "What do viewers see?"],
 "9-B1":["When should Sam stop?", "Who could help today?"],
 "9-B2":["What came before and after?", "Can anyone confirm it?"],
 "9-B3":["Who gets another look?", "What did the café save?"],
 "10-A1":["What counts as an error?", "Who misses the most?"],
 "10-A2":["Is the comparison fair?", "When would you change methods?"],
 "10-A3":["What can visitors hear?", "Where did the route break?"],
 "10-B1":["When would feedback help?", "Can you defend it?"],
 "10-B2":["Where do the studies agree?", "What belongs on the slide?"],
 "10-B3":["When should the office pause?", "Can a student get a place back?"],
 "11-A1":["Who took the original test?", "What belongs in a model card?"],
 "11-A2":["Does the paper support the sentence?", "What if you cannot verify it?"],
 "11-A3":["Where can someone correct a mistake?", "Does it work across languages?"],
 "11-B1":["What help will you accept?", "Can you respond without the tool?"],
 "11-B2":["Is the next study independent?", "Who can the conclusion cover?"],
 "11-B3":["What would count as fair?", "What does the service cost?"],
 "12-A1":["What if the reply never arrives?", "Who can approve another attempt?"],
 "12-A2":["Where must publication stop?", "How can the school recover?"],
 "12-A3":["Would a simple list work?", "What can your portfolio prove?"],
 "12-B1":["Which parts could you hand over?", "Where is your boundary?"],
 "12-B2":["What else could explain the gap?", "How confident are you?"],
 "12-B3":["Can people get a decision changed?", "Who can restart payments?"]
};
function lesson(){const l=currentLesson();if(!l)return courses();const k=KNOWLEDGE[l.id],w=getPractice(l.id),r=getRecord(l.id),stage=Math.min(4,Number(w.stage)||0);if(!k)return '<main id="main-content" class="lesson-layout"><h1>Lesson not available</h1><button class="btn" data-action="courses">Return to courses</button></main>';
const guide=LEARNING_SCAFFOLDS[l.id];
const previous=LESSON_BY_ID[(l.grade-1)+"-"+l.strand],previousPractised=!!(previous&&state.records[previous.id]?.completed);
const example=k.example,ct=k.contexts||[],labels=lessonSteps();const activeContext=ct[w.context]||ct[0];let body="";
if(stage===0){
 const index=Math.min(2,w.topicIndex||0),part=k.core[index],story=STUDENT_PROJECTS[l.id];
 body='<div class="lesson-eyebrow"><span class="lesson-subprogress">Idea '+(index+1)+' of 3</span></div>'+
 '<h2 id="stage-title" tabindex="-1">'+esc(index===0?story.title:ideaHeadings[l.id][index-1])+'</h2>'+

 (index===0?'<p class="case-opening">'+esc(story.rounds[0].brief)+'</p>':'')+
 '<div class="knowledge-panel"><div class="knowledge-number">0'+(index+1)+'</div>'+teachingChunks(part)+'</div>'+
 (index===0&&previousPractised?'<details class="learning-support prior-learning"><summary>Connect with what you learned before</summary><p>In your earlier module, you explored: <strong>'+esc(previous.studentGoal)+'</strong></p><p>Without looking it up, what do you remember—and how could it help with today’s challenge?</p></details>':"")+
 (index===0&&guide?'<details class="lesson-success-criteria"><summary>What will I practise?</summary><p>'+esc(l.studentGoal||l.objective)+'</p><ul>'+guide.criteria.map(t=>'<li>'+esc(t)+'</li>').join("")+'</ul></details>':"")+
 '<details class="learning-support word-help"><summary>Read more about this idea</summary><p>'+esc(k.more[index])+'</p></details>'+
 (index===0&&!studentMode&&l.grade>=11&&l.strand==="A3"?classroomSupportHtml(l):"")+
 (index===0&&!studentMode?progressionBridgeHtml(l):"")+
 '<div class="concept-pips" aria-label="Teaching sections">'+k.core.map((c,i)=>'<button class="concept-pip '+(i===index?"selected":"")+'" data-action="concept" data-index="'+i+'" '+(i>Math.max(index,w.maxTopic||0)?"disabled":"")+' aria-current="'+(i===index?"step":"false")+'">Idea '+(i+1)+'</button>').join("")+'</div>'+
 (index===2?
   '<fieldset class="challenge-box knowledge-check"><legend>'+esc(k.check[0])+'</legend><p class="small muted">Choose one answer.</p><div class="option-list">'+k.check[1].map((choice,i)=>'<label class="option '+(w.knowledgeAnswer===i?"chosen":"")+'"><input type="radio" name="knowledge-choice" value="'+i+'" '+(w.knowledgeAnswer===i?"checked":"")+'><span class="option-letter">'+String.fromCharCode(65+i)+'</span><span>'+esc(choice)+'</span></label>').join("")+'</div></fieldset>'+
   (w.knowledgeFeedback?'<div id="knowledge-feedback" tabindex="-1" class="feedback '+(w.knowledgeFeedback.passed?"feedback-good":"feedback-retry")+'" role="status"><strong>'+esc(w.knowledgeFeedback.passed?"Yes.":"Try again.")+'</strong><p>'+esc(k.replies?.[w.knowledgeAnswer]||(w.knowledgeFeedback.passed?k.core[2]:k.core[1]))+'</p>'+
   (!w.knowledgeFeedback.passed&&w.knowledgeMisses>=2?'<button type="button" class="btn btn-outline btn-small" data-action="concept" data-index="0">Revisit the first idea</button>':"")+'</div>':"")+
   (r.knowledgePassed?'<p class="mastery-note">✓ Next, compare two responses.</p>':'<button class="btn" data-action="knowledge-check" '+(w.knowledgeAnswer===null?"disabled":"")+' style="margin-top:18px">Check my understanding →</button>')
  : '<div class="teaching-next"><button class="btn" data-action="concept-next">Next idea →</button></div>');
}
if(stage===1){
 body='<div class="eyebrow">Two responses</div><h2 id="stage-title" tabindex="-1">What would you change?</h2>'+
 '<div class="case-situation"><strong>The situation</strong><p>'+esc(STUDENT_CASES[l.id])+'</p></div><p>What would you keep or change in this response?</p>'+
 '<div class="worked-contrast"><div class="response-example"><span class="worked-label">First idea</span><p>'+esc(example[0])+'</p></div>'+
 (w.modelSeen?'<div id="worked-model" class="response-example" tabindex="-1"><span class="worked-label">Another way</span><p>'+esc(example[1])+'</p></div>':'<div class="model-hidden"><button class="btn btn-outline" data-action="model-reveal">Show another way →</button></div>')+'</div>'+
 (w.modelSeen?'<div class="learning-principle"><div class="principle-symbol">✳</div><div><strong>Why this matters</strong><p>'+esc(STUDENT_READINGS[l.id].modelWhy||k.core[2])+'</p></div></div><div class="learning-discuss"><strong>Discuss or reflect</strong><p>Which response would you use? Point to a detail that helped you decide.</p><details class="learning-support"><summary>Want a deeper challenge?</summary><p>'+esc(guide.stretch)+'</p></details></div>':'<p class="small muted">Compare your idea with the second response when you’re ready.</p>');
}
if(stage===2){
  body='<h2 id="stage-title" tabindex="-1">Your turn</h2><p>'+esc(STUDENT_READINGS[l.id].practiceBridge||"")+'</p>'+coachingOptions(l,w,r)+learningLabHtml(l,w)+(l.id==="8-A1"?'<details class="learning-support"><summary>Two buses leave at 4 pm. How could you tell the routes apart?</summary><p>Imagine the route names are folded under. You need the library. Can you tell which bus to take?</p><table><caption>Monday departures</caption><thead><tr><th scope="col">Route</th><th scope="col">Time</th></tr></thead><tbody><tr><th scope="row">First route</th><td>4 pm</td></tr><tr><th scope="row">Second route</th><td>4 pm</td></tr></tbody></table><details><summary>Unfold the route names</summary><p>The first route goes to the park. The second goes to the library.</p></details></details>':"")+activityHtml(l,w);
 }
 if(onProject(r,w)){
 body=projectHtml(l,w,r);
}else if(stage===3){
 body='<h2 id="stage-title" tabindex="-1">'+esc(STUDENT_PROJECTS[l.id].title)+'</h2>'+projectRecap(l,r)+
 (l.id==="6-B1"?'<p>Which part must you do yourself this time? You can point or use a language you know well.</p>':"")+applicationInteractionHtml(l,w);
}
else if(stage===4){
 if(r.completed||readyToFinish(r)){
  body=(r.completed?'<div class="eyebrow">Module complete</div><h2 id="stage-title" tabindex="-1">You’ve finished this module.</h2>'+certificate():
   '<div class="eyebrow">End of module '+esc(l.id)+'</div><h2 id="stage-title" tabindex="-1">You’ve passed all the checks.</h2>')+
  '<div class="completed-evidence"><div><strong>New situation</strong><span>'+esc(transferSpec(l).reason)+'</span></div>'+(synthesisSpec(l)?'<div><strong>Putting ideas together</strong><span>'+esc(synthesisSpec(l).reason)+'</span></div>':'')+'</div>'+
  projectRecap(l,r,!!r.completed)+(cleanProject(r.project).step<18?'<section class="case-recap"><h3>'+esc(STUDENT_PROJECTS[l.id].title)+'</h3><p>You already have credit. You can try this new case for practice.</p><button class="btn" data-action="review-case">Open case →</button></section>':'')+talkPrompt(l)+
  (r.completed?"":'<div class="module-finish"><p>Choose “Complete module” to save your work and return to My Learning.</p><button type="button" class="btn" data-action="complete-module">Complete module</button></div>');
 }else if(!r.decisionPassed){
  body=decisionHtml(l,w,r);
 }else{
  body='<h2 id="stage-title" tabindex="-1">'+esc(STUDENT_PROJECTS[l.id].title)+'</h2><p class="case-opening">'+esc(STUDENT_PROJECTS[l.id].reply)+'</p><p>Talk, draw or point to a detail that supports your answer. Use any language. Your explanation stays private.</p>' +projectRecap(l,r)+
  (STUDENT_PROJECTS[l.id].think?'<details class="learning-support"><summary>One more question about the case</summary><p>'+esc(STUDENT_PROJECTS[l.id].think)+'</p></details>':"")+
  '<h3>Try it somewhere else</h3><p>'+esc(STUDENT_READINGS[l.id].transferBridge||"")+'</p>'+
  transferChallengeHtml(l,w);
 }
}
if(!studentMode&&stage===3&&l.grade>=11&&l.strand==="A3"){
 body+='<details class="case-files"><summary>Optional class project · Planning and feedback</summary>'+seniorPortfolioHtml(l,w)+evidenceGuideHtml(l)+'</details>';
}
const canContinue=stage===0?!!r.knowledgePassed:stage===1?!!w.modelSeen:stage===2?!!r.practicePassed:stage===3?!!r.applied:false;
const finishing=stage===4&&readyToFinish(r);
return '<main id="main-content" class="lesson-layout page">'+(finishing?'':'<button class="back" data-action="courses">'+(studentMode?"← My Learning":"← Grade "+l.grade+" modules")+'</button>')+'<article class="lesson-panel"><div class="breadcrumb"><b class="module-id">'+esc(l.id)+'</b> · '+trackLabel(l.track)+'</div><h1 id="main-title" tabindex="-1">'+esc(l.title)+'</h1><div class="sr-only">Stage '+(stage+1)+' of 5 · '+labels[stage]+'</div><nav class="step-track" aria-label="Lesson stages">'+labels.map((x,i)=>{const locked=(i===1&&!r.knowledgePassed)||(i===2&&!w.modelSeen)||(i===3&&!r.practicePassed)||(i===4&&!r.applied);return '<button class="step-dot '+(i===stage?"active":i<stage?"done":"")+'" data-action="stage" data-stage="'+i+'" '+(locked?"disabled":"")+' '+(i===stage?'aria-current="step"':"")+'><span class="step-number">'+(i<stage?"✓":i+1)+'</span><span>'+x+'</span></button>'}).join("")+'</nav>'+readingTools(wordHelp(k),state.reading==='comfortable')+'<section class="step-content" aria-label="Current learning stage">'+body+'</section>'+(finishing?'':'<div class="step-controls">'+(stage>0?'<button class="btn btn-outline" data-action="prev">← '+labels[stage-1]+'</button>':'<button class="btn btn-outline" data-action="courses">'+(studentMode?"Back to My Learning":"Back to modules")+'</button>')+(stage===0&&(!canContinue||w.topicIndex<2)?'':stage<3?'<div class="continue-stack"><button class="btn" data-action="next" '+(!canContinue?"disabled":"")+'>Next · '+labels[stage+1]+' →</button>'+(!canContinue?'<span class="small muted">'+(stage===0?"Read all three ideas and pass the short check.":stage===1?"Choose “Show another way” first.":"Complete the practice activity to continue.")+'</span>':"")+'</div>':stage===3?'<button class="btn btn-outline" data-action="courses">'+(studentMode?"Back to My Learning":"Back to modules")+'</button>':'<button class="btn btn-outline" data-action="courses">'+(studentMode?"Back to My Learning":"Back to modules")+'</button>')+'</div>')+'<div class="privacy-note">You can think through the choices in any language.</div></article></main>';}

function about(){
 const journey=[["01","Learn","Build understanding through clear explanations, examples and useful vocabulary."],["02","Model","Compare approaches and notice what makes a decision more thoughtful."],["03","Practise","Try an interactive challenge, use feedback and improve your reasoning."],["04","Apply","Use the idea in a new context through a structured decision, classification or workflow challenge."],["05","Transfer","Use the principle again in an unfamiliar situation and learn from immediate feedback."]];
 return '<main id="main-content" class="max section page about-page"><div class="about-brand-lockup">'+BRAND_MARK+'<div class="eyebrow">The thinking behind the curriculum</div></div>'+
 '<h1 id="main-title" tabindex="-1">AI skills need <span class="about-accent">thoughtful choices.</span></h1>'+
 '<p class="hero-lead">Learning how to work with AI and knowing when, why—or whether—to use it are different skills. Here, you develop both.</p>'+
 '<div class="two-col about-pathways"><section class="info-card pathway-info pathway-capacity"><div class="eyebrow">Pathway 01</div><h2>AI Capacity</h2><p>Learn what AI does, test how well it works, improve your instructions and create useful things.</p><button class="btn btn-outline btn-small" data-action="track" data-track="capacity">Explore Capacity →</button></section><section class="info-card pathway-info pathway-judgement"><div class="eyebrow">Pathway 02</div><h2>AI Judgement</h2><p>Question claims, protect your learning, consider people affected and decide when AI does—or does not—belong.</p><button class="btn btn-outline btn-small" data-action="track" data-track="judgement">Explore Judgement →</button></section></div>'+
 '<section class="about-curriculum-preview"><div class="eyebrow">The curriculum</div><h2>What changes from Grade 4 to Grade 12?</h2><p>Explore the elementary foundations and seven secondary stages: 50 modules across two pathways, six strands and meaningful learning challenges.</p><button type="button" class="btn btn-outline" data-action="curriculum">Explore the curriculum →</button></section>'+'<section class="about-journey"><div class="eyebrow">How learning works</div><h2>Learn first. Then make thoughtful decisions.</h2><p>No one should be expected to pass a check before they have been taught. Every module provides ideas and a worked example before varied practice, application and transfer.</p><ol class="about-stage-grid">'+journey.map(([number,label,desc])=>'<li><span class="about-stage-number">'+number+'</span><strong>'+label+'</strong><p>'+desc+'</p></li>').join("")+'</ol></section>'+
 '<section class="snapshot-map about-quadrant"><div class="eyebrow">Room to grow</div><h2>Different learning needs, not fixed labels.</h2><p>You may be confident using AI in one situation and still need to question its role in another. These are possibilities for your next step—not categories of students.</p>'+quadrant()+'</section>'+
 '<div class="app-banner"><div><h2>Ready to explore?</h2><p>Choose a Grade 4–12 course and start with a learning experience that matters to you.</p></div><button class="btn" data-action="courses">Explore modules →</button></div></main>';
}
function resetLocalProfile(){
 Object.assign(state,{...defaults,records:{},diagnostics:{},legacyDone:{}});
 studentMode=false;studentActiveLesson=false;studentPickerOpen=false;pendingSharedLesson="";
 practice={};confirmClear=false;diagnosticRun=null;saveFailed=false;
 goto("welcome",{replace:true});
}
function profile(){const d=state.diagnostics[state.grade],n=count(state.grade);return '<main id="main-content" class="max page"><section class="profile-panel"><div class="eyebrow">Local learner profile</div><h1 id="main-title" tabindex="-1" class="course-title">Your learning, in your hands.</h1><p class="small muted">This prototype has no school accounts or central student records. This browser saves your progress, check-in choices and the actions you put first in each case. You do not need to type a response.</p><div class="field"><label for="profile-name">Display alias (avoid full names)</label><input id="profile-name" maxlength="40" autocomplete="off" value="'+esc(state.name)+'"></div><div class="profile-summary"><div><span class="eyebrow">Your current grade</span><strong>Grade '+state.grade+'</strong><small>'+esc(GRADES[state.grade].headline)+'</small></div><div><span class="eyebrow">Learning explored</span><strong>'+n.done+' / '+n.total+'</strong><small>Modules practised, not mastery grades</small></div></div>'+gradeLane(state.grade,"capacity")+gradeLane(state.grade,"judgement")+
 '<div class="profile-section grade-scope-profile"><h2>Your learning stages</h2><p>Recommended starting grade: <strong>Grade '+state.recommendedGrade+'</strong>. Current stage: <strong>'+esc(stageTitle(state.grade))+'</strong>. Each stage keeps its own progress.</p>'+
 (window.AUTH_CONFIG?.deployment==="sharepoint"?'<p class="small muted">In a school deployment, grade access must be assigned and enforced by the school sign-in and content service.</p>':'<button type="button" class="btn btn-outline btn-small" data-action="switch-grade">Change recommended starting grade →</button>')+
 '</div>'+
 '<div class="profile-section"><h2>Reading comfort</h2><p>Choose a larger reading size for the teaching sections. Your preference stays on this device.</p><button class="btn btn-outline btn-small" data-action="reading">'+(state.reading==="comfortable"?"Use standard text size":"Use more spacious text")+' →</button></div>'+
 '<div class="profile-section"><h2>Keep a copy of your progress</h2><p>Download your Grade '+state.grade+' checkpoints and check-in choices as a JSON file. You can import this grade on another device. It does not include your alias or any lesson content. Keep the backup private.</p><div class="backup-actions"><button class="btn btn-outline" data-action="export-progress">Download my progress</button><div class="import-control"><input type="file" class="import-input" id="import-progress" accept=".json,application/json" aria-label="Choose a learning progress backup to import"><label class="import-label" for="import-progress">Choose a backup to import</label></div></div><p class="small muted">Importing replaces the saved progress for your current grade only. A backup is not a secure student account or verified assessment record.</p></div>'+
 '<div class="profile-section"><h2>Privacy on shared devices</h2><p>You can clear your alias, progress and check-in choices for Grades 6–12 in this browser. This leaves elementary and educator progress in place.</p>'+(confirmClear?
'<div id="clear-warning" class="profile-clear-confirm" role="group" aria-label="Confirm clearing local progress" tabindex="-1"><strong>Clear Grades 6–12 in this browser?</strong><p>Each backup saves just one grade. Save a copy for each grade you want to keep before you clear your progress.</p><div class="profile-confirm-actions"><button class="btn btn-outline" data-action="cancel-clear">Keep my progress</button><button class="btn btn-danger" data-action="confirm-clear">Yes, clear this device</button></div></div>':
'<button class="btn btn-small btn-outline" data-action="logout">Review clearing my local profile</button>')+'</div>'+
 (notice?'<div class="profile-feedback" role="status">'+esc(notice)+'</div>':"")+
 '<div class="hero-buttons"><button class="btn" data-action="saveprofile">Save alias</button><button class="btn btn-outline" data-action="courses">Return to courses</button></div></section></main>';}
function exportProgress(){
 try{
  const scopedRecords=Object.fromEntries(Object.entries(state.records).filter(([id])=>LESSON_BY_ID[id]?.grade===state.grade));
  const scopedLegacy=Object.fromEntries(Object.entries(state.legacyDone).filter(([id])=>LESSON_BY_ID[id]?.grade===state.grade));
  const scopedDiagnostics=state.diagnostics[state.grade]?{[state.grade]:state.diagnostics[state.grade]}:{};
  const payload={schemaVersion:STORAGE_SCHEMA,format:"AI-CJ-local-progress",exportedAt:new Date().toISOString(),grade:state.grade,records:scopedRecords,diagnostics:scopedDiagnostics,legacyDone:scopedLegacy};
  const blob=new Blob([JSON.stringify(payload,null,2)],{type:"application/json"});
  const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="AI-CJ-learning-progress.json";
  document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
  notice="Progress file downloaded. Keep it private.";render();
 }catch(_){notice="This browser could not download the progress file.";render();}
}
async function importProgress(file){
 if(!file||file.size>250000){notice="Choose a progress JSON file smaller than 250 KB.";render();return;}
 try{
  const data=JSON.parse(await file.text());
  if(data.format!=="AI-CJ-local-progress"||data.schemaVersion!==STORAGE_SCHEMA||typeof data.records!=="object"||data.records===null||Array.isArray(data.records)||!Number.isInteger(data.grade)||!GRADES[data.grade])throw Error("Unsupported backup format");
  if(+data.grade!==state.grade){notice="This backup belongs to Grade "+data.grade+". You are currently in Grade "+state.grade+". Change your preview grade first to import it.";render();return;}
  const cleanRecords={};
  for(const [id,r] of Object.entries(data.records)){
   if(LESSON_BY_ID[id]?.grade!==state.grade||!r||typeof r!=="object"||Array.isArray(r))throw Error("Invalid module");
   for(const key of ["knowledgePassed","practicePassed","modelSeen","applied","completed","reflected","transferPassed","decisionPassed","caseFlow","decisionRetry"]){
    if(key in r&&typeof r[key]!=="boolean")throw Error("Invalid checkpoint");
   }
   const knowledgePassed=!!r.knowledgePassed,practicePassed=!!r.practicePassed,modelSeen=!!r.modelSeen,applied=!!r.applied;
   cleanRecords[id]={
    knowledgePassed,practicePassed,modelSeen,applied,
    project:cleanProject(r.project),caseFlow:r.caseFlow===true,
    decisionRetry:r.decisionRetry===true,decisionPassed:r.decisionPassed===true&&applied&&cleanProject(r.project).step===18,
    completed:!!r.completed&&knowledgePassed&&practicePassed&&applied,
    reflected:!!r.reflected,transferPassed:!!r.transferPassed,
    ...(r.completed&&Number.isSafeInteger(r.completedAt)&&r.completedAt>0&&r.completedAt<=Date.now()?{completedAt:r.completedAt}:{}),
    attempts:Math.min(1000,Math.max(0,Math.trunc(+r.attempts||0))),
    ...(Number.isInteger(r.topicIndex)?{topicIndex:ideaIndex(r.topicIndex),maxTopic:ideaIndex(r.maxTopic)}:{}),
    ...(Number.isInteger(r.currentStage)?{currentStage:Math.max(0,Math.min(4,r.currentStage))}:{}),
    lastStage:Math.min(4,Math.max(0,Math.trunc(+r.lastStage||0))),
    lastOpenedAt:Math.min(Date.now(),Math.max(0,Math.trunc(+r.lastOpenedAt||0)))
   };
  }
  const cleanDiagnostics={};
  for(const grade of [state.grade]){
   const d=data.diagnostics?.[grade];
   if(d?.completed&&Array.isArray(d.answers)&&d.answers.length===6&&d.answers.every(n=>Number.isInteger(n)&&n>=0&&n<=2)){cleanDiagnostics[grade]={answers:d.answers.slice(),completed:true,...(d.edition===2?{edition:2}:{})};}
  }
  const cleanLegacy={};
  for(const [id,done] of Object.entries(data.legacyDone||{})){
   if(LESSON_BY_ID[id]?.grade!==state.grade||typeof done!=="boolean")throw Error("Invalid legacy activity");
   if(done)cleanLegacy[id]=true;
  }
  if(!Object.keys(cleanRecords).length&&!Object.keys(cleanDiagnostics).length&&!Object.keys(cleanLegacy).length)throw Error("Empty backup");
  if(window.confirm&&!window.confirm("Replace the Grade "+state.grade+" progress saved in this browser with this backup? Other grades will stay the same."))return;
  syncProgress();
  const otherRecords=Object.fromEntries(Object.entries(state.records).filter(([id])=>LESSON_BY_ID[id]?.grade!==state.grade));
  const otherDiagnostics=Object.fromEntries(Object.entries(state.diagnostics).filter(([grade])=>+grade!==state.grade));
  const otherLegacy=Object.fromEntries(Object.entries(state.legacyDone).filter(([id])=>LESSON_BY_ID[id]?.grade!==state.grade));
  state.records={...otherRecords,...cleanRecords};state.diagnostics={...otherDiagnostics,...cleanDiagnostics};state.legacyDone={...otherLegacy,...cleanLegacy};practice={};persist();goto("profile");
  if(!saveFailed)notice="Your progress has been imported for this browser. No student work was uploaded.";render();
 }catch(_){notice="We couldn't read that progress file. Your existing progress is unchanged.";render();}
}

function stageExplorer(){
 const all=Object.keys(GRADES).map(Number);
 return '<main id="main-content" class="max section page stages-page"><div class="eyebrow">AI Learning Progression · Recommended Grades 6–12</div><h1 id="main-title" tabindex="-1">Choose where to explore next.</h1><p class="hero-lead">Your recommended starting point is Grade '+state.recommendedGrade+'. Every stage is available in this public preview. Move ahead, revisit earlier ideas or continue where you left off. Completion is practice, not verified mastery.</p><div class="stage-explorer-grid">'+all.map((g,index)=>{
  const n=count(g),progress=n.total?Math.round(n.done/n.total*100):0;
  return '<button type="button" class="stage-explorer-card '+(g===state.grade?"is-active":"")+'" data-action="open-stage" data-stage-grade="'+g+'" aria-label="Explore Grade '+g+': '+esc(stageTitle(g))+', '+n.done+' of '+n.total+' modules practised"><span class="stage-index" aria-hidden="true">'+String(index+1).padStart(2,"0")+'</span><span class="stage-explorer-meta">'+(g===state.recommendedGrade?"YOUR RECOMMENDED START":"RECOMMENDED GRADE "+g)+'</span><strong>'+esc(stageTitle(g))+'</strong><span>'+esc(GRADES[g].focus)+'</span><small>'+n.done+' of '+n.total+' modules practised'+(g===state.grade?" · Current stage":"")+'</small><span class="stage-mini-progress" aria-hidden="true"><span style="width:'+progress+'%"></span></span></button>';
 }).join("")+'</div><p class="stage-explorer-note">A suggested sequence, not a ceiling. You can explore more advanced stages without completing earlier ones. Seek teacher feedback for complex work.</p></main>';
}
function welcome(){
 const linked=pendingSharedLesson&&LESSON_BY_ID[pendingSharedLesson];
 const cards=[4,5,6,7,8,9,10,11,12].map(g=>{
  const tag=g<6?'a':'button',target=g<6?'href="./elementary.html?grade='+g+'"':'type="button" data-action="pick-grade" data-pick="'+g+'"';
  return '<'+tag+' class="grade-entry-card" '+target+'><strong>Grade '+g+'</strong><span>'+(g<6?'4 modules':'6 modules')+'</span><span aria-hidden="true">→</span></'+tag+'>';
 }).join("");
 return '<main id="main-content" class="welcome-panel grade-entry page">'+
 '<h1 id="main-title" tabindex="-1">Choose your grade</h1>'+
 '<p class="grade-entry-intro">Then choose the module your teacher gave you.</p>'+
 (linked?'<p class="welcome-deeplink" role="status">Choose Grade '+linked.grade+' to open <strong>'+esc(linked.id)+' · '+esc(linked.title)+'</strong>.</p>':"")+
 '<div class="grade-entry-grid" role="group" aria-label="Choose your grade">'+cards+'</div>'+
 '<p class="grade-entry-footnote">Grades 4–5 have shorter activities for iPad. For Grades 6–12, allow about 40 minutes online per module.</p>'+
 '<button type="button" class="grade-curriculum-link" data-action="curriculum">See the full curriculum →</button>'+
 '<p class="privacy-note grade-entry-privacy">Your progress stays in this browser.</p></main>';
}
window.refreshEducators=function(){if(state.page==="educators")render(false)};
function render(focus,targetId="main-title",justFinished=null){stopLearningVoice();
 $("dialog.cj-dialog[open]")?.close?.();
 const keepWords=!focus&&$(".reading-tools details[open]");
 if(saveFailed&&!studentPreview&&!notice)notice="This browser could not save your progress.";
 if(document.documentElement?.dataset)document.documentElement.dataset.reading=state.reading;$("#app").innerHTML='<div class="site '+(studentMode?"student-simple":"")+'"><button type="button" class="skip-link" data-action="skip-main">Skip to main content</button>'+(studentMode?window.StudentModeUI.header(BRAND_MARK,studentPreview,state.grade):nav())+(studentMode?(studentActiveLesson?lesson():studentHome(justFinished)):state.page==="welcome"?welcome():state.page==="home"?(justFinished?studentHome(justFinished):home()):state.page==="courses"?courses():state.page==="diagnostic"?diagnostic():state.page==="snapshot"?snapshot():state.page==="lesson"?lesson():state.page==="about"?about():state.page==="educators"?window.renderEducators():state.page==="teacher-guides"?window.renderTeacherGuides():state.page==="effectiveness-matrix"?window.renderEffectivenessMatrix():state.page==="curriculum"?publicCurriculum({grade:curriculumView.grade,strand:curriculumView.strand,escape:esc,gradeChosen:state.gradeChosen,assignedGrade:state.grade}):state.page==="stages"?stageExplorer():profile())+(studentMode?'':studentPreviewPicker())+(studentMode?'':foot())+'<div id="global-announcer" class="site-toast '+(notice?"is-visible":"")+'" role="status" aria-live="polite">'+esc(notice)+'</div></div>';
if(!studentMode&&state.page==="effectiveness-matrix")window.mountEffectivenessMatrix($("#matrix-live"));
if(keepWords){const words=$(".reading-tools details");if(words)words.open=true;}
const track=$(".step-track");
if(track?.querySelector){
  const active=track.querySelector(".step-dot.active");
  if(active&&track.scrollWidth>track.clientWidth){
    const left=active.offsetLeft-track.offsetLeft-(track.clientWidth-active.clientWidth)/2;
    track.scrollLeft=Math.max(0,left);
  }
}
const mainElement=$("#main-content");if(mainElement)mainElement.tabIndex=-1;const pageTitle=studentMode?(studentActiveLesson?(currentLesson()?.title||"Lesson"):"My Learning"):state.page==="lesson"?(currentLesson()?.title||"Lesson"):state.page==="courses"?"Grade "+state.grade+" modules":state.page==="snapshot"?"My learning":state.page==="diagnostic"?"Starting snapshot":state.page==="profile"?"My profile":state.page==="about"?"About":state.page==="educators"?"Educator Course":state.page==="teacher-guides"?"Teaching Guides":state.page==="effectiveness-matrix"?"AI Effectiveness Matrix":state.page==="curriculum"?"Curriculum and progression":state.page==="home"?"Home":state.page==="stages"?"Explore stages":"Welcome";document.title=state.page==="welcome"?"AI Capacity × Judgement":pageTitle+" · AI Capacity × Judgement";if(focus){const main=$("#"+targetId)||$("#main-title");if(main)main.focus({preventScroll:true})}}
function routePath(page){if(studentMode)return (studentPreview?"/preview":"/student")+"/"+state.grade+(studentActiveLesson?"/"+currentLesson().strand:"");if(page==="stages")return "/stages";if(page==="courses")return "/grade/"+state.grade+(state.track!=="all"?"/"+state.track:"");if(page==="snapshot")return "/grade/"+state.grade+"/snapshot";if(page==="diagnostic")return "/grade/"+state.grade+"/check-in";if(page==="lesson")return "/lesson/"+state.lessonId;return "/"+(page==="welcome"?"welcome":page);}
function writeRoute(replace){
 const hash="#"+routePath(state.page);
 if(!window.location||window.location.hash===hash)return;
 if(!window.history?.pushState){window.location.hash=hash;return;}
 let url=hash;
 // Do not carry a previously viewed guide into unrelated student links.
 if(window.location.pathname&&window.location.search&&!studentPreview){
  const query=new URLSearchParams(window.location.search);
  for(const key of ["guideGrade","guideTrack","guideModule","curriculumGrade","curriculumStrand"])query.delete(key);
  url=window.location.pathname+(query.toString()?"?"+query.toString():"")+hash;
 }
 window.history[replace?"replaceState":"pushState"]({},"",url);
}
function readRoute(){
 const hash=window.location?.hash||"";
 const studentRoute=hash.match(/^#\/(student|preview)(?:\/(6|7|8|9|10|11|12)(?:\/([AB][123]))?)?$/);
 if(studentRoute){
  const grade=Number(studentRoute[2]||6),preview=studentRoute[1]==="preview";
  if(studentMode&&studentPreview!==preview){window.location.reload();return true;}
  if(!preview&&window.AUTH_CONFIG?.deployment==="sharepoint"&&state.gradeChosen&&state.recommendedGrade!==grade){
   notice="Your school controls stage access.";state.page="courses";writeRoute(true);return true;
  }
  if(!studentMode){
   enterStudentView(preview,grade);
   if(preview){
    const guide=/[?&]guideModule=/.test(window.location?.search||"")&&window.teacherGuidesAction;
    studentViewBackup.hash=guide?"#/teacher-guides":studentViewBackup.state.gradeChosen?"#/home":"#/welcome";
    if(guide)studentViewBackup.state.page="teacher-guides";
   }
  }else if(state.grade!==grade){state.grade=grade;if(studentPreview){state.records={};practice={};}}
  state.page="student";state.lessonId=studentRoute[3]?grade+"-"+studentRoute[3]:"";
  studentActiveLesson=!!LESSON_BY_ID[state.lessonId];
  if(studentActiveLesson)checkpoint(state.lessonId,getPractice(state.lessonId).stage);
  return true;
 }
 if(studentPreview){exitStudentPreview();return false;}
 if(studentMode){studentActiveLesson=false;state.page="student";writeRoute(true);return true;}
 if(hash==="#/curriculum"){state.page="curriculum";return true;}if(hash==="#/educators"){state.page="educators";return true;}if(hash==="#/teacher-guides"){state.page="teacher-guides";return true;}if(hash==="#/about"){state.page="about";return true;}if(hash==="#/effectiveness-matrix"){state.page="effectiveness-matrix";return true;}
 if(!state.gradeChosen||!hash.startsWith("#/"))return false;
 const path=hash.slice(1);
 const allowed=v=>Object.prototype.hasOwnProperty.call(GRADES,String(v));
 // Public preview permits changing stages; server-side authorization is required for school deployments.
 const outsideGrade=g=>{
  if(+g===state.grade)return false;
  if(window.AUTH_CONFIG?.deployment==="sharepoint"&&+g!==state.recommendedGrade){state.page="courses";state.track="all";state.lessonId="";notice="Your school controls stage access.";writeRoute(true);return true;}
  state.grade=+g;state.track="all";state.lessonId="";persist();return false;
 };
 let m=path.match(/^\/grade\/(\d+)\/(capacity|judgement)$/);
 if(m&&allowed(m[1])){if(outsideGrade(m[1]))return true;state.track=m[2];state.page="courses";return true;}
 m=path.match(/^\/grade\/(\d+)\/(snapshot|check-in)$/);
 if(m&&allowed(m[1])){if(outsideGrade(m[1]))return true;state.page=m[2]==="snapshot"?"snapshot":"diagnostic";return true;}
 m=path.match(/^\/grade\/(\d+)$/);
 if(m&&allowed(m[1])){if(outsideGrade(m[1]))return true;state.track="all";state.page="courses";return true;}
 m=path.match(/^\/lesson\/(\d+)-([A-Z]\d+)$/);
 if(m&&allowed(m[1])&&LESSON_BY_ID[m[1]+"-"+m[2]]){
  if(outsideGrade(m[1]))return true;
  state.lessonId=m[1]+"-"+m[2];state.page="lesson";
  getPractice(state.lessonId);checkpoint(state.lessonId,getPractice(state.lessonId).stage);
  return true;
 }
 if(path==="/welcome"){state.page="courses";state.track="all";writeRoute(true);return true;}
 if(["/home","/about","/profile","/stages","/educators","/teacher-guides","/effectiveness-matrix"].includes(path)){state.page=path.slice(1);return true;}
 return false;
}
function goto(page,opts={}){const focusId=opts.finish?"finished-title":opts.focusStage?"stage-title":"main-title";if(studentMode){studentActiveLesson=page==="lesson";state.page="student";notice="";writeRoute(!!opts.replace);render(true,focusId,opts.finish);if(window.scrollTo)window.scrollTo({top:0,behavior:"auto"});return;}if(!state.gradeChosen&&!["welcome","curriculum","educators","teacher-guides","effectiveness-matrix","about"].includes(page))page="welcome";if(window.speechSynthesis?.speaking)window.speechSynthesis.cancel();if(page==="educators"&&typeof window.educatorOpenOverview==="function")window.educatorOpenOverview();if(page==="teacher-guides"&&typeof window.teacherGuidesReset==="function")window.teacherGuidesReset();if(page!=="profile")confirmClear=false;state.page=page;notice="";if(!opts.fromHistory)writeRoute(!!opts.replace);render(true,focusId,opts.finish);if(window.scrollTo)window.scrollTo({top:0,behavior:"auto"});}
function gradeTo(g){
 if(!Object.prototype.hasOwnProperty.call(GRADES,String(g)))return;
 if(state.gradeChosen&&window.AUTH_CONFIG?.deployment==="sharepoint"&&state.recommendedGrade!==+g){showNotice("Your school controls stage access.");return;}
 state.grade=+g;if(!state.gradeChosen)state.recommendedGrade=+g;state.gradeChosen=true;state.name=state.name||"Learner";state.track="all";
 const shared=pendingSharedLesson&&LESSON_BY_ID[pendingSharedLesson]?.grade===state.grade?pendingSharedLesson:"";
 pendingSharedLesson="";persist();
 if(shared)openLesson(shared);else goto("courses",{replace:true});
}
function openLesson(id){if(studentMode){if(!LESSON_BY_ID[id]||LESSON_BY_ID[id].grade!==state.grade)return;state.lessonId=id;getPractice(id);checkpoint(id,getPractice(id).stage||0);goto("lesson");return;}if(!state.gradeChosen||!LESSON_BY_ID[id]){showNotice("Choose a starting grade first.");return;}if(LESSON_BY_ID[id].grade!==state.grade){if(window.AUTH_CONFIG?.deployment==="sharepoint"&&LESSON_BY_ID[id].grade!==state.recommendedGrade){showNotice("Your school controls stage access.");return;}state.grade=LESSON_BY_ID[id].grade;state.track="all";persist();}if(state.page!=="courses")state.track="all";state.lessonId=id;getPractice(id);checkpoint(id,getPractice(id).stage||0);goto("lesson");}
function checkActivity(){
 const l=currentLesson(),a=ACTIVITIES[l.id],w=getPractice(l.id),r=getRecord(l.id),guide=LEARNING_SCAFFOLDS[l.id];
 if(LEARNING_LABS[l.id]&&(w.labModesSeen||[]).length<2&&!r.practicePassed){showNotice("Try two options in the activity. Compare the results before you check your answer.");return;}
 let passed=false,feedback="",details=[],nextStep="";
 if(a.kind==="sort"){
  const selected=a.items.map((item,i)=>w.sort[i]);
  if(selected.some(x=>x===undefined)){w.feedback={passed:false,message:"Choose a category for every example before checking."};w.checked=false;render();return;}
  const missed=a.items.map((item,i)=>selected[i]===item[1]?null:{item,index:i}).filter(Boolean);
  passed=missed.length===0;
  feedback=passed?"All your choices match. Which one took the most thought?":(a.items.length-missed.length)+" of "+a.items.length+" match. Check the examples below and try again.";
  details=missed.map(({item,index})=>"Example "+(index+1)+": "+item[2]);
 }else if(a.kind==="sequence"){
  passed=a.steps.every((step,i)=>w.order[i]===i);
  if(passed){feedback="These steps work in this order. You can repeat a step when you learn something new.";}
  else{
   const first=w.order.findIndex((item,i)=>item!==i);
   feedback="Check step "+(first+1)+". Which action needs to come earlier?";
   details=["You put “"+a.steps[w.order[first]]+"” here. What would you need before you could do that?"];
  }
 }else{
  if(w.selected===null){w.feedback={passed:false,message:"Choose an option first."};render();return;}
  passed=w.selected===a.correct;
  feedback=a.options[w.selected][a.kind==="prompt"?2:1];

 }
 // The case reflection belongs after the evidence, which is still ahead.
 nextStep=passed?"Back to the story. "+STUDENT_PROJECTS[l.id].rounds[0].task:
  (a.kind==="sequence"?"Read the steps in your order. Can each one use what you have done so far?":"");
 w.checked=true;w.feedback={passed,message:feedback,nextStep,details};
 r.attempts=(r.attempts||0)+1;
 if(passed){r.practicePassed=true;w.retrying=false;}
 persist();render();
 const feedbackEl=$("#activity-feedback");if(feedbackEl)feedbackEl.focus({preventScroll:true});
}
document.addEventListener("click",async(e)=>{
if(e.target.closest("[data-certificate]")?.dataset?.certificate!==undefined){window.GradeCertificate?.open(state.grade,gradeRecords());return;}
if(studentPickerOpen&&!e.target.closest(".student-preview-picker"))dismissPicker();
const t=e.target.closest("[data-action],[data-grade],[data-lesson]");if(!t)return;if(t.tagName==="A"&&typeof e.preventDefault==="function")e.preventDefault();
if(t.dataset.grade){gradeTo(t.dataset.grade);return;}
if(t.dataset.lesson){openLesson(t.dataset.lesson);return;}
const action=t.dataset.action;
if(action==="student-preview-menu"){studentPickerOpen=!studentPickerOpen;displayPicker(studentPickerOpen);$("#student-preview-trigger")?.focus?.({preventScroll:true});return;}
if(action==="student-preview"){const chosen=Number(t.dataset.studentGrade||6);if(chosen===4||chosen===5){window.location.assign("./elementary.html?grade="+chosen+"&preview=1");return;}enterStudentView(true,chosen);writeRoute(false);render(true);if(window.scrollTo)window.scrollTo({top:0,behavior:"auto"});return;}
if(action==="student-exit"){exitStudentPreview();return;}
if(studentMode&&["home","courses","about","curriculum","teacher-guides","educators","effectiveness-matrix","snapshot","profile","stages","enter","explore-stages","diagnostic","retake"].includes(action)){studentActiveLesson=false;state.page="student";writeRoute(false);render(true);if(window.scrollTo)window.scrollTo({top:0,behavior:"auto"});return;}
if(state.page==="effectiveness-matrix"&&!studentMode&&["matrix-toggle","matrix-fold","matrix-all"].includes(action)){
 window.toggleMatrixCondition(t);return;
}
if(action==="matrix-listen"&&!studentMode&&state.page==="effectiveness-matrix"){
 const section=document.getElementById(t.getAttribute("aria-controls")),controls=t.closest(".matrix-audio");
 if(controls&&section?.closest(".matrix-page"))readLearningStep(section,controls);
 return;
}
if(action==="matrix-jump"&&!studentMode&&state.page==="effectiveness-matrix"){stopLearningVoice();const id=t.dataset.matrixTarget;if(!/^(main-title|matrix-[a-z-]+)$/.test(id||""))return;const target=$("#"+id);if(!target)return;target.focus?.({preventScroll:true});target.scrollIntoView?.({block:"start"});return;}
if(action==="skip-main"){const main=$("#main-content");if(main?.focus)main.focus({preventScroll:true});return}
if(["home","courses","about","curriculum","teacher-guides","educators","effectiveness-matrix","snapshot","profile","stages"].includes(action)){goto(action);return}
if(action==="copy-student"){
 const status=$("#link-status"),field=$("#student-link");
 const url=new URL(t.dataset.link,window.location.href).href;
 try{await navigator.clipboard.writeText(url);status.textContent="Student link copied.";}
 catch(_){field.hidden=false;field.value=url;field.focus();field.select();status.textContent="Copy the selected link.";}
 return;
}
if(action.startsWith("teacher-")&&typeof window.teacherGuidesAction==="function"){if(window.teacherGuidesAction(action,t)){render();const main=$("#main-title");if(main)main.focus({preventScroll:true});if(window.scrollTo)window.scrollTo(0,0);}return}
if(action==="curriculum-grade"){const g=Number(t.dataset.curGrade);if(publicCurriculumGrades().includes(g)){curriculumView.grade=g;updateCurriculumAddress();render();const tab=$("#curriculum-grade-"+g);if(tab?.focus)tab.focus({preventScroll:true});}return}
if(action==="curriculum-strand"){const id=t.dataset.curStrand;if(STRANDS.some(st=>st.id===id)){curriculumView.strand=id;updateCurriculumAddress();render();const tab=$("#curriculum-strand-"+id);if(tab?.focus)tab.focus({preventScroll:true});}return}
if(action==="curriculum-open-grade"){const g=Number(t.dataset.curGrade);if(GRADES[g])gradeTo(g);return}
if(action==="curriculum-jump"){const heading=$("#curriculum-explorer-heading");if(heading?.focus){heading.tabIndex=-1;heading.focus({preventScroll:true});}const target=$("#curriculum-explorer");if(target?.scrollIntoView)target.scrollIntoView({behavior:"smooth",block:"start"});return}
if(action==="copy-curriculum"){const link="https://edtechevans.github.io/AIcapacityjudgement/#/curriculum";if(navigator.clipboard?.writeText){try{await navigator.clipboard.writeText(link);showNotice("Public curriculum link copied.");}catch(_){showNotice("Share this link: "+link)}}else showNotice("Share this link: "+link);return}
if(action==="enter"){goto("welcome");return}
if(action==="pick-grade"){gradeTo(t.dataset.pick);return}
 if(action==="explore-stages"){goto("stages");return}
 if(action==="open-stage"){gradeTo(t.dataset.stageGrade);return}
// Backward-compatible action for older local tests; no extra welcome step is displayed.
if(action==="guest"){if(!state.gradeChosen)gradeTo(state.grade);return}
if(action==="switch-grade"){if(window.AUTH_CONFIG?.deployment==="sharepoint"){showNotice("Your grade is assigned by your school.");return;}state.gradeChosen=false;state.track="all";state.lessonId="";pendingSharedLesson="";persist();goto("welcome",{replace:true});return}
if(action==="export-progress"){exportProgress();return}
if(action==="reading"){state.reading=state.reading==="comfortable"?"standard":"comfortable";persist();
 if(t.closest?.(".reading-tools")||state.page==="effectiveness-matrix"){
  document.documentElement.dataset.reading=state.reading;
  const large=state.reading==="comfortable";
  document.querySelectorAll('[data-action="reading"]').forEach(el=>{
   el.setAttribute("aria-pressed",String(large));
   if(el.matches(".comfort-toggle"))el.setAttribute("aria-label",large?"Use standard text size":"Use larger text for reading");
   if(el.closest(".mobile-menu"))el.textContent=large?"Standard reading size":"Larger reading size";
  });
 }else render();
 return}
if(action==="track"){state.track=t.dataset.track;persist();goto("courses");return}
if(action==="diagnostic"||action==="retake"){beginDiagnostic();return}
if(action==="diag-prev"){if(diagnosticRun&&diagnosticRun.index>0){diagnosticRun.index--;render(true,"diagnostic-question")}return}
if(action==="diag-next"){if(!diagnosticRun)return;let idx=diagnosticRun.index;if(diagnosticRun.answers[idx]===null)return;if(idx<5){diagnosticRun.index++;render(true,"diagnostic-question")}else{state.diagnostics[state.grade]={answers:diagnosticRun.answers.slice(),edition:2,completed:true,updated:new Date().toISOString()};diagnosticRun=null;persist();goto("snapshot")}return}
if(action==="listen"){readLearningStep(document.querySelector(".step-content, .educator-stage-body"));return}
if(action==="stop-listen"){stopLearningVoice();return}
if(action==="concept-next"){const w=getPractice(state.lessonId);w.topicIndex=Math.min(2,(w.topicIndex||0)+1);w.maxTopic=Math.max(w.maxTopic||0,w.topicIndex);checkpoint(state.lessonId,0);goto("lesson",{focusStage:true,replace:true});return}
if(action==="concept"){const w=getPractice(state.lessonId),n=+t.dataset.index;if(n>=0&&n<=2&&n<=(w.maxTopic||0)){w.topicIndex=n;checkpoint(state.lessonId,0);}goto("lesson",{focusStage:true,replace:true});return}
if(action==="knowledge-check"){const l=currentLesson(),w=getPractice(l.id),r=getRecord(l.id),k=KNOWLEDGE[l.id];if(w.topicIndex!==2||w.knowledgeAnswer===null)return;const passed=w.knowledgeAnswer===k.check[2];w.knowledgeFeedback={passed};if(passed){r.knowledgePassed=true;checkpoint(l.id,0);}else{w.knowledgeMisses=(w.knowledgeMisses||0)+1;persist();}render(true,"knowledge-feedback");return}
if(action==="model-reveal"){const w=getPractice(state.lessonId);w.modelSeen=true;getRecord(state.lessonId).modelSeen=true;checkpoint(state.lessonId,1);render(true,"worked-model");return}
if(action==="case-check"){checkProject(+t.dataset.step);return}
if(action==="review-case"){
 const w=getPractice(state.lessonId);
 if(getRecord(state.lessonId).completed){w.reviewProject=true;render(true,"stage-title");$("#stage-title")?.scrollIntoView?.({block:"start"});}
 return;
}
if(action==="check-application"){checkApplication();return}
if(action==="check-decision"){checkDecision();return}
if(action==="check-transfer"){checkTransfer();return}
if(action==="complete-module"){finishModule();return}
if(action==="check-synthesis"){checkSynthesis();return}
if(action==="go-transfer"){const w=getPractice(state.lessonId),r=getRecord(state.lessonId);if(!r.applied)return;w.stage=4;checkpoint(state.lessonId,4);goto("lesson",{focusStage:true});return}
if(action==="apply-move"){const w=getPractice(state.lessonId),i=+t.dataset.index,j=i+(+t.dataset.dir);if(j<0||j>=w.applyOrder.length)return;const temp=w.applyOrder[i];w.applyOrder[i]=w.applyOrder[j];w.applyOrder[j]=temp;w.applyFeedback=null;render();return}
if(action==="context-choice"){const w=getPractice(state.lessonId),n=+t.dataset.index;if(n>=0){w.context=n;w.applyFeedback=null;render();const selected=$(`[data-action="context-choice"][data-index="${n}"]`);if(selected?.focus)selected.focus({preventScroll:true});}return}
if(action==="stage"){const l=currentLesson(),w=getPractice(l.id),step=+t.dataset.stage,r=getRecord(l.id);if((step===1&&!r.knowledgePassed)||(step===2&&!w.modelSeen)||(step===3&&!r.practicePassed)||(step===4&&!r.applied))return;w.stage=Math.min(4,Math.max(0,step));checkpoint(l.id,w.stage);goto("lesson",{focusStage:true});return}
if(action==="prev"){const w=getPractice(state.lessonId);w.stage=Math.max(0,(w.stage||0)-1);checkpoint(state.lessonId,w.stage);goto("lesson",{focusStage:true});return}
if(action==="next"){const w=getPractice(state.lessonId),r=getRecord(state.lessonId);if((w.stage===0&&!r.knowledgePassed)||(w.stage===1&&!w.modelSeen)||(w.stage===2&&!r.practicePassed))return;w.stage=Math.min(3,(w.stage||0)+1);checkpoint(state.lessonId,w.stage);goto("lesson",{focusStage:true});return}
if(action==="reveal-example"){const w=getPractice(state.lessonId);w.exampleOpen=!w.exampleOpen;render();return}
if(action==="check"){checkActivity();return}
 if(action==="lab-adjust"){
  const l=currentLesson(),w=getPractice(l.id),lab=LEARNING_LABS[l.id];
  if(!lab||!w.labMode)return;
  const allowed={discriminate:["changed"],classifier:["oakShade","mapleBright","lightingWeight"],feed:["evidenceWeight"],evaluation:["errorCost"],decision:["priority"],benchmark:["threshold","severity"],provenance:["standard"],workflow:["incident"],governance:["access"]};
  const key=t.dataset.setting,raw=t.dataset.value;
  if(!allowed[lab.kind]?.includes(key))return;
  const choices={changed:[0,1],oakShade:[0,1],mapleBright:[0,1],lightingWeight:[0,1,2,3],evidenceWeight:[20,50,65,90],errorCost:[0,1],priority:["inclusion","privacy","speed"],threshold:[50,65,80],severity:[1,3,5],standard:["headlines","independent"],incident:["missing","outage","privacy"],access:["standard","language","assistive"]};
  const value=["priority","standard","incident","access"].includes(key)?raw:Number(raw);
  if(!choices[key]?.includes(value))return;
  w.labTuning=w.labTuning||{};w.labTuning[w.labMode]=w.labTuning[w.labMode]||{};
  w.labTuning[w.labMode][key]=value;
  render();const result=$("#lab-result");if(result?.focus)result.focus({preventScroll:true});return;
 }
 if(action==="lab-mode"){
  const l=currentLesson();if(!l||!LEARNING_LABS[l.id])return;
  const lab=LEARNING_LABS[l.id],mode=t.dataset.mode;
  if(!lab.modes.some(x=>x[0]===mode))return;
  const w=getPractice(l.id);w.labMode=mode;
  if(!w.labModesSeen.includes(mode))w.labModesSeen.push(mode);
  render();
  const result=$("#lab-result");if(result?.focus)result.focus({preventScroll:true});
  return;
 }
 if(action==="coach-route"){const w=getPractice(state.lessonId),route=t.dataset.route;if(["independent","support","stretch"].includes(route)){w.coachMode=route;render();const panel=$("#coach-panel");if(panel?.focus)panel.focus({preventScroll:true});}return}
 if(action==="coach-revisit"){const id=state.lessonId;if(!getRecord(id).knowledgePassed)return;const w=getPractice(id);w.stage=1;checkpoint(id,1);goto("lesson",{focusStage:true});return}
if(action==="retry"){const w=getPractice(state.lessonId);w.checked=false;w.feedback=null;w.retrying=true;render();return}
if(action==="move"){const w=getPractice(state.lessonId),i=+t.dataset.index,j=i+(+t.dataset.dir);if(j<0||j>=w.order.length)return;const temp=w.order[i];w.order[i]=w.order[j];w.order[j]=temp;w.checked=false;w.feedback=null;render();return}
if(action==="saveprofile"){state.name=($("#profile-name")?.value||"Learner").trim().slice(0,40)||"Learner";persist();goto("profile");showNotice(saveFailed?"This browser could not save your alias.":"Your display alias was saved on this device.");return}
if(action==="logout"){confirmClear=true;render();const warning=$("#clear-warning");if(warning?.focus)warning.focus();return}
if(action==="cancel-clear"){confirmClear=false;render();$('[data-action="logout"]')?.focus?.();return}
if(action==="confirm-clear"){
 try{localStorage.removeItem(OLD_KEY);localStorage.removeItem(KEY);lastSaved="{}";}
 catch(_){showNotice("This browser could not clear your profile. Ask your teacher for help before sharing this device.");return;}
 resetLocalProfile();return;
}
});
document.addEventListener("change",(e)=>{
const t=e.target;
if(/^decision-[012]$/.test(t.name)&&/^[012]$/.test(t.value)){
 const w=getPractice(state.lessonId);
 w.decisionAnswers=w.decisionAnswers||{};
 w.decisionAnswers[t.name.slice(-1)]=+t.value;
 const alert=$("#decision-help");if(alert)alert.hidden=true;
 return;
}
if(/^case-[abc]$/.test(t.name)&&Number.isInteger(+t.value)&&+t.value>=0&&+t.value<4){
 const w=getPractice(state.lessonId);
 if(onProject(getRecord(state.lessonId),w)){
  w.caseAnswers=w.caseAnswers||{};w.caseAnswers[t.name.slice(-1)]=+t.value;
  const alert=$("#case-retry");if(alert)alert.hidden=true;
 }
 return;
}
if(t.name==="diagnostic-choice"&&diagnosticRun){diagnosticRun.answers[diagnosticRun.index]=+t.value;render();const chosen=$('input[name="diagnostic-choice"]:checked');if(chosen?.focus)chosen.focus();return}
if(t.name==="knowledge-choice"){const w=getPractice(state.lessonId);w.knowledgeAnswer=+t.value;w.knowledgeFeedback=null;render();const selected=$('input[name="knowledge-choice"]:checked');if(selected?.focus)selected.focus();return}
if(t.name==="activity-choice"){const w=getPractice(state.lessonId);w.selected=+t.value;w.checked=false;w.feedback=null;render();const selected=$('input[name="activity-choice"]:checked');if(selected?.focus)selected.focus();return}
if(t.name==="apply-choice"){const w=getPractice(state.lessonId);w.applyChoice=+t.value;w.applyFeedback=null;render();const selected=$('input[name="apply-choice"]:checked');if(selected?.focus)selected.focus();return}
if(t.name==="transfer-choice"){const w=getPractice(state.lessonId);w.transferChoice=+t.value;w.transferFeedback=null;w.synthesisChoice=null;w.synthesisFeedback=null;render();const selected=$('input[name="transfer-choice"]:checked');if(selected?.focus)selected.focus();return}
if(t.name==="synthesis-choice"){const w=getPractice(state.lessonId);w.synthesisChoice=+t.value;w.synthesisFeedback=null;render();const selected=$('input[name="synthesis-choice"]:checked');if(selected?.focus)selected.focus();return}
if(t.dataset?.applyMulti!==undefined){const w=getPractice(state.lessonId),i=+t.dataset.applyMulti;w.applyMulti[i]=!!t.checked;w.applyFeedback=null;render();const box=$(`[data-apply-multi="${i}"]`);if(box?.focus)box.focus({preventScroll:true});return}
if(t.dataset?.applySort!==undefined){const w=getPractice(state.lessonId),i=+t.dataset.applySort;w.applySort[i]=t.value===""?undefined:+t.value;w.applyFeedback=null;render();const box=$(`[data-apply-sort="${i}"]`);if(box?.focus)box.focus({preventScroll:true});return}
if(t.id==="import-progress"){const file=t.files?.[0];if(file)importProgress(file);return}

if(t.dataset?.sort!==undefined){const w=getPractice(state.lessonId),i=+t.dataset.sort;w.sort[i]=t.value===""?undefined:+t.value;w.checked=false;w.feedback=null;render();const choice=$("#sort-"+i);if(choice?.focus)choice.focus({preventScroll:true});return}
if(t.dataset?.seniorMilestone!==undefined){const l=currentLesson(),w=getPractice(l.id),i=Number(t.dataset.seniorMilestone),guide=CAPSTONE_GUIDES[l.id];if(!guide||!Number.isInteger(i)||i<0||i>=guide.phases.length)return;w.seniorMilestones[i]=!!t.checked;render();const next=$('[data-senior-milestone="'+i+'"]');if(next?.closest)next.closest("details").open=true;if(next?.focus)next.focus({preventScroll:true});return;}
});
document.addEventListener("keydown",(e)=>{
 if(e.key==="Escape"&&$("#student-preview-trigger")?.getAttribute?.("aria-expanded")==="true"){dismissPicker();$("#student-preview-trigger")?.focus?.({preventScroll:true});}
});
function syncHistory(){if(elementaryRoute())return;if(!state.gradeChosen){if(!readRoute())state.page="welcome";render(true);return;}if(readRoute()){persist();if(state.page==="diagnostic"&&!diagnosticRun)diagnosticRun={grade:state.grade,index:0,answers:Array(6).fill(null)};render(true);if(window.scrollTo)window.scrollTo(0,0);}}
window.addEventListener("popstate",syncHistory);
window.addEventListener("hashchange",syncHistory);
const directStudent=/^#\/(student|preview)(?:\/|$)/.test(window.location?.hash||"")&&readRoute();
if(!directStudent){
if(state.gradeChosen){if(!readRoute()||state.page==="welcome")state.page="home";}else{const initialHash=window.location?.hash||"";
const shared=initialHash.match(/^#\/lesson\/(\d+)-([A-Z]\d+)$/);
if(shared&&LESSON_BY_ID[shared[1]+"-"+shared[2]]){pendingSharedLesson=shared[1]+"-"+shared[2];state.grade=+shared[1];}
else{const requested=initialHash.match(/^#\/(?:grade\/|lesson\/)(\d+)/);if(requested&&GRADES[requested[1]])state.grade=+requested[1];}
state.page=initialHash==="#/curriculum"?"curriculum":initialHash==="#/educators"?"educators":initialHash==="#/teacher-guides"?"teacher-guides":initialHash==="#/about"?"about":initialHash==="#/effectiveness-matrix"?"effectiveness-matrix":"welcome";}
if(state.page==="diagnostic"&&!diagnosticRun)diagnosticRun={grade:state.grade,index:0,answers:Array(6).fill(null)};
}
render();
})();
