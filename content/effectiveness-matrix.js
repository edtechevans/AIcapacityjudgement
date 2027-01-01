// Public reference. One guide for both audiences. No course records or assessment.
(function(){
"use strict";
const conditions=[
 {
  id:"purpose", name:"Purpose", question:"What’s my goal? Will AI help me reach it?",
  meaning:"Your purpose is what you want to learn, understand or achieve. A clear goal helps you decide whether to use AI at all.",
  detail:"Think about what you should be able to do or explain when you finish. That gives you a way to judge whether the help you receive is useful.",
  outcome:"Wasted effort",
  risk:"Without a clear goal, it’s easy to lose focus. You may spend time improving the answer while making little progress on what you wanted to learn or do."
 },{
  id:"delegation", name:"Delegation", question:"What can AI do? What should I decide myself?",
  meaning:"Delegation means choosing which parts of the work to give to AI and which to do yourself. Your role depends on the goal, the skills you need to practise and the rules for the task.",
  detail:"Keep the thinking that helps you learn. You also need to make any decisions that depend on your judgement or could affect other people.",
  outcome:"Overreliance",
  risk:"If AI does too much of the thinking, you miss the chance to practise. You may find it harder to make the same decision or do the work on your own."
 },{
  id:"context", name:"Context", question:"Which details or limits matter here?",
  meaning:"Context is the background that helps you understand a task. It includes who the work is for, what they already know, what matters to them and any limits you need to respect.",
  detail:"Consider whose point of view may be missing. Give the tool only the information it needs and that you have permission to share. Keep private details out.",
  outcome:"Faulty assumptions",
  risk:"When important details are missing, AI may fill the gaps with guesses. The answer can sound reasonable but be wrong for the people or situation involved."
 },{
  id:"direction", name:"Direction", question:"What do I need from AI and in what form?",
  meaning:"Direction means the instructions you give AI. Context explains the situation. Direction tells the tool what to do with that information.",
  detail:"Be clear about the help you want, how much detail you need and what the answer should look like. Say what must stay the same and what the tool should leave for you to decide.",
  outcome:"Misalignment",
  risk:"When the instructions are unclear, AI may answer a different question or change something important. Even an accurate answer can be unhelpful if it misses what you asked for."
 },{
  id:"tool-fit", name:"Tool fit", question:"Can this tool actually do what I’m asking?",
  meaning:"Tool fit is how well a tool’s abilities match the work. A tool needs access to the right information and a reliable way to use it.",
  detail:"Check what the tool can do, what information it can reach and where it tends to make mistakes. If you cannot check the result well enough for the task, choose another way to work.",
  outcome:"Unreliable results",
  risk:"A tool can give a confident answer even when it lacks the information or ability to do the job. Clearer instructions alone cannot fix that limit."
 },{
  id:"evaluation", name:"Evaluation", question:"How can I check the key claims independently?",
  meaning:"Evaluation means deciding how much you can trust the answer and whether it serves your purpose. An independent check uses evidence you can examine yourself.",
  detail:"Compare important claims with reliable sources. Check whether the evidence supports the conclusion, whose views are missing and what is still uncertain. Asking the same tool again may repeat the same mistake.",
  outcome:"False confidence",
  risk:"Clear writing can make weak evidence sound convincing. Without checking, you may accept an error or an unfair view and pass it on to others."
 },{
  id:"ownership", name:"Ownership", question:"Can I explain and stand behind my choice?",
  meaning:"Ownership means taking responsibility for the work you use or share. You decide what to keep, change or leave out, and you can explain your reasons in your own words.",
  detail:"Be clear about how AI helped and which decisions you made. Consider who could be affected by your choice. If you discover a mistake, take responsibility for correcting it.",
  outcome:"Lack of accountability",
  risk:"When nobody takes responsibility, it can be hard to explain how a decision was made. People affected by it may have no clear way to question it or get a mistake corrected."
 }
];
const base="./assets/matrix/";
const escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const jump=(id,label)=>'<button type="button" class="matrix-jump" data-action="matrix-jump" data-matrix-target="'+id+'">'+escape(label)+'</button>';
function visual(student){
 const name=student?"effectiveness-matrix-student.webp":"effectiveness-matrix.webp";
 const title=student?"Open student graphic at full size":"Open main graphic at full size";
 const alt=student?"Is AI helping me learn? The same seven conditions in simpler language. Each row links a missing condition to a possible effect on learning.":"AI Effectiveness Matrix. The first row shows informed action. Each row below shows one missing condition and a possible result. A text guide follows.";
 return '<figure class="matrix-figure"><a href="'+base+name+'" target="_blank" rel="noopener" aria-label="'+title+' (opens in a new tab)"><img src="'+base+name+'" alt="'+alt+'" width="2560" height="1440" '+(student?'loading="lazy"':'fetchpriority="high"')+' decoding="async"></a><figcaption><a href="'+base+name+'" target="_blank" rel="noopener">'+title+' ↗</a><a href="'+base+'AI-Effectiveness-Matrix.pdf" download>Download both matrices (PDF)</a></figcaption></figure>';
}
function listen(id,label){
 return '<div class="matrix-audio"><button type="button" data-action="matrix-listen" aria-controls="'+id+'" aria-label="Listen to '+escape(label)+'">Listen</button><button type="button" data-action="stop-listen" data-voice-stop hidden>Stop reading</button><span role="status"></span></div>';
}
function lookup(){
 const rows=conditions.map(c=>'<li><button type="button" data-action="matrix-jump" data-matrix-target="matrix-'+c.id+'"><strong>'+escape(c.name)+'</strong><span>'+escape(c.outcome)+'</span><span aria-hidden="true">↓</span></button></li>').join("");
 return '<nav class="matrix-index" id="matrix-conditions" tabindex="-1" aria-labelledby="matrix-index-heading"><h2 id="matrix-index-heading">The seven conditions explained</h2><p>Select a row to read what the condition means, why it matters and what can happen without it.</p><div class="matrix-columns" aria-hidden="true"><span>Condition</span><span>What might go wrong</span></div><ul>'+rows+'</ul></nav>';
}
function entry(c){
 const id="matrix-"+c.id;
 return '<section class="matrix-condition" id="'+id+'" aria-labelledby="'+id+'-title" tabindex="-1">'+
 '<header><h3 id="'+id+'-title">'+escape(c.name)+'</h3>'+listen(id+"-reading",c.name)+'</header>'+
 '<div id="'+id+'-reading"><p class="matrix-question">'+escape(c.question)+'</p><p>'+escape(c.meaning)+'</p><p>'+escape(c.detail)+'</p>'+
 '<div class="matrix-risk"><h4>If this condition is missing</h4><p><strong>'+escape(c.outcome)+'.</strong> '+escape(c.risk)+'</p></div></div>'+
 jump("matrix-conditions","All seven conditions ↑")+'</section>';
}
window.renderEffectivenessMatrix=function(){
 return '<main id="main-content" class="page max section matrix-page">'+
 '<header class="matrix-intro"><h1 id="main-title" tabindex="-1">AI Effectiveness Matrix</h1><p>The matrix sets out seven conditions that help you decide when and how to use AI. Each column explains one part of that decision.</p></header>'+
 '<div class="matrix-tools">'+jump("matrix-conditions","Explore the seven conditions")+jump("matrix-student","Student graphic")+'</div>'+
 '<aside class="matrix-safety" aria-label="Before sharing"><div id="matrix-before"><h2>Before you share information with AI</h2><p><strong>Am I allowed to use AI for this task? Is this information mine to share? Who else could be affected?</strong></p><p>Only share information you have permission to use. Keep personal and confidential information private. Even without a name, details can identify someone. If you’re unsure, ask a teacher or colleague before you share.</p></div>'+listen("matrix-before","the sharing guidance")+'</aside>'+
 visual(false)+
 '<section class="matrix-usage"><div id="matrix-directions"><h2>How to read the matrix</h2><p><strong>Before you start, read from left to right.</strong> Begin with your purpose and follow the questions across the top. The green row shows what becomes possible when all seven conditions are in place. The last column shows the possible outcome.</p><p><strong>As you work, return to any question.</strong> A change in your goal or the information available can change the kind of help you need.</p><p><strong>If something goes wrong, read from right to left.</strong> Find the problem in the last column. Follow that row back to the cross (×). It marks a condition that may be missing. More than one condition can contribute to the same problem.</p></div>'+listen("matrix-directions","how to read the matrix")+'</section>'+
 lookup()+conditions.map(entry).join("")+
 '<section class="matrix-close"><div id="matrix-result"><h2>Informed action</h2><p>Informed action means making a decision you can explain using the evidence you have. You understand what AI contributed, what you checked yourself and what remains uncertain. Sometimes the evidence is too weak to act on, or the task is better done without AI.</p><p><strong>Deeper learning</strong> means you understand more as a result of the work. You can explain how you reached your conclusion and use that understanding again. The seven conditions support this kind of learning, but they cannot guarantee it.</p></div>'+listen("matrix-result","informed action and deeper learning")+'</section>'+
 '<section id="matrix-student" class="matrix-poster" tabindex="-1" aria-labelledby="matrix-poster-title"><h2 id="matrix-poster-title">Is AI helping me learn?</h2><p>The student graphic presents the same seven conditions in simpler language. It’s on page two of the PDF.</p>'+visual(true)+'</section>'+
 '<div class="matrix-end">'+jump("matrix-conditions","Return to the seven conditions")+jump("main-title","Back to the main matrix")+'</div>'+
 '<footer class="matrix-credit"><p>Inspired by the Lippitt–Knoster Model for Managing Complex Change. <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener">CC BY-NC-SA 4.0</a></p></footer></main>';
};
})();
