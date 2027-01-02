// Each division uses the same five decision IDs and scoring per module.
window.EDUCATOR_V4 = {
  "version": "4.2",
  "courses": [
    {
      "id": "capacity",
      "title": "AI Capacity",
      "subtitle": "Explore what AI can do for teachers and students, while checking its limits and keeping learning at the centre.",
      "minutes": 60,
      "modules": [
        {
          "id": "c1",
          "title": "Understand the Capacity: What AI Can—and Cannot—Do",
          "focus": "Understand what AI can help with, how to check its answers, and when not to use it.",
          "question": "When is an AI answer reliable enough to use in a lesson?",
          "minutes": 15,
          "ideas": [
            [
              "Read the number with its label",
              "A seed can sprout and still grow slowly. Count the seeds that sprout and you answer one question. Measure their height and you answer another. Ask which result the class needs."
            ],
            [
              "Trace a claim",
              "A language model predicts likely words. It can invent a convincing title for a paper that does not exist. Open the original. Look for the table, its units and the group the researchers studied."
            ],
            [
              "Keep the question open",
              "If the class has figures for height alone, teach from those. Ask what students would need to count to check the other claim. A missing record leaves a question open."
            ]
          ],
          "alignment": "Authenticity 3.4; Agency 2.3",
          "glossary": [
            [
              "AI output",
              "Text, an image or another result made by an AI tool."
            ],
            [
              "Check a claim",
              "Find trustworthy evidence you can open and compare with the claim."
            ],
            [
              "Source",
              "The original place a claim or idea comes from."
            ]
          ],
          "headline": "What grew twice as much?",
          "predictions": [
            "Will a confident caption prove which plant grew fastest?",
            "Will a second chatbot confirm a quote in a history essay?"
          ],
          "reflection": "Trace the claim to its first source. What detail could change your conclusion?",
          "openings": [
            "A class plants beans. An AI caption says twice as many seeds sprouted, but the chart measures height. What would you ask the children to count?",
            "A biology class gets an AI summary claiming germination doubled. The cited study measures stem length. What could the data actually support?"
          ],
          "applications": [
            "Your class is mapping where the playground floods. Order the steps for checking a draft explanation.",
            "Your geography class is comparing historic flood maps. Order the steps for checking an AI summary of local flooding."
          ],
          "practiceKey": "p0",
          "tasks": {
            "learn": {
              "kind": "single",
              "prompt": "A colleague offers to generate tomorrow’s science explanation. How would you use the draft?",
              "options": [
                [
                  "Accept the explanation if a second model gives the same account.",
                  0,
                  "Two similar answers are not independent proof that a claim is true."
                ],
                [
                  "Use the draft and check facts when a learner raises a concern.",
                  0,
                  "Checking after students challenge a claim may be too late, especially if the claim affects learning."
                ],
                [
                  "Check the key claims in the draft against sources you can inspect.",
                  1,
                  "A second answer can repeat the same error. Trace the claim to a record you can inspect."
                ]
              ],
              "takeaway": "A second answer can repeat the same error. Trace the claim to a record you can inspect."
            },
            "look": {
              "kind": "single",
              "heading": "A clip without a source",
              "story": "A short clip appears to show a local official announcing that the school garden will close. A chatbot supplies a plausible date and a link that leads nowhere.",
              "prompt": "What should you do before using this as evidence?",
              "options": [
                [
                  "Ask the chatbot again and compare dates.",
                  0,
                  "Repeated wording can come from the same guess. Agreement is weak evidence here."
                ],
                [
                  "Check the original clip against a separate report.",
                  1,
                  "The source, date and surrounding words help you test what actually happened."
                ],
                [
                  "Check the face for unusual movement and take a class vote.",
                  0,
                  "Even genuine footage can be edited or shared with a misleading caption."
                ]
              ],
              "takeaway": "A model predicts likely text and can invent a citation. Some tools also search or read files. Open the source yourself. If the claim is unresolved, say so and avoid circulating the clip."
            },
            "p0": {
              "kind": "multi",
              "prompt": "Move from the garden to a flood map. Which checks would you make before sharing AI estimates of local flood risk?",
              "options": [
                [
                  "Accept flood figures when a second AI chat agrees.",
                  0,
                  "Two models may repeat the same mistake or source."
                ],
                [
                  "Ask the tool to label which numbers it has verified.",
                  0,
                  "An AI label is not independent verification."
                ],
                [
                  "Compare key figures with current local records.",
                  1,
                  "Local risks and dates need independent checking."
                ],
                [
                  "Keep learners’ home addresses out of the tool.",
                  1,
                  "Privacy boundaries still apply to teacher planning."
                ]
              ],
              "takeaway": "Check the figures against local records. A map of public streets is enough for this task."
            },
            "apply": {
              "kind": "order",
              "steps": [
                "Decide which flood question the class will investigate.",
                "Use public records to draft a possible answer.",
                "Check the draft against the original figures and another account.",
                "Correct the draft and leave an open question for students."
              ],
              "takeaway": "Set the question first. Then draft from public material, check each claim and decide what belongs in the lesson.",
              "start": [
                2,
                3,
                0,
                1
              ],
              "hint": "Which source will you check once a draft exists?"
            },
            "followup": {
              "kind": "single",
              "prompt": "One council page lists 12 floods and another lists five. Both seem reliable. What should you do before using either figure?",
              "options": [
                [
                  "Use the latest figure and acknowledge the earlier one in a note.",
                  0,
                  "The sources may measure different things; date alone does not settle the difference."
                ],
                [
                  "Compare dates, measures and methods to explain which figure fits.",
                  1,
                  "Check what each office counted. Two accurate totals can describe different things."
                ],
                [
                  "Combine both figures into a single estimate with a model.",
                  0,
                  "A combined number without a valid method can hide the problem."
                ]
              ],
              "takeaway": "Check what each office counted. Two accurate totals can describe different things."
            }
          }
        },
        {
          "id": "c2",
          "title": "Personalisation for All: Removing Barriers, Maintaining Challenge",
          "focus": "Use AI and inclusive teaching to make learning accessible without lowering the challenge.",
          "question": "How can we make it easier to show a difficult idea?",
          "minutes": 15,
          "ideas": [
            [
              "Name the science",
              "The goal is to explain how a change in one population affects another. A long paragraph in English is one way to show that link. Decide what counts as a good explanation in any format."
            ],
            [
              "Find the barrier",
              "Ask the learner to point, speak or draw. Universal Design for Learning (UDL) means planning these routes in advance. Check that each still requires the learner to choose evidence."
            ],
            [
              "Leave space to think",
              "A word bank can help a learner say “predator”. A completed sentence about falling frog numbers may give away the very link you hoped to hear. Try the support on a second food web."
            ]
          ],
          "alignment": "Personalisation 1.1, 1.4, 1.6; Agency 2.2; MTSS Tier 1",
          "glossary": [
            [
              "UDL",
              "Universal Design for Learning: plan different ways to access and show learning."
            ],
            [
              "MTSS",
              "Multi-Tiered System of Supports: plan, check and adjust teaching and extra help using evidence."
            ],
            [
              "Scaffold",
              "A temporary support such as a hint, picture or word bank that leaves the thinking with the student."
            ]
          ],
          "headline": "Where did the frogs go?",
          "predictions": [
            "Would labelled pictures help a child explain a life cycle?",
            "Does a worked example give away which equation to choose?"
          ],
          "reflection": "Which support would you keep if the student had to make one more decision alone?",
          "openings": [
            "A child points from a frog to an insect and explains the link in Mandarin. The English worksheet is blank. What could the child show with pictures?",
            "A multilingual learner explains a food web accurately to a peer but leaves a written English response blank. What do you still need to know?"
          ],
          "applications": [
            "Plan a picture activity about what frogs eat. Put the support decisions in order.",
            "Plan a biology task about a change in the food web. Put the support decisions in order."
          ],
          "practiceKey": "p0",
          "tasks": {
            "learn": {
              "kind": "single",
              "prompt": "Which plan lets everyone work towards the same science goal?",
              "options": [
                [
                  "Vary access and response formats while keeping the goal.",
                  1,
                  "Offer another route to the same goal. Extra time may help with pace but leave the language barrier in place."
                ],
                [
                  "Set a common response format and allow more time as needed.",
                  0,
                  "Extra time can help, but it does not remove all language or access barriers."
                ],
                [
                  "Reduce the science demand when the format is a barrier.",
                  0,
                  "Reducing the learning goal may hide a barrier that could be removed instead."
                ]
              ],
              "takeaway": "Offer another route to the same goal. Extra time may help with pace but leave the language barrier in place."
            },
            "look": {
              "kind": "single",
              "heading": "Two versions of the same task",
              "story": "You ask AI to adapt a food web activity. Version A labels each organism in two languages. Version B also draws every arrow and explains the effects of losing one species.",
              "prompt": "Students must reason about the effects. Which version gives useful access?",
              "options": [
                [
                  "Use B with everyone and assess how accurately they copy the arrows.",
                  0,
                  "Copying hides the decisions you want to observe."
                ],
                [
                  "Give A only to fluent English speakers and B to everyone else.",
                  0,
                  "Language fluency alone tells you little about a learner’s scientific reasoning."
                ],
                [
                  "Offer A to all. Ask them to show links and predict one change.",
                  1,
                  "The labels open access while learners still explain the cause and effect."
                ]
              ],
              "takeaway": "Try the adaptation yourself. If you can finish without making the target decision, remove that clue. Keep needed language and access supports."
            },
            "p0": {
              "kind": "classify",
              "prompt": "The class must choose evidence and explain a change. Which supports leave both jobs to the learner?",
              "categories": [
                "Learner still reasons",
                "Tool does the reasoning"
              ],
              "items": [
                [
                  "Write the learner’s conclusion from the evidence.",
                  1,
                  "The tool has performed the target reasoning."
                ],
                [
                  "Turn a learner’s own spoken explanation into text.",
                  0,
                  "The communication route changes, not the reasoning."
                ],
                [
                  "Offer a glossary and examples from a different food web.",
                  0,
                  "The learner still constructs a response."
                ],
                [
                  "Select the evidence and claim for the learner.",
                  1,
                  "Core intellectual decisions are no longer the student's."
                ]
              ],
              "takeaway": "Ask who selected the evidence and who made the link. Those are the two jobs being assessed."
            },
            "apply": {
              "kind": "order",
              "steps": [
                "Name the link students must explain.",
                "Check which part of the task makes that link hard to show.",
                "Offer the class different ways to show the same link.",
                "Review the explanations and decide who needs extra teaching."
              ],
              "takeaway": "Decide what counts as understanding before you choose a support. Check afterwards whether it helped.",
              "start": [
                3,
                0,
                1,
                2
              ],
              "hint": "Plan support around a barrier you have identified."
            },
            "followup": {
              "kind": "single",
              "prompt": "After several lessons, three students can name each animal but still cannot explain the link. What would you try next?",
              "options": [
                [
                  "Replace the unit objective with an easier one for all three learners.",
                  0,
                  "A lower target is not automatically the right response to continued difficulty."
                ],
                [
                  "Group everyone below the score threshold together for the unit.",
                  0,
                  "Support should respond to the specific skill and context, not one label."
                ],
                [
                  "Teach the skill again and review progress as a team.",
                  1,
                  "Teach that particular link in a small group, then check it again on a different diagram."
                ]
              ],
              "takeaway": "Teach that particular link in a small group, then check it again on a different diagram."
            }
          }
        },
        {
          "id": "c3",
          "title": "Creativity and Authenticity: Designing Beyond the Prompt",
          "focus": "Plan meaningful learning in which AI supports new ideas, research and original work.",
          "question": "Is AI helping students create and investigate, or just making the final product look better?",
          "minutes": 15,
          "ideas": [
            [
              "Start with a decision",
              "The canteen can change one thing next week. Ask students to find out what is thrown away at lunch and who would have to do something differently."
            ],
            [
              "Invite disagreement",
              "A tool can suggest reasons a plan might fail. The person washing the cups can tell the class how many fit in a tray. Decide which ideas need checking on site."
            ],
            [
              "Test a change",
              "Count the same items over comparable lunch periods. Ask who gained time and who took on extra work. Let students explain what they would change after the trial."
            ]
          ],
          "alignment": "Authenticity 3.1, 3.4, 3.7; Creativity 4.1-4.3; Taking Action 5.2",
          "glossary": [
            [
              "Authentic audience",
              "Real people who may use, respond to or benefit from student work."
            ],
            [
              "Inquiry",
              "Investigating a question by finding and checking evidence."
            ],
            [
              "Prototype",
              "An early version that students test and improve."
            ]
          ],
          "headline": "The campaign that missed lunch",
          "predictions": [
            "Could a poster about play spaces pass without observing play?",
            "Could an essay pass without weighing the class sources?"
          ],
          "reflection": "What trace of a real decision would you add to the success criteria?",
          "openings": [
            "Children present a colourful poster about using fewer cups. The lunch staff ask where the used cups will go. Nobody has watched the queue yet.",
            "Students pitch a waste reduction plan with polished AI slides. The canteen manager asks whether returns will block the lunch queue. Nobody has measured waiting times."
          ],
          "applications": [
            "Plan a class trial for returning cups after lunch. What must the children find out first?",
            "Plan a canteen trial to reduce cup waste. Order the steps from agreeing on the problem to measuring the change."
          ],
          "practiceKey": "p1",
          "tasks": {
            "learn": {
              "kind": "single",
              "prompt": "Which feature gives the students a reason to investigate?",
              "options": [
                [
                  "Create a professional product for an audience simulated by AI.",
                  0,
                  "It may look authentic, but students need a meaningful question and evidence of contribution."
                ],
                [
                  "Use evidence to make a decision for a real audience.",
                  1,
                  "A real decision gives the audience a reason to question the evidence."
                ],
                [
                  "Choose a generated product to put on display for the school.",
                  0,
                  "Choice of presentation is weaker than original investigation and creation."
                ]
              ],
              "takeaway": "A real decision gives the audience a reason to question the evidence."
            },
            "look": {
              "kind": "single",
              "heading": "Could the instructions alone earn a pass?",
              "story": "A chatbot produces a polished waste reduction plan using only your task sheet. It meets every criterion without observing a single lunch.",
              "prompt": "Which change would reveal how students use evidence?",
              "options": [
                [
                  "Show how the lunch count changed one design decision.",
                  1,
                  "A sketch or brief explanation can link a real observation to a revision."
                ],
                [
                  "Require a longer report with a more detailed introduction.",
                  0,
                  "More words still leave the team’s decision hidden."
                ],
                [
                  "Add a declaration that every sentence is original.",
                  0,
                  "Disclosure helps with honesty but shows little about design reasoning."
                ]
              ],
              "takeaway": "Test a fictional task with only the instructions. Compare the draft with the criteria. Reward decisions grounded in local evidence and offer a shared data set for learners who missed the visit."
            },
            "p1": {
              "kind": "classify",
              "prompt": "Students are designing a message about the trial. Where does a tool add possibilities, and where does it make the design decision?",
              "categories": [
                "Expands the choices",
                "Makes the creative decision"
              ],
              "items": [
                [
                  "Choose the idea, audience and message for the class.",
                  1,
                  "Core creative choices are outsourced."
                ],
                [
                  "Produce the final artwork and leave the font to students.",
                  1,
                  "A superficial edit does not evidence original thinking."
                ],
                [
                  "Offer objections for students to test against their design.",
                  0,
                  "Learners evaluate and create the final response."
                ],
                [
                  "Suggest accessible formats for the students’ own message.",
                  0,
                  "The audience can access the student's idea more effectively."
                ]
              ],
              "takeaway": "A new format can widen access. The message and why it matters still belong to its authors."
            },
            "apply": {
              "kind": "order",
              "steps": [
                "Agree with the canteen on one question about cup waste.",
                "Observe lunch and ask staff and students about the queue.",
                "Use those observations to design a trial and invite criticism of the plan.",
                "Run the trial and compare the results with the first count."
              ],
              "takeaway": "Start with the people affected. Use what you learn from them to design a trial they can actually run.",
              "start": [
                1,
                2,
                3,
                0
              ],
              "hint": "A trial needs a design informed by the people who will use it."
            },
            "followup": {
              "kind": "single",
              "prompt": "Staff say the new return point blocks the queue. What should the students do with that feedback?",
              "options": [
                [
                  "Use AI to adapt the proposal to the comments and submit the revision.",
                  0,
                  "Students miss the chance to evaluate feedback and revise their own thinking."
                ],
                [
                  "Ask students to compare comments with local data and test a revised idea.",
                  1,
                  "A blocked queue is evidence about the design. Move the return point and check both waiting time and waste."
                ],
                [
                  "Keep the plan and present the feedback as a record of consultation.",
                  0,
                  "Authentic work grows when student ideas meet real constraints."
                ]
              ],
              "takeaway": "A blocked queue is evidence about the design. Move the return point and check both waiting time and waste."
            }
          }
        },
        {
          "id": "c4",
          "title": "Collaborative Capacity: Better Workflows, Shared Learning",
          "focus": "Use AI to help teams work together while keeping trust and shared decisions.",
          "question": "Which jobs can a tool help with? Who needs to make the decision?",
          "minutes": 15,
          "ideas": [
            [
              "Set a shared question",
              "“Who needs help?” is too broad for this meeting. Try “Which part of explaining a method needs another example?” Each colleague can bring an observation about the same skill."
            ],
            [
              "Use less information",
              "Practise with invented examples. Removing a name may still leave a child recognisable from a rare combination of details. Check the approved setting and how records may be grouped before using real data."
            ],
            [
              "Make disagreement useful",
              "Invite each person to question one suggestion before a decision. Record the teaching change, who will try it and when the team will look at the work again."
            ]
          ],
          "alignment": "Collaboration 6.1, 6.3, 6.4, 6.6; MTSS collaborative problem-solving",
          "glossary": [
            [
              "Workflow",
              "The steps a group follows to complete a task."
            ],
            [
              "Anonymous information",
              "Information that does not identify an individual student."
            ],
            [
              "Shared decision",
              "A choice made through discussion and responsibility, not by one person or tool alone."
            ]
          ],
          "headline": "One spreadsheet, four teachers",
          "predictions": [
            "What might disappear from an automated weekly family note?",
            "Would generated exit tickets reveal the misconception you expected?"
          ],
          "reflection": "Which part would you delegate again, and what would you check first?",
          "openings": [
            "A grade team wants to plan reading groups. One teacher offers to paste the class list and reading notes into a public chatbot. What does the team actually need?",
            "A subject team has ten minutes to plan feedback groups. A colleague offers to upload a spreadsheet of marks and comments. What information could stay private?"
          ],
          "applications": [
            "Plan a shared reading lesson. Put the steps in order to protect children’s information.",
            "Plan a seminar where more learners can contribute. Order the steps to protect student information."
          ],
          "practiceKey": "p0",
          "tasks": {
            "learn": {
              "kind": "single",
              "prompt": "The teachers want to model shared decisions for their students. When a group combines drafts, which approach gives everyone a say?",
              "options": [
                [
                  "Combine sections that each member prepared separately with AI.",
                  0,
                  "Dividing a product does not guarantee shared learning or discussion."
                ],
                [
                  "Discuss disagreements and make the key decisions together.",
                  1,
                  "A merged document can hide disagreement. Ask whose idea changed the group’s decision."
                ],
                [
                  "Have the most experienced user decide after hearing the team.",
                  0,
                  "This may be efficient, but does not give the whole group responsibility."
                ]
              ],
              "takeaway": "A merged document can hide disagreement. Ask whose idea changed the group’s decision."
            },
            "look": {
              "kind": "single",
              "heading": "Where did the time go?",
              "story": "AI saves a team 20 minutes drafting next week’s plan. Correcting its examples takes 15. A teacher notices that the exit question no longer checks the intended skill.",
              "prompt": "What should the team do before repeating this routine?",
              "options": [
                [
                  "Count the 20 minutes saved and share the template.",
                  0,
                  "That overlooks review time and the change to the learning goal."
                ],
                [
                  "Test a new question. Check total time and learning.",
                  1,
                  "This checks both workload and what the team can learn from student responses."
                ],
                [
                  "Let the fastest reviewer approve all future plans for the team.",
                  0,
                  "One reviewer may miss needs that other colleagues noticed."
                ]
              ],
              "takeaway": "Try one small job. Draft a plan from a goal, a family update from fictional facts or two exit questions. Assign a reviewer, check for omissions and count revision time before deciding to reuse it."
            },
            "p0": {
              "kind": "classify",
              "prompt": "For each part of the meeting, decide whether a tool could help prepare materials or the team must make the decision.",
              "categories": [
                "Tool can help draft",
                "Team must decide"
              ],
              "items": [
                [
                  "Draft questions for a quick classroom check.",
                  0,
                  "This is a low-risk drafting task with professional review."
                ],
                [
                  "Suggest two layouts for an invented example.",
                  0,
                  "Formatting and alternatives can help people collaborate."
                ],
                [
                  "Choose which learner will receive intensive support.",
                  1,
                  "Tiering and support decisions require qualified human judgement and contextual evidence."
                ],
                [
                  "Confirm a learner’s goal and the date for review.",
                  1,
                  "People retain responsibility for shared decisions."
                ]
              ],
              "takeaway": "A draft question is open to revision. A support decision affects a learner and needs a responsible colleague."
            },
            "apply": {
              "kind": "order",
              "steps": [
                "Agree on the teaching goal and which information can be used.",
                "Draft options using only the agreed information and approved tools.",
                "Compare the options for language, challenge and classroom fit.",
                "Trial one plan and bring evidence back to the team."
              ],
              "takeaway": "Agree on the limits first. Review a draft together before trying it with learners.",
              "start": [
                2,
                0,
                3,
                1
              ],
              "hint": "Agree what can be shared before preparing options."
            },
            "followup": {
              "kind": "single",
              "prompt": "After the trial, fewer multilingual learners contribute to discussion. What should the team change?",
              "options": [
                [
                  "Give each student an ongoing role based on their English score.",
                  0,
                  "A score is not enough to define how someone should contribute."
                ],
                [
                  "Give confident speakers extra time to complete the discussion.",
                  0,
                  "This may speed work but further limits voice and shared learning."
                ],
                [
                  "Vary how students contribute and check participation.",
                  1,
                  "Invite a sketch, a rehearsed question or a response in a familiar language. Look for contributions that influence the decision."
                ]
              ],
              "takeaway": "Invite a sketch, a rehearsed question or a response in a familiar language. Look for contributions that influence the decision."
            }
          }
        }
      ]
    },
    {
      "id": "judgement",
      "title": "AI Judgement",
      "subtitle": "Protect student thinking. Use evidence, professional responsibility and purposeful action to make better decisions.",
      "minutes": 60,
      "modules": [
        {
          "id": "j1",
          "title": "Agency and Intellectual Ownership: Who Does the Thinking?",
          "focus": "Choose AI uses that keep students in charge of important learning decisions.",
          "question": "Is the student still doing the thinking the task is meant to teach?",
          "minutes": 15,
          "ideas": [
            [
              "Locate the judgement",
              "If the goal is to weigh historical sources, choosing which account to trust is part of the learning. A student may write every word and still miss that decision."
            ],
            [
              "Offer a smaller hint",
              "Ask who wrote each account and what they could see. Give a glossary if the language is difficult. Leave the learner to decide which details change the argument."
            ],
            [
              "Test ownership",
              "Change one fact. Suppose the diarist arrived a week later. Would the learner still trust that account? Give time to think, then invite a sketch or a spoken explanation."
            ]
          ],
          "alignment": "Agency 2.1-2.3, 2.6, 2.9; Personalisation 1.3",
          "glossary": [
            [
              "Agency",
              "Having a meaningful say in learning and taking ownership of choices."
            ],
            [
              "Scaffold",
              "A temporary hint, example or support that helps students do their own thinking."
            ],
            [
              "Independent work",
              "What a student can explain or do without a tool completing it for them."
            ]
          ],
          "headline": "Whose argument is it?",
          "predictions": [
            "Will a child retell a new story after practising with suggested endings?",
            "Will a learner judge a new source once the guiding hints stop?"
          ],
          "reflection": "What fresh task would test that prediction while preserving access?",
          "openings": [
            "Children compare two accounts of a railway opening. An AI summary says the diary is more reliable. A child repeats this but cannot say why.",
            "A student rewrites every sentence of a generated history essay. Asked why the diary matters more than the newspaper, they say, “I didn’t choose the diary.”"
          ],
          "applications": [
            "Children build a bridge from paper. They must decide what makes a bridge work well. Where could a teacher use AI to help?",
            "A design class is testing a bridge prototype. The goal is to decide how to judge a design. Where could AI help?"
          ],
          "practiceKey": "p0",
          "tasks": {
            "learn": {
              "kind": "single",
              "prompt": "The class is learning to weigh historical sources. When does a tool do that job for the learner?",
              "options": [
                [
                  "The tool weighs the sources the learner was asked to assess.",
                  1,
                  "A reader can acknowledge using a tool and still miss the chance to judge a source."
                ],
                [
                  "The writer uses generated wording without crediting the tool.",
                  0,
                  "Attribution matters, but a fully attributed AI answer can still replace learning."
                ],
                [
                  "The tool offers a hint about where to look next.",
                  0,
                  "Hints can preserve thinking when students still make the key decisions."
                ]
              ],
              "takeaway": "A reader can acknowledge using a tool and still miss the chance to judge a source."
            },
            "look": {
              "kind": "single",
              "heading": "After the help stops",
              "story": "In a high school maths study, students practised with a general AI chat tool, a tutor designed to offer hints, or no AI. Which AI group, if either, do you expect to outperform the group without AI on a later test without these tools?",
              "prompt": "What evidence would best test lasting understanding in your class?",
              "options": [
                [
                  "Compare the number of practice problems completed with help.",
                  0,
                  "Completion during practice measures performance with that support."
                ],
                [
                  "Ask who felt most confident after seeing a solution.",
                  0,
                  "Confidence can rise before learners can choose a method independently."
                ],
                [
                  "Give a fresh task later. Ask for a method without AI hints.",
                  1,
                  "A fresh task reveals which steps learners can now choose for themselves."
                ]
              ],
              "takeaway": "In this study, both AI groups did better in practice. Without AI, the general chat group scored lower than the comparison group. The hint group showed no clear advantage over that group. Test transfer in your subject and retain access supports."
            },
            "p0": {
              "kind": "classify",
              "prompt": "Who makes the final judgement in each example?",
              "categories": [
                "Learner decides",
                "Tool decides"
              ],
              "items": [
                [
                  "A tool selects the claim and evidence. The student edits the grammar.",
                  1,
                  "The target work has already been done."
                ],
                [
                  "A student makes a claim and tests objections suggested by a tool.",
                  0,
                  "The student constructs the argument and evaluates challenge."
                ],
                [
                  "A tool decides the position. The student signs the final version.",
                  1,
                  "Student voice and judgement are absent."
                ],
                [
                  "The student explains a revision after comparing two critiques.",
                  0,
                  "Metacognition is visible."
                ]
              ],
              "takeaway": "Ownership shows when a learner can explain a choice and defend a change of mind."
            },
            "apply": {
              "kind": "single",
              "options": [
                [
                  "Let students set criteria, test ideas and invite critique from a tool.",
                  1,
                  "A tool can challenge a design after students decide what it needs to do."
                ],
                [
                  "Students use AI throughout and explain the result in an oral defence.",
                  0,
                  "An explanation matters, but it may not show that students can make the design decisions themselves."
                ],
                [
                  "Students compare proposed designs and justify their choice of one.",
                  0,
                  "Comparison helps, but students must also set criteria, test and improve their own work."
                ]
              ],
              "takeaway": "A tool can challenge a design after students decide what it needs to do."
            },
            "followup": {
              "kind": "single",
              "prompt": "The prototypes work, but a tool supplied most of the design criteria. What would reveal what the students decided?",
              "options": [
                [
                  "Assess how clearly students explain the strengths of the final product.",
                  0,
                  "Fluency alone may not show who chose the design criteria."
                ],
                [
                  "Ask students to rank the suggested designs against the supplied criteria.",
                  0,
                  "This further limits student control of the design process."
                ],
                [
                  "Have learners justify each criterion and test one they devised themselves.",
                  1,
                  "Ask students to test a criterion they proposed. A test can reveal why they kept or rejected advice."
                ]
              ],
              "takeaway": "Ask students to test a criterion they proposed. A test can reveal why they kept or rejected advice."
            }
          }
        },
        {
          "id": "j2",
          "title": "Evidence Before Intervention: MTSS, Inclusion and Belonging",
          "focus": "Use a range of evidence to choose support, without letting AI label students.",
          "question": "What do we need to notice before deciding how to support a learner?",
          "minutes": 15,
          "ideas": [
            [
              "Separate what you saw from what you inferred",
              "Three blank answers tell us where to look. Read the instructions with the learner. Find out whether they could show the same science in a different way."
            ],
            [
              "Check what was available",
              "In a Multi-Tiered System of Supports (MTSS), Tier 1 is what everyone can use. Check who could actually hear, see or understand the instructions during this lesson."
            ],
            [
              "Agree when to look again",
              "Tier 2 adds focused help. Tier 3 offers more individual support. Agree with colleagues how to check the response and hear the learner’s view. A score alone cannot assign a tier."
            ]
          ],
          "alignment": "Personalisation 1.1, 1.5-1.6; Agency 2.3; Collaboration 6.6; MTSS",
          "glossary": [
            [
              "MTSS",
              "Multi-Tiered System of Supports: a cycle of teaching, added support and reviewing progress."
            ],
            [
              "Tier 1 / 2 / 3",
              "Tier 1: strong teaching for all. Tier 2: extra focused support. Tier 3: more intensive individual support."
            ],
            [
              "Belonging",
              "Feeling welcomed, included and connected at school."
            ]
          ],
          "headline": "An empty answer box",
          "predictions": [
            "Would few spoken answers predict limited understanding during play?",
            "Whose contributions would an English discussion transcript miss?"
          ],
          "reflection": "Whose account could change the interpretation? How would you seek it privately?",
          "openings": [
            "A child sorts objects by material correctly but leaves a written task blank. A dashboard suggests extra support. What would you check first?",
            "A student classifies materials correctly in a lab but leaves three written questions blank. A dashboard suggests extra support. What might it have missed?"
          ],
          "applications": [
            "Fewer children finish independent tasks or say they feel included. What could the team do before deciding why?",
            "Advisers see a fall in assignment completion and belonging scores. What could they check before settling on a cause?"
          ],
          "practiceKey": "p0",
          "tasks": {
            "learn": {
              "kind": "single",
              "prompt": "How should the team decide which support to try?",
              "options": [
                [
                  "Compare evidence, review teaching and track progress as support changes.",
                  1,
                  "Compare work, classroom conditions and the learner’s account. Agree what change you will look for."
                ],
                [
                  "Use the next common testing date to decide how to respond to the concern.",
                  0,
                  "Waiting for a formal test can delay helpful instruction; brief classroom checks are useful."
                ],
                [
                  "Start extra support from one score and check for continuing difficulty.",
                  0,
                  "It is useful to respond quickly, but first check context and whether Tier 1 access was adequate."
                ]
              ],
              "takeaway": "Compare work, classroom conditions and the learner’s account. Agree what change you will look for."
            },
            "look": {
              "kind": "single",
              "heading": "A pattern or a label?",
              "story": "A school tool labels a learner disengaged after several short English replies. A diagram shows a detailed explanation. A colleague wants to upload the learner’s support plan for a better prediction.",
              "prompt": "What is a proportionate first step?",
              "options": [
                [
                  "Discuss the diagram privately and compare another sample.",
                  1,
                  "You can test the explanation without sharing a sensitive record."
                ],
                [
                  "Remove the name and upload the complete support plan.",
                  0,
                  "A rare combination of details may identify someone. Removing a name does not give permission."
                ],
                [
                  "Use the label provisionally because the school purchased the tool.",
                  0,
                  "Approval for one use does not cover every record or purpose."
                ]
              ],
              "takeaway": "A pattern in the data can reflect language, access or whose work was counted. Check permitted use, who can see the data and how long it stays. If unsure, stop and ask your school’s data lead."
            },
            "p0": {
              "kind": "classify",
              "prompt": "Which observations can you investigate and which statements claim more than you know?",
              "categories": [
                "Observation to check",
                "Unsupported conclusion"
              ],
              "items": [
                [
                  "A learner speaks less during an unfamiliar reading task.",
                  0,
                  "What changed about the reading task, and how could you check whether it affected participation?"
                ],
                [
                  "A low survey score shows the learner does not care.",
                  1,
                  "A score cannot establish motivation or identity."
                ],
                [
                  "Explanations improve after the class gets a word bank.",
                  0,
                  "Response to support is relevant evidence."
                ],
                [
                  "A tool claims a learner’s writing reveals a fixed personality type.",
                  1,
                  "A writing sample gives you words to discuss. It cannot establish a fixed personality type."
                ]
              ],
              "takeaway": "Describe what happened. A label about a learner’s character goes beyond the observations."
            },
            "apply": {
              "kind": "multi",
              "options": [
                [
                  "Try one change and agree when to check its effects.",
                  1,
                  "A measured trial helps teams learn what works."
                ],
                [
                  "Assign support levels using the dashboard’s risk group.",
                  0,
                  "A dashboard label alone cannot justify a tier assignment."
                ],
                [
                  "Ask learners about the tasks and classroom relationships.",
                  1,
                  "Several explanations may fit the first data point."
                ],
                [
                  "Use the year average to explain each learner’s result.",
                  0,
                  "Group patterns cannot replace individual context."
                ],
                [
                  "Check whether the planned classroom supports were used.",
                  1,
                  "Tier 1 quality must be considered."
                ]
              ],
              "takeaway": "A year group trend can prompt questions. Each learner still deserves a chance to explain their experience."
            },
            "followup": {
              "kind": "single",
              "prompt": "After three weeks, one group is joining in more often. A second group shows little change. What should you check next?",
              "options": [
                [
                  "Move the second group to a higher tier based on its participation scores.",
                  0,
                  "More intensive support requires wider evidence and the right professional process."
                ],
                [
                  "Continue both plans until the next formal assessment is complete.",
                  0,
                  "Waiting may miss the chance to adjust a support that is not helping."
                ],
                [
                  "Check delivery and adapt support using learner evidence.",
                  1,
                  "Before changing the level of support, check what was offered, when and how it worked for this group."
                ]
              ],
              "takeaway": "Before changing the level of support, check what was offered, when and how it worked for this group."
            }
          }
        },
        {
          "id": "j3",
          "title": "Assessment, Feedback and Trust: What Can We Actually Know?",
          "focus": "Gather trustworthy evidence of learning and give feedback students can use.",
          "question": "What evidence shows what students truly understand and can do?",
          "minutes": 15,
          "ideas": [
            [
              "Choose the evidence",
              "If the goal is to interpret a graph, ask what a change of scale would do to the reader’s impression. A correct graph can come from the default settings."
            ],
            [
              "Notice before giving feedback",
              "Look at the scale the learner chose. Ask what they noticed about the first tick. Their explanation may point to a different teaching need from the one you expected."
            ],
            [
              "Change the example",
              "Keep the concept and change the graph. Offer an accessible diagram or a spoken explanation. Can the learner use the same idea when the numbers are different?"
            ]
          ],
          "alignment": "Authenticity 3.4; Agency 2.3; Creativity 4.2; Collaboration 6.4",
          "glossary": [
            [
              "Valid assessment",
              "An assessment that really measures the skill or understanding it is meant to measure."
            ],
            [
              "Feedback",
              "Information that helps students decide what to improve next."
            ],
            [
              "Transfer",
              "Using what you have learned in a different situation."
            ]
          ],
          "headline": "The graph looks right",
          "predictions": [
            "Will neat captions show how a child sorted objects?",
            "Could polished lab reports hide a shared error in units?"
          ],
          "reflection": "What would you look for yourself before asking AI, and how would it change tomorrow’s teaching?",
          "openings": [
            "A child draws a tidy bar chart of favourite fruits. Asked what each square represents, they explain the colours. What would you teach next?",
            "A lab report includes a clear graph. You ask why the scale starts at 40. The student explains how to change the colour. What would you teach next?"
          ],
          "applications": [
            "Plan how to check whether each child can choose a useful scale for a class survey. Put the steps in order.",
            "Plan how to check whether each student can justify the scale of a graph in a lab report. Put the steps in order."
          ],
          "practiceKey": "p1",
          "tasks": {
            "learn": {
              "kind": "single",
              "prompt": "Which assessment helps you judge understanding when students can use AI?",
              "options": [
                [
                  "Judge the finished product using more explicit criteria and teacher expertise.",
                  0,
                  "A rubric helps, but the product alone may still hide who did the thinking."
                ],
                [
                  "Use clear criteria to assess decisions, reasons and independent transfer.",
                  1,
                  "Ask learners to explain a decision and use the idea again. This gives you evidence you can teach from."
                ],
                [
                  "Check authorship using a detection score alongside the final report.",
                  0,
                  "Detection is unreliable and does not directly measure the learning goal."
                ]
              ],
              "takeaway": "Ask learners to explain a decision and use the idea again. This gives you evidence you can teach from."
            },
            "look": {
              "kind": "single",
              "heading": "Feedback before the teacher reads",
              "story": "AI correctly tells a class to label graph axes. In three drafts, students have also spaced unequal time intervals evenly. The automated comments miss this shared pattern.",
              "prompt": "Which response best informs the next lesson?",
              "options": [
                [
                  "Approve the comments because each one is accurate.",
                  0,
                  "Correct comments can still miss a common misconception."
                ],
                [
                  "Ask students to declare whether they used AI to label the axes.",
                  0,
                  "Disclosure alone does not show how they understand the intervals."
                ],
                [
                  "Let students mark or explain spacing on a fresh timeline.",
                  1,
                  "Each route makes the same mathematical decision visible."
                ]
              ],
              "takeaway": "Read a sample before generating feedback. Ask what you might otherwise miss. Tell students which help is allowed, what to disclose and which choices they must explain themselves."
            },
            "p1": {
              "kind": "multi",
              "prompt": "Students have feedback on their reports. Which uses of AI help them decide how to revise?",
              "options": [
                [
                  "Ask learners to justify rejecting advice using a criterion.",
                  1,
                  "Evaluating feedback can strengthen learning."
                ],
                [
                  "Check the advice only if the tool reports low confidence.",
                  0,
                  "Important feedback still needs human review for fit and fairness."
                ],
                [
                  "Start by having a tool rewrite the weakest part for them.",
                  0,
                  "This may reduce opportunities to practise revision."
                ],
                [
                  "Compare a suggestion with the goal before making a change.",
                  1,
                  "Students make the feedback decision."
                ]
              ],
              "takeaway": "Learners can reject feedback. Their reasons show which criteria they understood."
            },
            "apply": {
              "kind": "order",
              "steps": [
                "Decide which part of the investigation each learner must explain.",
                "Identify how AI might help with or hide that particular skill.",
                "Plan how to collect a draft decision, a reason and a fresh example.",
                "Explain the rules before the task, then review the evidence together."
              ],
              "takeaway": "Plan what to look for before choosing the checks. Tell learners what help is allowed before they begin.",
              "start": [
                1,
                3,
                0,
                2
              ],
              "hint": "Decide which skill to check before deciding where tool use could hide it."
            },
            "followup": {
              "kind": "single",
              "prompt": "Students can explain their own graphs but struggle with an unfamiliar one. How should you respond?",
              "options": [
                [
                  "Accept the project and discussion as evidence of secure understanding.",
                  0,
                  "Explaining a past choice does not always show they can apply the idea elsewhere."
                ],
                [
                  "Teach and reassess the idea with another example before judging transfer.",
                  1,
                  "Teach the link between examples explicitly. Check again with new data before assuming the skill travels."
                ],
                [
                  "Ask students to reproduce the original product without a tool.",
                  0,
                  "A new product may still fail to show transfer unless the task measures it directly."
                ]
              ],
              "takeaway": "Teach the link between examples explicitly. Check again with new data before assuming the skill travels."
            }
          }
        },
        {
          "id": "j4",
          "title": "From Judgement to Taking Action: A Transformative Learning Decision Lab",
          "focus": "Bring together what AI can do and what responsible educators should decide.",
          "question": "Which part of this project would you change, and how would you know it helped?",
          "minutes": 15,
          "ideas": [
            [
              "Decide who has a say",
              "A reading beside a bus and a reading across the playground describe different places. Ask students to choose which comparison matters and who should hear their recommendation."
            ],
            [
              "Make participation visible",
              "A diagram, a comment in a familiar language or a rehearsal with a partner can change the plan. Ask which contribution led to a different decision."
            ],
            [
              "Check what happened next",
              "Give the proposal to someone who could act on it. Agree what to check before recommending a change. Include the people who might have a longer walk."
            ]
          ],
          "alignment": "Taking Action 5.1, 5.2, 5.4-5.5; Being, Connecting and Doing",
          "glossary": [
            [
              "Engagement for All",
              "A commitment to learning that includes, challenges and supports every student."
            ],
            [
              "Taking action",
              "Using learning to make a useful difference."
            ],
            [
              "Evidence of learning",
              "What students say, choose, make and do that shows their understanding."
            ]
          ],
          "headline": "The quietest idea in the room",
          "predictions": [
            "What would reassure a family that a child still made the story choices?",
            "What would you show a family questioning AI feedback on an essay?"
          ],
          "reflection": "Which example of the learner’s thinking could you share, and which details must stay private?",
          "openings": [
            "Children draw a map of a safer school entrance. One child notices that the air readings were taken at different times but says little in the group. How can their idea shape the plan?",
            "Students propose moving the school pick-up point. A quiet group member spots a problem with the air quality readings. How can their evidence change the proposal?"
          ],
          "applications": [
            "Plan a class recommendation for families about the school gate. Order the steps from the first question to the next lesson.",
            "Plan a student briefing for school leaders on air quality at the gates. Order the steps from inquiry to review."
          ],
          "practiceKey": "p0",
          "tasks": {
            "learn": {
              "kind": "single",
              "prompt": "What should guide the decision to use a tool for a briefing about air quality at the school gates?",
              "options": [
                [
                  "Use a tool during planning and remove it before the final assessment.",
                  0,
                  "A fixed rule may ignore tasks where AI adds no value or removes needed thinking."
                ],
                [
                  "Use a tool for efficiency if each learner submits an individual product.",
                  0,
                  "Efficiency can help, but an individual product does not always show learning or safety."
                ],
                [
                  "Protect people and keep key learning decisions with students.",
                  1,
                  "Judge the help by the learning goal, what information it needs and which decisions remain with learners."
                ]
              ],
              "takeaway": "Judge the help by the learning goal, what information it needs and which decisions remain with learners."
            },
            "look": {
              "kind": "single",
              "heading": "A family asks about fairness",
              "story": "“Our child used a paper map. Another group used AI for their presentation. How can you judge them fairly?” The goal was to use evidence to recommend a safer route.",
              "prompt": "Which response gives the family something they can check?",
              "options": [
                [
                  "“Let’s see how your child’s sketch changed the route.”",
                  1,
                  "A shared criterion and a concrete example make fairness visible."
                ],
                [
                  "“We used the same tool to score all the slides.”",
                  0,
                  "A uniform tool can still reward polish over reasoning."
                ],
                [
                  "“I can show you the other group’s chat so you can compare.”",
                  0,
                  "Sharing another group’s work could expose private information."
                ]
              ],
              "takeaway": "Agree the boundaries before starting. In this example, students may use AI to format slides, must identify that help and must choose and defend the route themselves. Provide an equally valued offline option."
            },
            "p0": {
              "kind": "multi",
              "prompt": "Before the class starts, which decisions belong in the teaching plan?",
              "options": [
                [
                  "Ask a tool to suggest support levels from quiz scores.",
                  0,
                  "Support decisions need human judgement and multiple sources of evidence."
                ],
                [
                  "Identify which decisions students must make themselves.",
                  1,
                  "Ownership needs to be defined before choosing tools."
                ],
                [
                  "Plan what to look for in student work and explanations.",
                  1,
                  "Evidence helps the teacher decide what improved."
                ],
                [
                  "Give students a complete AI proposal to copy if needed.",
                  0,
                  "Copying the model can hide student thinking."
                ],
                [
                  "Check privacy, sources, permissions and who will decide.",
                  1,
                  "Safeguards remain necessary."
                ],
                [
                  "Plan ways to take part without lowering the challenge.",
                  1,
                  "Inclusive design preserves challenge."
                ]
              ],
              "takeaway": "Name the choices learners will make, the supports available and the evidence the team will look for."
            },
            "apply": {
              "kind": "order",
              "steps": [
                "Agree what students should learn and who needs the recommendation.",
                "Choose ways to participate and decide what tool use is permitted.",
                "Gather evidence of students testing ideas and making decisions.",
                "Review that evidence with colleagues and change the next lesson."
              ],
              "takeaway": "Start with the intended learning. Choose supports, collect evidence and return to the team to decide what changes.",
              "start": [
                3,
                1,
                0,
                2
              ],
              "hint": "What could you collect that would show progress towards the agreed goal?"
            },
            "followup": {
              "kind": "single",
              "prompt": "The proposals are strong, but students learning English rarely speak in the final discussion. What would help their ideas shape the decision?",
              "options": [
                [
                  "Offer rehearsal and varied ways to contribute evidence and decisions.",
                  1,
                  "Trace whose idea changed the proposal. A speaking count alone may miss that contribution."
                ],
                [
                  "Let a tool present ideas on behalf of less confident speakers.",
                  0,
                  "This may hide the perspectives the task was designed to include."
                ],
                [
                  "Retain the existing format since the proposals already meet the criteria.",
                  0,
                  "A strong product alone does not show who had a voice."
                ]
              ],
              "takeaway": "Trace whose idea changed the proposal. A speaking count alone may miss that contribution."
            }
          }
        }
      ]
    }
  ],
  "stages": [
    "learn",
    "model",
    "practise",
    "apply",
    "transfer"
  ],
  "stageLabels": [
    "Predict",
    "Explore",
    "Apply",
    "Challenge",
    "Reflect"
  ]
};
