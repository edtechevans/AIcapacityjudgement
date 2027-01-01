// Public reference. One guide for both audiences. No course records or assessment.
(function(){
"use strict";
const conditions=[
 {
  id:"purpose", name:"Purpose", question:"What’s my goal? Will AI help me reach it?",
  meaning:"Your purpose is what you want to learn or achieve. Decide what success would look like. You may already have what you need without using AI.",
  outcome:"Wasted effort", signs:"You have three polished versions of a message and families still have to ask where to go.",
  repair:"Finish the sentence “After reading this, families will know …” If one line on the existing notice would do the job, edit it directly.",
  example:"Families need to know exactly when and where to collect their children on Friday. A short reminder may be enough.",
  student:["Purpose","What am I learning? Will AI help?","Lost focus","I spend time making a poster and forget the science question.","I need to explain what our temperatures tell us. I can start by looking at the two numbers myself."]
 },{
  id:"delegation", name:"Delegation", question:"What can AI do? What should I decide myself?",
  meaning:"Delegation means choosing which parts of a job to give to someone or something else. Do the thinking you need to practise. Make the decisions you are responsible for.",
  outcome:"Overreliance", signs:"The draft introduces a collection rule that nobody at school agreed to. It sounds sensible, so it stays in.",
  repair:"Write down the decisions the school has already made. Limit the tool to rephrasing those decisions. Refer unanswered questions to the person responsible.",
  example:"The school confirms the gate and time. A teacher may ask for simpler wording, then decide which version families will understand.",
  student:["My role","What do I need to practise myself?","Missed practice","AI writes my whole conclusion. I miss the chance to explain the results.","I compare the two readings and write my idea first. If my teacher allows it, I can ask for a hint."]
 },{
  id:"context", name:"Context", question:"Which details or limits matter here?",
  meaning:"Context means the facts that help someone understand a situation. What does the reader need to know? Whose experience might be missing? Give only the details you are allowed to share.",
  outcome:"Faulty assumptions", signs:"The message assumes every family knows the school’s nickname for a gate. New families have no way to find it.",
  repair:"Give the official gate name and explain that some readers are new to the school. Leave out family records and individual circumstances. Discuss individual needs privately.",
  example:"The sign reads “East Gate”. Families read the message on phones and use several languages. The change applies on Friday only.",
  student:["Context","What facts and points of view matter here?","Wrong assumptions","I leave out the times. AI assumes we took both readings together.","I include the place, time and temperature for each reading. I leave out names and photos of classmates."]
 },{
  id:"direction", name:"Direction", question:"What do I need from AI and in what form?",
  meaning:"Context tells the tool what is happening. Direction tells it what to do. Say what kind of help you want, how the answer should look and what must stay the same.",
  outcome:"Misalignment", signs:"You ask for help with a short reminder and receive a full newsletter. The key information appears in the last paragraph.",
  repair:"Say where the reader will see the message and what belongs in the first line. If a detail is missing, ask the tool to flag it.",
  example:"“Write two short sentences for families. Put ‘this Friday only’, ‘3 pm’ and ‘East Gate’ in the first sentence. Keep all three details exactly as given. Add no new rules.”",
  student:["Instructions","What do I want AI to do for me?","Unhelpful answers","I want a hint but get a long answer I cannot use.","I can ask, “Give me one question about how we measured the temperatures. Leave the conclusion to me.”"]
 },{
  id:"tool-fit", name:"Tool fit", question:"Can this tool actually do what I’m asking?",
  meaning:"Can the tool see the information it needs? Can it do this kind of work well? A tool that writes clearly may have no way to check a date or measure a temperature.",
  outcome:"Unreliable results", signs:"A chatbot gives a precise collection time, even though it cannot see the school’s current arrangements.",
  repair:"Go to the original source or ask the responsible colleague. If a suitable tool is unavailable, work directly from the confirmed information.",
  example:"The teacher checks the school notice for the time. A writing tool can help shorten the reminder. A colleague familiar with the language can check a translation.",
  student:["Tool choice","Which tool best fits my task?","Wasted time","I ask a chatbot how hot our playground was. It can only guess.","Our thermometer measured the temperature. My notebook has the readings. Those are the tools I need first."]
 },{
  id:"evaluation", name:"Evaluation", question:"How can I check the key claims independently?",
  meaning:"Evaluation means checking the answer. Compare the important details with a source you can see for yourself. Consider who might see it differently. Asking AI again can give you the same mistake twice.",
  outcome:"False confidence", signs:"The draft reads smoothly. Nobody notices that “this Friday” has become “every Friday”, or that the translation changes the time.",
  repair:"Compare each key detail with the approved notice. Ask a colleague to tell you where and when they would go after reading the draft. Check the meaning in each language you plan to send.",
  example:"The gate and time match the source, but the draft makes a one-day change sound permanent. The teacher restores “this Friday only”.",
  student:["Checking","How can I check this? Whose view might be missing?","Unchecked errors","AI says the tree made the air cooler. Our two readings alone cannot tell us why.","I check the times in my notebook with my partner. We also need to know whether the whole playground got warmer later in the day."]
 },{
  id:"ownership", name:"Ownership", question:"Can I explain and stand behind my choice?",
  meaning:"You make the final choice. Explain what you kept, what you changed and why. Be clear about how AI helped. Follow the rules for showing its role in your work.",
  outcome:"Lack of accountability", signs:"A family asks why the change was made. The only explanation anyone can offer is that the wording came from the tool.",
  repair:"Confirm the decision with the person responsible. Remove any reason you cannot support. Identify who can answer questions and who will correct the message if necessary.",
  example:"The teacher can show where the facts came from and why the wording changed. If a family spots an error, the teacher knows who can issue a correction.",
  student:["Ownership","How will I show my own thinking and AI’s role?","Work I can’t explain","I copy a sentence that I cannot explain to a classmate.","I can say, “AI asked me to check the times. I looked back at our notes and changed my conclusion.” I describe what really happened."]
 }
];
const base="./assets/matrix/";
const escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const jump=(id,label)=>'<button type="button" class="matrix-jump" data-action="matrix-jump" data-matrix-target="'+id+'">'+escape(label)+'</button>';
function visual(student){
 const name=student?"effectiveness-matrix-student.webp":"effectiveness-matrix.webp";
 const title=student?"Open student graphic at full size":"Open main graphic at full size";
 const alt=student?"Is AI helping me learn? Seven questions in student language. Read the learning examples under each condition.":"AI Effectiveness Matrix. The first row shows informed action. Each row below shows one missing condition and a possible result. A text guide follows.";
 return '<figure class="matrix-figure"><a href="'+base+name+'" target="_blank" rel="noopener" aria-label="'+title+' (opens in a new tab)"><img src="'+base+name+'" alt="'+alt+'" width="2560" height="1440" '+(student?'loading="lazy"':'fetchpriority="high"')+' decoding="async"></a><figcaption><a href="'+base+name+'" target="_blank" rel="noopener">'+title+' ↗</a><a href="'+base+'AI-Effectiveness-Matrix.pdf" download>Download both matrices (PDF)</a></figcaption></figure>';
}
function listen(id,label){
 return '<div class="matrix-audio"><button type="button" data-action="matrix-listen" aria-controls="'+id+'" aria-label="Listen to '+escape(label)+'">Listen</button><button type="button" data-action="stop-listen" data-voice-stop hidden>Stop reading</button><span role="status"></span></div>';
}
function lookup(){
 const rows=conditions.map(c=>{
  const [label,,risk]=c.student;
  return '<li><button type="button" data-action="matrix-jump" data-matrix-target="matrix-'+c.id+'"><strong>'+escape(c.name)+(label===c.name?'':'<span> · '+escape(label)+'</span>')+'</strong><span>'+escape(c.outcome)+'<small>'+escape(risk)+'</small></span><span aria-hidden="true">↓</span></button></li>';
 }).join("");
 return '<nav class="matrix-index" id="matrix-conditions" tabindex="-1" aria-labelledby="matrix-index-heading"><h2 id="matrix-index-heading">The seven conditions explained</h2><p>Select a row to see why the condition matters and what can happen if it is missing. The examples follow a class measuring temperatures and a teacher writing to families.</p><div class="matrix-columns" aria-hidden="true"><span>Condition</span><span>What might go wrong</span></div><ul>'+rows+'</ul></nav>';
}
function entry(c){
 const id="matrix-"+c.id;
 const [label,question,risk,warning,action]=c.student;
 return '<section class="matrix-condition" id="'+id+'" aria-labelledby="'+id+'-title" tabindex="-1">'+
 '<header><h3 id="'+id+'-title">'+escape(c.name)+(label===c.name?'':'<span> · '+escape(label)+'</span>')+'</h3>'+listen(id+"-reading",c.name)+'</header>'+
 '<div id="'+id+'-reading"><p class="matrix-question">'+escape(c.question)+'</p><p>'+escape(c.meaning)+'</p>'+
 '<div class="matrix-sides"><div class="matrix-student-item"><h4>Learning · The playground</h4><p class="matrix-subquestion">'+escape(question)+'</p><p><strong>'+escape(risk)+'.</strong> '+escape(warning)+'</p><h5>What I can do</h5><p>'+escape(action)+'</p></div>'+
 '<div class="matrix-teacher"><h4>Teaching · The family notice</h4><p>'+escape(c.example)+'</p><p><strong>'+escape(c.outcome)+'.</strong> '+escape(c.signs)+'</p><h5>How to recover</h5><p>'+escape(c.repair)+'</p></div></div></div>'+
 jump("matrix-conditions","All seven conditions ↑")+'</section>';
}
window.renderEffectivenessMatrix=function(){
 return '<main id="main-content" class="page max section matrix-page">'+
 '<header class="matrix-intro"><h1 id="main-title" tabindex="-1">AI Effectiveness Matrix</h1><p>What can AI help with? What should you do yourself? Use these seven questions before you start and as you work.</p></header>'+
 '<div class="matrix-tools">'+jump("matrix-conditions","Explore the seven conditions")+jump("matrix-examples","See the examples")+jump("matrix-student","Student graphic")+'</div>'+
 '<aside class="matrix-safety" aria-label="Before sharing"><div id="matrix-before"><h2>Before you send anything</h2><p><strong>Am I allowed to use AI for this task? Is this information mine to share? Who else could be affected?</strong></p><p>Leave out names, photos, private messages and school records. Even without a name, details can identify someone. If you are unsure, stop and ask a teacher or a colleague first.</p></div>'+listen("matrix-before","the sharing guidance")+'</aside>'+
 visual(false)+
 '<section class="matrix-usage"><div id="matrix-directions"><h2>How to read the matrix</h2><p><strong>Planning from left to right.</strong> Start with your purpose. Each column describes one thing to consider. The last column shows what might happen. The green row shows how all seven can support a decision you can explain.</p><p><strong>Working back from a problem.</strong> Find a possible outcome on the right. Follow the row back to the cross (×). It marks a condition worth checking. More than one condition may need attention.</p><p>For example, a wrong date could mean AI never had the correct date, or that nobody checked the answer. Look at both <strong>Context</strong> and <strong>Evaluation</strong>.</p></div>'+listen("matrix-directions","how to read the matrix")+'</section>'+
 '<section id="matrix-examples" class="matrix-cases" tabindex="-1" aria-labelledby="matrix-cases-heading"><div id="matrix-story"><h2 id="matrix-cases-heading">Two examples to follow</h2><div class="matrix-sides"><div><h3>A playground investigation</h3><p>At 9 am, a class measured <strong>26°C under a tree</strong>. At noon, they measured <strong>31°C in the sun</strong>.</p><p>AI says, “The tree made the air 5°C cooler.” The difference is 5°C. Can we be sure the tree explains the difference?</p></div><div><h3>A message to families</h3><p>The school says, “Collect children at East Gate at 3 pm <strong>this Friday only</strong>.”</p><p>An AI draft says, “Collect children at East Gate at 3 pm <strong>every Friday</strong>.” That small change could send families to the wrong place next week.</p></div></div></div>'+listen("matrix-story","both examples")+'</section>'+
 lookup()+conditions.map(entry).join("")+
 '<section class="matrix-close"><div id="matrix-result"><h2>Informed action</h2><p>The seven questions help you decide what to use, change or leave out. They cannot guarantee a correct or fair answer. Sometimes the best choice is to work without AI.</p>'+
 '<div class="matrix-sides"><div><h3>Deeper learning</h3><p>A student can explain what the class found and what they still need to check.</p><blockquote>It was 5°C cooler under the tree when we measured it. The time changed too, so we cannot tell how much of the difference came from shade. Next time, we could take both readings at the same time.</blockquote><p>A sketch or an explanation in a familiar language can show the same thinking.</p></div>'+
 '<div><h3>A message families can use</h3><p>The teacher checks the original note, removes the new rule and keeps the confirmed details.</p><blockquote>This Friday only, please collect your child at East Gate at 3 pm.</blockquote><p>Before sending, check that each translation keeps the one-day limit. If there is a question about next week, ask the school before adding anything.</p></div></div></div>'+listen("matrix-result","the two outcomes")+'</section>'+
 '<section id="matrix-student" class="matrix-poster" tabindex="-1" aria-labelledby="matrix-poster-title"><h2 id="matrix-poster-title">Is AI helping me learn?</h2><p>This poster asks the seven questions in student language. For example, “My role” is the student wording for “Delegation”. Use this poster in class or print page two of the PDF.</p>'+visual(true)+'</section>'+
 '<div class="matrix-end">'+jump("matrix-conditions","Return to the seven conditions")+jump("main-title","Back to the main matrix")+'</div>'+
 '<footer class="matrix-credit"><p>Inspired by the Lippitt–Knoster Model for Managing Complex Change. <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener">CC BY-NC-SA 4.0</a></p></footer></main>';
};
})();
