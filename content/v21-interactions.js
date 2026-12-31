/* AI Capacity × Judgement V2.1 — module-specific application, transfer and synthesis.
 * Requires curriculum, senior curriculum, investigations and progression to be loaded first.
 * No free-text responses are required.
 */
const V21_GRADE_DEMAND={
  6:{verb:"notice and compare",evidence:"one clear independent check",decision:"keep your own thinking visible",label:"Notice"},
  7:{verb:"test and verify",evidence:"more than one case or source",decision:"explain why the evidence changes your choice",label:"Verify"},
  8:{verb:"analyse and design",evidence:"a comparison of alternatives and perspectives",decision:"make the trade-off visible",label:"Design"},
  9:{verb:"evaluate and challenge",evidence:"edge cases, limitations and consequences",decision:"challenge the strongest assumption",label:"Challenge"},
 10:{verb:"transfer and defend",evidence:"agreed criteria, evidence and limitations",decision:"justify the approach against an alternative",label:"Defend"},
 11:{verb:"investigate and architect",evidence:"provenance, boundaries and failure conditions",decision:"set conditions and controls before use",label:"Architect"},
 12:{verb:"stress-test and steward",evidence:"failure, redress, accountability and wider impact",decision:"assign responsibility and a route to correction",label:"Steward"}
};
// Ordered tasks keep their original interaction type. For choices, 1 marks a valid answer.
// Sort rows use the category index instead. The reason is shared after a decision.
const V21_APPLY = {
  "6-A1": {
    "kind": "sort",
    "prompt": "The poster calls the animal a new discovery and names a study. Sort the actions. Which ones help you check the claim?",
    "categories": [
      "Helps",
      "Does not help"
    ],
    "items": [
      [
        "Look up the animal study the writing tool names.",
        0
      ],
      [
        "Trust the answer because it sounds sure.",
        1
      ],
      [
        "Check the animal’s markings in a science book.",
        0
      ],
      [
        "Count how many long words it uses.",
        1
      ]
    ],
    "clue": "Would this give you evidence about the animal or just tell you how the answer sounds?",
    "explanation": "A study or a science book can help you identify an animal. You still need school records to check “first ever”."
  },
  "6-A2": {
    "kind": "sequence",
    "prompt": "You fixed the directions by thinking about the reader first. How would you improve a science explanation for the same buddy? Put the steps in order.",
    "steps": [
      "Decide what the student needs to learn.",
      "Use that goal to ask for a simple example.",
      "Compare the new example with the class book.",
      "Fix any errors you found before sharing."
    ],
    "clue": "What should the reader learn? Decide that before asking for an example. Check the example before you edit it.",
    "explanation": "You gave the tool a clear goal, checked its example and fixed the errors before sharing.",
    "start": [
      1,
      3,
      0,
      2
    ]
  },
  "6-A3": {
    "kind": "single",
    "prompt": "Your sign helps people find the shelf. Now the cups need a better place to sit. An AI tool suggests hooks. You drew a tray. Which test uses both ideas?",
    "options": [
      [
        "Try hooks on an empty wall.",
        0
      ],
      [
        "Try a second tray under mine.",
        0
      ],
      [
        "Try hooks above my tray.",
        1
      ]
    ],
    "clue": "Find the part from your sketch and the part from the tool in the same test.",
    "explanation": "Trying hooks above the tray lets you see whether the two parts work together."
  },
  "6-B1": {
    "kind": "multi",
    "prompt": "You chose what to write in the letter. In maths, the goal is to solve a problem yourself. Which actions still give you practice?",
    "options": [
      [
        "Try a question yourself.",
        1
      ],
      [
        "Copy the answers onto your sheet.",
        0
      ],
      [
        "Ask for a finished sheet to hand in.",
        0
      ],
      [
        "Use an allowed hint, then try a new problem.",
        1
      ]
    ],
    "clue": "After using the help, would you still have a problem to work out yourself?",
    "explanation": "Trying first and then working on a fresh problem shows which steps you can do on your own."
  },
  "6-B2": {
    "kind": "sort",
    "prompt": "A classmate asks how you checked the number on the sign. Which actions helped you find out what it meant?",
    "categories": [
      "Helps",
      "Does not help"
    ],
    "items": [
      [
        "Ask for the number in bold.",
        1
      ],
      [
        "Find the report that counted it.",
        0
      ],
      [
        "Check the date and group in the report.",
        0
      ],
      [
        "Trust it because it has many digits.",
        1
      ]
    ],
    "clue": "Would the action tell you who counted what, or only change how the number looks?",
    "explanation": "The original report tells you what the group counted and when. Extra digits cannot tell you that."
  },
  "6-B3": {
    "kind": "sequence",
    "prompt": "The chat now asks why your friend missed the match. Put the steps in order to keep their health details private.",
    "steps": [
      "Stop before typing any details.",
      "Show the request to a trusted adult.",
      "With the adult, choose a made-up example.",
      "Check the example for real details before using it."
    ],
    "clue": "Which action keeps the details out of the chat while you find an adult to help?",
    "explanation": "Pausing first gives you time to get help and use a made-up example safely.",
    "start": [
      2,
      0,
      3,
      1
    ]
  },
  "7-A1": {
    "kind": "sequence",
    "prompt": "Back in the garden, the app struggles in bright light. Put your test in order.",
    "steps": [
      "Choose the two kinds of leaf to compare.",
      "Take new photos of both kinds in sun and shade.",
      "Run the app on those photos and record its guesses.",
      "Compare the mistakes in sun and shade."
    ],
    "clue": "Decide what to photograph before taking the pictures. You need guesses to compare mistakes.",
    "explanation": "Testing both kinds in both places helps separate the effect of light from the kind of leaf.",
    "start": [
      3,
      2,
      1,
      0
    ]
  },
  "7-A2": {
    "kind": "single",
    "prompt": "Of the five suggested papers, three open in the library. Nobody can find the other two. How many original papers can you check now?",
    "options": [
      [
        "Two",
        0
      ],
      [
        "Three",
        1
      ],
      [
        "Five",
        0
      ]
    ],
    "clue": "Count the papers you can actually read.",
    "explanation": "You can check three papers. You still need to see whether they answer your question."
  },
  "7-A3": {
    "kind": "multi",
    "prompt": "The edited message asks the school to cancel the bus. Which steps help you keep your own meaning?",
    "options": [
      [
        "Keep the whole edit because it reads smoothly.",
        0
      ],
      [
        "Compare the new point with your first draft.",
        1
      ],
      [
        "Keep useful wording and put your meaning back.",
        1
      ],
      [
        "Use a sentence you cannot explain.",
        0
      ]
    ],
    "clue": "Could you show the editor what you meant before the tool changed it?",
    "explanation": "Your draft lets you spot the change. You can keep useful phrases while restoring your request."
  },
  "7-B1": {
    "kind": "sort",
    "prompt": "Back at debate practice, sort each action by whether it helps you practise giving your own reasons.",
    "categories": [
      "Helps",
      "Does not help"
    ],
    "items": [
      [
        "Write your reason before asking for feedback.",
        0
      ],
      [
        "Ask AI to supply every reason.",
        1
      ],
      [
        "Copy a paragraph and change only the names.",
        1
      ],
      [
        "Try a new example without hints.",
        0
      ]
    ],
    "clue": "Who comes up with the reason after each action?",
    "explanation": "A question can guide your thinking. Supplying every reason leaves you with nothing to work out."
  },
  "7-B2": {
    "kind": "sequence",
    "prompt": "Now put the checks for the skate park story in order.",
    "steps": [
      "Pick the exact claim to check.",
      "Follow its links to the first report.",
      "Compare that report with a separate record.",
      "Use the comparison to decide what to share."
    ],
    "clue": "What exactly are you checking? Trace those words before comparing two accounts.",
    "explanation": "Knowing where the story started helps you spot copies and look for an independent record.",
    "start": [
      2,
      3,
      0,
      1
    ]
  },
  "7-B3": {
    "kind": "single",
    "prompt": "The photographer and school agree to a public poster. Who still needs to choose whether to appear in the photo?",
    "options": [
      [
        "The classmate in the photo",
        1
      ],
      [
        "The person who prints the poster",
        0
      ],
      [
        "The person who orders the paper",
        0
      ]
    ],
    "clue": "Think about the person visitors would recognise.",
    "explanation": "The classmate in the photo needs a choice about being seen in public."
  },
  "8-A1": {
    "kind": "single",
    "prompt": "Two tools still disagree about the bus. With the current timetable in front of you, what would you check?",
    "options": [
      [
        "Match each time to the next available route.",
        0
      ],
      [
        "Match each time to the most common reply.",
        0
      ],
      [
        "Match each time to the same route and date.",
        1
      ]
    ],
    "clue": "A departure time belongs to a particular journey. Which details identify it?",
    "explanation": "Matching the route and date lets you check both times against the right entry."
  },
  "8-A2": {
    "kind": "multi",
    "prompt": "You have the first AI draft of the queue report. Which checks and changes belong before publication?",
    "options": [
      [
        "Match claims to original records.",
        1
      ],
      [
        "Treat every number in the draft as confirmed.",
        0
      ],
      [
        "Correct errors and explain the changes.",
        1
      ],
      [
        "Name any evidence that is still missing.",
        1
      ]
    ],
    "clue": "Look for steps that deal with the original records, mistakes and gaps.",
    "explanation": "Readers can see what you checked, what you corrected and what you still don’t know."
  },
  "8-A3": {
    "kind": "sort",
    "prompt": "Visitors are still getting lost. Sort the responses by whether they help you find and fix the problem.",
    "categories": [
      "Helps",
      "Does not help"
    ],
    "items": [
      [
        "Ask only the design team for praise.",
        1
      ],
      [
        "Watch users try a real task.",
        0
      ],
      [
        "Add more features before finding the problem.",
        1
      ],
      [
        "Retest the part you changed.",
        0
      ]
    ],
    "clue": "Will the team learn where a visitor gets stuck or whether a change works?",
    "explanation": "Watching visitors try the route gives the team evidence for the next change."
  },
  "8-B1": {
    "kind": "sequence",
    "prompt": "Put the steps for practising mental maths at the stall in order.",
    "steps": [
      "Identify the skill you must practise yourself.",
      "Work out the answer in your head.",
      "Use an allowed tool to check your answer.",
      "Explain any difference between the two results."
    ],
    "clue": "Which part must happen before you see a result on the screen?",
    "explanation": "You can compare your thinking with the calculator once you’ve made your own attempt.",
    "start": [
      3,
      0,
      2,
      1
    ]
  },
  "8-B2": {
    "kind": "single",
    "prompt": "Two posts fit. Most replies come first. Art has three replies, drama eight and coding five. Which post drops off the screen?",
    "options": [
      [
        "Art",
        1
      ],
      [
        "Drama",
        0
      ],
      [
        "Coding",
        0
      ]
    ],
    "clue": "Order all three from most to fewest. Where is the cut-off?",
    "explanation": "Drama and coding take the two spaces. Art is third."
  },
  "8-B3": {
    "kind": "multi",
    "prompt": "The faster timetable leaves some students without a class. Which actions help them get it back?",
    "options": [
      [
        "Keep the timetable because the average is better.",
        0
      ],
      [
        "Ask the students what went wrong.",
        1
      ],
      [
        "Arrange a human review of missing classes.",
        1
      ],
      [
        "Publish names so everyone can check the list.",
        0
      ]
    ],
    "clue": "Who knows what went wrong? Who can change the bookings?",
    "explanation": "The students can describe the problem and a person with authority can review the missing lessons."
  },
  "9-A1": {
    "kind": "multi",
    "prompt": "The supplier shows you four easy successes. What other evidence would help you judge the bot?",
    "options": [
      [
        "Results on unusual but possible cases.",
        1
      ],
      [
        "The number and type of mistakes.",
        1
      ],
      [
        "A new percentage that leaves out difficult cases.",
        0
      ],
      [
        "A test using questions from the intended users.",
        1
      ]
    ],
    "clue": "Look for who tried the bot, what they asked and what went wrong.",
    "explanation": "Questions from likely users, exceptions and a record of errors reveal gaps in the demonstration."
  },
  "9-A2": {
    "kind": "sort",
    "prompt": "The AI newsletter draft was fast but left out two conditions. Sort the ways to compare the methods.",
    "categories": [
      "Helps",
      "Does not help"
    ],
    "items": [
      [
        "Count the time needed to correct both omissions.",
        0
      ],
      [
        "Score both methods against the same rules.",
        0
      ],
      [
        "Ignore details that take time to check.",
        1
      ],
      [
        "Measure only how quickly the first draft appears.",
        1
      ]
    ],
    "clue": "Does each method include the work needed to produce a correct notice?",
    "explanation": "A fair comparison counts the time spent finding and fixing both omissions."
  },
  "9-A3": {
    "kind": "sequence",
    "prompt": "The image gives a misleading impression of who builds robots. Put the revision steps in order.",
    "steps": [
      "Identify the misleading detail.",
      "Ask people how they interpret that detail.",
      "Use their feedback to revise the image.",
      "Test whether the new version changed the message."
    ],
    "clue": "Identify the detail first. When would feedback help you decide what to change?",
    "explanation": "Testing the revised image with viewers tells you whether the message changed.",
    "start": [
      1,
      2,
      3,
      0
    ]
  },
  "9-B1": {
    "kind": "single",
    "prompt": "Sam closes the chat and wants help today without showing classmates. Which route meets both needs?",
    "options": [
      [
        "A meeting with the adviser next week",
        0
      ],
      [
        "A private meeting with an adult on duty",
        1
      ],
      [
        "A class discussion at lunch today",
        0
      ]
    ],
    "clue": "Check when help is available and who would see the message.",
    "explanation": "An adult on duty can talk privately today."
  },
  "9-B2": {
    "kind": "multi",
    "prompt": "Which checks would help establish what the speaker actually said?",
    "options": [
      [
        "Count how often the clip was shared.",
        0
      ],
      [
        "Find the full speech and date.",
        1
      ],
      [
        "Trust a single detector score.",
        0
      ],
      [
        "Compare with reporting from people who were there.",
        1
      ]
    ],
    "clue": "Find the surrounding words and a separate account of the event.",
    "explanation": "The full speech provides context. A witness can help check what happened."
  },
  "9-B3": {
    "kind": "sort",
    "prompt": "Sort the ways to judge the café’s automatic filter.",
    "categories": [
      "Helps",
      "Does not help"
    ],
    "items": [
      [
        "Count only the money saved.",
        1
      ],
      [
        "Assume rejected applicants were unsuitable.",
        1
      ],
      [
        "Check who was wrongly rejected.",
        0
      ],
      [
        "Test whether a person can correct a mistake.",
        0
      ]
    ],
    "clue": "Would the check reveal a qualified person who was overlooked?",
    "explanation": "Reviewing decisions alongside savings tells you who gained and who lost an opportunity."
  },
  "10-A1": {
    "kind": "sort",
    "prompt": "The supplier promises perfect accuracy for every group. Sort the actions by whether they test that promise.",
    "categories": [
      "Helps",
      "Does not help"
    ],
    "items": [
      [
        "Request the number of tests and errors for each group.",
        0
      ],
      [
        "Use the best demonstration as the final score.",
        1
      ],
      [
        "Combine all errors without checking which groups were affected.",
        1
      ],
      [
        "Compare missed cases and false alarms with a simple rule.",
        0
      ]
    ],
    "clue": "Would each action show you where the product struggles?",
    "explanation": "Checking results by group can reveal a pattern that disappears in the total."
  },
  "10-A2": {
    "kind": "sequence",
    "prompt": "The AI notice needs more editing. Put the steps for comparing both methods in order.",
    "steps": [
      "Agree on measures of success.",
      "Test both methods on the same task.",
      "Add checking and editing time to each result.",
      "Use the totals and quality scores to justify your choice."
    ],
    "clue": "Agree on success before starting. What work belongs in the final time?",
    "explanation": "Counting edits and checking quality lets you justify the choice against the deadline.",
    "start": [
      3,
      1,
      0,
      2
    ]
  },
  "10-A3": {
    "kind": "single",
    "prompt": "Visitors reach the correct floor but cannot identify the office door. What should you test first?",
    "options": [
      [
        "Labels on the doors",
        1
      ],
      [
        "Labels at the lift entrance downstairs",
        0
      ],
      [
        "Labels at the front gate",
        0
      ]
    ],
    "clue": "Start where visitors last knew they were on the right route.",
    "explanation": "Testing door labels targets the choice visitors could not make."
  },
  "10-B1": {
    "kind": "multi",
    "prompt": "You wrote one section without AI. Which reasons would help you explain that choice?",
    "options": [
      [
        "Show how the step builds a skill you need.",
        1
      ],
      [
        "Assume that anyone using a tool is cheating.",
        0
      ],
      [
        "Explain which decisions you must defend yourself.",
        1
      ],
      [
        "Show what changed when you worked independently.",
        1
      ]
    ],
    "clue": "Identify the skill, the decisions and what your independent attempt showed.",
    "explanation": "Your explanation connects working independently with the thinking you need to demonstrate."
  },
  "10-B2": {
    "kind": "sort",
    "prompt": "Sort the approaches to writing the tutor slide. Which help you reach a fair conclusion?",
    "categories": [
      "Helps",
      "Does not help"
    ],
    "items": [
      [
        "Pick the headline with the largest number.",
        1
      ],
      [
        "Compare what the two studies measured.",
        0
      ],
      [
        "Describe the limits of each sample.",
        0
      ],
      [
        "Treat disagreement as proof that both studies failed.",
        1
      ]
    ],
    "clue": "Can the reader see what was actually measured in each study?",
    "explanation": "Checking measures and limits lets you explain the disagreement without guessing."
  },
  "10-B3": {
    "kind": "sequence",
    "prompt": "Students cannot challenge the list yet. Put the steps for designing and testing an appeal in order.",
    "steps": [
      "Find out how affected people can ask for help.",
      "Design a review route around those needs.",
      "Try the route with a fictional error.",
      "Use the trial to fix gaps before launch."
    ],
    "clue": "Understand what students need before designing the route. Try it with a made-up error.",
    "explanation": "A trial reveals delays while there’s still time to fix them.",
    "start": [
      2,
      3,
      1,
      0
    ]
  },
  "11-A1": {
    "kind": "sequence",
    "prompt": "The supplier’s score comes from another school. Order the steps for evaluating the service here. Put the steps in order.",
    "steps": [
      "Define the new population and the errors that matter.",
      "Build an independent test set that reflects those needs.",
      "Compare the system with a simpler method on those cases.",
      "Report which groups face errors and limit your recommendation."
    ],
    "clue": "Define local needs before choosing cases. Compare both methods before recommending one.",
    "explanation": "An independent local comparison shows which groups the recommendation can cover.",
    "start": [
      3,
      0,
      1,
      2
    ]
  },
  "11-A2": {
    "kind": "single",
    "prompt": "Paragraphs 2 and 4 cite the unverified paper. Paragraph 3 uses another study. Which paragraphs need checking because of this reference?",
    "options": [
      [
        "2 and 3",
        0
      ],
      [
        "2 and 4",
        1
      ],
      [
        "3 and 4",
        0
      ]
    ],
    "clue": "Follow the citation wherever it appears. Which paragraph has independent support?",
    "explanation": "Both uses of the paper need checking. Paragraph 3 relies on separate evidence."
  },
  "11-A3": {
    "kind": "multi",
    "prompt": "A translated route confuses visitors. Which results locate the problem or test a repair?",
    "options": [
      [
        "The designer can complete the original route.",
        0
      ],
      [
        "A user identifies where the translated route fails.",
        1
      ],
      [
        "A repeat test shows whether the revised label helps.",
        1
      ],
      [
        "A translation tool gives its own work a high score.",
        0
      ]
    ],
    "clue": "Look for a specific point of difficulty and evidence from the next attempt.",
    "explanation": "A visitor can locate the confusing label. A repeat test shows whether revising it helped."
  },
  "11-B1": {
    "kind": "sort",
    "prompt": "Sort the actions by whether they demonstrate ownership of the argument.",
    "categories": [
      "Helps",
      "Does not help"
    ],
    "items": [
      [
        "Defend the choice of sources without the draft.",
        0
      ],
      [
        "Memorise a generated paragraph word for word.",
        1
      ],
      [
        "Answer a new objection using the evidence.",
        0
      ],
      [
        "Treat fluent delivery as proof of understanding.",
        1
      ]
    ],
    "clue": "Could the student respond if you changed one detail in a source?",
    "explanation": "Explaining a choice or revising a claim makes the reasoning visible."
  },
  "11-B2": {
    "kind": "sequence",
    "prompt": "Five reports repeat a tutoring finding. Put the source checks in order.",
    "steps": [
      "Identify the claim that all five repeat.",
      "Map each report to its original evidence.",
      "Compare those sources with a separate study.",
      "Limit the conclusion to what the comparison supports."
    ],
    "clue": "Identify the shared claim before mapping its sources. Save the conclusion until after comparison.",
    "explanation": "The map shows which findings are independent and how far the comparison can go.",
    "start": [
      3,
      2,
      0,
      1
    ]
  },
  "11-B3": {
    "kind": "single",
    "prompt": "Staff have found students whose Korean requests were missed. Which result would show whether the problem was put right?",
    "options": [
      [
        "How many had their request translated",
        0
      ],
      [
        "How many received an automatic reply",
        0
      ],
      [
        "How many received the requested support",
        1
      ]
    ],
    "clue": "Follow the request beyond the moment staff reopen it.",
    "explanation": "Receiving the support answers the student’s original need."
  },
  "12-A1": {
    "kind": "single",
    "prompt": "The agent wants live files after a fictional booking fails. Which test stays within the original permission?",
    "options": [
      [
        "Retry the failed input in the practice system.",
        1
      ],
      [
        "Retry a working input in the practice system.",
        0
      ],
      [
        "Retry the failed input using the live directory.",
        0
      ]
    ],
    "clue": "Reproduce the failure without changing who or what the agent can reach.",
    "explanation": "Replaying the failed input in the practice system preserves the agreed limits."
  },
  "12-A2": {
    "kind": "multi",
    "prompt": "An unchecked alert reached families. Which controls could prevent a repeat or limit the harm?",
    "options": [
      [
        "Publish first and let readers challenge errors.",
        0
      ],
      [
        "Require an independently checked source.",
        1
      ],
      [
        "Stop release when approval is missing.",
        1
      ],
      [
        "Rehearse a correction and a manual alternative.",
        1
      ]
    ],
    "clue": "Check the source, the decision to release and the plan if delivery goes wrong.",
    "explanation": "A checked source, a required approval and a rehearsed fallback protect different stages."
  },
  "12-A3": {
    "kind": "sort",
    "prompt": "Sort the evidence for the claim that the club finder improved access.",
    "categories": [
      "Helps",
      "Does not help"
    ],
    "items": [
      [
        "The audience applauds the demo.",
        1
      ],
      [
        "More users complete the same task after the revision.",
        0
      ],
      [
        "The design team predicts that every user will benefit.",
        1
      ],
      [
        "Users who struggled before can explain how the fix helped.",
        0
      ]
    ],
    "clue": "What happened to students trying to join? What would let you compare that result?",
    "explanation": "Observed outcomes and a fair comparison support a stronger claim than predictions or applause."
  },
  "12-B1": {
    "kind": "sequence",
    "prompt": "Your supervisor wants AI used throughout. Order your review of the feedback task. Put the steps in order.",
    "steps": [
      "Define the purpose and your duty to the people affected.",
      "Compare possible forms of help against that duty.",
      "Test the safest suitable option under agreed limits.",
      "Use the results to defend or revise your boundary."
    ],
    "clue": "Start with the duty you owe the students. Which options meet it? Test before deciding.",
    "explanation": "A limited trial gives you evidence for keeping or changing the boundary.",
    "start": [
      2,
      1,
      3,
      0
    ]
  },
  "12-B2": {
    "kind": "single",
    "prompt": "One study tests immediately and another after a delay. Which comparison would isolate timing most closely?",
    "options": [
      [
        "Two different tasks at the same delay",
        0
      ],
      [
        "The same task at two different delays",
        1
      ],
      [
        "Two different tasks with two different delays",
        0
      ]
    ],
    "clue": "Keep the task constant. Which other feature needs to vary?",
    "explanation": "Using the same task at two delays makes timing the difference under investigation."
  },
  "12-B3": {
    "kind": "multi",
    "prompt": "The shortlist is already public. Which actions protect the affected groups?",
    "options": [
      [
        "Pause the action causing harm.",
        1
      ],
      [
        "Offer a clear explanation and human review.",
        1
      ],
      [
        "Wait until after launch to tell affected people.",
        0
      ],
      [
        "Test the correction before restarting.",
        1
      ]
    ],
    "clue": "Consider immediate harm, a route to challenge decisions and evidence for restarting.",
    "explanation": "Pausing, explaining, reviewing and testing each address a different part of the failure."
  }
};
const V21_TRANSFER = {
  "6-A1": {
    "context": "A screen labels a museum object “bronze bell”. Its number is 126. Labels can move when a cabinet is cleaned.",
    "prompt": "Which record would tell you what object 126 is?",
    "options": [
      [
        "The museum guide entry for 126",
        1
      ],
      [
        "The label on the next shelf",
        0
      ],
      [
        "The room list for the bronze gallery",
        0
      ]
    ],
    "reason": "The guide links number 126 to the object itself. A loose label could have moved.",
    "hint": "Which record stays linked to the object’s number even if someone moves a label?"
  },
  "6-A2": {
    "context": "A younger child asks what a half means. They have a paper circle but find number words hard.",
    "prompt": "Which request gives them a way to see two equal parts?",
    "options": [
      [
        "Show how to count by twos around the circle.",
        0
      ],
      [
        "Show how to fold the circle in half.",
        1
      ],
      [
        "Show how to draw two circles side by side.",
        0
      ]
    ],
    "reason": "Folding one circle so the edges meet shows two equal parts of one whole.",
    "hint": "What could the child do with the one circle they already have?"
  },
  "6-A3": {
    "context": "Your lunch team tries smaller first servings. People can come back for more. You want to know whether less food ends up in the bin.",
    "prompt": "What would you compare on similar lunch days?",
    "options": [
      [
        "The number of second servings",
        0
      ],
      [
        "The weight of food thrown away",
        1
      ],
      [
        "The weight of a first serving",
        0
      ]
    ],
    "reason": "The bin tells you what was wasted. The serving size tells you what was offered.",
    "hint": "Which number would tell you how much food reached the bin?"
  },
  "6-B1": {
    "context": "Your spelling app can hide words, show the first letter or fill in the whole word. Today you want to find out what you remember unaided.",
    "prompt": "When should the word appear?",
    "options": [
      [
        "When I type the first letter",
        0
      ],
      [
        "Before I hear the word",
        0
      ],
      [
        "After I finish writing",
        1
      ]
    ],
    "reason": "Seeing the word afterwards lets you check your own attempt.",
    "hint": "When could you see the word without getting a hint as you write?"
  },
  "6-B2": {
    "context": "A chat says a player scored 32 points in Friday’s game. You find Friday’s score sheet.",
    "prompt": "Where on the sheet would you look?",
    "options": [
      [
        "The player’s row under points",
        1
      ],
      [
        "The team’s row under points",
        0
      ],
      [
        "The player’s row under minutes",
        0
      ]
    ],
    "reason": "Match both the person and the unit. Playing for 32 minutes is different from scoring 32 points.",
    "hint": "Find the player first. Then check what the column counts."
  },
  "6-B3": {
    "context": "The class wants a poster about a fictional team. The teacher asks for invented names and drawings. Three drafts are ready.",
    "prompt": "Which draft meets both rules?",
    "options": [
      [
        "A real captain with a hand-drawn face",
        0
      ],
      [
        "An invented captain with a class photo",
        0
      ],
      [
        "An invented captain with a hand-drawn face",
        1
      ]
    ],
    "reason": "You can tell the whole story without sharing a classmate’s name or image.",
    "hint": "Check the name and the picture separately. Could either one identify a real person?"
  },
  "7-A1": {
    "context": "A plant app works indoors. It struggles after rain. You have one plant, a lamp and a camera.",
    "prompt": "Which two photos test the effect of water alone?",
    "options": [
      [
        "Dry and wet under the lamp",
        1
      ],
      [
        "Dry indoors and wet outdoors",
        0
      ],
      [
        "Wet in shade and wet under the lamp",
        0
      ]
    ],
    "reason": "Hold the light and distance steady while you change the wetness of the leaves.",
    "hint": "Which pair changes only the water on the plant?"
  },
  "7-A2": {
    "context": "Two links about an old bridge fail. The report says the bridge first opened in 1952. You find three dated records.",
    "prompt": "Which record could verify that year directly?",
    "options": [
      [
        "A photo of repairs to the bridge",
        0
      ],
      [
        "A plan for the first road to the bridge",
        0
      ],
      [
        "A newspaper account of the opening day",
        1
      ]
    ],
    "reason": "A report from the day can date the actual opening. Plans and repairs may have different dates.",
    "hint": "Which record describes the day the bridge actually opened?"
  },
  "7-A3": {
    "context": "“We could cycle to school” became “Everyone must cycle.” The writer wants to offer a choice.",
    "prompt": "Which replacement keeps that meaning?",
    "options": [
      [
        "Cycling is our new rule.",
        0
      ],
      [
        "Cycling is an option for us.",
        1
      ],
      [
        "Cycling is what we all do.",
        0
      ]
    ],
    "reason": "An option leaves the decision open. A rule or a statement about everyone changes the claim.",
    "hint": "Would the reader still be free to say no?"
  },
  "7-B1": {
    "context": "A student worked out one equation and copied the next five. A teacher wants to know whether the method makes sense to them.",
    "prompt": "Which question would show that most clearly?",
    "options": [
      [
        "“Which step came next in yesterday’s worked example?”",
        0
      ],
      [
        "“Why does your next step work on this new equation?”",
        1
      ],
      [
        "“How many steps were in the first equation?”",
        0
      ]
    ],
    "reason": "Giving a reason on an unfamiliar problem shows more than recalling a sequence.",
    "hint": "Which question asks the student to explain a step on a problem they haven’t copied?"
  },
  "7-B2": {
    "context": "Three websites describe a local march using the same words. All cite a newspaper story.",
    "prompt": "Which source could give a separate account of the march?",
    "options": [
      [
        "A translation of the newspaper story",
        0
      ],
      [
        "A timeline drawn from the three sites",
        0
      ],
      [
        "A diary by someone who walked in it",
        1
      ]
    ],
    "reason": "Trace each account back to the observer. A translation can still come from the same reporter.",
    "hint": "Who saw the march independently of the newspaper story?"
  },
  "7-B3": {
    "context": "A pupil agreed to a class photograph in a printed yearbook. A club wants to turn it into an AI portrait for its public page.",
    "prompt": "Which use did the pupil already agree to?",
    "options": [
      [
        "A class photo in the yearbook",
        1
      ],
      [
        "A portrait in the yearbook",
        0
      ],
      [
        "A class photo on the club page",
        0
      ]
    ],
    "reason": "Changing the picture or the audience needs a new conversation. Check school rules too.",
    "hint": "Which audience and which form of the picture did the pupil agree to?"
  },
  "8-A1": {
    "context": "Two tools describe the same clip. Only one mentions a bell. One tool may have received a silent copy.",
    "prompt": "What would you compare before scoring the descriptions?",
    "options": [
      [
        "The lengths of the written descriptions",
        0
      ],
      [
        "The sound tracks each tool received",
        1
      ],
      [
        "The file names of the two copies",
        0
      ]
    ],
    "reason": "Hearing a bell depends on whether the recording included sound.",
    "hint": "Could both tools hear the same sounds?"
  },
  "8-A2": {
    "context": "A summary says “everyone agreed”. In an interview, one student says “I agreed at first, until the price changed.”",
    "prompt": "Which phrase explains why the speaker changed their mind?",
    "options": [
      [
        "“until the price changed”",
        1
      ],
      [
        "“I agreed”",
        0
      ],
      [
        "“at first”",
        0
      ]
    ],
    "reason": "The speaker changed their mind. Check the rest of the answer before quoting its first words.",
    "hint": "Look for the point where the student stopped agreeing. What changed?"
  },
  "8-A3": {
    "context": "A family guide has the correct room number. Three visitors turn at the first of two staircases when they need the second.",
    "prompt": "Where would you test a new direction first?",
    "options": [
      [
        "At the classroom door",
        0
      ],
      [
        "Inside the second staircase",
        0
      ],
      [
        "At the first staircase",
        1
      ]
    ],
    "reason": "Help people at the point where they choose the wrong route.",
    "hint": "Where do visitors make the first wrong turn?"
  },
  "8-B1": {
    "context": "An app measures a room at 32 m². Your aim is to practise estimating area before measuring.",
    "prompt": "Which entry on your worksheet should come first?",
    "options": [
      [
        "The measured area rounded to the nearest ten",
        0
      ],
      [
        "My rough area from counting floor tiles",
        1
      ],
      [
        "The gap between my result and the app",
        0
      ]
    ],
    "reason": "An estimate needs to come before the measurement if it is to test your judgement.",
    "hint": "Could the number on the app influence the estimate?"
  },
  "8-B2": {
    "context": "A feed now puts posts with most replies first. The drama post goes from 2nd to 8th. Chess moves from 8th to 2nd. Art stays 4th.",
    "prompt": "Which group lost visibility under this rule?",
    "options": [
      [
        "Chess",
        0
      ],
      [
        "Art",
        0
      ],
      [
        "Drama",
        1
      ]
    ],
    "reason": "Moving from second to eighth puts drama further down the screen.",
    "hint": "Look for the post that started near the top and moved down."
  },
  "8-B3": {
    "context": "Two groups share ten late sessions. One group has eight of them. The planner reports five per group on average.",
    "prompt": "Which display would show how the ten late sessions were divided between the two groups?",
    "options": [
      [
        "Late sessions by group",
        1
      ],
      [
        "All sessions by weekday",
        0
      ],
      [
        "Late sessions by room",
        0
      ]
    ],
    "reason": "Show how late slots are shared and give each group a way to request a different slot.",
    "hint": "Which display shows the actual number for each group?"
  },
  "9-A1": {
    "context": "A product passes every classroom test in quiet rooms. The canteen is noisy. No one tested a crowd.",
    "prompt": "Where is the current evidence strongest?",
    "options": [
      [
        "A busy lunch queue",
        0
      ],
      [
        "A quiet study room",
        1
      ],
      [
        "An indoor sports final",
        0
      ]
    ],
    "reason": "The test supports use under similar conditions. Crowded rooms still need a trial.",
    "hint": "Where did the team actually run its tests?"
  },
  "9-A2": {
    "context": "A manual analysis takes 30 minutes including checks. The AI draft takes 20 minutes and needs 15 more for checks. The final results are equally accurate.",
    "prompt": "How much time did the AI method save overall?",
    "options": [
      [
        "It took 5 minutes longer.",
        1
      ],
      [
        "It saved 10 minutes.",
        0
      ],
      [
        "It took 15 minutes longer.",
        0
      ]
    ],
    "reason": "With checks, the AI method took 35 minutes. The manual method took 30. Using AI took five minutes longer.",
    "hint": "How many minutes did each method take once the work was ready to use?"
  },
  "9-A3": {
    "context": "A science campaign shows one researcher at a microscope. The project log names two students who built the sensor and an assistant who collected samples.",
    "prompt": "Which change would show the missing contributions?",
    "options": [
      [
        "Show the sensor and the samples beside the microscope.",
        0
      ],
      [
        "Show the sensor builders and the sample collector at work.",
        1
      ],
      [
        "Show the researcher explaining the sensor and samples.",
        0
      ]
    ],
    "reason": "The equipment alone does not show who did the work. Ask the contributors how they want to be represented.",
    "hint": "What did the team do that a picture of one researcher would miss?"
  },
  "9-B1": {
    "context": "A bot tells a friend to keep their conversations secret. They close the chat. Their adviser is away and they want help now.",
    "prompt": "Which suggestion gets private help from a trusted person today?",
    "options": [
      [
        "Book the adviser for next week.",
        0
      ],
      [
        "Read the school’s guide to chat settings.",
        0
      ],
      [
        "Speak to the counsellor on duty.",
        1
      ]
    ],
    "reason": "A trusted adult on duty can help now. There is no need to show the conversation to classmates.",
    "hint": "Who can meet the friend privately today?"
  },
  "9-B2": {
    "context": "Someone shares a clip this morning. The full video was recorded on Monday, edited Tuesday and posted Wednesday.",
    "prompt": "Which day belongs in a caption about when the speaker said it?",
    "options": [
      [
        "Monday",
        1
      ],
      [
        "Tuesday",
        0
      ],
      [
        "Wednesday",
        0
      ]
    ],
    "reason": "The recording date tells you when the words were spoken. Reposting does not change it.",
    "hint": "Which date belongs to the original speech?"
  },
  "9-B3": {
    "context": "A job filter wrongly rejected trained volunteers. The manager fixes the rule before the next round. The current interview list is still open.",
    "prompt": "Which action could restore a chance for the people already rejected?",
    "options": [
      [
        "Include volunteer roles in the next advert.",
        0
      ],
      [
        "Reconsider the volunteer applications from this round.",
        1
      ],
      [
        "Compare volunteer numbers after the next round.",
        0
      ]
    ],
    "reason": "People already excluded need a chance to have their applications reconsidered.",
    "hint": "What can still be changed before interviews finish?"
  },
  "10-A1": {
    "context": "A caption tool scores 99% in a studio. Your school wants it for windy outdoor events.",
    "prompt": "Which independent test would best inform the purchase?",
    "options": [
      [
        "Record missed words during a classroom reading.",
        0
      ],
      [
        "Record delays during a studio interview.",
        0
      ],
      [
        "Record missed words during an outdoor sports day.",
        1
      ]
    ],
    "reason": "Try the intended setting and look at what went wrong. A studio result may not travel.",
    "hint": "Which test recreates the conditions outside your school?"
  },
  "10-A2": {
    "context": "Two reports must be ready within 30 minutes with a source for every figure. One takes 18 minutes plus 15 to recover missing sources. The other takes 27 minutes with sources included.",
    "prompt": "Which is ready at the deadline?",
    "options": [
      [
        "The 27-minute report",
        1
      ],
      [
        "The 18-minute draft after its checks",
        0
      ],
      [
        "Both finished reports",
        0
      ]
    ],
    "reason": "The first method needs 33 minutes to meet both requirements.",
    "hint": "When is each report ready with every source included?"
  },
  "10-A3": {
    "context": "A multilingual service failed for screen reader users trying to book a seat. The team updates the site.",
    "prompt": "Which comparison tests whether that barrier is gone?",
    "options": [
      [
        "Visits by screen reader users before and after",
        0
      ],
      [
        "Completed bookings by mouse users before and after",
        0
      ],
      [
        "Completed bookings by screen reader users before and after",
        1
      ]
    ],
    "reason": "Measure the task that failed with the people who had difficulty.",
    "hint": "Check what visitors could complete with a screen reader before and after the change."
  },
  "10-B1": {
    "context": "A group can ask AI for feedback. They must personally defend the reasons behind their choice of evidence.",
    "prompt": "Which part should each student be ready to do without the tool?",
    "options": [
      [
        "Repeat every sentence of the final draft.",
        0
      ],
      [
        "Explain why one example outweighs another.",
        1
      ],
      [
        "Recall the page layout of the original article.",
        0
      ]
    ],
    "reason": "Defending an argument means explaining how you weighed the evidence.",
    "hint": "Who has to explain why one piece of evidence matters more than another?"
  },
  "10-B2": {
    "context": "Two credible studies find a rise in same-day scores. Only one measures the following week, when the rise disappears.",
    "prompt": "Which claim is supported by both studies?",
    "options": [
      [
        "Scores stayed higher the following week.",
        0
      ],
      [
        "Scores rose on the day of the task.",
        1
      ],
      [
        "Scores returned to baseline the following week.",
        0
      ]
    ],
    "reason": "The studies agree on the immediate change. Only one can speak to the following week.",
    "hint": "Which result was measured in both studies at the same time?"
  },
  "10-B3": {
    "context": "A school tool denies access to a trip. Students can see the reason online, but a mistake would cost them their place.",
    "prompt": "Which permission would make an appeal useful before departure?",
    "options": [
      [
        "The reviewer can restore a place.",
        1
      ],
      [
        "The reviewer can view the original list.",
        0
      ],
      [
        "The reviewer can print a refusal letter.",
        0
      ]
    ],
    "reason": "An explanation is useful. The reviewer also needs authority to fix the error in time.",
    "hint": "What decision needs to change before the bus leaves?"
  },
  "11-A1": {
    "context": "Accuracy drops after a service opens to another language group. The new group also asks harder questions.",
    "prompt": "Which comparison isolates language most closely?",
    "options": [
      [
        "Matched questions in one language under two scoring rules",
        0
      ],
      [
        "Different questions in both languages under one scoring rule",
        0
      ],
      [
        "Matched questions in both languages under one scoring rule",
        1
      ]
    ],
    "reason": "Hold difficulty and the scoring rule steady when testing language.",
    "hint": "Besides language, what else changed between the two groups?"
  },
  "11-A2": {
    "context": "An essay cites a real article. The title fits the topic, but an AI summary may have reversed its conclusion.",
    "prompt": "What would settle whether the citation supports this sentence?",
    "options": [
      [
        "The author entry in the catalogue",
        0
      ],
      [
        "The results passage in the article",
        1
      ],
      [
        "The title in the database record",
        0
      ]
    ],
    "reason": "A real title establishes existence. The passage tells you what the authors found.",
    "hint": "Where would you find the authors’ actual conclusion?"
  },
  "11-A3": {
    "context": "A dashboard hides applicants who leave a field blank. Some applicants cannot access that field. Staff can add one control today.",
    "prompt": "Which control would let staff recover an excluded case?",
    "options": [
      [
        "Show hidden entries for manual review.",
        1
      ],
      [
        "Show the total number of hidden entries.",
        0
      ],
      [
        "Show a warning before the dashboard closes.",
        0
      ]
    ],
    "reason": "A count can reveal the size of the problem. A person needs access to the cases to correct it.",
    "hint": "What would staff need to see to bring an individual application back?"
  },
  "11-B1": {
    "context": "A student presents a polished essay but cannot explain how its evidence supports the main claim. You have time for one follow-up.",
    "prompt": "What would show where the reasoning breaks down?",
    "options": [
      [
        "“How did you organise your notes for this essay?”",
        0
      ],
      [
        "“What headings did you use in the first draft?”",
        0
      ],
      [
        "“How would this second source change your conclusion?”",
        1
      ]
    ],
    "reason": "A new challenge makes the link between evidence and conclusion visible.",
    "hint": "Which question would make the writer connect one source to the main claim?"
  },
  "11-B2": {
    "context": "Five articles trace back to one unverified post about sleep. A team wants independent evidence for the same claim.",
    "prompt": "Which source could add new observations?",
    "options": [
      [
        "A new chart based on the five articles",
        0
      ],
      [
        "A sleep diary study with a separate sample",
        1
      ],
      [
        "A fact sheet summarising the original post",
        0
      ]
    ],
    "reason": "Check the study’s method. A separate sample can bring evidence the post did not supply.",
    "hint": "Who collected new data that could test the same claim about sleep?"
  },
  "11-B3": {
    "context": "A service saves staff time. Its power use and the effectiveness of its appeal process remain unclear.",
    "prompt": "Which two measures address both gaps?",
    "options": [
      [
        "Energy per case and time to correct a wrong decision",
        1
      ],
      [
        "Energy per case and time to send the first reply",
        0
      ],
      [
        "Staff minutes per case and time to correct a wrong decision",
        0
      ]
    ],
    "reason": "A receipt can arrive while a mistake remains. Measure the correction and the energy cost.",
    "hint": "Look for one measure of resource use and one of corrected decisions."
  },
  "12-A1": {
    "context": "An agent claims that a booking succeeded. The reservation failed but a receipt and a travel reminder still appeared.",
    "prompt": "Which record would reveal which later actions used the failed booking?",
    "options": [
      [
        "The total number of receipts sent that afternoon",
        0
      ],
      [
        "The history of entries tied to that booking number",
        1
      ],
      [
        "The text of the final success message",
        0
      ]
    ],
    "reason": "Follow the booking number through each later action to find the extent of the error.",
    "hint": "Which record links the reservation attempt with the receipt and reminder?"
  },
  "12-A2": {
    "context": "Permission to use one source is withdrawn. A draft uses it. An unrelated public notice uses a different source.",
    "prompt": "Which item needs to be held because of the withdrawal?",
    "options": [
      [
        "The notice using a separate public source",
        0
      ],
      [
        "Both items because they share a publication date",
        0
      ],
      [
        "The draft that uses the withdrawn source",
        1
      ]
    ],
    "reason": "Follow the affected source through the workflow. Check permissions before resuming the dependent steps.",
    "hint": "Which document still relies on the source whose permission was withdrawn?"
  },
  "12-A3": {
    "context": "Two tools disagree on whether a resident qualifies for a community service. The policy requires a human decision on disputed cases.",
    "prompt": "Who should decide whether to approve or pause this case?",
    "options": [
      [
        "The named reviewer with authority over eligibility",
        1
      ],
      [
        "The analyst who maintains the usage dashboard",
        0
      ],
      [
        "The supplier who trained the higher-scoring model",
        0
      ]
    ],
    "reason": "The reviewer needs the evidence and authority to decide or pause.",
    "hint": "When the tools disagree, who has authority under the policy?"
  },
  "12-B1": {
    "context": "A university allows feedback if it is disclosed. The claim and interpretation must be the student’s own.",
    "prompt": "Which note describes a permitted use?",
    "options": [
      [
        "“I selected a suggested claim and recorded the tool’s wording.”",
        0
      ],
      [
        "“I asked for objections to my claim and recorded the feedback.”",
        1
      ],
      [
        "“I used its interpretation of the sources and recorded the prompt.”",
        0
      ]
    ],
    "reason": "Acknowledging help does not change the rule about who develops the argument.",
    "hint": "Check who formed the interpretation and whether the help was recorded."
  },
  "12-B2": {
    "context": "Two new studies report better writing with prompts. Neither asks the same writers to try later without help.",
    "prompt": "Which conclusion would you defend?",
    "options": [
      [
        "The writers retained the improvement without prompts.",
        0
      ],
      [
        "The writers could transfer the improvement to new tasks.",
        0
      ],
      [
        "The writers performed better while prompts were available.",
        1
      ]
    ],
    "reason": "Later independent work would be needed to draw a conclusion about lasting learning.",
    "hint": "Did either study test the same writers later without prompts?"
  },
  "12-B3": {
    "context": "Residents need to challenge wrong allocations. Some cannot open the online appeal form. The service can fund one change this week.",
    "prompt": "Which change could let those residents obtain a correction?",
    "options": [
      [
        "A shorter version of the same online form",
        0
      ],
      [
        "A staffed phone line with power to amend the decision",
        1
      ],
      [
        "A public page showing when reviews are due",
        0
      ]
    ],
    "reason": "An alternative route must reach someone who can correct the allocation.",
    "hint": "Can a resident who cannot use the form reach someone who can reverse the decision?"
  }
};
const V21_SYNTHESIS = {
  "6-A3": {
    "prompt": "Your class adapts a waste idea for a new lunch menu. Which note shows what you changed and whether it worked?",
    "options": [
      [
        "We tried smaller portions. We counted the posters on both days.",
        0
      ],
      [
        "We tried smaller portions. We weighed leftovers on both days.",
        1
      ],
      [
        "We drew smaller portions. We counted the menu ideas on both days.",
        0
      ]
    ],
    "reason": "The design changed and the class checked the waste itself.",
    "hint": "Find a note that names the change and measures the food left over."
  },
  "6-B3": {
    "prompt": "Your poster needs made-up characters and facts readers can check. Which draft fits both rules?",
    "options": [
      [
        "A made-up team with figures linked to the school report.",
        1
      ],
      [
        "A real team photo with figures linked to the school report.",
        0
      ],
      [
        "A made-up team with figures from an unnamed message.",
        0
      ]
    ],
    "reason": "Check the people and the source separately.",
    "hint": "Can you spot an invented team and a source for the figures?"
  },
  "7-A3": {
    "prompt": "A teacher asks whether your edit kept a choice open for readers. Which question would test that?",
    "options": [
      [
        "“Did you notice the cycling picture?”",
        0
      ],
      [
        "“Did you like the shorter message?”",
        0
      ],
      [
        "“Did you think you had to cycle?”",
        1
      ]
    ],
    "reason": "A reader can like a message and still think the request is a rule.",
    "hint": "What could you ask a reader to find out if they felt they had a choice?"
  },
  "7-B3": {
    "prompt": "An artist permits 50 stickers for the school fair with initials visible. Which print order fits the agreement?",
    "options": [
      [
        "50 for online orders, initials inside the edge.",
        0
      ],
      [
        "50 for the fair, initials inside the edge.",
        1
      ],
      [
        "50 for the fair, initials outside the cut line.",
        0
      ]
    ],
    "reason": "Check the place of sale and what remains visible after cutting.",
    "hint": "Check the number of copies, where they will be sold and whether you can see the initials."
  },
  "8-A3": {
    "prompt": "Your new guide is for first-time visitors. What result could justify keeping the new directions?",
    "options": [
      [
        "More first-time visitors reached the right room unaided.",
        1
      ],
      [
        "More returning visitors reached the right room unaided.",
        0
      ],
      [
        "More first-time visitors picked up a copy of the guide.",
        0
      ]
    ],
    "reason": "The trial needs the intended users and a result showing they reached the destination.",
    "hint": "Who tested it, and did they reach the right place?"
  },
  "8-B3": {
    "prompt": "You have timed the timetable tool. Which check would add evidence about fairness and fixing mistakes?",
    "options": [
      [
        "Compare total clashes and count how many requests arrived.",
        0
      ],
      [
        "Compare clashes by group and time the first automatic reply.",
        0
      ],
      [
        "Compare clashes by group and follow a change request to its outcome.",
        1
      ]
    ],
    "reason": "A group comparison can reveal unequal costs. Follow the request through to a decision.",
    "hint": "Check who lost time and whether a person could fix the problem."
  },
  "9-A3": {
    "prompt": "Your image is accurate and everyone pictured has agreed. Which question would test how viewers understand each person’s role?",
    "options": [
      [
        "“Who do you think built the robot?”",
        1
      ],
      [
        "“Who do you think took the picture?”",
        0
      ],
      [
        "“Who do you think will see this poster?”",
        0
      ]
    ],
    "reason": "Compare what viewers infer with what the team actually did.",
    "hint": "Which question checks the roles viewers think people played?"
  },
  "9-B3": {
    "prompt": "A café reports fewer rejected applications. Which comparison would show whether overlooked candidates got a real second chance?",
    "options": [
      [
        "Applications after the advert, by applicant group.",
        0
      ],
      [
        "Interviews after review, by applicant group.",
        1
      ],
      [
        "Review receipts sent, by applicant group.",
        0
      ]
    ],
    "reason": "A receipt counts messages. Interviews show whether a new opportunity followed.",
    "hint": "Does the comparison follow the people who were wrongly turned away?"
  },
  "10-A3": {
    "prompt": "A manual guide and an AI-assisted guide give the right room number. How would you compare their usefulness for visitors who rely on audio?",
    "options": [
      [
        "Ask the authors to read each version to a visitor.",
        0
      ],
      [
        "Ask those visitors to rate the voices in each version.",
        0
      ],
      [
        "Ask those visitors to follow each version to a room.",
        1
      ]
    ],
    "reason": "Testing the route shows whether either guide helps people get there.",
    "hint": "What would show that a visitor can follow a route using audio?"
  },
  "10-B3": {
    "prompt": "The trip office has permission to pilot a new allocation tool. Which test covers both correct decisions and appeals?",
    "options": [
      [
        "Compare the lists and see whether a wrong entry can be corrected before departure.",
        1
      ],
      [
        "Compare the lists and see how quickly the system produces a receipt.",
        0
      ],
      [
        "Compare running times and see whether the reviewer can open the list.",
        0
      ]
    ],
    "reason": "An appeal works when someone can put the decision right in time.",
    "hint": "Does the trial include a wrong decision and a chance to reverse it?"
  },
  "11-A3": {
    "prompt": "Your dashboard proposal claims faster work without worse access. Which comparison tests both claims?",
    "options": [
      [
        "Time to finish overall with the old and new methods.",
        0
      ],
      [
        "Time to finish by access need with the old and new methods.",
        1
      ],
      [
        "Number of visits by access need with the old and new methods.",
        0
      ]
    ],
    "reason": "An overall gain could conceal a slower or blocked route for some users.",
    "hint": "Would the comparison reveal both a time saving and a barrier for a particular group?"
  },
  "11-B3": {
    "prompt": "A resource trial looks successful overall. Which evidence would tell you whether a missed language request was resolved?",
    "options": [
      [
        "The coordinator confirms the request was reassigned in time.",
        0
      ],
      [
        "The system confirms the receipt was delivered in time.",
        0
      ],
      [
        "The learner confirms the requested support arrived in time.",
        1
      ]
    ],
    "reason": "Check whether the person got the support, beyond the administrative record.",
    "hint": "What happened to the person who requested language support?"
  },
  "12-A3": {
    "prompt": "A community project claims it increased participation. Which portfolio comparison best addresses that claim?",
    "options": [
      [
        "Page visits during comparable weeks before and after launch.",
        0
      ],
      [
        "Attendance at comparable events before and after launch.",
        1
      ],
      [
        "Positive comments at comparable events before and after launch.",
        0
      ]
    ],
    "reason": "Attendance is closer to participation. Other changes could still explain a rise.",
    "hint": "Which result compares actual participation before and after the project?"
  },
  "12-B3": {
    "prompt": "Independent tests pass and a named officer can authorise a restart. Which remaining result demonstrates a working remedy?",
    "options": [
      [
        "An excluded resident received an appeal number.",
        0
      ],
      [
        "An excluded resident read the revised guidance.",
        0
      ],
      [
        "An excluded resident obtained the missed payment.",
        1
      ]
    ],
    "reason": "A tested remedy should restore what the error took away.",
    "hint": "What did the affected groups actually get back?"
  }
};
