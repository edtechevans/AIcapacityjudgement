// Fictional classroom cases. Keep the seven original task and answer IDs stable.
// Additional cases use independent keys so earlier checkpoints remain valid.
window.EDUCATOR_V4 = {
  "version": "4.1",
  "courses": [
    {
      "id": "capacity",
      "title": "AI Capacity",
      "subtitle": "Explore what AI can do for teachers and students, while checking its limits and keeping learning at the centre.",
      "minutes": 120,
      "modules": [
        {
          "id": "c1",
          "title": "Understand the Capacity: What AI Can—and Cannot—Do",
          "focus": "Understand what AI can help with, how to check its answers, and when not to use it.",
          "question": "When is an AI answer reliable enough to use in a lesson?",
          "minutes": 30,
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
          "model": {
            "scenario": "Later, the garden club asks for a new caption for a graph of seedling height. The tool adds a claim about how many seeds sprouted. Its two links lead to an empty folder. The garden log is available.",
            "responses": [
              "Keep the caption with a note saying the figures came from an AI draft.",
              "Use the garden log for height. Leave out the claim about seeds sprouting."
            ],
            "why": "A warning tells readers there is a problem. The garden log gives them a number they can actually check."
          },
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
            "model": {
              "kind": "single",
              "prompt": "The garden club needs a caption today. Which approach can you support?",
              "options": [
                [
                  "Check originals and remove unsupported claims.",
                  1,
                  "A draft label cannot take the place of evidence. Remove an unsupported figure or turn it into a question."
                ],
                [
                  "Mark the explanation as an AI draft and share it with the class.",
                  0,
                  "A warning alone does not make an incorrect teaching explanation safe to use."
                ],
                [
                  "Ask for new references and use the ones that look convincing.",
                  0,
                  "New-looking citations still need to be opened and checked."
                ]
              ],
              "takeaway": "A draft label cannot take the place of evidence. Remove an unsupported figure or turn it into a question."
            },
            "practice": [
              {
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
              {
                "kind": "classify",
                "prompt": "A history teacher also wants to save planning time. Which tasks could a tool help draft, and which need a person?",
                "categories": [
                  "Draft with review",
                  "Keep with staff"
                ],
                "items": [
                  [
                    "Suggest discussion questions about a public historical event.",
                    0,
                    "Drafting low-risk prompts can be efficient when the teacher reviews accuracy and framing."
                  ],
                  [
                    "Judge a possible safeguarding disclosure for a teacher.",
                    1,
                    "A safeguarding decision requires appropriate human procedures and expertise."
                  ],
                  [
                    "Decide what individual support a child needs from private case notes.",
                    1,
                    "Keep private records in the approved setting. The responsible team needs to consider the child’s circumstances."
                  ],
                  [
                    "Simplify a public text for a teacher to check.",
                    0,
                    "The source is inspectable and the educator can check whether support was used as intended."
                  ]
                ],
                "takeaway": "Discussion starters can be reviewed. A concern about a child needs the school’s safeguarding process."
              }
            ],
            "apply": {
              "kind": "order",
              "prompt": "Plan a short inquiry about local flooding. Put the steps in order so a draft can be checked before the class sees it.",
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
            "transfer": {
              "kind": "single",
              "prompt": "In Grade 8 maths the model and the worked answer disagree. What would settle which steps are worth teaching?",
              "options": [
                [
                  "Put both solutions to a class vote before checking.",
                  0,
                  "Students can debate both, but appearance cannot replace mathematical proof."
                ],
                [
                  "Request a clearer explanation and use it as the worked example.",
                  0,
                  "A clearer explanation can still repeat the same error."
                ],
                [
                  "Check the disputed steps another way before teaching them.",
                  1,
                  "A different calculation lets the class see exactly where the two methods part company."
                ]
              ],
              "takeaway": "A different calculation lets the class see exactly where the two methods part company."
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
          },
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
          "opening": "Your science slides are ready for tomorrow. A tool says, “Twice as many seeds sprouted.” One of the two links opens. It reports the height of the seedlings. Would you keep the headline?",
          "cases": {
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
                  "Find the original announcement and check the full recording against a separate report.",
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
            "trial": {
              "kind": "single",
              "heading": "The flood register",
              "story": "One council list counts flooded streets. Another counts days when flooding occurred. Twelve streets were affected on five days. A map caption says “12 separate storms”.",
              "prompt": "What would you ask the class to find before accepting that caption?",
              "options": [
                [
                  "A dated weather record identifying each storm.",
                  1,
                  "Neither list counts storms. A weather record might let you connect events to those five days."
                ],
                [
                  "A revised total for the number of flooded streets.",
                  0,
                  "One storm can affect several streets. What does that list count?"
                ],
                [
                  "A map showing the five days in different colours.",
                  0,
                  "Two storms could occur on the same day. What would distinguish them?"
                ]
              ],
              "takeaway": "Neither list counts storms. A weather record might let you connect events to those five days."
            },
            "rethink": {
              "kind": "single",
              "heading": "The second solution",
              "story": "The question asks for 15% of 240. The model gives 24. The answer sheet says 36. A student says, “The sheet is probably right.”",
              "prompt": "Which prompt gives an independent way to settle it?",
              "options": [
                [
                  "Which answer appeared most often in our class?",
                  0,
                  "A popular answer could still come from the same error."
                ],
                [
                  "Can you get the model to agree with the sheet?",
                  0,
                  "Getting agreement tells you little about the steps."
                ],
                [
                  "What are 10% and 5% of 240 together?",
                  1,
                  "Ten per cent is 24. Five per cent adds 12. Now ask which part the first answer missed."
                ]
              ],
              "takeaway": "Ten per cent is 24. Five per cent adds 12. Now ask which part the first answer missed."
            }
          },
          "predictions": [
            "Will a confident caption prove which plant grew fastest?",
            "Will a second chatbot confirm a quote in a history essay?",
            "Can an accurate translation rescue a false claim?",
            "Can a realistic video confirm a change in school policy?"
          ],
          "reflection": "Trace the claim to its first source. What detail could change your conclusion?"
        },
        {
          "id": "c2",
          "title": "Personalisation for All: Removing Barriers, Maintaining Challenge",
          "focus": "Use AI and inclusive teaching to make learning accessible without lowering the challenge.",
          "question": "How can we make it easier to show a difficult idea?",
          "minutes": 30,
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
          "model": {
            "scenario": "A Grade 7 class has a diagram of frogs and insects. Everyone must use evidence to explain what could happen if there were fewer frogs. Two colleagues offer help.",
            "responses": [
              "Offer the animal names and ask learners to draw a link and explain it.",
              "Give the completed chain and ask learners to read it in a language they know."
            ],
            "why": "Reading a completed chain may build vocabulary. To check the science, listen for a link the learner made."
          },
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
            "model": {
              "kind": "single",
              "prompt": "How could the teacher support language while keeping the food web decision with the learner?",
              "options": [
                [
                  "Give learners a finished explanation to annotate for key terms.",
                  0,
                  "Annotation may help learning, but it does not yet show independent explanation."
                ],
                [
                  "Let learners speak about evidence the tool selects for them.",
                  0,
                  "Changing the response format helps; outsourcing evidence selection removes key reasoning."
                ],
                [
                  "Let students select evidence and explain the science.",
                  1,
                  "The student should still decide which arrows matter and explain the relationship."
                ]
              ],
              "takeaway": "The student should still decide which arrows matter and explain the relationship."
            },
            "practice": [
              {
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
              {
                "kind": "multi",
                "prompt": "The next class includes learners who use different languages. Which choices could widen participation without reducing the science demand?",
                "options": [
                  [
                    "Use a brief check to see who needs more help.",
                    1,
                    "Actual response to teaching helps guide the next step."
                  ],
                  [
                    "Give a simpler goal to learners on the language support list.",
                    0,
                    "A label should not automatically lower learning goals."
                  ],
                  [
                    "Offer diagrams, audio and key words to the whole class.",
                    1,
                    "Several entry points can remove access barriers."
                  ],
                  [
                    "Let learners show the same reasoning in different ways.",
                    1,
                    "Different formats do not require lower expectations."
                  ],
                  [
                    "Keep last year’s test groups for every new topic.",
                    0,
                    "Needs vary by subject, skill and time."
                  ]
                ],
                "takeaway": "Provide choices to everyone. A quick check tells you who could use something more focused."
              }
            ],
            "apply": {
              "kind": "order",
              "prompt": "Plan support for the next food web lesson. Which step depends on the one before it?",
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
            "transfer": {
              "kind": "single",
              "prompt": "A learner builds a correct geometry model but struggles with a test written in long English sentences. How could you check the geometry?",
              "options": [
                [
                  "Repeat the written test with reading guidance until marks improve.",
                  0,
                  "This may help reading but still confuses the reading demand with the geometry goal."
                ],
                [
                  "Reduce the reading load and check geometry through a second task.",
                  1,
                  "Compare what the learner can explain with a diagram and with short instructions. Keep the shape problem equally challenging."
                ],
                [
                  "Offer a simpler shape problem so the student can succeed quickly.",
                  0,
                  "The goal is to make the intended geometry learning visible, not lower the challenge."
                ]
              ],
              "takeaway": "Compare what the learner can explain with a diagram and with short instructions. Keep the shape problem equally challenging."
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
          },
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
          "opening": "A learner traces a food web with a finger and explains it to a friend in Mandarin. On the English worksheet, the answer space is blank. What would you try before changing the science goal?",
          "cases": {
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
                  "Offer A to all. Let learners draw or describe the links and predict a change.",
                  1,
                  "The labels open access while learners still explain the cause and effect."
                ]
              ],
              "takeaway": "Try the adaptation yourself. If you can finish without making the target decision, remove that clue. Keep needed language and access supports."
            },
            "trial": {
              "kind": "single",
              "heading": "The small group",
              "story": "Three learners explain one link after a teacher demonstration. Two days later, only one can explain a different link. The word bank was missing on the second day.",
              "prompt": "Which comparison would help the team interpret the change?",
              "options": [
                [
                  "Try a similar new link with the word bank restored.",
                  1,
                  "Restore the planned support and keep the reasoning demand similar. Ask each learner what helped."
                ],
                [
                  "Repeat the demonstration on the original diagram.",
                  0,
                  "The familiar diagram could mask whether they can explain a new link."
                ],
                [
                  "Compare the three scores with the whole-class average.",
                  0,
                  "A class average will not tell you what difference the missing words made."
                ]
              ],
              "takeaway": "Restore the planned support and keep the reasoning demand similar. Ask each learner what helped."
            },
            "rethink": {
              "kind": "single",
              "heading": "The geometry test",
              "story": "A learner builds two shapes with equal area. The goal is to explain why their perimeters differ. The test also asks for a paragraph in English.",
              "prompt": "Which alternative would still show the target thinking?",
              "options": [
                [
                  "Choose which shape has the longer outline.",
                  0,
                  "A correct choice leaves the reason unclear."
                ],
                [
                  "Trace both and explain the difference.",
                  1,
                  "Tracing makes the boundary visible. Listen for a reason connecting the arrangement of sides to the total length."
                ],
                [
                  "Label the two shapes using a bilingual word bank.",
                  0,
                  "The terms help, but naming shapes does not explain a difference."
                ]
              ],
              "takeaway": "Tracing makes the boundary visible. Listen for a reason connecting the arrangement of sides to the total length."
            }
          },
          "predictions": [
            "Would labelled pictures help a child explain a life cycle?",
            "Does a worked example give away which equation to choose?",
            "Will a sentence frame supply the inference you want to assess?",
            "Would a simplified assessment still show the same reasoning across groups?"
          ],
          "reflection": "Which support would you keep if the student had to make one more decision alone?"
        },
        {
          "id": "c3",
          "title": "Creativity and Authenticity: Designing Beyond the Prompt",
          "focus": "Plan meaningful learning in which AI supports new ideas, research and original work.",
          "question": "Is AI helping students create and investigate, or just making the final product look better?",
          "minutes": 30,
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
          "model": {
            "scenario": "The team wants to replace disposable cups. Their pitch includes a logo, a slogan and a bin chart based on a national average. The manager can offer one day for a trial.",
            "responses": [
              "Use the national average in the pitch. Ask visitors which poster they prefer.",
              "Count cups here, ask staff about washing and test one return point."
            ],
            "why": "A vote tells you which poster people like. A trial tells you whether a cup gets back to the kitchen."
          },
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
            "model": {
              "kind": "single",
              "prompt": "The class has submitted slides generated by AI. What evidence of their own thinking is missing?",
              "options": [
                [
                  "Select the best of three generated campaigns for this audience.",
                  0,
                  "Comparing options can be a scaffold, but it does not replace research and real contribution."
                ],
                [
                  "Refine the scoring guide for the quality of the finished slides.",
                  0,
                  "A rubric can guide quality, but it does not create missing investigation or ownership."
                ],
                [
                  "Test student choices against local evidence and community views.",
                  1,
                  "Find out what students counted, whose advice they used and which change they tested."
                ]
              ],
              "takeaway": "Find out what students counted, whose advice they used and which change they tested."
            },
            "practice": [
              {
                "kind": "multi",
                "prompt": "Keep the cup problem for a Grade 8 science inquiry. Which choices would strengthen the investigation?",
                "options": [
                  [
                    "Compare a generated summary with the class count.",
                    1,
                    "An AI summary is not evidence by itself."
                  ],
                  [
                    "Accept the tool’s ranking without seeing its criteria.",
                    0,
                    "Unclear criteria remove student evaluation of trade-offs."
                  ],
                  [
                    "Generate a likely conclusion before looking at the counts.",
                    0,
                    "This risks making the inquiry confirm a ready-made claim."
                  ],
                  [
                    "Let students refine a question about waste at school.",
                    1,
                    "Question choice helps students own the inquiry."
                  ],
                  [
                    "Ask canteen staff to challenge the proposed solution.",
                    1,
                    "Authentic feedback makes the work more meaningful."
                  ]
                ],
                "takeaway": "Students need to check a summary against their own observations and hear from people who use the space."
              },
              {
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
              }
            ],
            "apply": {
              "kind": "order",
              "prompt": "Plan the next trial with the canteen. What needs to happen before a design can be tested?",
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
            "transfer": {
              "kind": "single",
              "prompt": "Language students are creating multilingual guides for new families. Which plan lets families influence the result?",
              "options": [
                [
                  "Translate the guide and let students choose a layout.",
                  0,
                  "This leaves limited room for students to learn from families or make language decisions."
                ],
                [
                  "Check family needs, compare translations and trial the guide.",
                  1,
                  "Ask a family to find a room using the guide. A wrong turn can reveal something a grammar check missed."
                ],
                [
                  "Combine separately translated sections and distribute the result.",
                  0,
                  "Dividing the task saves time but does not ensure the guide meets families' needs."
                ]
              ],
              "takeaway": "Ask a family to find a room using the guide. A wrong turn can reveal something a grammar check missed."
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
          },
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
          "opening": "Students present beautiful slides about cutting plastic waste. The canteen manager asks, “What happens at 12.15 when the queue reaches the door?” Nobody has watched a lunch service.",
          "cases": {
            "look": {
              "kind": "single",
              "heading": "Could the instructions alone earn a pass?",
              "story": "A chatbot produces a polished waste reduction plan using only your task sheet. It meets every criterion without observing a single lunch.",
              "prompt": "Which change would reveal how students use evidence?",
              "options": [
                [
                  "Ask students to show how a lunch count changed one design choice.",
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
            "trial": {
              "kind": "single",
              "heading": "A blocked queue",
              "story": "The return point cuts cup waste per lunch but adds four minutes to the queue. The canteen can move the return tray to a side door tomorrow.",
              "prompt": "What would help decide whether to keep that change?",
              "options": [
                [
                  "Compare the queues before and after moving the tray.",
                  0,
                  "Staff are weighing two outcomes. Which one would be missing?"
                ],
                [
                  "Ask visitors where they would prefer to return cups.",
                  0,
                  "Preferences can guide a design, but the team can now observe an actual trial."
                ],
                [
                  "Compare waste per lunch and wait times at both locations.",
                  1,
                  "Keep the lunch periods comparable. A faster queue is only part of the decision."
                ]
              ],
              "takeaway": "Keep the lunch periods comparable. A faster queue is only part of the decision."
            },
            "rethink": {
              "kind": "single",
              "heading": "Finding reception",
              "story": "Six families use a new guide. Four choose the wrong entrance. All six say the translation reads naturally. The school signs use another name for reception.",
              "prompt": "What would you test in the next version?",
              "options": [
                [
                  "Have a second speaker check the grammar.",
                  0,
                  "Natural wording has already been checked. What do families see at the door?"
                ],
                [
                  "Match the signs and test with a new family.",
                  1,
                  "A new visitor can show whether matching the signs helps at the point of choice."
                ],
                [
                  "Give the first families another copy of the same map.",
                  0,
                  "Those families now know the route. Their second attempt may reflect memory."
                ]
              ],
              "takeaway": "A new visitor can show whether matching the signs helps at the point of choice."
            }
          },
          "predictions": [
            "Could a poster about play spaces pass without observing play?",
            "Could an essay pass without weighing the class sources?",
            "Could a polished performance plan pass without a rehearsal?",
            "Could a school improvement proposal pass without consulting anyone affected?"
          ],
          "reflection": "What trace of a real decision would you add to the success criteria?"
        },
        {
          "id": "c4",
          "title": "Collaborative Capacity: Better Workflows, Shared Learning",
          "focus": "Use AI to help teams work together while keeping trust and shared decisions.",
          "question": "Which jobs can a tool help with? Who needs to make the decision?",
          "minutes": 30,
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
          "model": {
            "scenario": "One teacher suggests uploading individual comments to rank learners. A colleague has a fictional summary of common errors. The team needs to choose tomorrow’s lesson focus.",
            "responses": [
              "Compare two common errors together and choose one to teach again.",
              "Remove names from the class file, ask a public tool to rank it and check the result together."
            ],
            "why": "Choosing a lesson focus requires examples of the difficulty. A ranking adds personal information and answers a different question."
          },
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
            "model": {
              "kind": "single",
              "prompt": "When the team meets again, which plan protects privacy and leaves support decisions with teachers?",
              "options": [
                [
                  "Pair the public tool’s rankings with teacher observations for grouping.",
                  0,
                  "A ranking from a tool that is not approved or tested for this purpose is not reliable evidence."
                ],
                [
                  "Remove names before uploading individual records to the public tool.",
                  0,
                  "Removing names alone may not protect identities, and the system would still be deciding support."
                ],
                [
                  "Use only approved group summaries and have teachers review learner progress.",
                  1,
                  "Teachers can plan from approved summaries and keep individual decisions with the team."
                ]
              ],
              "takeaway": "Teachers can plan from approved summaries and keep individual decisions with the team."
            },
            "practice": [
              {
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
              {
                "kind": "multi",
                "prompt": "Now put students in charge of a shared project. Which routines help them make a decision together?",
                "options": [
                  [
                    "Check the joint work and what each person learned.",
                    1,
                    "Both shared outcomes and individual understanding matter."
                  ],
                  [
                    "Ask a tool to merge the drafts and submit the result.",
                    0,
                    "A polished merge can hide lost voices or meaning."
                  ],
                  [
                    "Hear each group member’s ideas before choosing a plan.",
                    1,
                    "Shared thinking requires equitable discussion."
                  ],
                  [
                    "Give the fastest writer the final say on the draft.",
                    0,
                    "Contribution is not the same as shared decision-making."
                  ],
                  [
                    "Invite a student with a different view to question the plan.",
                    1,
                    "Different experiences can improve the solution."
                  ]
                ],
                "takeaway": "Check how individual thinking shaped the joint product. Equal amounts of text tell you little about that."
              }
            ],
            "apply": {
              "kind": "order",
              "prompt": "Plan a team lesson from a shared concern. Put the steps in an order that protects learners before any tool is used.",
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
            "transfer": {
              "kind": "single",
              "prompt": "Two schools are preparing a joint exhibition with translated captions. How can both groups shape what visitors read?",
              "options": [
                [
                  "Compare meanings and agree together how to represent each culture.",
                  1,
                  "Ask both groups whether the caption says what they intended and what a visitor might misunderstand."
                ],
                [
                  "Mark both schools’ products against a common rubric independently.",
                  0,
                  "A common rubric can help, but the task would miss its collaborative purpose."
                ],
                [
                  "Ask one teacher to check the translated messages for grammar.",
                  0,
                  "Grammar checks alone do not ensure students learn from one another's perspectives."
                ]
              ],
              "takeaway": "Ask both groups whether the caption says what they intended and what a visitor might misunderstand."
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
          },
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
          "opening": "A Grade 7 team has ten minutes to plan feedback groups. A colleague offers to paste the class spreadsheet into a public chatbot. Another asks which information the team actually needs.",
          "cases": {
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
                  "Test a revised question, record total time and compare what the answers reveal.",
                  1,
                  "This checks both workload and what the team can learn from student responses."
                ],
                [
                  "Let the fastest reviewer approve all future plans.",
                  0,
                  "One reviewer may miss needs that other colleagues noticed."
                ]
              ],
              "takeaway": "Try one small job. Draft a plan from a goal, a family update from fictional facts or two exit questions. Assign a reviewer, check for omissions and count revision time before deciding to reuse it."
            },
            "trial": {
              "kind": "single",
              "heading": "Whose idea counted?",
              "story": "Students can now send a sketch before discussion. Three sketches arrive. The chair presents the original proposal without mentioning them.",
              "prompt": "What would you check before saying participation improved?",
              "options": [
                [
                  "Whether the sketches were considered in the decision.",
                  1,
                  "Ask the chair to trace one suggestion, the group’s response and the reason it was used or set aside."
                ],
                [
                  "How many more sketches could fit on the shared board.",
                  0,
                  "Space for a contribution does not tell you what happened to it."
                ],
                [
                  "Whether the meeting ended on time with the new system.",
                  0,
                  "A shorter meeting can still leave a useful idea unheard."
                ]
              ],
              "takeaway": "Ask the chair to trace one suggestion, the group’s response and the reason it was used or set aside."
            },
            "rethink": {
              "kind": "single",
              "heading": "A translated caption",
              "story": "A caption uses the word “home”. One class means a house. The other means the community where a person belongs. Both translations are grammatically correct.",
              "prompt": "Which next step protects both classes’ contributions?",
              "options": [
                [
                  "Choose the shorter translation for the display.",
                  0,
                  "Shorter wording may still hide a different meaning."
                ],
                [
                  "Let the more fluent group edit the other version.",
                  0,
                  "Fluency does not settle the meaning each group intended."
                ],
                [
                  "Have both classes agree on examples and revise together.",
                  1,
                  "Examples let the groups spot a difference that a grammar check missed. They can then decide whether to show both meanings."
                ]
              ],
              "takeaway": "Examples let the groups spot a difference that a grammar check missed. They can then decide whether to show both meanings."
            }
          },
          "predictions": [
            "What might disappear from an automated weekly family note?",
            "Would generated exit tickets reveal the misconception you expected?",
            "Would a translated home activity still work with materials families have?",
            "Will faster meeting summaries preserve disagreements and their reasons?"
          ],
          "reflection": "Which part would you delegate again, and what would you check first?"
        }
      ]
    },
    {
      "id": "judgement",
      "title": "AI Judgement",
      "subtitle": "Protect student thinking. Use evidence, professional responsibility and purposeful action to make better decisions.",
      "minutes": 120,
      "modules": [
        {
          "id": "j1",
          "title": "Agency and Intellectual Ownership: Who Does the Thinking?",
          "focus": "Choose AI uses that keep students in charge of important learning decisions.",
          "question": "Is the student still doing the thinking the task is meant to teach?",
          "minutes": 30,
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
          "model": {
            "scenario": "Your history class has a trader’s diary and a newspaper article. A learner asks which one to use. You want to help without choosing the evidence for them.",
            "responses": [
              "Start with the diary. Highlight two lines that challenge the paper.",
              "When was each account written? Which detail makes you trust one more?"
            ],
            "why": "The date question leaves the judgement open. Starting with the diary has already given one source priority."
          },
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
            "model": {
              "kind": "single",
              "prompt": "Which plan keeps the history argument in the learner’s hands?",
              "options": [
                [
                  "Students choose sources, build a claim and defend it.",
                  1,
                  "Ask why the learner selected each source. A polished paragraph alone cannot tell you that."
                ],
                [
                  "Students write a claim using evidence selected by AI.",
                  0,
                  "Writing the claim alone does not show source selection and evaluation."
                ],
                [
                  "Students edit one of three claims that a tool suggests.",
                  0,
                  "The thesis and reasoning remain mostly AI-selected."
                ]
              ],
              "takeaway": "Ask why the learner selected each source. A polished paragraph alone cannot tell you that."
            },
            "practice": [
              {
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
              {
                "kind": "multi",
                "prompt": "In geometry a student can spot a pattern but cannot explain why it always works. Which hints leave that explanation to them?",
                "options": [
                  [
                    "Fill in the missing steps and ask if they look right.",
                    0,
                    "Recognising a plausible step is weaker than building the reasoning."
                  ],
                  [
                    "Give a full solution to copy and annotate.",
                    0,
                    "This can help study, but it does not demonstrate independent proof-building."
                  ],
                  [
                    "Try a smaller example, then return to the pattern.",
                    1,
                    "An example can guide without completing the target problem."
                  ],
                  [
                    "Give one clue and ask for the next step and its reason.",
                    1,
                    "The student makes the next mathematical decision."
                  ]
                ],
                "takeaway": "A hint can open the next step. The learner still needs to show why the pattern holds."
              }
            ],
            "apply": {
              "kind": "single",
              "prompt": "In Grade 8 Design the key decision is how to judge a prototype. Where could an AI tool help?",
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
            "transfer": {
              "kind": "single",
              "prompt": "A reader asks a chatbot to explain a poem before reading it. What would give the reader room to develop their own interpretation?",
              "options": [
                [
                  "Compare two model readings and select the more convincing account.",
                  0,
                  "This may support comparison but skips the student's initial reading and evidence."
                ],
                [
                  "Interpret the poem independently, then question a reading suggested by AI.",
                  1,
                  "A first reading gives the student a view to compare with the tool’s suggestion. Ask which line changed their mind."
                ],
                [
                  "Complete gaps in a model interpretation before opening the poem.",
                  0,
                  "A gap-fill activity can focus attention but still frames the interpretation for students."
                ]
              ],
              "takeaway": "A first reading gives the student a view to compare with the tool’s suggestion. Ask which line changed their mind."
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
          },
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
          "opening": "A student has rewritten every sentence of an AI draft about a new railway. You ask why the diary matters more than the newspaper. “I didn’t choose the diary,” they say.",
          "cases": {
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
                  "Return later with a new problem and ask learners to show their method without AI hints.",
                  1,
                  "A fresh task reveals which steps learners can now choose for themselves."
                ]
              ],
              "takeaway": "In this study, both AI groups did better in practice. Without AI, the general chat group scored lower than the comparison group. The hint group showed no clear advantage over that group. Test transfer in your subject and retain access supports."
            },
            "trial": {
              "kind": "single",
              "heading": "The first test",
              "story": "A group calls a handle “comfortable” because a tool suggested the word. A partner with smaller hands cannot reach the switch.",
              "prompt": "Which response gives the group a design decision it can test?",
              "options": [
                [
                  "Ask for three alternatives to the word comfortable.",
                  0,
                  "A clearer adjective still leaves the team without a test."
                ],
                [
                  "Have the group define reach and test it with users.",
                  1,
                  "The group can define success, collect evidence and revise its own criterion."
                ],
                [
                  "Add the comment to the presentation under limitations.",
                  0,
                  "Recording a problem is useful. What would count as solving it?"
                ]
              ],
              "takeaway": "The group can define success, collect evidence and revise its own criterion."
            },
            "rethink": {
              "kind": "single",
              "heading": "A borrowed reading",
              "story": "Before opening the chatbot, a learner highlighted a line about a locked gate. The tool later calls the gate a symbol of safety. The learner originally wrote “trapped”.",
              "prompt": "Which prompt would show whether the learner has reconsidered the line?",
              "options": [
                [
                  "Which nearby words support or challenge either reading?",
                  1,
                  "A student can keep or change a view. The evidence is in how they use the words of the poem."
                ],
                [
                  "How could you put the safety interpretation in your words?",
                  0,
                  "Rephrasing can hide whether the reader agrees with the idea."
                ],
                [
                  "Which explanation would get the most votes in class?",
                  0,
                  "A vote does not explain why a reading fits this poem."
                ]
              ],
              "takeaway": "A student can keep or change a view. The evidence is in how they use the words of the poem."
            }
          },
          "predictions": [
            "Will a child retell a new story after practising with suggested endings?",
            "Will a learner judge a new source once the guiding hints stop?",
            "Can a learner choose a strategy independently while keeping their communication aid?",
            "Would better results during a pilot persist when the tool is unavailable?"
          ],
          "reflection": "What fresh task would test that prediction while preserving access?"
        },
        {
          "id": "j2",
          "title": "Evidence Before Intervention: MTSS, Inclusion and Belonging",
          "focus": "Use a range of evidence to choose support, without letting AI label students.",
          "question": "What do we need to notice before deciding how to support a learner?",
          "minutes": 30,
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
          "model": {
            "scenario": "A Grade 8 test asks students to explain why one material keeps heat longer. A student who sorted the materials correctly has written very little. The team has time for one more check.",
            "responses": [
              "Read the question aloud and invite an explanation using the same materials.",
              "Give a shorter task that asks the student to name the materials and record success."
            ],
            "why": "Naming materials and explaining their properties are different skills. Change access first so you can interpret the result."
          },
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
            "model": {
              "kind": "single",
              "prompt": "How can the teacher check whether the English in this test affected the science result?",
              "options": [
                [
                  "Check the reading demand and gather other evidence of science thinking.",
                  1,
                  "Try the same reasoning with less reading, then compare the two explanations."
                ],
                [
                  "Simplify the science to make the next task more manageable.",
                  0,
                  "Confidence matters, but lowering the goal is not the first response to a language barrier."
                ],
                [
                  "Begin with reading practice because the assessment involved long texts.",
                  0,
                  "Reading may need support, but the team must check what science understanding the test measured."
                ]
              ],
              "takeaway": "Try the same reasoning with less reading, then compare the two explanations."
            },
            "practice": [
              {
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
              {
                "kind": "order",
                "prompt": "A learner needs help explaining a science idea. Put this support plan in order, from the first observation to review.",
                "steps": [
                  "Name the skill and collect examples of the learner’s work.",
                  "Check whether the planned class supports were available for those tasks.",
                  "Agree with colleagues on a specific change and a review date.",
                  "Review the learner’s response and decide what to continue or change."
                ],
                "takeaway": "Check whether the planned help reached this learner. That matters when you decide whether to adapt it.",
                "start": [
                  3,
                  2,
                  1,
                  0
                ],
                "hint": "Check what was actually available before selecting extra help."
              }
            ],
            "apply": {
              "kind": "multi",
              "prompt": "The year team also notices fewer completed tasks and lower belonging scores. What can it do before settling on a cause?",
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
            "transfer": {
              "kind": "single",
              "prompt": "A student’s grades remain high while their sense of belonging has dropped sharply. How would you follow up?",
              "options": [
                [
                  "Follow up at the next reporting cycle if achievement also starts to fall.",
                  0,
                  "Achievement does not tell us how connected or safe a student feels."
                ],
                [
                  "Listen privately, explore context and follow school support procedures.",
                  1,
                  "Make time to listen privately and follow the school’s support procedures. Good grades can coexist with feeling isolated."
                ],
                [
                  "Request a second belonging survey before arranging a conversation.",
                  0,
                  "Another scale may add information, but it should not replace timely, respectful conversation."
                ]
              ],
              "takeaway": "Make time to listen privately and follow the school’s support procedures. Good grades can coexist with feeling isolated."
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
          },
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
          "opening": "A learner leaves three science questions blank. In a practical lesson, the same learner sorts the materials accurately. A dashboard puts them in a support group. What would you want to know first?",
          "cases": {
            "look": {
              "kind": "single",
              "heading": "A pattern or a label?",
              "story": "A school tool labels a learner disengaged after several short English replies. A diagram shows a detailed explanation. A colleague wants to upload the learner’s support plan for a better prediction.",
              "prompt": "What is a proportionate first step?",
              "options": [
                [
                  "Ask privately about the diagram and compare work in another format.",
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
            "trial": {
              "kind": "single",
              "heading": "Two groups",
              "story": "Both groups were meant to have three short rehearsals. Group A had all three. Group B had one because of timetable changes. Only group A improved.",
              "prompt": "What can the team reasonably conclude?",
              "options": [
                [
                  "The second group needs a more intensive intervention.",
                  0,
                  "How much of the planned support did group B receive?"
                ],
                [
                  "The two groups had different amounts of rehearsal time.",
                  1,
                  "Restore the missed opportunity and listen to the group. Agree when to check the response again."
                ],
                [
                  "The first group’s improvement proves the method works.",
                  0,
                  "One improvement leaves several possible explanations open."
                ]
              ],
              "takeaway": "Restore the missed opportunity and listen to the group. Agree when to check the response again."
            },
            "rethink": {
              "kind": "single",
              "heading": "A private conversation",
              "story": "A fictional learner tells a trusted adult, “Lunch is hard. I don’t want to explain it in front of everyone.” They still have high grades.",
              "prompt": "Which opening respects that request?",
              "options": [
                [
                  "“Would you tell the group what should change at lunch?”",
                  0,
                  "The learner has already said what makes speaking difficult."
                ],
                [
                  "“Can we review this after the next report comes out?”",
                  0,
                  "A report date is unrelated to the concern raised today."
                ],
                [
                  "“Can we talk somewhere quiet about what would help today?”",
                  1,
                  "Listen privately and follow the school’s support process. Keep the classroom discussion fictional."
                ]
              ],
              "takeaway": "Listen privately and follow the school’s support process. Keep the classroom discussion fictional."
            }
          },
          "predictions": [
            "Would few spoken answers predict limited understanding during play?",
            "Whose contributions would an English discussion transcript miss?",
            "Would a timed task underestimate a learner using a communication device?",
            "Which students disappear from a dashboard based only on online activity?"
          ],
          "reflection": "Whose account could change the interpretation? How would you seek it privately?"
        },
        {
          "id": "j3",
          "title": "Assessment, Feedback and Trust: What Can We Actually Know?",
          "focus": "Gather trustworthy evidence of learning and give feedback students can use.",
          "question": "What evidence shows what students truly understand and can do?",
          "minutes": 30,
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
          "model": {
            "scenario": "A Grade 9 report describes a steep temperature rise. An AI detector flags the text. Your question is whether the student understands how the graph shapes that claim.",
            "responses": [
              "Compare another detector’s rating with the finished report before deciding.",
              "Give the student two scales for a fresh graph and ask what changes."
            ],
            "why": "The student’s comparison tells you what they understand about scale. A detector cannot answer that question."
          },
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
            "model": {
              "kind": "single",
              "prompt": "What can the new graph task show that the detector score cannot?",
              "options": [
                [
                  "It establishes who wrote each sentence in the submitted report.",
                  0,
                  "It cannot prove authorship of earlier work."
                ],
                [
                  "It removes the need to examine drafts after a successful check.",
                  0,
                  "One task can strengthen evidence, but it should be considered alongside other evidence."
                ],
                [
                  "It shows what the student can do alone with a fresh example.",
                  1,
                  "A fresh example tests what the learner can do now. It cannot establish who wrote every original sentence."
                ]
              ],
              "takeaway": "A fresh example tests what the learner can do now. It cannot establish who wrote every original sentence."
            },
            "practice": [
              {
                "kind": "classify",
                "prompt": "The claim is that this student can choose and explain an investigation method. Which evidence supports that claim directly?",
                "categories": [
                  "Shows the reasoning",
                  "Insufficient on its own"
                ],
                "items": [
                  [
                    "The learner explains an assumption and defends a method.",
                    0,
                    "This provides direct evidence of reasoning."
                  ],
                  [
                    "A detector puts the chance of AI authorship at 93%.",
                    1,
                    "A detection estimate is not direct evidence of conceptual mastery or misconduct."
                  ],
                  [
                    "A finished report has polished graphs and no working.",
                    1,
                    "Polish does not establish student understanding."
                  ],
                  [
                    "The learner applies the method independently to a fresh problem.",
                    0,
                    "Transfer is valuable independent evidence."
                  ]
                ],
                "takeaway": "Look for a decision you can trace to the learner and a reason you can question."
              },
              {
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
              }
            ],
            "apply": {
              "kind": "order",
              "prompt": "Design an assessment for the next investigation. Put the planning steps in order.",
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
            "transfer": {
              "kind": "single",
              "prompt": "A Grade 8 student uses a tool to make an accurate graph. When you show the student another graph, they cannot explain its scale. What should the teacher do next?",
              "options": [
                [
                  "Use this evidence to reteach scale and check it on a different graph.",
                  1,
                  "Start with the first tick and the gap between ticks. Ask the student to read a value on a fresh scale."
                ],
                [
                  "Adjust the mark for tool use regardless of the agreed criteria.",
                  0,
                  "Assessment should follow communicated criteria and evidence, not unsupported assumptions."
                ],
                [
                  "Credit the graph and revisit scale if the next test goes badly.",
                  0,
                  "The new example already shows an important gap in independent understanding."
                ]
              ],
              "takeaway": "Start with the first tick and the gap between ticks. Ask the student to read a value on a fresh scale."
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
          },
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
          "opening": "An investigation report includes a clear graph. You ask why the scale starts at 40. The student tells you how to change the colour. What have you learned about your next lesson?",
          "cases": {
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
                  "Use a new timeline and let students mark, explain or demonstrate the spacing.",
                  1,
                  "Each route makes the same mathematical decision visible."
                ]
              ],
              "takeaway": "Read a sample before generating feedback. Ask what you might otherwise miss. Tell students which help is allowed, what to disclose and which choices they must explain themselves."
            },
            "trial": {
              "kind": "single",
              "heading": "A new context",
              "story": "Students can explain their chosen scale on a bar chart. On a temperature chart with ticks at 10, 15 and 20, several count each gap as one degree.",
              "prompt": "What should you teach before asking for another report?",
              "options": [
                [
                  "How to infer the size of a gap from adjacent labels.",
                  1,
                  "Model subtracting neighbouring labels. Then check with a graph that uses different intervals."
                ],
                [
                  "How to select a line chart for changing temperatures.",
                  0,
                  "The students are reading a chart that has already been chosen."
                ],
                [
                  "How to format the graph to match the first project.",
                  0,
                  "Matching the old appearance may conceal the problem with intervals."
                ]
              ],
              "takeaway": "Model subtracting neighbouring labels. Then check with a graph that uses different intervals."
            },
            "rethink": {
              "kind": "single",
              "heading": "An exit question",
              "story": "You have taught scale again. The class practised with ticks two units apart. You have one minute to see whether the idea transfers.",
              "prompt": "Which example would tell you most?",
              "options": [
                [
                  "A copy of yesterday’s graph with its labels hidden.",
                  0,
                  "Without labels, the learner may have to remember the old graph."
                ],
                [
                  "An unfamiliar axis with labels five units apart.",
                  1,
                  "A different interval requires a fresh reading. Ask what one gap represents and how the learner knows."
                ],
                [
                  "The same two-unit graph in another colour.",
                  0,
                  "The same intervals could reward repeating yesterday’s answer."
                ]
              ],
              "takeaway": "A different interval requires a fresh reading. Ask what one gap represents and how the learner knows."
            }
          },
          "predictions": [
            "Will neat captions show how a child sorted objects?",
            "Could polished lab reports hide a shared error in units?",
            "Would a spoken defence measure reasoning or confidence in speaking?",
            "Would a common feedback template hide a pattern across classes?"
          ],
          "reflection": "What would you look for yourself before asking AI, and how would it change tomorrow’s teaching?"
        },
        {
          "id": "j4",
          "title": "From Judgement to Taking Action: A Transformative Learning Decision Lab",
          "focus": "Bring together what AI can do and what responsible educators should decide.",
          "question": "Which part of this project would you change, and how would you know it helped?",
          "minutes": 30,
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
          "model": {
            "scenario": "The team has readings from two gates. Students can use a tool to help prepare a public briefing. The transport lead wants to know whether changing gates would help.",
            "responses": [
              "Ask students to check where and when readings were taken, then defend a proposal to the transport lead.",
              "Give students an AI recommendation based on the chart and rehearse how to present it to the transport lead."
            ],
            "why": "A confident delivery can hide an unfair comparison. Ask who decided that the readings could support the recommendation."
          },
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
            "model": {
              "kind": "single",
              "prompt": "Which plan gives the air quality project a real purpose for learners?",
              "options": [
                [
                  "Have learners test claims against local data and propose action to a real audience.",
                  1,
                  "A proposal becomes useful when someone can question the evidence and act on the findings."
                ],
                [
                  "Use a simulated audience to make time for another round of drafting.",
                  0,
                  "A simulation can help prepare, but it does not replace learning from genuine stakeholders."
                ],
                [
                  "Rehearse a confident public explanation of a report produced by AI.",
                  0,
                  "Explanation helps, but students still need to investigate, use evidence and make decisions."
                ]
              ],
              "takeaway": "A proposal becomes useful when someone can question the evidence and act on the findings."
            },
            "practice": [
              {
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
              {
                "kind": "classify",
                "prompt": "Which ideas could the team use and which need changing first?",
                "categories": [
                  "Ready to try",
                  "Change the plan"
                ],
                "items": [
                  [
                    "Let a tool set support levels from one class survey.",
                    1,
                    "MTSS decisions cannot be automated from one indicator."
                  ],
                  [
                    "Offer approved vocabulary help while students study the readings.",
                    0,
                    "Access is widened and reasoning remains student-owned."
                  ],
                  [
                    "Invite people who use the gates to question the proposals.",
                    0,
                    "Authentic feedback and connection strengthen the project."
                  ],
                  [
                    "Group learners by uploading private records to a public tool.",
                    1,
                    "Privacy and unsupported grouping are unacceptable."
                  ]
                ],
                "takeaway": "A tool can help with vocabulary. Decisions about individual support need relevant evidence and responsible people."
              }
            ],
            "apply": {
              "kind": "order",
              "prompt": "Plan the inquiry from the first question to the next teaching decision. What depends on what?",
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
            "transfer": {
              "kind": "single",
              "prompt": "A PE teacher wants a tool to plan individual workouts from a single fitness test. Which response best protects learners?",
              "options": [
                [
                  "Approve an automated routine for each learner if their test score seems plausible.",
                  0,
                  "One score is not enough to design a safe, personal exercise plan."
                ],
                [
                  "Check needs against school guidance and other evidence, then offer safe choices.",
                  1,
                  "One score gives a partial picture. Follow school guidance, check individual needs and offer suitable choices with a teacher responsible."
                ],
                [
                  "Set one common routine for the class to avoid comparing individual test scores.",
                  0,
                  "Avoiding AI does not remove the need for safe, inclusive teaching."
                ]
              ],
              "takeaway": "One score gives a partial picture. Follow school guidance, check individual needs and offer suitable choices with a teacher responsible."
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
          },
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
          "opening": "A group proposes moving the school pick-up point. Their air quality chart looks convincing. The student who noticed a problem with the readings has barely spoken. How will that concern reach the final proposal?",
          "cases": {
            "look": {
              "kind": "single",
              "heading": "A family asks about fairness",
              "story": "“Our child used a paper map. Another group used AI for their presentation. How can you judge them fairly?” The goal was to use evidence to recommend a safer route.",
              "prompt": "Which response gives the family something they can check?",
              "options": [
                [
                  "“We assess how each learner used evidence. Your child’s sketch shows why the route changed. We can look at it together.”",
                  1,
                  "A shared criterion and a concrete example make fairness visible."
                ],
                [
                  "“We used the same software to score every presentation.”",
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
            "trial": {
              "kind": "single",
              "heading": "A contribution in a diagram",
              "story": "A learner draws a route showing that the proposed gate adds two crossings. The group changes its plan. The learner does not speak during the final pitch.",
              "prompt": "Which record best shows how this learner influenced the decision?",
              "options": [
                [
                  "The list of students who spoke during the pitch.",
                  0,
                  "A speaking list would miss the contribution that changed the route."
                ],
                [
                  "The final proposal with the names of the group.",
                  0,
                  "Membership does not show which choice changed."
                ],
                [
                  "The sketch alongside the route change it prompted.",
                  1,
                  "The sketch and the revised route let a listener trace the idea. Ask the learner how they want to be credited."
                ]
              ],
              "takeaway": "The sketch and the revised route let a listener trace the idea. Ask the learner how they want to be credited."
            },
            "rethink": {
              "kind": "single",
              "heading": "A single fitness score",
              "story": "Two students record the same result. One wants to build confidence and the other enjoys a challenge. The teacher is checking what adaptations are appropriate.",
              "prompt": "What can the score alone support?",
              "options": [
                [
                  "A shared exercise plan at the same level of effort.",
                  0,
                  "The result gives no information about individual needs or circumstances."
                ],
                [
                  "A description of performance on that particular test.",
                  1,
                  "Use the score as one observation. Follow school guidance and talk with each learner before agreeing on suitable choices."
                ],
                [
                  "A conclusion that both students need the same goal.",
                  0,
                  "The students have already described different goals."
                ]
              ],
              "takeaway": "Use the score as one observation. Follow school guidance and talk with each learner before agreeing on suitable choices."
            }
          },
          "predictions": [
            "What would reassure a family that a child still made the story choices?",
            "What would you show a family questioning AI feedback on an essay?",
            "How would you explain a language support without revealing another learner’s needs?",
            "How would you answer a family worried that paid tools give an advantage?"
          ],
          "reflection": "Which example of the learner’s thinking could you share, and which details must stay private?"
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
