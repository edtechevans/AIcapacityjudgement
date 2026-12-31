/* Grade-specific student views and shared finish controls (Grades 4–12). No navigation to other parts of the site.
   Account-based entitlements and central progress reporting require the future school SSO integration. */
(function(){
"use strict";
const html=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const names={capacity:"AI Capacity",judgement:"AI Judgement"};
function header(brand,preview,grade){
 return '<header class="student-header"><div class="student-header-brand">'+brand+'<span>My Learning</span></div><div class="student-header-actions"><span class="student-grade-pill">Grade '+grade+(preview?' · Preview':'')+'</span>'+(preview?'<button class="student-preview-exit" type="button" data-action="student-exit">Exit preview ×</button>':'')+'</div></header>';
}
function card(l,records,hasCheckpoint){
 const r=records[l.id]||{},started=hasCheckpoint(r),completed=!!r.completed;
 const status=completed?"✓ Completed":started?"In progress":"Not started";
 return '<button type="button" class="student-work-card '+(completed?"student-work-complete":"")+'" data-pathway="'+l.track+'" data-lesson="'+html(l.id)+'"><span class="student-work-code">'+html(l.id)+'</span><span class="student-work-detail"><strong>'+html(l.title)+'</strong><span class="student-work-objective">'+html(STUDENT_PROJECTS[l.id].title)+'</span><span class="student-work-end"><span>'+status+'</span><span>'+(completed?"Review only":started?"Continue":"Open")+' ↗</span></span></span></button>';
}
function pathwayColumns(modules,records,kind,hasCheckpoint){
 return '<div class="student-work-grid student-pathway-columns">'+["capacity","judgement"].map(track=>{
  const items=modules.filter(l=>l.track===track);
  const noun=kind==="done"?"completed":items.length===1?"module":"modules";
  const message=kind==="done"?"None completed yet":"All three modules completed";
  return '<section class="student-pathway-column student-pathway-'+track+'" data-pathway="'+track+'" aria-label="'+names[track]+'">'+
   '<div class="student-pathway-heading"><h3>'+names[track]+'</h3><span class="student-pathway-count">'+items.length+' '+noun+'</span></div>'+
   '<div class="student-pathway-stack">'+(items.length?items.map(l=>card(l,records,hasCheckpoint)).join(''):'<p class="student-pathway-empty">'+message+'</p>')+'</div></section>';
 }).join('')+'</div>';
}
// Reading the saved times keeps the stop visible on reload. An older unfinished
// module is never a recommendation to work on it after a newer completion.
function latestFinish(modules,records,isComplete){
 const key=m=>m.code||m.id;
 let last=null,finishedAt=0,activeAt=0;
 for(const m of modules){
  const r=records[key(m)];
  if(r?.completed&&(!isComplete||isComplete(m))){
   if(r.completedAt>finishedAt){last=m;finishedAt=r.completedAt;}
  }else if(r?.lastOpenedAt>activeAt)activeAt=r.lastOpenedAt;
 }
 return activeAt>finishedAt?null:last;
}
function finishMessage(m,all){
 const code=m.code?m.grade+"-"+m.code:m.id;
 return '<section class="module-receipt'+(all?' student-finished':'')+'" aria-labelledby="finished-title">'+
  '<span class="receipt-check" aria-hidden="true">✓</span><div><p id="finished-status">Module complete</p>'+
  '<h2 id="finished-title" tabindex="-1" aria-describedby="finished-status finished-note">'+html(code)+' · '+html(m.title)+'</h2>'+
  '<p id="finished-note">'+(all?(m.grade<6?'You have completed all four modules.':'You have completed all six modules.'):'Stop here. Wait for your teacher to give you another module.')+'</p></div></section>';
}
function assignedList(markup,collapse){
 return collapse?'<details class="assigned-modules"><summary>Modules for this grade</summary>'+markup+'</details>':markup;
}
function home(lessons,records,preview,grade,stage,hasCheckpoint,stageName,saveFailed,fullSite=false,justFinished=null){
 const modules=lessons.filter(l=>l.grade===grade).slice().sort((a,b)=>a.id.localeCompare(b.id));
 const done=modules.filter(l=>records[l.id]?.completed).length;
 const inProgress=modules.filter(l=>{const r=records[l.id];return r&&!r.completed&&hasCheckpoint(r)}).sort((a,b)=>(records[b.id].lastOpenedAt||0)-(records[a.id].lastOpenedAt||0))[0];
 const outstanding=modules.filter(l=>!records[l.id]?.completed),completed=modules.filter(l=>records[l.id]?.completed);
 const last=justFinished||latestFinish(modules,records);
 const next=last?null:inProgress,nextRecord=next?records[next.id]:null;
 const list='<section aria-labelledby="student-work-title"><div class="student-work-heading"><div><h2 id="student-work-title">Find your module</h2><p>Open only the module your teacher gave you.</p></div></div>'+
  pathwayColumns(outstanding,records,"todo",hasCheckpoint)+'</section>';
 const percent=modules.length?Math.round(100*done/modules.length):0;
 return '<main id="main-content" class="student-main">'+
 '<div class="student-view-head"><div><p class="student-kicker">Grade '+grade+' · '+html(stage)+'</p><h1 id="main-title" tabindex="-1">My Learning</h1>'+(last||!outstanding.length?'':'<p>Allow about 40 minutes for one module. '+(preview?'This preview is temporary.':'You can stop between questions.')+'</p>')+'</div>'+
 '<div class="student-view-count"><strong>'+done+' / '+modules.length+'</strong><span>Modules completed</span><div class="progress-line" role="progressbar" aria-label="Grade '+grade+' modules completed" aria-valuenow="'+percent+'" aria-valuemin="0" aria-valuemax="100"><div class="progress-fill" style="width:'+percent+'%"></div></div></div></div>'+
 (last?finishMessage(last,!outstanding.length):next?'<section class="student-next" aria-label="Module in progress"><div><p class="student-kicker">Continue · '+html(next.id)+'</p><h2>'+html(next.title)+'</h2><span class="student-next-status">'+html(stageName(nextRecord))+'</span></div><button type="button" class="student-next-button" data-lesson="'+html(next.id)+'">Continue <span aria-hidden="true">→</span></button></section>':outstanding.length?'':'<section class="student-next student-finished" aria-label="All modules completed"><div><p class="student-kicker">Your learning is up to date</p><h2>You have completed all six modules.</h2><p>Your completed modules are below. You can open a case again whenever you like.</p></div><span class="student-finished-check" aria-hidden="true">✓</span></section>')+
 (preview?"":window.GradeCertificate?.panel(grade,modules.map(l=>records[l.id]))||"")+
 (outstanding.length?assignedList(list,!!last||!!next||done>0):"")+
 (completed.length?'<details class="student-completed"><summary><span>✓ Completed <strong>'+completed.length+' / '+modules.length+'</strong></span><span class="student-completed-toggle">View finished modules ▾</span></summary>'+pathwayColumns(completed,records,"done",hasCheckpoint)+'<p class="student-review-note">Finished modules are kept here for reference. You do not need to complete them again.</p></details>':'')+
 (fullSite?'<div class="dashboard-secondary-links"><button class="btn btn-text" data-action="snapshot">My progress</button><button class="btn btn-text" data-action="switch-grade">Change grade</button></div>':"")+
 '<p class="student-view-note">'+(preview?"When you exit the preview, your practice here will be deleted.":saveFailed?"This browser could not save your progress.":"Your progress stays in this browser.")+'</p></main>';
}
window.StudentModeUI={header,home,latestFinish,finishMessage,assignedList};
})();
