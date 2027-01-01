// Tim Evans's AI Effectiveness Matrix. A public reference, independent of course progress.
(function(){
"use strict";
const conditions=[
 {
  id:"purpose", name:"Purpose", question:"What’s my goal? Will AI help me reach it?",
  meaning:"Start with the reason you are doing something. Identify the result that would be useful and the work that must still happen. A clear purpose helps you decide whether AI is worth using at all.",
  prepare:["Describe the goal in one sentence and decide what success would look like.","Consider whether a conversation, existing resource, your own thinking or a simpler tool would meet that goal."],
  outcome:"Wasted effort", consequence:"My effort may not advance my goal.",
  signs:"You keep asking for more versions, but cannot say which one would help. The result looks impressive yet does little to solve the original problem.",
  repair:"Return to the goal. Name the decision or action the output needs to support. Stop using AI if it adds no value.",
  example:"A teacher needs families to understand a new routine. The success measure is whether families know what to do, so a clear message may be more useful than a polished presentation.",
  student:["Purpose","What am I learning? Will AI help?","Lost focus","I may forget what I need to learn.","Name the skill you are practising. Decide if AI will help you get better at it."]
 },{
  id:"delegation", name:"Delegation", question:"What can AI do? What should I decide myself?",
  meaning:"Decide which parts of the work you can safely delegate and which require your own knowledge, judgement, creativity or responsibility. This boundary depends on the goal and can change as you work.",
  prepare:["Break the task into parts. Name the decisions and skills you want to retain.","Choose a role for AI, such as finding alternative wording, suggesting questions or organising permitted information."],
  outcome:"Overreliance", consequence:"I may rely on AI to think for me.",
  signs:"You accept a recommendation you cannot explain, or ask the tool to make the same professional decision again whenever circumstances change.",
  repair:"Take back the key decisions. Try making your own judgement first, then use AI to test alternatives or identify things you may have overlooked.",
  example:"The teacher chooses the routine, what families need to know and which concerns need a personal conversation. AI can offer three ways to phrase the notice.",
  student:["My role","What do I need to practise myself?","Missed practice","AI may do the thinking for me.","Do the part you need to learn yourself. Ask AI for a hint, a question or feedback if your teacher allows it."]
 },{
  id:"context", name:"Context", question:"Which details or limits matter here?",
  meaning:"Give AI enough relevant background to understand the situation. Include the audience, important facts, constraints, assumptions and perspectives. An AI tool cannot be expected to know the context you have left out.",
  prepare:["Identify which facts are known, which are uncertain and which viewpoints might be missing.","Share only what is necessary and permitted. Use fictional or safely aggregated examples when personal information is unnecessary."],
  outcome:"Faulty assumptions", consequence:"AI may infer details that aren’t true.",
  signs:"The response assumes a school policy, cultural expectation, resource or level of English that does not apply. It fills gaps with plausible details.",
  repair:"Correct the assumptions and add the relevant missing information. Ask the tool to distinguish facts, assumptions and questions. Keep private information out of the prompt.",
  example:"Tell the tool that the families include people who use several languages, the school already has an approved routine, and details of individual children are unnecessary. Provide only approved facts.",
  student:["Context","What facts and points of view matter here?","Wrong assumptions","AI may make guesses that are wrong.","Tell AI the relevant facts, audience and limits. Leave out names and other private information."]
 },{
  id:"direction", name:"Direction", question:"What do I need from AI and in what form?",
  meaning:"Translate your purpose and context into a specific request. Explain what kind of help you need, who will use the output, the format and the criteria that would make it useful.",
  prepare:["Specify the task and deliverable in clear language. Describe any constraints on length, tone, content or format.","If helpful, supply a safe example or success criteria and ask for clarification where the request is ambiguous."],
  outcome:"Misalignment", consequence:"The output may miss what I need.",
  signs:"The result is accurate in places but uses the wrong tone, format or level of detail. You spend time correcting the same misunderstanding.",
  repair:"Make the request more precise. Show what needs to change and why. Keep the purpose and relevant context in view as you revise.",
  example:"Ask for a 120-word family notice in plain English, with the confirmed date, the routine in two steps and a contact point using the approved details. Ask it to flag missing information rather than invent it.",
  student:["Instructions","What do I want AI to do for me?","Unhelpful answers","The answer may not fit my task.","Say what kind of help you want. For example, ask for two hints about a confusing step instead of the final answer."]
 },{
  id:"tool-fit", name:"Tool fit", question:"Can this tool actually do what I’m asking?",
  meaning:"Match the task to a tool's capabilities and limitations. Tools differ in what information they can access, how reliably they perform a task and which uses are appropriate. A confident answer does not demonstrate capability or permission.",
  prepare:["Check what the tool can access and verify, what outputs it supports and which limitations matter for the task.","Use school-approved or otherwise appropriate tools for the information involved. For exact calculations, direct source checks or specialist tasks, consider dedicated tools or human expertise."],
  outcome:"Unreliable results", consequence:"The task may exceed the tool’s limits.",
  signs:"It supplies dates, links or translations it cannot verify, claims to have accessed a restricted document, or produces a polished answer to a task it cannot reliably perform.",
  repair:"Use an appropriate tool or change the task. Work from information you can inspect. Ask someone with the needed expertise when the consequences matter.",
  example:"A general chatbot can help draft wording. A confirmed school calendar supplies the date. Human reviewers with the relevant language knowledge can check translations before families receive them.",
  student:["Tool choice","Which tool best fits my task?","Wasted time","I may use a tool that can’t help.","Choose a tool you are allowed to use and that can do the job. Check whether another resource or your teacher would help more."]
 },{
  id:"evaluation", name:"Evaluation", question:"How can I check the key claims independently?",
  meaning:"Examine the output against reliable evidence and your purpose. Verify facts with sources you can inspect, test whether the result works, look for errors and consider whose perspective may be overlooked.",
  prepare:["Decide before generating what evidence would make you trust the important claims. Identify which claims need independent checking.","Compare the output with your own knowledge, original sources, examples or appropriate human expertise. Check accuracy, bias, accessibility and fit for the audience."],
  outcome:"False confidence", consequence:"I may trust flawed or biased claims.",
  signs:"You trust fluent language, familiar-looking references or agreement between tools without finding independent evidence. The answer neglects a relevant group or perspective.",
  repair:"Pause before using the output. Verify the important claims against independent information and test the result with people affected where possible. Revise or discard unsupported parts.",
  example:"Check the notice against the approved routine and school calendar. Ask relevant colleagues whether the message is understandable and culturally appropriate. Correct anything that could mislead a family.",
  student:["Checking","How can I check this? Whose view might be missing?","Unchecked errors","I may trust answers that are wrong.","Check important facts using a trusted source you can read. Look for missing viewpoints and ask for help when you are unsure."]
 },{
  id:"ownership", name:"Ownership", question:"Can I explain and stand behind my choice?",
  meaning:"Keep responsibility for the decision and the thinking that informs it. Understand what you decide to use, why it is appropriate and how AI contributed. Be transparent about its role when required or useful.",
  prepare:["Be able to explain the important choices, evidence and changes in your own words.","Consider who may be affected and what follow-up is needed. Follow the relevant expectations for acknowledging AI use."],
  outcome:"Lack of accountability", consequence:"I may struggle to justify my decisions.",
  signs:"You cannot explain why you accepted a recommendation, reproduce the reasoning or respond to a concern. You depend on the tool to justify the final choice.",
  repair:"Revisit the evidence and make the decision yourself. Record what mattered, what you changed and AI’s role. If you cannot support the choice, seek advice or leave it out.",
  example:"Before sending the notice, the teacher can explain why the wording was chosen, what was verified and who checked it. The school team remains responsible for responding to families.",
  student:["Ownership","How will I show my own thinking and AI’s role?","Work I can’t explain","I may not know how I got my answer.","Explain your choices in your own words. Show your own work and say how you used AI, following your teacher’s guidance."]
 }
];
const base="./assets/matrix/";
const escape=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const jump=(id,label,cls="matrix-jump")=>'<button type="button" class="'+cls+'" data-action="matrix-jump" data-matrix-target="'+id+'">'+escape(label)+'</button>';
function visual(student=false){
 const name=student?"effectiveness-matrix-student.webp":"effectiveness-matrix.webp";
 const alt=student?"Student AI Effectiveness Matrix. Seven learning questions from Purpose to Ownership and the possible outcomes when each condition is missing. The complete text follows.":"AI Effectiveness Matrix by Tim Evans. Seven conditions, from Purpose to Ownership, and a row showing each possible outcome when a condition is missing. The complete text and explanation follow.";
 const title=student?"Open student graphic at full size":"Open main graphic at full size";
 return '<figure class="matrix-figure"><a href="'+base+name+'" target="_blank" rel="noopener" aria-label="'+title+' (opens in a new tab)"><img src="'+base+name+'" alt="'+alt+'" width="2560" height="1440" '+(student?'loading="lazy"':'fetchpriority="high"')+' decoding="async"></a><figcaption><span>'+(student?"Student version · Is AI helping me learn?":"AI Effectiveness Matrix · Tim Evans")+'</span><a href="'+base+name+'" target="_blank" rel="noopener">'+title+' ↗</a></figcaption></figure>';
}
function card(c){
 return '<section class="matrix-condition" id="matrix-'+c.id+'" aria-labelledby="matrix-title-'+c.id+'" tabindex="-1">'+
 '<header class="matrix-condition-heading"><h3 id="matrix-title-'+c.id+'">'+escape(c.name)+'</h3><p class="matrix-question">'+escape(c.question)+'</p></header>'+
 '<div class="matrix-condition-body"><div class="matrix-explain"><h4>What it means</h4><p>'+escape(c.meaning)+'</p><h4>What to consider</h4><ul>'+c.prepare.map(s=>'<li>'+escape(s)+'</li>').join("")+'</ul></div>'+
 '<div class="matrix-missing"><h4>When '+escape(c.name.toLowerCase())+' is missing</h4><strong class="matrix-consequence">'+escape(c.outcome)+'</strong><p>'+escape(c.consequence)+'</p><h5>What you might notice</h5><p>'+escape(c.signs)+'</p><h5>How to recover</h5><p>'+escape(c.repair)+'</p></div></div>'+
 '<div class="matrix-example"><h4>In practice</h4><p>'+escape(c.example)+'</p></div></section>';
}
function studentText(){
 return '<div class="matrix-student-text">'+conditions.map(c=>{
  const [name,question,outcome,consequence,guidance]=c.student;
  return '<section class="matrix-student-item" aria-label="'+escape(name)+'"><h3>'+escape(name)+'</h3><p class="matrix-student-question">'+escape(question)+'</p><p>'+escape(guidance)+'</p><p class="matrix-student-outcome"><strong>'+escape(outcome)+'</strong> · '+escape(consequence)+'</p></section>';
 }).join("")+'</div>';
}
window.renderEffectivenessMatrix=function(){
 return '<main id="main-content" class="page max section matrix-page">'+
 '<header class="matrix-intro"><div class="eyebrow">AI Capacity × Judgement · Reference resource</div><h1 id="main-title" tabindex="-1">AI Effectiveness Matrix</h1><p class="matrix-lead">Seven conditions to guide informed decisions before and during AI use.</p><p>The matrix brings together the questions that help us decide whether, when and how to use AI. Use it when planning a task, return to it as the work develops, and use it to understand why an AI-supported process may be going wrong.</p><p class="matrix-byline">Developed by Tim Evans · Inspired by the Lippitt–Knoster Model for Managing Complex Change</p></header>'+
 visual()+
 '<div class="matrix-actions"><a class="btn" href="'+base+'AI-Effectiveness-Matrix.pdf" download>Download both matrices (PDF)</a>'+jump("matrix-conditions","Explore the seven conditions","btn btn-outline")+jump("matrix-student","Student version","btn btn-outline")+'</div>'+
 '<section class="matrix-reading" id="matrix-use" tabindex="-1" aria-labelledby="matrix-use-title"><h2 id="matrix-use-title">How to use the matrix</h2>'+
 '<aside class="matrix-safety"><h3>Before I use AI</h3><p><strong>Is this information mine to share? Who else could be affected?</strong></p><p>Check the permission to use AI, the sensitivity of the information and the potential impact on others before sending anything. Revisit these questions whenever the information or use changes.</p></aside>'+
 '<div class="matrix-use-grid"><div><h3>Before you start</h3><p>Read from left to right. Begin with the purpose and work through the seven questions. Decide whether AI will help and where human judgement belongs.</p></div><div><h3>As you work</h3><p>Revisit the conditions. New evidence or a changing goal may alter your original plan. Check the result, adjust the process and remain responsible for what you decide.</p></div><div><h3>When things go wrong</h3><p>Start with the possible outcome on the right. Work back to the associated condition, investigate what is missing and make a change. Check the result again against your purpose.</p></div></div>'+
 '<div class="matrix-success"><h3>Informed action</h3><p>When all seven conditions receive attention, you have a stronger basis for judgement and action. The rows show possible consequences, not guaranteed outcomes. Several conditions can be missing at once, and satisfying all seven does not guarantee accuracy, fairness or safety. The right response may be to pause, consult someone or choose a different approach.</p></div></section>'+
 '<section id="matrix-conditions" class="matrix-guide" tabindex="-1" aria-labelledby="matrix-guide-title"><h2 id="matrix-guide-title">The seven conditions explained</h2><p>Each condition includes a practical explanation, what can happen if it is overlooked, and a way to improve the process. The examples follow a teacher preparing a family notice.</p>'+
 '<nav aria-label="Jump to a condition" class="matrix-contents">'+conditions.map(c=>jump("matrix-"+c.id,c.name)).join("")+'</nav>'+conditions.map(card).join("")+'</section>'+
 '<section class="matrix-troubleshooting" aria-labelledby="matrix-trouble-title"><h2 id="matrix-trouble-title">Use it to troubleshoot</h2><p>For example, the family notice looks professional but gives the wrong date and is hard to understand. The matrix helps the teacher look beyond the surface of the output.</p>'+
 '<ol><li><strong>Notice the issue.</strong> The date is wrong and the intended audience may struggle with the language.</li><li><strong>Look for possible missing conditions.</strong> Evaluation may have been insufficient, the context may have omitted language needs, or the direction may have been too broad.</li><li><strong>Make a purposeful change.</strong> Check the approved calendar, clarify the audience and request suitable wording. Ask an appropriate colleague to review it.</li><li><strong>Return to the purpose and ownership.</strong> Decide if the revised notice will help families act, and confirm you can stand behind it before sending.</li></ol><p>Changing one condition can affect another. Revisiting the matrix is part of the process.</p></section>'+
 '<section id="matrix-student" class="matrix-student" tabindex="-1" aria-labelledby="matrix-student-title"><div class="eyebrow">For learners</div><h2 id="matrix-student-title">Is AI helping me learn?</h2><p>The student version uses the same seven conditions, with language that places learning and the student’s own thinking at the centre.</p>'+visual(true)+
 '<div class="matrix-actions"><a class="btn btn-outline" href="'+base+'AI-Effectiveness-Matrix.pdf" download>Download both matrices (PDF)</a>'+jump("main-title","Back to the main matrix","btn btn-outline")+'</div>'+
 '<aside class="matrix-safety"><h3>Before I send anything</h3><p>Am I allowed to use AI for this task? Have I left out private information?</p></aside>'+
 '<p class="matrix-student-intro"><strong>Deeper learning</strong> · AI can help me understand more when I work through the questions before starting and revisit them as I go. Use the guide below alongside the graphic.</p>'+studentText()+'</section>'+
 '<footer class="matrix-credit"><h2>About this resource</h2><p>The AI Effectiveness Matrix is a framework by Tim Evans, inspired by the Lippitt–Knoster Model for Managing Complex Change. It supports the relationship between AI capacity and human judgement by connecting intention, process, evidence and responsibility.</p><p>The matrix is a practical reflection guide. It does not assign a score or certify a person’s AI competence. Use it within your setting’s expectations and seek appropriate advice for consequential decisions.</p><p>AI Effectiveness Matrix © 2026 Tim Evans · <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener">CC BY-NC-SA 4.0</a>.</p></footer></main>';
};
})();
