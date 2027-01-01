// Public reference. One guide for both audiences. No course records or assessment.
(function(){
"use strict";
const conditions=[
 {
  id:"purpose", subtitle:"My goal", name:"Purpose", question:"What’s my goal? Will AI help me reach it?",
  meaning:"Your purpose is what you want to learn, understand or achieve. A clear goal helps you decide whether to use AI at all.",
  detail:"Think about what you should be able to do or explain when you finish. That gives you a way to judge whether the help you receive is useful.",
  outcome:"Wasted effort",
  risk:"Without a clear goal, it’s easy to lose focus. You may spend time improving the answer while making little progress on what you wanted to learn or do."
 },{
  id:"delegation", subtitle:"My role", name:"Delegation", question:"What can AI do? What should I decide myself?",
  meaning:"Delegation means choosing which parts of the work to give to AI and which to do yourself. Your role depends on the goal, the skills you need to practise and the rules for the task.",
  detail:"Keep the thinking that helps you learn. You also need to make any decisions that depend on your judgement or could affect other people.",
  outcome:"Overreliance",
  risk:"If AI does too much of the thinking, you miss the chance to practise. You may find it harder to make the same decision or do the work on your own."
 },{
  id:"context", subtitle:"Key details", name:"Context", question:"Which details or limits matter here?",
  meaning:"Context is the background that helps you understand a task. It includes who the work is for, what they already know, what matters to them and any limits you need to respect.",
  detail:"Consider whose point of view may be missing. Give the tool only the information it needs and that you have permission to share. Keep private details out.",
  outcome:"Faulty assumptions",
  risk:"When important details are missing, AI may fill the gaps with guesses. The answer can sound reasonable but be wrong for the people or situation involved."
 },{
  id:"direction", subtitle:"My instructions", name:"Direction", question:"What do I need from AI and in what form?",
  meaning:"Direction means the instructions you give AI. Context explains the situation. Direction tells the tool what to do with that information.",
  detail:"Be clear about the help you want, how much detail you need and what the answer should look like. Say what must stay the same and what the tool should leave for you to decide.",
  outcome:"Misalignment",
  risk:"When the instructions are unclear, AI may answer a different question or change something important. Even an accurate answer can be unhelpful if it misses what you asked for."
 },{
  id:"tool-fit", subtitle:"Choosing a tool", name:"Tool fit", question:"Can this tool actually do what I’m asking?",
  meaning:"Tool fit is how well a tool’s abilities match the work. A tool needs access to the right information and a reliable way to use it.",
  detail:"Check what the tool can do, what information it can reach and where it tends to make mistakes. If you cannot check the result well enough for the task, choose another way to work.",
  outcome:"Unreliable results",
  risk:"A tool can give a confident answer even when it lacks the information or ability to do the job. Clearer instructions alone cannot fix that limit."
 },{
  id:"evaluation", subtitle:"Checking the answer", name:"Evaluation", question:"How can I check the key claims independently?",
  meaning:"Evaluation means deciding how much you can trust the answer and whether it serves your purpose. An independent check uses evidence you can examine yourself.",
  detail:"Compare important claims with reliable sources. Check whether the evidence supports the conclusion, whose views are missing and what is still uncertain. Asking the same tool again may repeat the same mistake.",
  outcome:"False confidence",
  risk:"Clear writing can make weak evidence sound convincing. Without checking, you may accept an error or an unfair view and pass it on to others."
 },{
  id:"ownership", subtitle:"My responsibility", name:"Ownership", question:"Can I explain and stand behind my choice?",
  meaning:"Ownership means taking responsibility for the work you use or share. You decide what to keep, change or leave out, and you can explain your reasons in your own words.",
  detail:"Be clear about how AI helped and which decisions you made. Consider who could be affected by your choice. If you discover a mistake, take responsibility for correcting it.",
  outcome:"Lack of accountability",
  risk:"When nobody takes responsibility, it can be hard to explain how a decision was made. People affected by it may have no clear way to question it or get a mistake corrected."
 }
];
const base="./assets/matrix/";
const external='<svg class="mx-external" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 13 17 3M9 3h8v8M5 4H3v13h13v-2"/></svg>';
const escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const jump=(id,label)=>'<button type="button" class="matrix-jump" data-action="matrix-jump" data-matrix-target="'+id+'">'+escape(label)+'</button>';
// Row 0 has all seven conditions. Rows 1–7 each remove one condition.
// The full table and narrow-screen view use the same coordinates and descriptions.
const outcomes=["Informed action",...conditions.map(c=>c.outcome)];
const positive="You can explain your decision, the evidence behind it and what you still need to check.";
const rowLabel=r=>r===0?"All seven in place":conditions[r-1].name+" missing";
function gridButton(r,k,compact=false){
 const c=conditions[k],missing=r===k+1,header=r===-1;
 const attrs=' type="button" data-mx-row="'+r+'" data-mx-col="'+k+'" aria-haspopup="dialog"'+(compact||header&&k===0?'':' tabindex="-1"');
 // Let compact buttons take their names directly from the visible text.
 // Row and outcome context belongs in the description, outside the spoken label.
 if(!c){
  const label=header?"Possible outcome":outcomes[r];
  const context=header?'':' aria-description="'+escape(rowLabel(r))+'"';
  return '<button'+attrs+' class="mx-end"'+context+'>'+
   (compact?'<span>Possible outcome</span> ':'')+'<strong>'+escape(label)+'</strong><span aria-hidden="true">›</span></button>';
 }
 const name=escape(c.name);
 const title='<strong>'+name+'</strong> <span>'+escape(c.subtitle)+'</span>';
 if(header)return '<button'+attrs+' class="mx-head">'+title+'</button>';
 if(compact&&r===0){
  return '<button'+attrs+' class="mx-plan"><span class="mx-step" aria-hidden="true">'+(k+1)+'</span>'+
   '<span class="mx-label"><strong>'+name+'</strong> <span>'+escape(c.question)+'</span></span>'+
   '<span class="mx-chevron" aria-hidden="true">›</span></button>';
 }
 const status=missing?"Missing":"In place";
 const context=(missing?'':rowLabel(r)+'. ')+'Possible outcome. '+outcomes[r];
 const label=compact?'':' aria-label="'+escape(c.name+' '+status)+'"';
 return '<button'+attrs+' class="mx-tile '+(missing?'mx-missing':'mx-present')+'"'+label+' aria-description="'+escape(context)+'">'+
  (compact?'<span class="mx-label">'+title+'</span> ':'')+
  '<span class="mx-symbol" aria-hidden="true">'+(missing?'×':'✓')+'</span> '+
  (compact?'<span class="mx-status">'+status+'</span><span class="mx-chevron" aria-hidden="true">›</span>':missing?'<strong>'+name+'</strong>':'')+'</button>';
}
function compactRow(r){
 if(!r)return '<div class="mx-choice mx-complete">'+conditions.map((c,k)=>gridButton(0,k,true)).join("")+gridButton(0,7,true)+'</div>';
 return '<div class="mx-choice">'+gridButton(r,7,true)+conditions.map((c,k)=>gridButton(r,k,true)).join("")+'</div>';
}
function liveMatrix(){
 const header=Array.from({length:8},(_,k)=>'<th scope="col">'+gridButton(-1,k)+'</th>').join("");
 const rows=outcomes.map((o,r)=>'<tr'+(r===0?' class="mx-complete"':'')+'>'+
  conditions.map((c,k)=>'<td>'+gridButton(r,k)+'</td>').join("")+'<th scope="row">'+gridButton(r,7)+'</th></tr>').join("");
 return '<section class="mx-live" id="matrix-live" aria-label="Interactive matrix" tabindex="-1">'+
  '<h2 id="mx-heading">Interactive matrix</h2>'+
  '<div class="mx-bar"><button type="button" class="mx-mode">View one row</button><p class="mx-wide" id="mx-hint">Select any cell to explore it. Use the arrow keys to move.</p>'+
  '<div class="mx-legend mx-wide"><span><b aria-hidden="true">✓</b> In place</span><span><b aria-hidden="true">×</b> Missing</span></div></div>'+
  '<div class="mx-wide"><table role="grid" aria-label="Seven conditions and possible outcomes" aria-describedby="mx-hint"><colgroup><col span="7"><col class="mx-last"></colgroup><thead><tr>'+header+'</tr></thead><tbody>'+rows+'</tbody></table></div>'+
  '<div class="mx-compact"><label for="mx-select">What would you like to explore?</label>'+
  '<select id="mx-select" aria-controls="mx-single" aria-describedby="mx-help">'+
  '<option value="0">All seven questions</option>'+
  '<optgroup label="Possible outcomes">'+conditions.map((c,k)=>'<option value="risk-'+(k+1)+'">'+escape(c.outcome)+'</option>').join("")+'</optgroup>'+
  '<optgroup label="Missing conditions">'+conditions.map((c,k)=>'<option value="'+(k+1)+'">'+escape(c.name)+' missing</option>').join("")+'</optgroup></select>'+
  '<p id="mx-help">Start with Purpose, or choose a problem above to see which question to revisit.</p>'+
  '<div role="status" class="sr-only" id="mx-announcement"></div>'+
  '<div id="mx-single">'+compactRow(0)+'</div></div>'+
  '<div class="mx-resources"><span>Original graphics</span><a href="'+base+'effectiveness-matrix.webp" target="_blank" rel="noopener">Main graphic'+external+'</a>'+
  '<a href="'+base+'effectiveness-matrix-student.webp" target="_blank" rel="noopener">Student graphic'+external+'</a>'+
  '<a href="'+base+'AI-Effectiveness-Matrix.pdf" download>Download both matrices (PDF)</a></div>'+
  '<dialog class="mx-dialog" aria-labelledby="mx-title" aria-describedby="mx-state"><div class="mx-dialog-top"><span id="mx-state"></span><button type="button" data-mx-close autofocus>Close <span aria-hidden="true">×</span></button></div>'+
  '<div id="mx-reading"><span class="sr-only" id="mx-spoken" aria-hidden="true"></span><h2 id="mx-title"></h2><div id="mx-copy"></div></div><div class="mx-actions">'+listen("mx-reading","this explanation")+
  '<button type="button" data-mx-more></button></div></dialog></section>';
}
function explain(r,k){
 const col=conditions[k],absent=conditions[r-1],topic=col||absent;
 const state=r<0?(col?"Condition "+(k+1)+" of 7":"Reading the matrix"):rowLabel(r);
 const title=col?col.name:r<0?"Possible outcome":outcomes[r];
 const parts=col?['<p class="matrix-question">'+escape(col.question)+'</p><p>'+escape(col.meaning)+'</p>']:[];
 if(r<0){
  parts.push(col?'<p>'+escape(col.detail)+'</p>':'<p>This column shows what could happen in each row. A cross marks the missing condition. Several conditions can contribute to the same problem.</p>');
 }else if(!absent){
  parts.push('<p class="mx-note">'+(col?'<strong>Informed action.</strong> ':'')+positive+'</p>');
 }else{
  if(!col)parts.push('<p class="matrix-question">'+escape(absent.question)+'</p>');
  if(col&&absent!==col)parts.push('<p><strong>'+escape(col.name)+'</strong> is in place. The risk below relates to <strong>'+escape(absent.name)+'</strong>.</p>');
  parts.push('<p class="mx-note mx-warning">'+(col?'<strong>'+escape(absent.outcome)+'.</strong> ':'')+escape(absent.risk)+'</p>');
 }
 return {state,title,copy:parts.join(""),topic};
}
window.mountEffectivenessMatrix=function(root){
 if(!root)return;
 const grid=root.querySelector("table"),dialog=root.querySelector("dialog");
 const mode=root.querySelector(".mx-mode");
 mode.addEventListener("click",()=>{
  const single=root.classList.toggle("mx-single-view");
  mode.textContent=single?"View full matrix":"View one row";
  if(single){
   select.value=current.dataset.mxRow==="-1"?"0":current.dataset.mxRow;
   updateCompact();
  }
 });
 const select=root.querySelector("#mx-select"),more=dialog.querySelector("[data-mx-more]");
 const cells=Array.from(grid.rows,tr=>Array.from(tr.cells,td=>td.querySelector("button")));
 let current=cells[0][0],origin,topic;
 function highlight(cell){
  grid.querySelectorAll(".mx-track,.mx-axis").forEach(el=>el.classList.remove("mx-track","mx-axis"));
  if(!cell)return;
  const r=Number(cell.dataset.mxRow)+1,k=Number(cell.dataset.mxCol);
  cells[r].forEach(el=>el.classList.add("mx-track"));
  cells.forEach(row=>row[k].classList.add("mx-track"));
  cells[0][k].classList.add("mx-axis");
  cells[r][7].classList.add("mx-axis");
 }
 function remember(cell){
  current.tabIndex=-1;
  current=cell;
  cell.tabIndex=0;
 }
 grid.addEventListener("pointerover",e=>{
  const cell=e.target.closest("button");
  if(cell&&e.pointerType!=="touch")highlight(cell);
 });
 grid.addEventListener("pointerleave",()=>highlight(grid.contains(document.activeElement)?document.activeElement:null));
 grid.addEventListener("focusin",e=>{remember(e.target);highlight(e.target)});
 grid.addEventListener("focusout",()=>highlight(null));
 grid.addEventListener("keydown",e=>{
  if(e.altKey||e.metaKey||e.shiftKey)return;
  let r=Number(e.target.dataset.mxRow)+1,k=Number(e.target.dataset.mxCol);
  switch(e.key){
   case "ArrowLeft":k--;break;
   case "ArrowRight":k++;break;
   case "ArrowUp":r--;break;
   case "ArrowDown":r++;break;
   case "Home":k=0;if(e.ctrlKey)r=0;break;
   case "End":k=7;if(e.ctrlKey)r=8;break;
   default:return;
  }
  e.preventDefault();
  const next=cells[r]?.[k];
  if(next){
   next.focus({preventScroll:true});
   next.scrollIntoView({block:"nearest",behavior:"instant"});
  }
 });
 function updateCompact(){
  const r=Number(select.value.replace("risk-",""));
  const help=root.querySelector("#mx-help");
  if(!help.dataset.initial)help.dataset.initial=help.textContent;
  if(!r)help.textContent=help.dataset.initial;
  else help.innerHTML='<strong>Check '+escape(conditions[r-1].name)+'.</strong> '+escape(conditions[r-1].question)+' Other conditions may also matter.';
  // Keep the same row when moving back to the full table.
  remember(cells[r+1][r===0?0:r-1]);
  root.querySelector("#mx-single").innerHTML=compactRow(r);
  root.querySelector("#mx-announcement").textContent=r?help.textContent+" Possible outcome. "+outcomes[r]+".":"All seven questions shown.";
 }
 select.addEventListener("change",updateCompact);
 // Keep the row and the return target when a tablet rotates or text is enlarged.
 if(window.ResizeObserver)new ResizeObserver(()=>{
  if(!select.getClientRects().length||root.classList.contains("mx-single-view"))return;
  const row=Math.max(0,Number(current.dataset.mxRow));
  if(Number(select.value.replace("risk-",""))!==row){
   select.value=String(row);
   updateCompact();
  }
 }).observe(select);
 function returnTarget(){
  if(origin?.getClientRects().length)return origin;
  if(grid.getClientRects().length)return current;
  const col=origin?.dataset.mxCol;
  return root.querySelector('#mx-single [data-mx-col="'+col+'"]')||select;
 }
 function close(){
  stopLearningVoice();
  dialog.close();
  const target=returnTarget();
  target.focus({preventScroll:true});
  if(target!==origin)target.scrollIntoView({block:"nearest"});
 }
 dialog.addEventListener("cancel",e=>{e.preventDefault();close()});
 dialog.querySelector("[data-mx-close]").addEventListener("click",close);
 dialog.addEventListener("click",e=>{
  const box=dialog.getBoundingClientRect();
  if(e.target===dialog&&(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom))close();
 });
 more.addEventListener("click",()=>{
  close();
  const target=topic?document.querySelector("#matrix-"+topic.id+" .matrix-trigger"):document.getElementById("matrix-result");
  if(topic&&target.getAttribute("aria-expanded")!=="true")window.toggleMatrixCondition(target);
  target.focus({preventScroll:true});
  target.scrollIntoView({block:"start",behavior:"instant"});
  const back=root.closest("main").querySelector("[data-mx-return]");
  (target.closest(".matrix-condition")?.querySelector(".matrix-panel")||target.closest(".matrix-close")).append(back);
  back.hidden=false;
 });
 root.closest("main").querySelector("[data-mx-return]").addEventListener("click",e=>{
  stopLearningVoice();
  const target=returnTarget();
  e.currentTarget.hidden=true;
  target.focus({preventScroll:true});
  target.scrollIntoView({block:"center",behavior:"instant"});
 });
 root.addEventListener("click",e=>{
  const cell=e.target.closest("button[data-mx-col]");
  if(!cell)return;
  stopLearningVoice();
  origin=cell;
  if(!grid.contains(cell))remember(cells[Number(cell.dataset.mxRow)+1][Number(cell.dataset.mxCol)]);
  else remember(cell);
  const info=explain(cell.classList.contains("mx-plan")?-1:Number(cell.dataset.mxRow),Number(cell.dataset.mxCol));
  topic=info.topic;
  root.closest("main").querySelector("[data-mx-return]").hidden=true;
  dialog.querySelector("#mx-state").textContent=info.state;
  dialog.querySelector("#mx-title").textContent=info.title;
  dialog.querySelector("#mx-spoken").textContent=info.state+".";
  dialog.querySelector("#mx-copy").innerHTML=info.copy;
  dialog.querySelector('[role="status"]').textContent="";
  more.textContent=topic?"More on "+topic.name:"About informed action";
  dialog.showModal();
  dialog.scrollTop=0;
 });
};
function listen(id,label){
 return '<div class="matrix-audio"><button type="button" data-action="matrix-listen" aria-controls="'+id+'" aria-label="Listen to '+escape(label)+'">Listen</button><button type="button" data-action="stop-listen" data-voice-stop hidden>Stop reading</button><span role="status"></span></div>';
}
// Small line drawings distinguish the conditions without adding another text label.
const symbols={
 purpose:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 delegation:'<path d="M12 21v-6a6 6 0 0 1 6-6h3m-4-4 4 4-4 4M12 15A10 10 0 0 0 3 5m0 0v6m0-6h6"/>',
 context:'<path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/>',
 direction:'<circle cx="12" cy="12" r="9.5"/><path d="m16.5 7.5-3 6-6 3 3-6z"/>',
 "tool-fit":'<path d="M15 7l4-4a6 6 0 0 0-8 7l-8 8a2.1 2.1 0 0 0 3 3l8-8a6 6 0 0 0 7-8l-4 4z"/>',
 evaluation:'<circle cx="10" cy="10" r="7.5"/><path d="m15.5 15.5 6 6M6.7 10l2.2 2.2L13.5 8"/>',
 ownership:'<path d="m12 2 8 3v6c0 5-4 9-8 11-4-2-8-6-8-11V5zM8.5 11.5l2.5 2.6 5-5.2"/>'
};
function lookup(){
 return '<section class="matrix-index" id="matrix-conditions" tabindex="-1" aria-labelledby="matrix-index-heading">'+
 '<div class="matrix-index-head"><h2 id="matrix-index-heading">The seven conditions explained</h2>'+
 '<button type="button" data-action="matrix-all" aria-controls="matrix-rows">Expand all</button></div>'+
 '<p>Open a row to learn more. You can keep several rows open to compare them.</p>'+
 '<div class="matrix-columns" aria-hidden="true"><span>Condition</span><span>What might go wrong</span></div>'+
 '<div id="matrix-rows">'+conditions.map(entry).join("")+'</div></section>';
}
function entry(c){
 const id="matrix-"+c.id;
 return '<section class="matrix-condition" id="'+id+'" aria-labelledby="'+id+'-title">'+
 '<h3><button type="button" class="matrix-trigger" data-action="matrix-toggle" aria-expanded="false" aria-controls="'+id+'-panel">'+
 '<span class="matrix-label"><span class="matrix-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+symbols[c.id]+'</svg></span>'+
 '<span><strong id="'+id+'-title">'+escape(c.name)+'</strong><span class="matrix-subtitle">'+escape(c.subtitle)+'</span></span></span>'+
 '<span class="matrix-outcome"><span class="matrix-if">Possible risk</span>'+escape(c.outcome)+'</span>'+
 '<span class="matrix-chevron" aria-hidden="true"></span></button></h3>'+
 '<div class="matrix-panel" id="'+id+'-panel" hidden>'+
 listen(id+"-reading",c.name)+
 '<div class="matrix-reading" id="'+id+'-reading"><p class="matrix-question">'+escape(c.question)+'</p><p>'+escape(c.meaning)+'</p><p>'+escape(c.detail)+'</p>'+
 '<div class="matrix-risk"><h4>If this condition is missing</h4><p><strong>'+escape(c.outcome)+'.</strong> '+escape(c.risk)+'</p></div></div>'+
 '<button type="button" class="matrix-fold" data-action="matrix-fold" aria-label="Close '+escape(c.name)+'">Close ↑</button></div></section>';
}
window.toggleMatrixCondition=function(control){
 const guide=control.closest(".matrix-index");
 if(!guide)return;
 const all=guide.querySelector('[data-action="matrix-all"]');
 const rows=Array.from(guide.querySelectorAll(".matrix-trigger"));
 const single=control.closest(".matrix-condition")?.querySelector(".matrix-trigger");
 const isOpen=row=>row.getAttribute("aria-expanded")==="true";
 const expand=single?!isOpen(single):!rows.every(isOpen);
 for(const row of single?[single]:rows){
  const panel=document.getElementById(row.getAttribute("aria-controls"));
  if(!expand&&!panel.querySelector("[data-voice-stop]").hidden)stopLearningVoice();
  row.setAttribute("aria-expanded",String(expand));
  panel.hidden=!expand;
 }
 all.textContent=rows.every(isOpen)?"Collapse all":"Expand all";
 if(!single)return;
 single.focus({preventScroll:true});
 const bounds=single.getBoundingClientRect();
 // Keep the row in place unless the sticky header or bottom edge hides the start.
 if(bounds.top<80||(expand&&bounds.bottom>window.innerHeight-200)){
  single.scrollIntoView({block:"start",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
 }
};
window.renderEffectivenessMatrix=function(){
 return '<main id="main-content" class="page max section matrix-page">'+
 '<header class="matrix-intro"><h1 id="main-title" tabindex="-1">AI Effectiveness Matrix</h1><p>Use the seven conditions to decide when and how to use AI.</p></header>'+
 '<div class="matrix-tools">'+jump("matrix-live","Explore the matrix")+jump("matrix-conditions","The seven conditions explained")+'</div>'+
 '<aside class="matrix-safety" aria-label="Before sharing"><div id="matrix-before"><h2>Before you share information with AI</h2><p><strong>Am I allowed to use AI for this task? Is this information mine to share? Who else could be affected?</strong></p><p>Only share information you have permission to use. Keep personal and confidential information private. Even without a name, details can identify someone. If you’re unsure, ask a teacher or colleague before you share.</p></div>'+listen("matrix-before","the sharing guidance")+'</aside>'+
 liveMatrix()+
 '<section class="matrix-usage"><div id="matrix-directions"><h2>How to read the matrix</h2><p><strong>Before you start,</strong> read the seven questions, beginning with Purpose. Decide whether AI will help and which decisions you want to make yourself.</p><p><strong>As you work,</strong> revisit any question. A tick (✓) shows a condition in place. A cross (×) shows what might be missing.</p><p><strong>If something goes wrong,</strong> find the outcome that best describes the problem. The missing condition is one place to start. Several conditions can contribute to the same problem.</p></div>'+listen("matrix-directions","how to read the matrix")+'</section>'+
 lookup()+
 '<section class="matrix-close"><div id="matrix-result" tabindex="-1"><h2>Informed action</h2><p>Informed action means making a decision you can explain using the evidence you have. You understand what AI contributed, what you checked yourself and what remains uncertain. Sometimes the evidence is too weak to act on, or the task is better done without AI.</p><p><strong>Deeper learning</strong> means you understand more as a result of the work. You can explain how you reached your conclusion and use that understanding again. The seven conditions support this kind of learning, but they cannot guarantee it.</p></div>'+listen("matrix-result","informed action and deeper learning")+'</section>'+
 '<button type="button" data-mx-return hidden>Back to my place ↑</button>'+
 '<div class="matrix-end">'+jump("matrix-conditions","Return to the seven conditions")+jump("matrix-live","Back to the matrix")+'</div>'+
 '<figure class="mx-poster"><a href="'+base+'effectiveness-matrix.webp" target="_blank" rel="noopener"><span class="mx-crop"><img src="'+base+'effectiveness-matrix.webp" alt="AI Effectiveness Matrix showing the seven conditions and the possible outcomes when one is missing." width="2560" height="1440" loading="lazy" decoding="async"></span><span class="mx-zoom">Open full-size graphic'+external+'<span class="sr-only"> in a new tab</span></span></a></figure>'+
 '<footer class="matrix-credit"><p>Inspired by the Lippitt–Knoster Model for Managing Complex Change. <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener">CC BY-NC-SA 4.0</a></p></footer></main>';
};
})();
