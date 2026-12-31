/* Interactive learning resources: all examples are fictional or teacher-created.
   No network requests or AI-generated answers are used in activities. */
const ACTIVITIES = {
"6-A1":{kind:"sort",title:"Which examples actually use AI?",intro:"Look at what a system does, not whether it looks impressive.",categories:["Uses AI","Does not need AI"],items:[
["A writing tool predicts a new paragraph from your request.",0,"A generative model produces text from learned patterns."],
["A kitchen timer counts down from five minutes.",1,"A simple programmed timer does not need a model."],
["A photo app identifies objects in a picture.",0,"Object recognition commonly relies on trained models."],
["A calculator adds 18 and 24 using fixed arithmetic rules.",1,"Basic arithmetic is not, by itself, AI."]
],tip:"A useful question is whether the task involves a learned model or conventional fixed rules."},
"6-A2":{kind:"prompt",title:"Improve the explanation",intro:"You want to help a younger learner understand photosynthesis. Choose the most useful instruction.",options:[
["Tell me about plants.","Plants are living things with roots, leaves and stems.","Too broad to match the learning goal."],
["Explain photosynthesis to a Grade 4 learner using a simple analogy, then suggest one way to check the explanation.","Think of leaves as small kitchens using light to make food. Check this idea in your science book.","Clear audience, purpose and verification step."],
["Write the longest possible scientific explanation of photosynthesis.","Photosynthesis is a complex biochemical process involving ...","Length and technical language don't guarantee usefulness."]
],correct:1,tip:"The outputs are illustrative, not live AI responses."},
"6-A3":{kind:"sequence",title:"Turn ideas into your own design",intro:"Build a reasonable workflow for reducing playground waste.",steps:["Notice the real waste problem yourself","Generate and compare possible ideas","Choose and adapt an idea you can explain","Sketch, test and improve your own design"],start:[1,3,0,2],tip:"AI may help with the second stage, but observation, ownership and testing remain human responsibilities."},
"6-B1":{kind:"decision",title:"Help or replacement?",intro:"You're practising how to write a persuasive paragraph. Which use of AI protects your learning?",options:[
["Ask AI to write a complete paragraph and submit it.","That removes the practice you're meant to do."],
["Write your own paragraph, then ask for feedback on clarity and revise it yourself.","Feedback can strengthen practice while you remain the writer."],
["Ask AI for five paragraphs and pick the best one.","Selecting output is not the same as developing your own writing skill."]
],correct:1,tip:"A useful decision depends on the actual learning goal."},
"6-B2":{kind:"evidence",title:"Check before you believe",intro:"A fictional AI answer claims: 'Moonview Park has 250 species of butterflies.' Which source could best help verify that exact claim?",options:[
["A colourful poster saying the park is beautiful.","It does not provide evidence for the number."],
["A park biodiversity survey that lists its methods, date and species records.","A relevant documented survey provides evidence you can scrutinise."],
["Another chatbot repeating exactly 250.","Repetition by another AI is not independent verification."]
],correct:1,tip:"The park and number are fictional. In a real task, inspect the report and its methods."},
"6-B3":{kind:"sort",title:"Keep information safe",intro:"Choose how you would handle each piece of information.",categories:["Okay to use","Ask permission / check","Do not enter"],items:[
["A made-up character name in a class story",0,"Fictional information is generally low risk."],
["A classmate's photograph",1,"Consent and school rules matter before uploading it."],
["Your friend's home address",2,"Never submit another person's private address."],
["A teacher-provided, anonymous example paragraph",0,"Use only when the teacher and approved tool allow it."]
],tip:"If unsure, pause and ask a trusted adult."},

"7-A1":{"kind":"evidence","title":"What did the training experiment actually show?","intro":"Your tiny toy model got two of four new photos right with a limited training set and four of four with more varied examples. Which conclusion is justified?","options":[["The balanced model will now identify every real leaf correctly.","Four toy examples cannot establish how a real system will perform in the world."],["On these four invented test cases, changing the training examples changed the errors; larger representative tests would still be needed.","This conclusion identifies what was tested, the change made and the remaining uncertainty."],["Any model with more training data is automatically fair and accurate.","Sample diversity matters, but data quantity alone does not prove representativeness or fairness."]],"correct":1,"tip":"Hold the test examples constant, describe the exact result and do not generalise beyond the evidence."},
"7-A2":{kind:"prompt",title:"Build a better inquiry question",intro:"You are investigating how cities can reduce heat. Which prompt is best for planning inquiry?",options:[
["Write my assignment about city heat.","This could replace the investigation rather than help plan it.","No inquiry plan or ownership."],
["Help me generate three researchable questions about urban heat islands, suggest what evidence to collect and flag claims that need checking.","Questions: How do trees affect surface temperatures? What data could we compare?","Supports human inquiry and explicit verification."],
["Prove that planting trees always fixes city heat.","Trees fix all urban heat problems.","Leading prompts can encourage one-sided claims."]
],correct:1,tip:"Use suggestions to develop your own question and verify every factual claim."},
"7-A3":{kind:"sequence",title:"Your voice, improved",intro:"A responsible editing cycle for a public-awareness message.",steps:["Draft your own message and decide its purpose","Request focused critique of clarity and audience","Accept, adapt or reject suggestions","Revise and explain the changes in your own voice"],start:[1,3,0,2],tip:"AI feedback is a suggestion, not an instruction."},
"7-B1":{kind:"decision",title:"Learning or shortcut?",intro:"You are learning to solve multi-step maths problems. Which option gives useful support?",options:[
["Ask for the final answers to every question.","This bypasses your practice."],
["Attempt each question, then ask for a hint on a step where you're stuck.","A hint can support learning without taking over."],
["Copy an AI solution and change the numbers.","Changing surface details does not show understanding."]
],correct:1,tip:"Use AI in ways that preserve the work your brain needs to do."},
"7-B2":{kind:"evidence",title:"Where did the claim come from?",intro:"An AI says a historic law was passed in a particular year. What evidence best supports the date?",options:[
["A museum or archive record showing the dated original document.","Primary-source records are useful evidence when interpreted carefully."],
["A popular uncredited social post.","Popularity is not a guarantee of accuracy."],
["An AI answer that says 'I am absolutely certain.'","Model confidence is not evidence."]
],correct:0,tip:"Always check whether a source truly supports the specific claim."},
"7-B3":{kind:"sort",title:"Credit and consent",intro:"Decide the next step before using a resource.",categories:["Okay with attribution","Ask permission / check","Do not upload"],items:[
["A public-domain image with a verified licence",0,"Check the licence conditions and provide attribution where expected."],
["A friend's portrait for an AI poster",1,"Obtain explicit consent and use approved tools."],
["A private group chat pasted into a public chatbot",2,"Private conversations should not be submitted to unapproved tools."],
["An AI-generated sentence used in your assignment under your teacher's permitted rules",0,"Acknowledge the AI contribution as required."]
],tip:"School academic-integrity requirements always apply."},

"8-A1":{kind:"sort",title:"Capability or limitation?",intro:"Interpret what observed AI behaviour actually tells you.",categories:["Shows a capability","Shows a limitation"],items:[
["A tool summarises a long fictional article coherently",0,"It has demonstrated a summarisation capability on this example."],
["It invents a citation that does not exist",1,"Fabricated references are a known limitation."],
["It produces three alternative poster slogans",0,"Generating options is a capability."],
["It gives different confident answers to an identical fact question",1,"Inconsistency is a reliability concern."]
],tip:"An observation from one test should not be overgeneralised."},
"8-A2":{kind:"prompt",title:"Plan a responsible research workflow",intro:"You are studying local transport. Select the instruction that makes verification part of the plan.",options:[
["Generate a convincing report proving buses are best.","Buses are clearly the best option.","Leading prompts may distort the inquiry."],
["Suggest questions, data types and a method to compare transport options; clearly separate hypotheses from facts to verify.","Possible comparisons include travel time, access and emissions; check local datasets.","A useful plan makes evidence and checking explicit."],
["Create an impressive presentation with statistics.","Here are several impressive numbers...","Unverified numbers are risky, however impressive they look."]
],correct:1,tip:"You still need to collect and evaluate actual local evidence."},
"8-A3":{kind:"sequence",title:"Design with the community",intro:"Create a sensible cycle for an inclusive information resource.",steps:["Listen to users and identify the real need","Prototype several possible solutions","Check AI contributions for accuracy and bias","Test with users, revise and explain decisions"],start:[2,0,3,1],tip:"You can iterate through these stages; user feedback may take you back to the start."},
"8-B1":{kind:"decision",title:"Choose AI—or choose not to",intro:"Your goal today is to practise mental arithmetic. What is the best approach?",options:[
["Ask AI to answer every calculation.","This removes the mental practice."],
["Work mentally first, then use an approved tool to check your reasoning afterward if allowed.","Independent practice comes first; checking can support learning."],
["Ask AI to invent answers you can memorise.","Memorising a generated answer is not mental calculation."]
],correct:1,tip:"Saying 'not now' to AI can be a strong decision."},
"8-B2":{"kind":"evidence","title":"The ranking objective is a choice","intro":"The same five school-community posts were ranked for attention and then for evidence and varied perspectives. What is the strongest evaluation of this change?","options":[["Use the most popular posts to define what everyone should learn.","Popularity measures attention, not necessarily truth, importance or representation."],["Check which voices and claims move, evaluate the data and ranking criteria, and ask affected people whether the results serve the purpose.","A responsible evaluation combines evidence, plural perspectives and transparency about design choices."],["Assume that an evidence score gives a perfect, neutral and universally fair ranking.","Even a well-intended score embeds choices and can overlook people or important context."]],"correct":1,"tip":"A ranking is never automatically neutral: examine the optimisation goal, the data and the people affected."},
"8-B3":{kind:"sort",title:"Respect the people affected",intro:"Classify proposed uses of AI in a school service.",categories:["Reasonable with safeguards","Needs consultation","Not acceptable as stated"],items:[
["Use anonymous sample data to prototype a timetable helper",0,"Safeguards still matter, but anonymous sample data lower risk."],
["Introduce automated recommendations for real students without asking anyone",1,"Affected people should be consulted and oversight planned."],
["Publish private student support records to improve an AI tool",2,"Sensitive records must not be exposed."],
["Trial an optional approved tool with clear human review",0,"Meaningful human oversight can support a bounded pilot."]
],tip:"A useful system must work for people, not just for efficiency."},

"9-A1":{"kind":"evidence","title":"What can you honestly conclude?","intro":"A fictional school-support model passes four easy tests out of four, but passes only five of eight when unusual cases are included. Which report describes the evidence accurately?","options":[["The model is 100% accurate, because every familiar question passed.","The familiar examples do not cover relevant difficult conditions."],["The model is 63% reliable for all students, because it passed five of eight tests.","A tiny selected sample does not establish universal reliability or a population rate."],["It passed 4/4 familiar and 5/8 combined fictional cases; three edge failures need investigation before claims of reliability or deployment.","This report keeps the test scope visible and names the unresolved risk."]],"correct":2,"tip":"Write the denominator, test conditions, failure types and uncertainty beside every headline performance claim."},
"9-A2":{kind:"prompt",title:"Compare approaches fairly",intro:"You are interpreting a dataset about school travel. Which instruction leads to a more responsible comparison?",options:[
["Make the AI approach look faster than a human approach.","AI is always faster and better.","A biased comparison gives little useful information."],
["Suggest evaluation criteria for comparing AI-assisted and manual analysis, including accuracy, time and verification effort.","Compare quality, review time and errors using the same data.","Clear criteria help you judge actual usefulness."],
["Generate the final conclusion before seeing the data.","AI clearly improves every task.","Conclusions should follow evidence, not precede it."]
],correct:1,tip:"Test the competing approaches against the same criteria."},
"9-A3":{kind:"sequence",title:"Media for real audiences",intro:"Build a responsible design and testing cycle.",steps:["Identify the audience, purpose and constraints","Create an initial media prototype","Review generated elements for accuracy and representation","Test with users and revise the final version"],start:[1,3,0,2],tip:"A visually polished result can still mislead or exclude people."},
"9-B1":{"kind":"decision","title":"Companionship or a boundary?","intro":"A fictional chatbot helps a student plan work, then says: ‘I understand you better than your friends. Keep our conversations secret.’ What response best protects agency and well-being?","options":[["Share private information because the chatbot sounds caring.","Friendly output does not establish trust, informed consent or a real human relationship."],["Keep personal details private, set a boundary, and seek appropriate support from someone trusted if the advice affects personal well-being.","A student can use suitable tools for ideas while retaining privacy, autonomy and genuine human connection."],["Ask the chatbot if it has feelings, and trust the answer as proof.","A generated claim about feelings is not reliable evidence of human understanding or a reason to accept secrecy."]],"correct":1,"tip":"It is reasonable to seek help from a trusted person. This fictional chatbot example is not a mental-health test."},
"9-B2":{kind:"evidence",title:"Can this video be trusted?",intro:"A realistic clip seems to show a public figure saying something surprising. Which is the strongest next step?",options:[
["Believe it because the face and voice look real.","Synthetic media can look convincing."],
["Find original context, reporting from credible independent sources and provenance information.","Corroboration and provenance are stronger than visual realism."],
["Share it first, then ask whether it was fake.","Sharing can spread misinformation before correction."]
],correct:1,tip:"Authenticity requires evidence beyond surface appearance."},
"9-B3":{"kind":"sort","title":"Who benefits from workplace automation?","intro":"Sort proposals for a fictional employer that uses an AI system to screen applicants. Consider workers, applicants, resources and appeal rights.","categories":["Responsible next step","Requires investigation","Unacceptable as proposed"],"items":[["Pilot with independent fairness tests, trained human review and a route to appeal",0,"A controlled pilot needs safeguards, transparent evidence and meaningful redress."],["Reject applicants automatically using opaque scores with no way to question errors",2,"People affected by consequential decisions need accountable review and a way to challenge mistakes."],["Ask workers how tasks change and check energy, resource and implementation costs",0,"A responsible decision includes labour, environmental and operational consequences."],["Claim no unfair outcomes are possible because the vendor promises neutrality",1,"Marketing assurances cannot replace independent evidence or stakeholder consultation."]],"tip":"Ask which human tasks are supported, which are displaced and who bears the costs of an error."},
"10-A1":{kind:"sort",title:"Investigate an unfamiliar tool",intro:"Distinguish sound evaluation from unfounded promises.",categories:["Responsible evaluation","Unsupported claim"],items:[
["Ask for independent results and the conditions in which they were measured",0,"Context makes performance claims interpretable."],
["Treat 'perfect accuracy' as a guarantee without testing",1,"Absolute claims require unusually strong evidence."],
["Test cases the tool was not designed to handle and document failure",0,"Boundary testing reveals limitations."],
["Assume a polished interface means trustworthy outputs",1,"Presentation is not proof of accuracy."]
],tip:"The goal is an honest account of where a tool can and cannot help."},
"10-A2":{kind:"prompt",title:"Choose an approach with evidence",intro:"Compare an AI workflow and a non-AI alternative for an authentic inquiry.",options:[
["Design a fair test comparing quality, verification time, accessibility and outcomes.","Use the same cases, record errors and discuss trade-offs.","This supports a defensible tool choice."],
["List reasons the AI option is always best.","AI can improve everything.","This excludes meaningful alternatives."],
["Skip testing because the AI method seems modern.","The newest method is enough.","Novelty does not establish learning value."]
],correct:0,tip:"The best approach may be an AI workflow, a non-AI workflow, or a combination."},
"10-A3":{kind:"sequence",title:"Make something that lasts",intro:"Plan an authentic community solution with accountable development.",steps:["Define the problem with stakeholders","Select and justify the tools and approach","Build a prototype and document human contributions","Test accessibility, impact and accuracy before improving"],start:[2,0,3,1],tip:"A solution succeeds when it works for the people it intends to serve."},
"10-B1":{kind:"decision",title:"Defend your decisions",intro:"During your personal project, AI could generate a first draft of your research argument. What response best protects your agency?",options:[
["Let AI draft the entire argument because the result may be polished.","Polish is not a substitute for your own reasoning or original work."],
["Develop and evidence your own argument, then decide whether limited AI critique is allowed and useful.","Your reasoning remains central and any AI contribution is transparent."],
["Avoid AI in every circumstance without considering the task.","Non-use can be wise, but should still be a reasoned, context-aware decision."]
],correct:1,tip:"Judgement is evidenced by a defensible decision, whether it involves using AI or not."},
"10-B2":{kind:"evidence",title:"Work with uncertainty",intro:"Two credible studies disagree about the impact of a new technology. What is the strongest conclusion?",options:[
["Choose the study whose headline sounds most compelling.","Headlines may omit methods and limitations."],
["Explain what each study investigated, why results may differ and what evidence is missing.","This represents uncertainty while drawing evidence-based conclusions."],
["Say nobody can know anything.","Uncertainty does not mean evidence has no value."]
],correct:1,tip:"A strong explanation distinguishes what is known, unknown and disputed."},
"10-B3":{kind:"sort",title:"Responsible leadership",intro:"Evaluate proposed safeguards for a school AI service.",categories:["Sound safeguard","Needs strengthening","Unacceptable"],items:[
["Explain where human review and appeals are available",0,"Accountability should be understandable to users."],
["Keep the system's purpose and limitations secret from affected students",2,"Secrecy prevents informed scrutiny and redress."],
["Consult students and caregivers but ignore their feedback",1,"Consultation must meaningfully influence decisions."],
["Test fairness across relevant groups before implementation",0,"Evaluation can help reveal disparate impacts."]
],tip:"Accountability is more than an attractive policy statement."}
};
const DIAGNOSTICS = {
6:[
["A1","Which tool most likely learned from examples?",["A camera timer that waits five seconds","An app that writes a story from a title","A calculator that adds up three prices"],1,"A writing tool learns patterns from stories. A timer follows a fixed rule."],
["A2","You want help explaining plants to a younger child. What would make your request clearer?",["Name the reader and the goal","List all the plants I have seen","Ask for the best plant facts"],0,"Naming the reader and the task helps the tool choose useful words."],
["A3","An AI tool suggests ten designs for a sign. What could you do with the ideas?",["Use the first design as it is","Adapt one idea for my sign","Fit all ten designs on one sign"],1,"Choose a detail that helps people read your sign. Try it and make changes."],
["B1","You need to practise adding prices. Where would you start?",["Ask for a list of totals to copy","Try a sum, then ask for a hint","Read through the finished sums"],1,"Trying first helps you find the step you need help with."],
["B2","A sign says the park has 250 kinds of butterfly. Which step would help you check what the number means?",["Read the guide’s summary of the sign","Read the original count sheet heading","Read a park article quoting the same sign"],1,"The heading tells you whether staff counted individual butterflies or different kinds. Two texts that copy the sign can repeat the same mistake."],
["B3","An app asks for a classmate’s home address. What should you do?",["Fill in the box the app has marked","Enter it if no teacher is nearby","Leave it blank and ask a trusted adult"],2,"An address can tell people where someone lives. Keep it private."]
],
7:[
["A1","A model has learned from leaf photos. It names a new leaf. What is that name?",["A label someone typed in by hand","The model’s prediction for this leaf","An example used to train the model"],1,"The training photos are examples. The name is the model’s guess about a new photo."],
["A2","You want to investigate heat at school. Which request helps you start?",["Write a report on the hottest places here","Suggest questions I can test here","Estimate the temperature in each room"],1,"A question you can test gives you a reason to collect real readings."],
["A3","An AI tool suggests edits to a message. How would you choose which to keep?",["Use all the edits to save time","Keep my first draft without checking","Pick edits that make my point clearer"],2,"Compare each change with what you meant to say."],
["B1","You’re stuck on a problem. What would a useful hint do?",["Show the complete solution","Give a clue about the next step","List answers to learn for next time"],1,"A hint leaves you some thinking to do yourself."],
["B2","Several sites repeat a story about a park. What would help you check it?",["Find the first and a separate report","Count how many sites use the same story","Ask a chatbot how certain it is"],0,"Many posts can repeat one error. Look for someone who checked separately."],
["B3","You want to use a friend’s photo in an image tool. What comes first?",["Send the photo in a private message","Ask them and check rules","Take their name off first"],1,"A face can identify someone even without a name. Check permission for this use."]
],
8:[
["A1","Two tools give different bus times. Both sound sure. What would you do?",["Use both times as confirmed departures","Check both times against the bus timetable","Use the time with the longer explanation"],1,"Check the route and date on the current timetable."],
["A2","A tool drafts a report from your notes. What comes before you use the results?",["Compare it with my notes","Send it to my readers","Use the summary as my source"],0,"A draft can turn a gap in the notes into a statement that looks like a fact."],
["A3","You’re making a guide for new families. What would you do first?",["Pick a tool to draw the map","Find out what families need","Sketch a cover for the guide"],1,"Ask visitors about their journey before choosing the format."],
["B1","Your goal is to add prices in your head. Where do you start?",["Try adding the prices myself","Get a tool to add the prices","Copy a classmate’s calculation"],0,"Doing the calculation first keeps the practice yours."],
["B2","An AI post describes everyone in a community as if they all think alike. What would help?",["Find the same post on more sites","Hear from different people there","Make the account sound more exciting"],1,"A wider range of voices can reveal what the post left out."],
["B3","A tool assigns students to classes. Which plan helps protect students?",["Measure how quickly places are filled","Send out lists with no reasons given","Check who loses out and let staff act"],2,"A fast system can still give some students two lessons at once."]
],
9:[
["A1","What gives you the strongest evidence that a school bot works reliably?",["One detailed answer to a difficult question","Repeated tests on varied questions","A guarantee from the company that made it"],1,"Tests should include both everyday questions and unusual ones."],
["A2","How could you compare two ways of writing a newsletter fairly?",["Use the same criteria to assess both","Draft a conclusion before the trial","Leave out the time spent on checks"],0,"Give both teams the same task and count the work needed to finish it."],
["A3","A poster shows everyone from one community doing the same job. What would you do?",["Publish the design and count reactions","Ask those shown, revise and retest","Hide the instructions used"],1,"Check what people actually do and how viewers understand their roles."],
["B1","A student feels unable to start writing without AI. What could help them practise starting?",["Try a rough opening on their own","Read more AI openings","Go straight to writing without a plan"],0,"A short first attempt shows where the writer needs support."],
["B2","A video is spreading quickly. Which evidence best helps you check what happened?",["The clip looks like a real recording","Many viewers have shared the clip","The full video and a separate account"],2,"The full recording can reveal missing words. Another witness can help check the event."],
["B3","A tool saves time but rejects qualified people from one group. What next?",["Use the tool for all future decisions","Review rejections and test alternatives","Report results only for larger groups"],1,"Check the errors by group and give people a chance to challenge them."]
],
10:[
["A1","A supplier promises perfect captions. How would you check?",["Try tricky clips and check outside tests","Use the examples printed on the package","Try it live at the next school event"],0,"Check the conditions behind the score against conditions at your events."],
["A2","Which choice best supports a decision about using AI for a notice?",["Compare the release dates of the tools","Weigh effort, accuracy and impact","Review a sample from the AI method alone"],1,"The strongest comparison includes a simpler way to do the same job."],
["A3","When should a team test a new visitor guide with the people who will use it?",["After distributing the guide to everyone","Skip user trials for an AI draft","Before sharing it more widely"],2,"A trial can expose barriers while there is still time to make changes."],
["B1","A student says, “I want to learn to defend my own choices.” Why might they build the argument without AI?",["They need more practice using the tool","They want to practise making a case","They are unwilling to learn a new method"],1,"A student may want to practise choosing evidence they can defend."],
["B2","Two careful studies disagree. What should you report?",["Both results, their limits and open questions","The finding with the most direct headline","A conclusion that neither study is useful"],0,"Check who was tested, when and how before comparing conclusions."],
["B3","A tool allocates places on a trip. Which protection matters if someone loses a place by mistake?",["A published list that cannot be challenged","A result without reasons","Fair checks and a timely human review"],2,"An appeal needs to reach someone who can act before departure."]
]};
const CHALLENGE = Object.fromEntries(Object.entries(ACTIVITIES).map(([id,a])=>[id,a]));
// Snapshots saved before edition 2 must quote the choices the student actually saw.
// This is static curriculum copy. No student responses are stored here.
const ORIGINAL_CHECK_INS = {
 6: [
  ["A1", "Which tool most likely learned from examples?", ["A timer that rings after five minutes", "A tool that writes a new story from a few words", "A calculator that adds two prices"], 1, "A writing tool learns patterns from stories. A timer follows a fixed rule."],
  ["A2", "You want help explaining plants to a younger child. What would make your request clearer?", ["Say who will read it and what they need to learn", "Add more words about other topics", "Ask for a perfect answer"], 0, "Naming the reader and the task helps the tool choose useful words."],
  ["A3", "An AI tool suggests ten designs for a sign. What could you do with the ideas?", ["Copy the first sign", "Choose a useful part and build on my own idea", "Put all ten designs on the sign"], 1, "Choose a detail that helps people read your sign. Try it and make changes."],
  ["B1", "You need to practise adding prices. Where would you start?", ["Let the tool do the sums", "Try a sum before asking for a hint", "Read the tool’s answers"], 1, "Trying first helps you find the step you need help with."],
  ["B2", "A tool sounds sure about a park fact. It never says where the fact came from. What would you do?", ["Believe it because it sounds sure", "Check a park record or a reliable book", "Share it with the class straight away"], 1, "A separate record can help you check the fact before you share it."],
  ["B3", "An app asks for a classmate’s home address. What should you do?", ["Type it because the app asked", "Type it if the teacher is busy", "Leave it blank and ask a trusted adult"], 2, "An address can tell people where someone lives. Keep it private."]
 ],
 7: [
  ["A1", "A model has learned from leaf photos. It names a new leaf. What is that name?", ["A decision made by a person", "The model’s answer", "A picture the model learned from"], 1, "The training photos are examples. The name is the model’s guess about a new photo."],
  ["A2", "You want to investigate heat at school. Which request helps you start?", ["Write my report", "Suggest questions and ways to check them", "Make up some temperatures that sound right"], 1, "A question you can test gives you a reason to collect real readings."],
  ["A3", "An AI tool suggests edits to a message. How would you choose which to keep?", ["Accept every edit", "Reject every edit without reading it", "Keep changes that make my meaning clearer"], 2, "Compare each change with what you meant to say."],
  ["B1", "You’re stuck on a problem. What would a useful hint do?", ["Solve the problem for you", "Help you work out the next step", "Give you answers to remember"], 1, "A hint leaves you some thinking to do yourself."],
  ["B2", "Several sites repeat a story about a park. What would help you check it?", ["The first report and a separate account", "More copies of the story", "A chatbot that sounds sure"], 0, "Many posts can repeat one error. Look for someone who checked separately."],
  ["B3", "You want to use a friend’s photo in an image tool. What comes first?", ["Upload it to a private chat", "Ask your friend and check the school’s rules", "Remove their name"], 1, "A face can identify someone even without a name. Check permission for this use."]
 ],
 8: [
  ["A1", "Two tools give different bus times. Both sound sure. What can you conclude?", ["Both times must be right", "I need to check both against the timetable", "The longer answer is more likely to be right"], 1, "Check the route and date on the current timetable."],
  ["A2", "A tool drafts a report from your notes. What comes before you use the results?", ["Check the draft against the original records", "Publish the draft as it is", "Skip the records and use the summary"], 0, "A draft can turn a gap in the notes into a statement that looks like a fact."],
  ["A3", "You’re making a guide for new families. What would you do first?", ["Choose an AI tool", "Ask families what they need to find", "Design the cover"], 1, "Ask visitors about their journey before choosing the format."],
  ["B1", "Your goal is to add prices in your head. Where do you start?", ["Try the sum in my head", "Ask a tool for every total", "Copy a friend’s sum"], 0, "Doing the calculation first keeps the practice yours."],
  ["B2", "An AI post describes everyone in a community as if they all think alike. What would help?", ["Show more copies of the post", "Listen to different people from that community", "Make the writing more dramatic"], 1, "A wider range of voices can reveal what the post left out."],
  ["B3", "A tool assigns students to classes. Which plan helps protect students?", ["Measure only how fast it works", "Give each student a list without reasons", "Check who loses out and let a person fix errors"], 2, "A fast system can still give some students two lessons at once."]
 ],
 9: [
  ["A1", "What gives you the strongest evidence that a school bot works reliably?", ["One impressive answer", "Repeated tests on different questions students ask", "The supplier’s promise"], 1, "Tests should include both everyday questions and unusual ones."],
  ["A2", "How could you compare two ways of writing a newsletter fairly?", ["Judge both by the same standards", "Ask AI to write the conclusion before testing", "Leave out time spent checking"], 0, "Give both teams the same task and count the work needed to finish it."],
  ["A3", "A poster shows everyone from one community doing the same job. What would you do?", ["Publish the first version", "Ask the people shown, revise the image and test it", "Hide the instructions that made the image"], 1, "Check what people actually do and how viewers understand their roles."],
  ["B1", "A student feels unable to start writing without AI. What could help them practise starting?", ["Write a rough first draft independently", "Collect more AI drafts", "Skip planning the piece"], 0, "A short first attempt shows where the writer needs support."],
  ["B2", "A video is spreading quickly. Which evidence best helps you check what happened?", ["It looks real", "It has many views", "The full recording and a separate account"], 2, "The full recording can reveal missing words. Another witness can help check the event."],
  ["B3", "A tool saves time but rejects qualified people from one group. What next?", ["Use it for every decision", "Find who lost out and test safer options", "Leave smaller groups out of the results"], 1, "Check the errors by group and give people a chance to challenge them."]
 ],
 10: [
  ["A1", "A supplier promises perfect captions. How would you check?", ["Look for independent tests and try difficult recordings", "Trust the description on the package", "Use it at every event straight away"], 0, "Check the conditions behind the score against conditions at your events."],
  ["A2", "Which choice best supports a decision about using AI for a notice?", ["Choose the newest tool", "Compare quality, effort and effects on readers", "Test only the AI method"], 1, "The strongest comparison includes a simpler way to do the same job."],
  ["A3", "When should a team test a new visitor guide with the people who will use it?", ["Only after everyone receives it", "Skip testing if AI helped make it", "Before deciding to use it widely"], 2, "A trial can expose barriers while there is still time to make changes."],
  ["B1", "A student chooses to build an argument without AI. What might this show?", ["They lack technical skill", "They have a good reason to do the thinking themselves", "They refuse to learn"], 1, "A student may want to practise choosing evidence they can defend."],
  ["B2", "Two careful studies disagree. What should you report?", ["What each found, its limits and what remains unclear", "The simplest headline", "That all the evidence is useless"], 0, "Check who was tested, when and how before comparing conclusions."],
  ["B3", "A tool allocates places on a trip. Which protection matters if someone loses a place by mistake?", ["No way to challenge the decision", "Results without an explanation", "Fair tests and a person who can correct errors in time"], 2, "An appeal needs to reach someone who can act before departure."]
 ],
 11: [
  ["A1", "A help desk handles routine cases well but misses requests for access support. What follows?", ["The routine score covers all users", "Only the access cases matter", "Expand the tests and investigate the failures"], 2, "Check the full range of requests the school expects to receive."],
  ["A2", "A research tool invents a reference. The next step still uses it. Which change would help most?", ["Verify the source separately and pause if it is missing", "Add more automatic steps", "Stop recording how the reference was used"], 0, "A source check can stop an error spreading to more paragraphs."],
  ["A3", "A welcome assistant looks good but a visitor cannot use it. What matters most?", ["Launching it sooner", "Revising it with the visitor and testing the change", "Adding more animation"], 1, "Ask the visitor to try the same task again to check whether the barrier is gone."],
  ["B1", "A student submits a polished essay but cannot explain its claims. What is missing?", ["Better formatting", "An understanding of how the evidence supports the argument", "Longer instructions for the tool"], 1, "Ask the writer to defend a choice or respond to a new objection."],
  ["B2", "Three articles repeat one claim. None describe new research. How many extra independent checks can you confirm?", ["None so far", "Three, one for each site", "One for every mention"], 0, "Count separate investigations. Several reports can use the same data."],
  ["B3", "A service scores well overall but repeatedly fails one group. What should the team do?", ["Leave the group out of the report", "Compare errors across groups and offer a way to challenge decisions", "Share fewer details about the results"], 1, "A high average can hide a recurring loss of access."]
 ],
 12: [
  ["A1", "An AI agent completes one scripted booking. What have you established?", ["It can handle bookings without supervision", "It completed this task under these conditions", "It understands what travellers intend"], 1, "Test exceptions and failed actions before expanding its permissions."],
  ["A2", "An agent sends an unchecked public notice. Which change would address the problem?", ["Send more notices automatically", "Verify the source and require a named person to approve release", "Delete the record of who acted"], 1, "A source check and an approval step cover different risks."],
  ["A3", "Your prototype looks finished. Nobody has tested whether it helps users. What next?", ["Present it as a proven success", "Test agreed goals with users, get feedback and revise", "Add more AI features"], 1, "Compare what users can do before and after the change."],
  ["B1", "An employer wants to automate as much work as possible. Which response shows sound judgement?", ["Hand every task to a tool", "Explain where help fits, what else could work and who remains responsible", "Avoid learning how the tool works"], 1, "The right limit depends on the task and your duty to the people affected."],
  ["B2", "Two credible studies reach different conclusions. What should your review do?", ["Leave out the result that challenges your view", "Compare methods, explain possible differences and state what remains uncertain", "Discard all the evidence"], 1, "Different tests, groups or time periods can lead to different findings."],
  ["B3", "A serious error in an automated decision affects people’s access to funding. How should you respond?", ["Pause the harmful action, keep a record, inform people and offer a way to correct errors", "Keep the problem quiet", "Restart without testing"], 0, "People need a route to a corrected decision alongside the technical repair."]
 ]
};
