import {MODULES} from "./content/elementary.js?v=review-20261231";
// A returning browser may still have the earlier HTML without the shared controls.
import "./content/student-mode.js?v=finish-20261231";
const root=document.getElementById("elementary"),params=new URLSearchParams(location.search);
const grade=params.get("grade")==="5"?5:4,preview=params.get("preview")==="1",guide=params.get("guide")==="1",modules=MODULES.filter(m=>m.grade===grade),key="aicj-elementary-v1-grade-"+grade;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let records={},memoryOnly=false,active=null,step=-3,chosen=null,feedback=false,review=false,labChoice=null,labVisited=new Set();
if(!preview&&!guide)try{const saved=JSON.parse(localStorage.getItem(key)||"{}");if(saved&&typeof saved==="object"&&!Array.isArray(saved))records=saved;}catch(e){memoryOnly=true;}
function record(m){let r=records[m.code];if(!r||!Array.isArray(r.passed)||!Array.isArray(r.attempts)){r={started:false,passed:[],attempts:[],completed:false};records[m.code]=r;}return r;}
// Keep the other modules current when an assignment opens in a new tab.
function syncProgress(){
 const stored=JSON.parse(localStorage.getItem(key)||"{}");
 for(const {code} of modules){
  if(code===active?.code&&!stored[code]?.completed)continue;
  if(stored[code])records[code]=stored[code];
 }
}
function save(){
 if(preview||guide)return;
 try{syncProgress();localStorage.setItem(key,JSON.stringify(records));memoryOnly=false;}catch(e){memoryOnly=true;}
}
if(!preview&&!guide)window.addEventListener?.("storage",event=>{
 if(event.key!==key&&event.key!==null)return;
 if(event.newValue===null){window.location.replace?.(path(grade));return;}
 try{syncProgress();if(!active&&!document.querySelector?.("dialog[open]"))home(false);}catch(_){memoryOnly=true;}
});
function complete(m){return record(m).completed===true&&m.questions.every((q,i)=>record(m).passed[i]===true);}
const names={capacity:"AI Capacity",judgement:"AI Judgement"},stages={4:"Notice & Explore",5:"Explore & Choose"};
const path=g=>"./elementary.html?grade="+g;
const guideGrade=/^(all|[4-9]|1[012])$/.test(params.get("guideGrade"))?params.get("guideGrade"):grade;
const guideTrack=["A","B"].includes(params.get("guideTrack"))?params.get("guideTrack"):"all";
const guidePath=code=>"./?guideGrade="+guideGrade+"&guideTrack="+guideTrack+(modules.some(m=>m.code===code)?"&guideModule="+grade+"-"+code:"")+"#/teacher-guides";
let large=false;
try{large=localStorage.getItem("aicj-elementary-size")==="large";}catch(_){}
function updateSize(){if(document.documentElement)document.documentElement.dataset.reading=large?"comfortable":"standard";}
updateSize();
const GLYPHS={"clock":"<circle cx=\"24\" cy=\"24\" r=\"16\"/><path d=\"M24 14v11l8 4\"/>","photo":"<rect x=\"5\" y=\"8\" width=\"38\" height=\"32\" rx=\"5\"/><path d=\"M10 34l10-10 7 6 8-9 5 5\"/><circle cx=\"15\" cy=\"17\" r=\"3\"/><path d=\"M26 21l2-6 5 4 5-4 2 6v5\"/>","calc":"<rect x=\"11\" y=\"4\" width=\"26\" height=\"40\" rx=\"4\"/><rect x=\"16\" y=\"9\" width=\"16\" height=\"9\" rx=\"1\"/><path d=\"M17 25h4m-2-2v4m8-2h4M17 34l4 4m0-4l-4 4m10-1h4\"/>","chat":"<path d=\"M7 10h34v24H23l-9 7v-7H7z\"/><path d=\"M14 18h20m-20 7h14\"/>","target":"<circle cx=\"22\" cy=\"26\" r=\"16\"/><circle cx=\"22\" cy=\"26\" r=\"9\"/><circle cx=\"22\" cy=\"26\" r=\"2\"/><path d=\"M22 26L39 9m-4 1 4-1-1 5\"/>","pencil":"<path d=\"M8 39l3-11L33 6l9 9-22 22-12 2zM11 28l9 9M29 10l9 9\"/>","brain":"<path d=\"M24 13c-5-10-16-5-16 3-6 4-5 12 1 15-2 8 9 13 15 5 6 8 17 3 15-5 6-3 7-11 1-15 0-8-11-13-16-3zM24 13v23M14 17c5 0 6 5 4 8m-7 6c4-3 9-2 11 2m12-16c-5 0-6 5-4 8m7 6c-4-3-9-2-11 2\"/>","idea":"<path d=\"M15 29c-10-10-4-22 9-22s19 12 9 22l-3 5H18zM18 39h12m-10 4h8M24 2v2M5 15l4 2m30 0 4-2\"/>","shield":"<path d=\"M24 5l15 6v12c0 10-8 16-15 20-7-4-15-10-15-20V11zM16 24l6 6 11-13\"/>","book":"<path d=\"M24 12c-6-6-14-6-19-4v30c7-2 13-1 19 4 6-5 12-6 19-4V8c-5-2-13-2-19 4zm0 0v30M11 16l7 2m-7 6 7 2m12-8 7-2m-7 10 7-2\"/>","lock":"<rect x=\"9\" y=\"20\" width=\"30\" height=\"23\" rx=\"5\"/><path d=\"M15 20v-7a9 9 0 0118 0v7m-9 8v7\"/>","people":"<circle cx=\"17\" cy=\"15\" r=\"6\"/><circle cx=\"34\" cy=\"19\" r=\"5\"/><path d=\"M5 40v-6c0-8 5-12 12-12s12 4 12 12v6m3-13c8-1 11 4 11 10v3\"/>","lab":"<path d=\"M18 5h12m-9 0v14L9 38c-2 3 0 5 4 5h22c4 0 6-2 4-5L27 19V5M15 29h18\"/><circle cx=\"22\" cy=\"35\" r=\"2\"/>","fruit":"<path d=\"M24 16c-8-10-20-2-17 11 2 11 9 17 17 12 8 5 15-1 17-12 3-13-9-21-17-11zM24 16c-2-6 0-10 4-13m-2 7c5-5 11-5 14-3-2 5-8 7-14 3z\"/>","eye":"<path d=\"M4 24s8-12 20-12 20 12 20 12-8 12-20 12S4 24 4 24z\"/><circle cx=\"24\" cy=\"24\" r=\"6\"/>","paper":"<path d=\"M11 5h17l9 9v29H11zM28 5v10h9M17 22h14M17 29h14M17 36h10\"/>","water":"<path d=\"M24 4C19 13 10 23 10 31a14 14 0 0028 0c0-8-9-18-14-27zM17 32c0 4 2 6 5 7\"/>","question":"<circle cx=\"24\" cy=\"24\" r=\"18\"/><path d=\"M18 18a6 6 0 0112 0c0 5-6 5-6 10m0 7h.1\"/>","camera":"<rect x=\"4\" y=\"12\" width=\"40\" height=\"28\" rx=\"5\"/><path d=\"M15 12l3-6h12l3 6\"/><circle cx=\"24\" cy=\"26\" r=\"8\"/>","check":"<circle cx=\"24\" cy=\"24\" r=\"18\"/><path d=\"M14 24l7 7 14-15\"/>","hand":"<path d=\"M10 26v-5c0-3 4-4 5-1l2 5V9c0-4 5-4 5 0v13-2V7c0-4 5-4 5 0v15-10c0-4 5-4 5 0v12-6c0-4 5-4 5 0v12c0 10-6 14-14 14-7 0-11-4-13-10z\"/>"};
const THEMES={"4-A1":[["clock","Timer"],["photo","Photo app"],["calc","Calculator"]],"4-A2":[["chat","Ask"],["target","Be clear"],["pencil","Choose"]],"4-B1":[["brain","Think"],["idea","Get a hint"],["pencil","Try"]],"4-B2":[["shield","Stop"],["book","Check"],["people","Ask"]],"5-A1":[["fruit","Examples"],["lab","Test"],["eye","Compare"]],"5-A2":[["chat","Ask"],["eye","Compare"],["pencil","Create"]],"5-B1":[["target","Learning goal"],["idea","Helpful support"],["brain","Own thinking"]],"5-B2":[["book","Evidence"],["eye","Fairness"],["lock","Privacy"]]};
// The picture represents the question, so it never marks a choice as better.
const OPTIONS={"4-A1":["clock","photo","pencil"],"4-A2":["water","chat","water"],"4-B1":["calc","book","idea"],"4-B2":["book","lock","photo"],"5-A1":["photo","fruit","lab"],"5-A2":["lab","clock","pencil"],"5-B1":["calc","pencil","book"],"5-B2":["book","people","lock"]};
function glyph(name,cls=""){return '<svg class="glyph '+cls+'" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(GLYPHS[name]||GLYPHS.question)+'</svg>';}
const theme=m=>THEMES[m.grade+"-"+m.code]||[["question","Think"],["eye","Explore"],["pencil","Try"]];
function art(m){return '<div class="concept-art" aria-hidden="true">'+theme(m).map(([g,label])=>'<div class="art-tile">'+glyph(g)+'<span>'+esc(label)+'</span></div>').join("")+'</div>';}

function shell(content,focus=true,focusId="heading"){stopLearningVoice();
 const keepWords=!focus&&root.querySelector(".reading-tools details[open]");
 root.innerHTML='<header><div class="bar"><div class="brand"><img src="./assets/brand/mark.svg" alt="">'+(guide?"AI Capacity × Judgement":"My Learning")+'</div><span class="grade">'+(guide?"Teaching guide":'Grade '+grade+(preview?' · Preview':''))+'</span>'+(preview||guide?'<a class="action" href="'+(guide?"./?guideGrade="+grade+"#/teacher-guides":params.get("returnGuide")==="1"?guidePath(params.get("module")||params.get("guideModule")?.split("-")[1]):params.get("returnCurriculum")==="1"?"./?curriculumGrade="+grade+"#/curriculum":"./#/home")+'">Exit '+(guide?"guide":"preview")+'</a>':'')+'</div></header><main class="main" id="main" tabindex="-1">'+content+'</main>';
 if(keepWords){const words=root.querySelector(".reading-tools details");if(words)words.open=true;}
 document.title=(guide?"Elementary teaching guide":'Grade '+grade+' · My Learning')+' · AI Capacity × Judgement';if(focus){root.querySelector("#"+focusId)?.focus({preventScroll:true});window.scrollTo(0,0);}}
function note(){return '<p class="note">'+(preview?"Teacher preview: progress is temporary.":memoryOnly?"This browser cannot save progress. Keep this page open and tell your teacher.":"Progress is saved in this browser only. No accounts, names or work are uploaded.")+' This is practice. Take your time.</p>';}
function card(m){const done=complete(m),started=record(m).started;return '<button class="lesson-card '+(done?"is-complete":"")+'" data-open="'+m.code+'" data-pathway="'+m.track+'"><span class="card-icon" aria-hidden="true">'+glyph(theme(m)[0][0])+'</span><span class="card-body"><b class="module-id">'+grade+'-'+m.code+'</b><strong>'+esc(m.title)+'</strong><span class="goal">'+esc(m.goal)+'</span><span class="card-end"><span class="status '+(done?"done":"")+'">'+(done?"✓ Completed":started?"In progress":"Not started")+'</span><span>'+ (done?"Review":started?"Continue":"Open")+' →</span></span></span></button>';}
function lanes(list,finished=false){return '<div class="lanes">'+["capacity","judgement"].map(track=>{const items=list.filter(m=>m.track===track);return '<section class="lane '+track+'"><div class="lane-head"><h3>'+names[track]+'</h3><span>'+items.length+(finished?" completed":items.length===1?" module":" modules")+'</span></div>'+(items.length?items.map(card).join(""):'<p class="empty">'+(finished?"None completed yet":"All modules complete")+'</p>')+'</section>';}).join("")+'</div>';}
function gradeRecords(){return !preview&&!guide&&modules.every(complete)?modules.map(record):[];}
function certificate(){return window.GradeCertificate?.panel(grade,gradeRecords())||"";}
function home(focus=true,justFinished=null){
 active=null;step=-1;review=false;
 const finished=modules.filter(complete),todo=modules.filter(m=>!complete(m)),done=finished.length;
 const {latestFinish,finishMessage,assignedList}=window.StudentModeUI;
 const last=justFinished||latestFinish(modules,records,complete);
 const next=last?null:todo.filter(m=>record(m).started).sort((a,b)=>(record(b).lastOpenedAt||0)-(record(a).lastOpenedAt||0))[0];
 const list='<section class="work"><div class="work-head"><h2>Find your module</h2></div><p>Open only the module your teacher gave you.</p>'+lanes(todo)+'</section>';
 shell('<section class="view-head"><div><p class="label kicker">Grade '+grade+' · '+esc(stages[grade])+'</p><h1 id="heading" tabindex="-1">My Learning</h1>'+
  (!todo.length&&!last?'<p>You’ve finished all four modules.</p>':'')+'</div><div class="progress"><strong>'+done+' / 4</strong><span>Modules completed</span><progress value="'+done+'" max="4" aria-label="Modules completed"></progress></div></section>'+
  (last?finishMessage(last,!todo.length):'')+certificate()+
  (next?'<section class="next-panel"><div><p class="label">Continue · '+grade+'-'+next.code+'</p><h2>'+esc(next.title)+'</h2></div><button data-open="'+next.code+'">Continue →</button></section>':'')+
  (todo.length?assignedList(list,!!last||!!next||done>0):'')+
  (finished.length?'<details class="completed"><summary>✓ Completed <strong>'+done+' / 4</strong><span>View finished modules</span></summary>'+lanes(finished,true)+'<p class="note">Finished modules are for review. You do not need to complete them again.</p></details>':'')+note(),focus,justFinished?'finished-title':'heading');
}
function returnHome(justFinished=false){
 // Preserve the route back to the teacher guide when previewing a shared module.
 const query=new URLSearchParams(location.search);
 query.delete("module");
 window.history?.replaceState({},"","./elementary.html?"+query.toString());
 home(true,justFinished?active:null);
}
function open(code){const m=modules.find(x=>x.code===code);if(!m)return;active=m;review=complete(m);const r=record(m),first=m.questions.findIndex((q,i)=>r.passed[i]!==true);labChoice=null;labVisited=new Set(review?[]:Array.isArray(r.labVisited)?r.labVisited.filter(n=>Number.isInteger(n)&&n>=0&&n<m.lab.items.length):[]);const savedStage=Number.isInteger(r.phase)&&r.phase>=-3&&r.phase<=-1?r.phase:-3;step=review?-3:r.teachingSeen?(first<0?m.questions.length:first):savedStage;if(!review){r.started=true;r.lastOpenedAt=Date.now();save();}chosen=null;feedback=false;lesson();}
const PHASES=[["Discover","book"],["Explore","lab"],["Try it","people"],["Check","check"]];
const phaseIndex=()=>step<0?step+3:3;
function journey(m){const current=phaseIndex(),done=step>=m.questions.length;return '<section class="lesson-banner '+m.track+'"><div><p class="label"><b class="module-id">'+grade+'-'+m.code+'</b> · '+names[m.track]+''+(review?' · Review':'')+'</p><p class="module-title">'+esc(m.title)+'</p></div><div class="banner-icon">'+glyph(theme(m)[0][0])+'</div></section><nav class="journey" aria-label="Lesson stages">'+PHASES.map(([label,g],i)=>'<div class="journey-stage '+(i<current||done?"past":i===current?"current":"")+'" '+(i===current&&!done?'aria-current="step"':'')+'><span class="journey-icon">'+glyph(i<current||done?"check":g)+'</span><span><small>Step '+(i+1)+'</small><strong>'+label+'</strong></span></div>').join("")+'</nav>';}
function labHtml(m){const lab=m.lab,selected=Number.isInteger(labChoice)?lab.items[labChoice]:null;return '<section class="lab" aria-labelledby="heading"><div class="stage-label"><span>02</span> Explore</div><h1 id="heading" tabindex="-1">'+esc(lab.title)+'</h1><p>'+esc(lab.intro)+'</p><div class="explore-count" role="status">'+labVisited.size+' / '+lab.items.length+' explored · Open each card</div><div class="lab-grid" role="group" aria-label="Explore the examples">'+lab.items.map(([title,desc],i)=>'<button type="button" class="lab-choice '+(labChoice===i?"selected":"")+'" data-lab="'+i+'" aria-pressed="'+(labChoice===i)+'"><span class="lab-icon">'+glyph(theme(m)[i][0])+'</span><strong>'+esc(title)+'</strong><span class="lab-desc">'+esc(desc)+'</span><span class="lab-status">'+(labVisited.has(i)?"✓ Explored":"Open →")+'</span></button>').join("")+'</div><div id="lab-result" class="lab-result" tabindex="-1" role="status">'+(selected?'<strong>'+esc(selected[0])+'</strong><p>'+esc(selected[2])+'</p>':'<p>Choose a card to discover what happens.</p>')+'</div></section>';}
function controls(back,next,disabled=false){return '<div class="controls lesson-controls">'+(back?'<button data-back>← '+back+'</button>':'<span></span>')+'<button class="primary" data-next '+(disabled?"disabled":"")+'>'+next+' →</button></div>';}
function lesson(focus=true){const m=active,r=record(m),total=m.questions.length;
let content='<div class="lesson-shell"><div class="toolbar">'+(step===total&&!review?'':'<button data-home>← My Learning</button>')+'<span class="step">'+(review?"Review mode":"Your steps")+'</span></div>'+journey(m)+''+readingTools('<details class="words"><summary>Key words</summary>'+m.words.split(";").map(word=>'<p>'+esc(word.trim())+'</p>').join("")+'</details>',large,true)+'<article class="lesson-workspace">';
if(step===-3){content+='<section class="discover-grid"><div class="discover-visual">'+art(m)+'<div class="visual-caption"><span>Learning goal</span><p>'+esc(m.goal)+'</p></div></div><div class="discover-text"><div class="stage-label"><span>01</span> Discover</div><h1 id="heading" tabindex="-1">'+esc(m.opening||"Let’s find out")+'</h1><div class="concepts">'+m.teach.map((x,i)=>'<div class="concept"><span class="concept-number">'+(i+1)+'</span><p>'+esc(x)+'</p></div>').join("")+'</div><div class="example"><h3>Look at this example</h3><p>'+esc(m.example)+'</p></div></div></section>'+controls(null,"Explore");
}else if(step===-2){content+=labHtml(m)+controls("Discover","Try it together",!review&&labVisited.size<m.lab.items.length);
}else if(step===-1){content+='<section class="apply-grid"><div class="activity-visual">'+glyph("people")+'<span>Partner or teacher activity</span></div><div><div class="stage-label"><span>03</span> Try it</div><h1 id="heading" tabindex="-1">Try it together</h1><p class="apply-instruction">'+esc(m.activity)+'</p><div class="talk"><h3>Talk about your thinking</h3><p>Try “I chose ___ because ___.” You can speak in a language you know well, point or draw.</p></div><p class="note">Pause here. Try the task with a partner or teacher. If you are alone, show your idea on paper.</p></div></section>'+controls("Explore","Start the questions");
}else if(step===total){
 content+='<section class="finish-grid"><div class="finish-icon">'+glyph("check")+'</div><div><div class="stage-label">✓ All checks finished</div><h1 id="heading" tabindex="-1">'+(review?"Review finished":"You answered all the questions.")+'</h1><p>'+esc(m.goal)+'</p>'+
  '<div class="activity"><h3>Try it somewhere new</h3><p>'+esc(m.transfer)+'</p></div>'+
  (review?'<p>Your progress is unchanged.</p><div class="controls"><button class="primary" data-home>Back to My Learning</button></div>':
   '<div class="module-finish"><p>Choose “Complete module” to save your work and go back to My Learning.</p><button type="button" class="primary" data-complete>Complete module</button></div>')+'</div></section>';
}else{const [q,options,correct,why,hint,example]=m.questions[step],passed=review||r.passed[step]===true,opt=OPTIONS[m.grade+"-"+m.code]?.[step]||"question";
content+='<section class="quiz-layout"><div class="quiz-intro"><div class="stage-label"><span>04</span> Check</div><div class="question-count"><span>Question '+(step+1)+' of '+total+'</span><div class="question-dots" aria-hidden="true">'+m.questions.map((_,i)=>'<span class="'+(i<step?"passed":i===step?"active":"")+'"></span>').join("")+'</div></div>'+(m.checkHeadings?'<p class="label">'+esc(m.checkHeadings[step])+'</p>':'')+'<h1 id="heading" tabindex="-1">'+esc(q)+'</h1><p>'+(passed?"Here is the best answer and why it works.":"Choose one answer. Then choose “Check answer”.")+'</p></div><div class="quiz-answer"><div class="options visual-options" role="group" aria-label="Answer choices">'+options.map((text,i)=>'<button type="button" class="choice '+(passed&&i===correct?"right":chosen===i?(feedback?"wrong":"selected"):"")+'" data-choice="'+i+'" aria-pressed="'+(passed?i===correct:chosen===i)+'" '+(passed?"disabled":"")+'><span class="answer-visual">'+glyph(opt)+'</span><span class="answer-copy"><span class="letter" aria-hidden="true">'+String.fromCharCode(65+i)+'</span><span>'+esc(text)+'</span></span></button>').join("")+'</div><div id="feedback" aria-live="polite">'+(passed?'<div class="feedback correct"><strong>✓ '+(review?"Best answer":"Well done")+'</strong><p>'+esc(why)+'</p></div>':feedback?'<div class="feedback retry"><strong>Try again</strong><p>'+esc(hint)+'</p>'+(r.attempts[step]>=2&&example?'<p><strong>Try this first</strong> '+esc(example)+'</p>':'')+'</div>':'')+'</div></div></section><div class="controls lesson-controls"><button data-back>← '+(step===0?"Try it":"Previous")+'</button>'+(passed?'<button class="primary" data-next>'+(step===total-1?(review?"Finish review":"Last task"):"Next check")+' →</button>':'<button class="primary" data-check '+(chosen===null?"disabled":"")+'>Check answer</button>')+'</div>';}
shell(content+'</article>'+note()+'</div>',focus);}
function move(n){step=n;chosen=null;feedback=false;if(!review){const r=record(active);if(step<0)r.phase=step;if(step>=0)r.teachingSeen=true;save();}lesson();}
root.addEventListener("click",e=>{const t=e.target.closest("button");if(!t)return;const d=t.dataset;
 if("certificate" in d){window.GradeCertificate?.open(grade,gradeRecords());return;}
 if("reading" in d){large=!large;updateSize();t.setAttribute?.("aria-pressed",String(large));if(!preview&&!guide){try{localStorage.setItem("aicj-elementary-size",large?"large":"standard");}catch(_){}}return;}
 if("listen" in d){readLearningStep(root.querySelector(".lesson-workspace"));return;}if("stop" in d){stopLearningVoice();return;}if("home" in d){returnHome();return;}
 if(d.open){if(!preview)window.history?.replaceState({},"",path(grade)+"&module="+d.open);open(d.open);return;}if(!active)return;const r=record(active);
 if("complete" in d){
  if(review||step!==active.questions.length||!active.questions.every((q,i)=>r.passed[i]===true))return;
  if(!r.completed)r.completedAt=Date.now();
  r.completed=true;
  save();
  returnHome(true);
  return;
 }
 if("lab" in d){labChoice=Number(d.lab);labVisited.add(labChoice);if(!review){r.labVisited=Array.from(labVisited);save();}lesson(false);const result=root.querySelector("#lab-result");result?.focus({preventScroll:true});result?.scrollIntoView({block:"nearest"});return;}if("choice" in d){if(review||r.passed[step])return;chosen=Number(d.choice);feedback=false;lesson(false);root.querySelector('[data-choice="'+chosen+'"]')?.focus({preventScroll:true});return;}if("check" in d&&chosen!==null){const q=active.questions[step];if(!q||review||r.passed[step])return;r.attempts[step]=(r.attempts[step]||0)+1;if(chosen===q[2]){r.passed[step]=true;feedback=false;}else feedback=true;save();lesson(false);const target=root.querySelector(r.passed[step]?"[data-next]":"[data-choice='"+chosen+"']");target?.focus({preventScroll:true});root.querySelector("#feedback")?.scrollIntoView({block:"nearest"});return;}if("back" in d){move(Math.max(-3,step-1));return;}if("next" in d){if(step===-2&&!review&&labVisited.size<active.lab.items.length)return;if(step>=0&&!review&&!r.passed[step])return;let next=step+1;if(next===active.questions.length&&!review){
 const missing=active.questions.findIndex((q,i)=>r.passed[i]!==true);
 if(missing>=0)next=missing;
}move(next);}});
if(guide)location.replace("./?guideGrade="+grade+"#/teacher-guides");else if(params.get("module")&&modules.some(m=>m.code===params.get("module")))open(params.get("module"));else home(false);
