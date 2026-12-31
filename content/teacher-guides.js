/* Teacher-led module companion. Curriculum and titles come from the student modules;
   proposed subjects/timing come from the AISG subject-delivery master map. */
(function(){
"use strict";
const DATA={"rows":[["6-A1","Sciences","Scientific models; evidence vs claim; limitations of models","Early year / Nature of Science"],["6-A2","Language Acquisition","Audience and purpose; register; clarity; revising instructions","Communication / audience unit"],["6-A3","Design","Ideation; design specifications; concept selection","Ideation / concept development"],["6-B1","Physical & Health Education","ATL self-management; practice; healthy learning habits; agency","Study skills / self-management"],["6-B2","Individuals & Societies","Source reliability; evidence; corroboration","Source skills / inquiry launch"],["6-B3","Arts","Consent; image use; representation; ethical media creation","Media / visual communication"],["7-A1","Mathematics","Data sets; sampling; variables; error; interpreting results","Data / statistics"],["7-A2","Individuals & Societies","Inquiry questions; source selection; provenance; research process","Inquiry / research"],["7-A3","Language & Literature","Voice; drafting; critique; revision; authorship","Writing / drafting cycle"],["7-B1","Language Acquisition","Practice; receptive and productive skills; feedback; independent performance","Writing / speaking practice"],["7-B2","Sciences","Evidence quality; independent confirmation; evaluating sources","Scientific inquiry / research skills"],["7-B3","Arts","Attribution; copyright; consent; mixed-media production","Creative production / exhibition"],["8-A1","Sciences","Controlled comparison; reliability; variables; limitations","Experimental methods / evaluation"],["8-A2","Design","Process design; workflow mapping; iteration; checkpoints","Planning / process design"],["8-A3","Arts","Audience; prototyping; critique; revision; communication","Creative project / critique"],["8-B1","Physical & Health Education","Decision-making; self-management; practice; autonomy","Goal-setting / performance"],["8-B2","Language Acquisition","Perspective; representation; media; intercultural understanding","Media / culture / perspectives"],["8-B3","Mathematics","Fairness metrics; thresholds; distributions; interpreting data","Statistics / data interpretation"],["9-A1","Mathematics","Sampling; representative cases; error; performance metrics","Statistics / modelling"],["9-A2","Sciences","Comparative testing; criteria; reliability; limitations","Investigation / method evaluation"],["9-A3","Design","User-centred design; accessibility; testing; iteration","Product / solution development"],["9-B1","Physical & Health Education","Relationships; wellbeing; boundaries; help-seeking; privacy","Relationships / wellbeing"],["9-B2","Language & Literature","Media literacy; rhetoric; source credibility; provenance","Media / persuasive communication"],["9-B3","Individuals & Societies","Labour; economics; equity; sustainability; policy","Economics / society / systems"],["10-A1","Mathematics","Accuracy claims; metrics; evaluation criteria; uncertainty","Modelling / statistics / evaluation"],["10-A2","Design","Design process; criteria; workflow; iteration","Planning / evaluation phase"],["10-A3","Language Acquisition","Multilingual communication; accessibility; audience; translation quality","Authentic communication / service-learning"],["10-B1","Physical & Health Education","Agency; decision-making; self-management; reflection","Personal performance / goal-setting"],["10-B2","Language & Literature","Argument; evidence; inference; qualification; uncertainty","Argument / research writing"],["10-B3","Individuals & Societies","Governance; stakeholder voice; accountability; policy","Civics / systems / policy"],["11-A1","Mathematics","Modelling; reliability; evaluation; uncertainty","DP1 modelling / statistics"],["11-A2","Sciences","Method design; validation; reproducibility; failure recovery","DP1 investigation / IA skills"],["11-A3","Arts","Creative inquiry; audience; prototype communication; critique","DP1 creative process / project development"],["11-B1","Theory of Knowledge","Knowers; responsibility; justification; intellectual agency","TOK: knowledge and technology"],["11-B2","Language & Literature","Research literacy; provenance; argument; source evaluation","Research writing / EE preparation"],["11-B3","Individuals & Societies","Power; institutions; fairness; governance; policy","Global Politics / Economics / Digital Society"],["12-A1","Sciences","Evidence; testability; uncertainty; emerging technologies","DP2 research / scientific evaluation"],["12-A2","Mathematics","Systems thinking; failure conditions; verification; optimisation","DP2 modelling / decision processes"],["12-A3","CAS","Service; authentic need; action; reflection; impact evidence","CAS project / culminating experience"],["12-B1","Language Acquisition","Identity; culture; communication; human agency","Identity / social change / communication"],["12-B2","Theory of Knowledge","Evidence; certainty; perspectives; justification; revision","TOK exhibition / essay thinking"],["12-B3","Individuals & Societies","Governance; rights; institutions; accountability; redress","Global Politics / Economics / Digital Society"]],"activities":[["6-A1","Sort familiar tools into AI, non-AI, or unsure, and discuss what evidence would change the classification."],["6-A2","Compare responses to three instructions for the same communication task; revise for audience and clarity."],["6-A3","Brainstorm independently, compare suggestions, and sketch an original justified solution."],["6-B1","Sort scenarios into helpful support, questionable shortcut, or replacement of practice."],["6-B2","Mark claims in a short AI-generated explanation and verify two using independent sources."],["6-B3","Review a sample media post for consent, personal data, and respectful representation."],["7-A1","Test a simple classifier with training and unseen examples; note where patterns become shortcuts."],["7-A2","Improve an inquiry question, evaluate suggested sources, and trace claims to evidence."],["7-A3","Compare draft feedback and choose revisions that strengthen the author's voice."],["7-B1","Compare independent language practice with an AI-completed version; identify learning gained or lost."],["7-B2","Cross-check an AI explanation with independent scientific evidence and document corrections."],["7-B3","Audit a creative product for attribution, image permissions, and responsible reuse."],["8-A1","Run the same question under controlled variations; record inconsistent outputs and failure modes."],["8-A2","Map a task into human decisions, optional AI support, verification checks, and final responsibility."],["8-A3","Prototype a communication product, gather audience feedback, and improve one design decision."],["8-B1","Evaluate when independent practice is more valuable than automation, using explicit criteria."],["8-B2","Compare how feeds or summaries prioritise voices and identify missing perspectives."],["8-B3","Examine a fictional AI-supported decision and test whether different thresholds affect fairness."],["9-A1","Compare success rates across representative and edge cases; explain what the sample cannot establish."],["9-A2","Design a fair comparison of AI-assisted and independent methods, judging both against criteria."],["9-A3","Develop an accessible prototype for a real audience, test it, and log revisions."],["9-B1","Analyse conversational-AI examples for boundaries, privacy, dependence, and appropriate help-seeking."],["9-B2","Investigate misleading or synthetic media; trace provenance and corroborating evidence."],["9-B3","Map who gains, who bears costs, and who is accountable in a hypothetical automated service."],["10-A1","Interrogate a new AI-system claim; define meaningful tests, uncertainty, and transfer limits."],["10-A2","Compare two workflows against agreed criteria for quality, time, integrity, and verification."],["10-A3","Design an inclusive multilingual resource; test audience comprehension and ownership."],["10-B1","Model and defend a decision protocol for AI use, limited use, and non-use."],["10-B2","Compare competing claims; develop a reasoned argument that communicates uncertainty."],["10-B3","Lead a fictional stakeholder consultation and propose safeguards for an AI-supported policy."],["11-A1","Evaluate an unfamiliar model using baselines, shifted cases, and consequential error types."],["11-A2","Diagram a multistep workflow; introduce tool failure and design recovery and human review."],["11-A3","Use a fictional stakeholder brief to draft a testable system proposal and critique its effects."],["11-B1","Debate which intellectual decisions can be delegated while protecting a knower's agency."],["11-B2","Audit a research claim for provenance, independence, uncertainty, and missing evidence."],["11-B3","Assess whose interests shape an automated institution and propose remedies."],["12-A1","Stress-test an emerging AI claim against independent relevant evidence and unknown conditions."],["12-A2","Simulate an end-to-end workflow failure; define intervention thresholds and accountability."],["12-A3","Develop an authentic service or impact proposal with stakeholder feedback and measurable evidence."],["12-B1","Defend a personal framework for intellectual independence across cultures and professional settings."],["12-B2","Present a contested conclusion; defend it under questioning about certainty and perspective."],["12-B3","Draft governance rules for a failed AI-supported service, including appeal and redress."]],"core":{"A1":{"name":"Understanding AI","words":"model, training data, pattern, prediction, limitations","evidence":"An annotated comparison or model-test record showing capabilities, limits, and a justified conclusion.","note":"Fluent output is not evidence of understanding. Ask what was tested and what remains unknown.","question":"What can this system do, and what have we not shown it can do?"},"A2":{"name":"Working with AI","words":"prompt, workflow, iteration, verification, human oversight","evidence":"Before-and-after prompts or workflows, with checks, improvements, and explanations of human choices.","note":"A better prompt does not guarantee a correct answer. Keep independent verification visible.","question":"Which part of the process should remain human, and why?"},"A3":{"name":"Creating with AI","words":"prototype, stakeholder, feedback, iteration, authorship","evidence":"An original sketch, prototype, or product, with feedback and a transparent contribution record.","note":"Students retain ownership and decision-making; AI suggestions are never the final product by default.","question":"What makes this solution genuinely yours and useful to its audience?"},"B1":{"name":"Purpose & Agency","words":"agency, substitution, autonomy, purpose, independence","evidence":"A justified decision on AI use, limited use, or non-use that protects independent learning.","note":"Avoid blanket labels of good or bad AI use; focus on learning purpose and student agency.","question":"Did the tool strengthen your learning or replace practice you needed?"},"B2":{"name":"Truth & Trust","words":"claim, evidence, provenance, corroboration, uncertainty","evidence":"A claim-checking record using independent evidence and communicating remaining uncertainty.","note":"Repeated AI claims are not independent confirmation; check original sources.","question":"What evidence would make you change your mind?"},"B3":{"name":"Ethics & Consequences","words":"fairness, privacy, consent, accountability, impact","evidence":"A stakeholder or impact analysis with a practical safeguard or responsible-use rule.","note":"Use fictional or anonymised cases. Never enter student or community personal data into unapproved tools.","question":"Who might be affected, and what responsibility follows?"}}};
const gradeNames={4:"Notice & Explore",5:"Explore & Choose",6:"Explore & Question",7:"Apply & Verify",8:"Design & Decide",9:"Evaluate & Challenge",10:"Transfer & Lead",11:"Investigate & Architect",12:"Create & Steward"};
const index=Object.fromEntries(DATA.rows.map(([id,subject,connection,timing])=>[id,{id,subject,connection,timing,activity:Object.fromEntries(DATA.activities)[id]}]));
const esc=s=>String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const elementary=Array.isArray(globalThis.ELEMENTARY_MODULES)?globalThis.ELEMENTARY_MODULES:[];
const elementaryIndex=Object.fromEntries(elementary.map(m=>[m.grade+"-"+m.code,m]));
const filters=new URLSearchParams(typeof window.location==="object"?window.location.search:"");
const requested=filters.get("guideGrade");
let grade=requested==="elementary"?"4":["4","5","6","7","8","9","10","11","12"].includes(requested)?requested:"all",track=["A","B"].includes(filters.get("guideTrack"))?filters.get("guideTrack"):"all",selected=(elementaryIndex[filters.get("guideModule")]||index[filters.get("guideModule")])?filters.get("guideModule"):"";
const elementaryName={A1:"Understanding AI",A2:"Working & creating with AI",B1:"Purpose & agency",B2:"Truth, trust & responsibility"};
function lesson(id){return typeof LESSON_BY_ID==="object" ? LESSON_BY_ID[id] : null}
function full(id){const e=elementaryIndex[id];if(e)return {...e,id,strand:e.code,name:elementaryName[e.code],objective:e.goal,glossary:e.words.split(";").map(w=>{const parts=w.trim().split(":");return [parts.shift().trim(),parts.join(":").trim()]}),pathway:e.track==="capacity"?"AI Capacity":"AI Judgement",timing:"Within an existing PYP unit",connection:e.subject+" · "+e.tlf,subject:"Elementary classroom / "+e.subject.split(" / ")[0],principle:e.teach.join(" "),evidence:e.teacher,note:"Fictional examples only. Read aloud or support discussion as needed. Do not use student AI accounts or upload personal information. "+e.bridge,question:e.transfer};const m=index[id],l=lesson(id);if(!m||!l)return null;const strand=id.split("-")[1],c=DATA.core[strand];return {...l,...m,...c,id,strand,grade:Number(id.split("-")[0]),pathway:strand[0]==="A"?"AI Capacity":"AI Judgement"}}
// One pass through the rendered student steps. See docs/STUDENT_TIMING.md.
const workload = {
 "4-A1": {
  "words": 445,
  "checks": 3,
  "lab": true,
  "more": 0,
  "lo": 5,
  "hi": 11,
  "block": 10
 },
 "4-A2": {
  "words": 486,
  "checks": 3,
  "lab": true,
  "more": 0,
  "lo": 5,
  "hi": 12,
  "block": 10
 },
 "4-B1": {
  "words": 433,
  "checks": 3,
  "lab": true,
  "more": 0,
  "lo": 5,
  "hi": 11,
  "block": 10
 },
 "4-B2": {
  "words": 453,
  "checks": 3,
  "lab": true,
  "more": 0,
  "lo": 5,
  "hi": 11,
  "block": 10
 },
 "5-A1": {
  "words": 472,
  "checks": 3,
  "lab": true,
  "more": 0,
  "lo": 5,
  "hi": 12,
  "block": 10
 },
 "5-A2": {
  "words": 492,
  "checks": 3,
  "lab": true,
  "more": 0,
  "lo": 5,
  "hi": 12,
  "block": 10
 },
 "5-B1": {
  "words": 471,
  "checks": 3,
  "lab": true,
  "more": 0,
  "lo": 5,
  "hi": 12,
  "block": 10
 },
 "5-B2": {
  "words": 478,
  "checks": 3,
  "lab": true,
  "more": 0,
  "lo": 5,
  "hi": 12,
  "block": 10
 },
 "6-A1": {
  "words": 1501,
  "checks": 4,
  "lab": true,
  "more": 2,
  "lo": 25,
  "hi": 59,
  "mid": 42
 },
 "6-A2": {
  "words": 1332,
  "checks": 4,
  "lab": false,
  "more": 1,
  "lo": 22,
  "hi": 54,
  "mid": 39
 },
 "6-A3": {
  "words": 1347,
  "checks": 5,
  "lab": false,
  "more": 1,
  "lo": 23,
  "hi": 55,
  "mid": 39
 },
 "6-B1": {
  "words": 1226,
  "checks": 4,
  "lab": false,
  "more": 1,
  "lo": 22,
  "hi": 53,
  "mid": 37
 },
 "6-B2": {
  "words": 1265,
  "checks": 4,
  "lab": false,
  "more": 1,
  "lo": 22,
  "hi": 53,
  "mid": 38
 },
 "6-B3": {
  "words": 1363,
  "checks": 5,
  "lab": false,
  "more": 2,
  "lo": 23,
  "hi": 56,
  "mid": 40
 },
 "7-A1": {
  "words": 1568,
  "checks": 4,
  "lab": true,
  "more": 1,
  "lo": 25,
  "hi": 59,
  "mid": 42
 },
 "7-A2": {
  "words": 1283,
  "checks": 4,
  "lab": false,
  "more": 0,
  "lo": 21,
  "hi": 52,
  "mid": 37
 },
 "7-A3": {
  "words": 1280,
  "checks": 5,
  "lab": false,
  "more": 2,
  "lo": 23,
  "hi": 55,
  "mid": 39
 },
 "7-B1": {
  "words": 1278,
  "checks": 4,
  "lab": false,
  "more": 1,
  "lo": 22,
  "hi": 53,
  "mid": 38
 },
 "7-B2": {
  "words": 1255,
  "checks": 4,
  "lab": false,
  "more": 1,
  "lo": 22,
  "hi": 53,
  "mid": 38
 },
 "7-B3": {
  "words": 1368,
  "checks": 5,
  "lab": false,
  "more": 1,
  "lo": 23,
  "hi": 56,
  "mid": 40
 },
 "8-A1": {
  "words": 1480,
  "checks": 4,
  "lab": true,
  "more": 1,
  "lo": 24,
  "hi": 58,
  "mid": 41
 },
 "8-A2": {
  "words": 1268,
  "checks": 4,
  "lab": false,
  "more": 1,
  "lo": 22,
  "hi": 53,
  "mid": 38
 },
 "8-A3": {
  "words": 1375,
  "checks": 5,
  "lab": false,
  "more": 2,
  "lo": 24,
  "hi": 57,
  "mid": 41
 },
 "8-B1": {
  "words": 1285,
  "checks": 4,
  "lab": false,
  "more": 1,
  "lo": 22,
  "hi": 53,
  "mid": 38
 },
 "8-B2": {
  "words": 1466,
  "checks": 4,
  "lab": true,
  "more": 0,
  "lo": 24,
  "hi": 56,
  "mid": 41
 },
 "8-B3": {
  "words": 1407,
  "checks": 5,
  "lab": false,
  "more": 2,
  "lo": 24,
  "hi": 57,
  "mid": 41
 },
 "9-A1": {
  "words": 1506,
  "checks": 4,
  "lab": true,
  "more": 1,
  "lo": 24,
  "hi": 58,
  "mid": 42
 },
 "9-A2": {
  "words": 1269,
  "checks": 4,
  "lab": false,
  "more": 1,
  "lo": 22,
  "hi": 53,
  "mid": 38
 },
 "9-A3": {
  "words": 1414,
  "checks": 5,
  "lab": false,
  "more": 2,
  "lo": 24,
  "hi": 57,
  "mid": 41
 },
 "9-B1": {
  "words": 1512,
  "checks": 4,
  "lab": true,
  "more": 0,
  "lo": 24,
  "hi": 57,
  "mid": 41
 },
 "9-B2": {
  "words": 1235,
  "checks": 4,
  "lab": false,
  "more": 1,
  "lo": 22,
  "hi": 53,
  "mid": 37
 },
 "9-B3": {
  "words": 1359,
  "checks": 5,
  "lab": false,
  "more": 2,
  "lo": 23,
  "hi": 56,
  "mid": 40
 },
 "10-A1": {
  "words": 1290,
  "checks": 4,
  "lab": false,
  "more": 2,
  "lo": 23,
  "hi": 54,
  "mid": 39
 },
 "10-A2": {
  "words": 1297,
  "checks": 4,
  "lab": false,
  "more": 1,
  "lo": 22,
  "hi": 54,
  "mid": 38
 },
 "10-A3": {
  "words": 1603,
  "checks": 5,
  "lab": true,
  "more": 1,
  "lo": 26,
  "hi": 60,
  "mid": 44
 },
 "10-B1": {
  "words": 1278,
  "checks": 4,
  "lab": false,
  "more": 1,
  "lo": 22,
  "hi": 53,
  "mid": 38
 },
 "10-B2": {
  "words": 1214,
  "checks": 4,
  "lab": false,
  "more": 1,
  "lo": 21,
  "hi": 52,
  "mid": 37
 },
 "10-B3": {
  "words": 1449,
  "checks": 5,
  "lab": false,
  "more": 2,
  "lo": 24,
  "hi": 58,
  "mid": 41
 },
 "11-A1": {
  "words": 1619,
  "checks": 4,
  "lab": true,
  "more": 1,
  "lo": 25,
  "hi": 60,
  "mid": 43
 },
 "11-A2": {
  "words": 1341,
  "checks": 4,
  "lab": false,
  "more": 1,
  "lo": 22,
  "hi": 54,
  "mid": 39
 },
 "11-A3": {
  "words": 1442,
  "checks": 5,
  "lab": false,
  "more": 2,
  "lo": 24,
  "hi": 58,
  "mid": 41
 },
 "11-B1": {
  "words": 1310,
  "checks": 4,
  "lab": false,
  "more": 1,
  "lo": 22,
  "hi": 54,
  "mid": 38
 },
 "11-B2": {
  "words": 1495,
  "checks": 4,
  "lab": true,
  "more": 1,
  "lo": 24,
  "hi": 58,
  "mid": 42
 },
 "11-B3": {
  "words": 1431,
  "checks": 5,
  "lab": false,
  "more": 1,
  "lo": 24,
  "hi": 56,
  "mid": 40
 },
 "12-A1": {
  "words": 1329,
  "checks": 4,
  "lab": false,
  "more": 0,
  "lo": 22,
  "hi": 53,
  "mid": 38
 },
 "12-A2": {
  "words": 1551,
  "checks": 4,
  "lab": true,
  "more": 2,
  "lo": 25,
  "hi": 60,
  "mid": 43
 },
 "12-A3": {
  "words": 1490,
  "checks": 5,
  "lab": false,
  "more": 2,
  "lo": 24,
  "hi": 58,
  "mid": 42
 },
 "12-B1": {
  "words": 1348,
  "checks": 4,
  "lab": false,
  "more": 1,
  "lo": 22,
  "hi": 54,
  "mid": 39
 },
 "12-B2": {
  "words": 1354,
  "checks": 4,
  "lab": false,
  "more": 1,
  "lo": 23,
  "hi": 54,
  "mid": 39
 },
 "12-B3": {
  "words": 1635,
  "checks": 5,
  "lab": true,
  "more": 2,
  "lo": 26,
  "hi": 62,
  "mid": 45
 }
};
function onlinePlan(m){
 const {words,checks,lab,more,lo,mid,hi}=workload[m.id];
 const story=STUDENT_PROJECTS[m.id];
 const sentence=text=>esc(/[.?!]$/.test(text)?text:text+".");
 const first=lab?11:9,caseMinutes=lab?12:13;
 return '<section class="tg-time"><h3>Plan a 40-minute lesson online</h3>'+
  '<p><strong>'+esc(story.title)+'</strong> · Allow about '+mid+' minutes for independent work. This is a planning estimate. A student can pause after each check and return in the same browser.</p>'+
  '<ol class="tg-steps">'+
  '<li><b>'+first+' min · Learn, model and practise</b><span>'+esc(story.rounds[0].brief)+(lab?' Compare two results in the interactive activity.':'')+'</span></li>'+
  '<li><b>'+caseMinutes+' min · Apply</b><span>'+sentence(story.rounds[0].task)+' Students check four claims against the notes, choose actions and give reasons. They decide which two actions come first.</span></li>'+
  '<li><b>'+caseMinutes+' min · Transfer</b><span>'+esc(story.rounds[1].brief)+' Students work back from the new evidence. '+sentence(story.rounds[1].task)+'</span></li>'+
  '<li><b>5 min · Review and finish</b><span>'+sentence(story.decision.title)+' Students use the same facts to answer two questions. On a retry they check one more detail. Ask for a reply in any language. “'+esc(story.reply)+'”</span></li>'+
  '</ol><p>All four blocks are online. A discussion or a longer subject project needs separate time. A fast finish alone tells you little about the student’s reasoning.</p>'+
  '<details><summary>How much could the timing vary?</summary><p>Online estimate · '+lo+'–'+hi+' minutes across two example paces. These are scenarios, not observed student times or limits.</p>'+
  '<p>The middle example uses about '+(Math.round(words/10)*10)+' words at 90 words a minute, 30 seconds for each of 40 case choices, 45 seconds for each of '+checks+' other checks, an extra 45 seconds for each multi-part check ('+more+')'+(lab?' and 75 seconds for the exploration':'')+'.</p>'+
  '<p>Compare start-to-finish times across a few classes, excluding breaks. Ask which line sounded odd or which decision felt obvious. Record only anonymous group summaries.</p></details></section>';
}
function plan(m){
 if(m.grade>=6)return onlinePlan(m);
 const {words,checks,lab,more,lo,hi,block}=workload[m.id];
 const task=m.grade<6?m.transfer:STUDENT_READINGS[m.id].discuss;
 const goal=m.grade<6?m.goal:STUDENT_READINGS[m.id].goal;
 const tryIt=m.grade<6?"Pause at Try it for the partner activity. Use made-up details only.":"Give students time to explain a decision before they move on.";
 return '<section class="tg-time"><h3>Plan a 40-minute lesson</h3>'+
  '<p><strong>Online estimate · '+lo+'–'+hi+' minutes</strong> for one pass through '+checks+' checks'+(lab?' and an exploration':'')+'. This is a planning estimate. Students may need more or less time. A completed screen only tells you they passed the online checks.</p>'+
  '<ol class="tg-steps">'+
  '<li><b>5 min · Start</b><span>Read the goal together. “'+esc(goal)+'” Ask for a familiar example and introduce the key words.</span></li>'+
  '<li><b>'+block+' min · Explore</b><span>Work through the online example and checks. '+tryIt+' Adjust the time as needed.</span></li>'+
  '<li><b>'+(30-block)+' min · Apply</b><span>'+esc(task)+' Ask partners to compare their choices. Change one detail and try again. Students can speak, draw or use a home language.</span></li>'+
  '<li><b>5 min · Explain</b><span>Invite a student to finish “I chose ___ because ___.” Ask what they would check next. Listen for a reason connected to the goal.</span></li>'+
  '</ol><p>Early finishers can start the Apply task straight away. If students need more time, continue next lesson. Allow extra sessions for extended projects.</p>'+
  '<details><summary>How we estimated the online time</summary><p>About '+(Math.round(words/10)*10)+' words, '+checks+' checks and '+more+' tasks with several parts. We modelled 70–130 words per minute, 24–60 seconds per check, 30–60 more seconds per multi-part task and 45–90 seconds per exploration. These are assumptions, not student results. Discussion, making a product, extra reading and retries take additional time.</p>'+
  '<p>To check this locally, note typical start-to-finish times across a few classes. Separate online time from discussion and breaks. Ask students which words were unclear and listen to one explanation. Keep reports anonymous.</p></details></section>';
}
function card(m){return '<button type="button" class="tg-module" data-action="teacher-open" data-teacher-id="'+esc(m.id)+'"><span class="tg-module-meta"><span class="tg-code">'+esc(m.id)+'</span><span class="tg-path '+(m.strand[0]==="A"?"tg-cap":"tg-jud")+'">'+esc(m.pathway)+'</span></span><strong>'+esc(m.title)+'</strong><span>'+esc(m.objective)+'</span><span class="tg-module-foot">'+esc(m.subject)+' · '+(m.grade>=6?'About '+workload[m.id].mid:workload[m.id].lo+'–'+workload[m.id].hi)+' min online (est.)<span aria-hidden="true">↗</span></span></button>'}
function studentLinks(m){
 const early=m.grade<6;
 const student=early?"./elementary.html?grade="+m.grade+"&module="+m.strand:"./#/student/"+m.grade+"/"+m.strand;
 const filters="&guideGrade="+grade+"&guideTrack="+track+"&guideModule="+m.id;
 const preview=early?student+"&preview=1&returnGuide=1"+filters:"./?"+filters.slice(1)+"#/preview/"+m.grade+"/"+m.strand;
 return '<div class="guide-links"><button class="btn" data-action="copy-student" data-link="'+esc(student)+'">Copy student link</button>'+
 '<a class="tg-student-link" href="'+esc(preview)+'">Preview as a student →</a>'+
 '<span id="link-status" role="status"></span><input type="text" aria-label="Student link" id="student-link" readonly hidden></div>'+
 '<p>Share one module at a time. Ask students to select <strong>Complete module</strong> and stop when they see <strong>'+esc(m.id)+'</strong> marked complete on My Learning.</p>';
}
function guide(m){const vocab=(m.grade>=6?STUDENT_READINGS[m.id].words.map(x=>x[0]):m.glossary&&Array.isArray(m.glossary)?m.glossary.map(v=>Array.isArray(v)?v[0]:v.term).filter(Boolean).slice(0,6):[]);const words=vocab.length?vocab:m.words.split(",").map(s=>s.trim());return '<section class="tg-detail" aria-labelledby="main-title"><div class="tg-detail-head"><button type="button" class="tg-back" data-action="teacher-back">← All teacher modules</button><span>'+esc(m.id)+' / '+esc(m.pathway)+'</span></div><div class="tg-detail-hero"><p class="tg-eyebrow">GRADE '+m.grade+' · '+esc(gradeNames[m.grade])+' · '+esc(m.name)+'</p><h1 id="main-title" tabindex="-1">'+esc(m.title)+'</h1>'+studentLinks(m)+'<p>'+esc(m.objective)+'</p></div><div class="tg-plan"><div class="tg-placement"><div><small>SUGGESTED SUBJECT LEAD</small><strong>'+esc(m.subject)+'</strong></div><div><small>WHERE IT COULD SIT</small><strong>'+esc(m.timing)+'</strong></div><div class="tg-wide"><small>CURRICULUM CONNECTION</small><p>'+esc(m.connection)+'</p></div></div><div class="tg-plan-body">'+plan(m)+'<section><h3>What teachers are helping students understand</h3><p>'+esc(m.principle||m.objective)+'</p></section><section><h3>Vocabulary to explicitly teach</h3><div class="tg-words">'+words.map(w=>'<span>'+esc(w)+'</span>').join("")+'</div></section><section><h3>Optional subject activities</h3><ol class="tg-steps"><li><b>01 · Frame & model</b><span>'+esc(m.grade<6?m.example:"Introduce the question within your current subject unit. Model how to think through an example and surface initial student thinking.")+'</span></li><li><b>02 · Guide & discuss</b><span>'+esc(m.grade<6?m.lab.intro+" "+m.activity:m.activity)+'</span></li><li><b>03 · Apply & check</b><span>'+esc(m.grade<6?"Discuss the three online checks, read aloud where needed, and listen for students explaining their reasoning. "+m.transfer:"Invite students to apply the idea to authentic subject work, justify their decision, and explain what evidence supports it.")+'</span></li></ol></section><div class="tg-duo"><section><h3>Evidence to look for</h3><p>'+esc(m.evidence)+'</p></section><section><h3>Teacher facilitation note</h3><p>'+esc(m.note)+'</p></section></div><section class="tg-discussion"><h3>Leave the class thinking</h3><p>“'+esc(m.question)+'”</p></section><div class="tg-guide-end"><p>'+esc(m.grade<6?"Suggested PYP connection only; classroom teams should confirm placement. The online module supports teacher-led instruction and discussion. Completion is practice, not assessed mastery.":"Suggested unit placement only. PLCs should confirm ownership and timing. Allow extra time for these subject activities and discussion.")+'</p></div></div></div></section>'}
window.renderTeacherGuides=function(){
 const modules=[...Object.keys(elementaryIndex),...Object.keys(index)].map(full).filter(Boolean),visible=modules.filter(m=>(grade==="all"||String(m.grade)===grade)&&(track==="all"||m.strand[0]===track));const current=selected?full(selected):null;
 return '<main id="main-content" class="tg-page"><div class="tg-shell">'+(current?guide(current):'<header class="tg-heading"><h1 id="main-title" tabindex="-1">Teaching Guides</h1><p>In Grades 6–12, allow about 40 minutes online per module. Grades 4–5 combine a shorter online activity with partner work and discussion. Times are estimates.</p><p class="tg-eyebrow">Grades 4–12 · One connected curriculum</p></header><div class="tg-controls"><div class="tg-grade-nav" role="group" aria-label="Filter by grade">'+["all",4,5,6,7,8,9,10,11,12].map(g=>'<button type="button" data-action="teacher-grade" data-teacher-grade="'+g+'" aria-pressed="'+(String(g)===grade)+'" class="'+(String(g)===grade?"selected":"")+'">'+(g==="all"?"All grades":"Grade "+g)+'</button>').join("")+'</div><div class="tg-strand-nav" role="group" aria-label="Filter by pathway">'+[["all","All modules"],["A","Capacity"],["B","Judgement"]].map(([k,v])=>'<button type="button" data-action="teacher-track" data-teacher-track="'+k+'" aria-pressed="'+(k===track)+'" class="'+(k===track?"selected":"")+'">'+v+'</button>').join("")+'</div></div><div class="tg-count">'+visible.length+' guides · Suggested unit placements</div>'+(grade==="4"||grade==="5"?'<section class="tg-intro"><strong>Elementary foundations</strong><p>Four short modules per grade, with visual exploration, partner activities and three touch-based checks. No student AI accounts. Suggested PYP connections are not a confirmed unit map.</p><details class="tg-foundation-references"><summary>Curriculum design references</summary><p>Foundational activities informed by these frameworks; no endorsement or full standards mapping is claimed.</p><p><a href="https://www.oecd.org/en/publications/empowering-learners-for-the-age-of-ai_65cd27d4-en.html">OECD / European Commission AI Literacy Framework</a> · <a href="https://www.unesco.org/en/articles/ai-competency-framework-students">UNESCO AI Competency Framework for Students</a> · <a href="https://www.unicef.org/innocenti/reports/policy-guidance-ai-children">UNICEF Guidance on AI and Children</a></p></details></section>':'')+'<div class="tg-list">'+visible.map(card).join("")+'</div>')+'</div></main>';
};
function updateGuideAddress(){
 if(!window.history?.replaceState||window.location?.hash!=="#/teacher-guides")return;
 const query=new URLSearchParams(window.location.search);
 query.set("guideGrade",grade);
 query.set("guideTrack",track);
 if(selected)query.set("guideModule",selected);else query.delete("guideModule");
 window.history.replaceState({},"","?"+query.toString()+"#/teacher-guides");
}
window.teacherGuidesAction=function(action,t){
 if(action==="teacher-grade"){grade=t.dataset.teacherGrade||"all";selected="";}
 else if(action==="teacher-track"){track=t.dataset.teacherTrack||"all";selected="";}
 else if(action==="teacher-open")selected=t.dataset.teacherId||"";
 else if(action==="teacher-back")selected="";
 else return false;
 updateGuideAddress();
 return true;
};
window.teacherGuidesReset=function(){selected="";};
})();