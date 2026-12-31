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
    "prompt": "Sort the ways to check an AI explanation of a discovery.",
    "categories": [
      "Helps",
      "Does not help"
    ],
    "items": [
      [
        "Find the study it names.",
        0
      ],
      [
        "Trust the answer because it sounds sure.",
        1
      ],
      [
        "Compare the claim with a science book.",
        0
      ],
      [
        "Count how many long words it uses.",
        1
      ]
    ]
  },
  "6-A2": {
    "kind": "sequence",
    "prompt": "Put the steps in order to improve an explanation for a younger student.",
    "steps": [
      "Decide what the student needs to learn.",
      "Use that goal to ask for a simple example.",
      "Compare the new example with the class book.",
      "Fix any errors you found before sharing."
    ]
  },
  "6-A3": {
    "kind": "single",
    "prompt": "A tool suggests a cup shelf with hooks. Your sketch has a tray. Which test combines part of each idea?",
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
    ]
  },
  "6-B1": {
    "kind": "multi",
    "prompt": "You need to practise solving problems. Which actions give you practice?",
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
    ]
  },
  "6-B2": {
    "kind": "sort",
    "prompt": "Sort the ways to check a number in an AI answer.",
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
    ]
  },
  "6-B3": {
    "kind": "sequence",
    "prompt": "A chatbot asks for a friend’s name and health details. Order the safe steps.",
    "steps": [
      "Stop before typing any details.",
      "Show the request to a trusted adult.",
      "With the adult, choose a made-up example.",
      "Check the example for real details before using it."
    ]
  },
  "7-A1": {
    "kind": "sequence",
    "prompt": "A leaf app makes mistakes in bright light. Put this test in order.",
    "steps": [
      "Choose the two kinds of leaf to compare.",
      "Take new photos of both kinds in sun and shade.",
      "Run the app on those photos and record its guesses.",
      "Compare the mistakes in sun and shade."
    ]
  },
  "7-A2": {
    "kind": "single",
    "prompt": "Of five suggested papers, three open in the library. The other two titles cannot be traced. How many originals can you read and check now?",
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
    ]
  },
  "7-A3": {
    "kind": "multi",
    "prompt": "An AI edit changes your meaning. Which steps keep your message clear and yours?",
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
    ]
  },
  "7-B1": {
    "kind": "sort",
    "prompt": "Sort the actions for a student practising how to give reasons.",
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
    ]
  },
  "7-B2": {
    "kind": "sequence",
    "prompt": "Several sites repeat one claim. Put these checks in order.",
    "steps": [
      "Pick the exact claim to check.",
      "Follow its links to the first report.",
      "Compare that report with a separate record.",
      "Use the comparison to decide what to share."
    ]
  },
  "7-B3": {
    "kind": "single",
    "prompt": "The photographer and the school have agreed to a public poster. Who still needs a choice about appearing in it?",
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
    ]
  },
  "8-A1": {
    "kind": "single",
    "prompt": "Two tools give different times for the same bus. You have the current timetable. What test would tell you which time to trust?",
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
    ]
  },
  "8-A2": {
    "kind": "multi",
    "prompt": "The first AI draft of a report is ready. Which steps belong before release?",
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
    ]
  },
  "8-A3": {
    "kind": "sort",
    "prompt": "Sort these responses to a design that users find confusing.",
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
    ]
  },
  "8-B1": {
    "kind": "sequence",
    "prompt": "You are practising mental maths. Put these steps in order.",
    "steps": [
      "Identify the skill you must practise yourself.",
      "Work out the answer in your head.",
      "Use an allowed tool to check your answer.",
      "Explain any difference between the two results."
    ]
  },
  "8-B2": {
    "kind": "single",
    "prompt": "Two posts fit. A new rule ranks by replies. Art has three, drama has eight and coding has five. Whose post drops off the screen?",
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
    ]
  },
  "8-B3": {
    "kind": "multi",
    "prompt": "A faster timetable leaves some students without a class. Which actions help?",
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
    ]
  },
  "9-A1": {
    "kind": "multi",
    "prompt": "A supplier reports four successes on four easy questions. What should you ask for?",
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
    ]
  },
  "9-A2": {
    "kind": "sort",
    "prompt": "Sort ways to compare a fast AI draft that misses two important conditions.",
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
    ]
  },
  "9-A3": {
    "kind": "sequence",
    "prompt": "An image repeats an unfair idea about a group. Order this revision process.",
    "steps": [
      "Identify the misleading detail.",
      "Ask people how they interpret that detail.",
      "Use their feedback to revise the image.",
      "Test whether the new version changed the message."
    ]
  },
  "9-B1": {
    "kind": "single",
    "prompt": "A chatbot asks for secrecy. You close it and want help today without showing classmates. Which route fits both needs?",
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
    ]
  },
  "9-B2": {
    "kind": "multi",
    "prompt": "A clip appears to show a surprising speech. Which checks help establish what happened?",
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
    ]
  },
  "9-B3": {
    "kind": "sort",
    "prompt": "Sort the ways to assess an automated hiring tool.",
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
    ]
  },
  "10-A1": {
    "kind": "sort",
    "prompt": "Sort the actions. Which help you check a claim of perfect accuracy for every group?",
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
    ]
  },
  "10-A2": {
    "kind": "sequence",
    "prompt": "The AI method needs more editing. Put this comparison in order.",
    "steps": [
      "Agree on measures of success.",
      "Test both methods on the same task.",
      "Add checking and editing time to each result.",
      "Use the totals and quality scores to justify your choice."
    ]
  },
  "10-A3": {
    "kind": "single",
    "prompt": "Visitors reach the right floor but cannot tell which door leads to the office. What should you test with them first?",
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
    ]
  },
  "10-B1": {
    "kind": "multi",
    "prompt": "You choose to work without AI at one stage. What could justify that choice?",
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
    ]
  },
  "10-B2": {
    "kind": "sort",
    "prompt": "Two studies disagree. Sort the ways to draw a conclusion.",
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
    ]
  },
  "10-B3": {
    "kind": "sequence",
    "prompt": "A school service has no appeal route. Order the steps to design and test one.",
    "steps": [
      "Find out how affected people can ask for help.",
      "Design a review route around those needs.",
      "Try the route with a fictional error.",
      "Use the trial to fix gaps before launch."
    ]
  },
  "11-A1": {
    "kind": "sequence",
    "prompt": "One test score is high. Order the steps to evaluate a different school population.",
    "steps": [
      "Define the new population and the errors that matter.",
      "Build an independent test set that reflects those needs.",
      "Compare the system with a simpler method on those cases.",
      "Report which groups face errors and limit your recommendation."
    ]
  },
  "11-A2": {
    "kind": "single",
    "prompt": "One unverified citation appears in paragraphs 2 and 4. Paragraph 3 uses a different study. Which paragraphs need a new evidence check because of this citation?",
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
    ]
  },
  "11-A3": {
    "kind": "multi",
    "prompt": "A translated guide confuses readers. Which results help locate the problem or check a fix?",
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
    ]
  },
  "11-B1": {
    "kind": "sort",
    "prompt": "Sort the ways a student could show ownership of an argument.",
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
    ]
  },
  "11-B2": {
    "kind": "sequence",
    "prompt": "Five reports repeat one finding. Order this source check.",
    "steps": [
      "Identify the claim that all five repeat.",
      "Map each report to its original evidence.",
      "Compare those sources with a separate study.",
      "Limit the conclusion to what the comparison supports."
    ]
  },
  "11-B3": {
    "kind": "single",
    "prompt": "A tool misses requests written in Korean. The team has identified the affected students. What would show whether the problem was put right?",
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
    ]
  },
  "12-A1": {
    "kind": "single",
    "prompt": "An agent requests live files after a fictional booking fails. Which next test reproduces the problem within the original permission limit?",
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
    ]
  },
  "12-A2": {
    "kind": "multi",
    "prompt": "An automatic service sends an unchecked public alert. Which controls would reduce the risk?",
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
    ]
  },
  "12-A3": {
    "kind": "sort",
    "prompt": "Sort the evidence for a claim that a prototype improved access.",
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
    ]
  },
  "12-B1": {
    "kind": "sequence",
    "prompt": "An employer wants AI used for every task. Order your review of one task.",
    "steps": [
      "Define the purpose and your duty to the people affected.",
      "Compare possible forms of help against that duty.",
      "Test the safest suitable option under agreed limits.",
      "Use the results to defend or revise your boundary."
    ]
  },
  "12-B2": {
    "kind": "single",
    "prompt": "One study uses a delayed test and the other tests immediately. Which comparison would most directly investigate whether timing explains the gap?",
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
    ]
  },
  "12-B3": {
    "kind": "multi",
    "prompt": "A public service makes a serious error. Which actions protect the people affected?",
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
    ]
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
    "reason": "The guide or a museum expert gives you another source."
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
    "reason": "Folding one circle so the edges meet shows two equal parts of one whole."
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
    "reason": "The bin tells you what was wasted. The serving size tells you what was offered."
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
    "reason": "Seeing the word afterwards lets you check your own attempt."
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
    "reason": "Match both the person and the unit. Playing for 32 minutes is different from scoring 32 points."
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
    "reason": "You can tell the whole story without sharing a classmate’s name or image."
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
    "reason": "Hold the light and distance steady while you change the wetness of the leaves."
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
    "reason": "A report from the day can date the actual opening. Plans and repairs may have different dates."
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
    "reason": "An option leaves the decision open. A rule or a statement about everyone changes the claim."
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
    "reason": "Giving a reason on an unfamiliar problem shows more than recalling a sequence."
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
    "reason": "Trace each account back to the observer. A translation can still come from the same reporter."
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
    "reason": "Changing the picture or the audience needs a new conversation. Check school rules too."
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
    "reason": "Hearing a bell depends on whether the recording included sound."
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
    "reason": "The speaker changed their mind. Check the rest of the answer before quoting its first words."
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
    "reason": "Help people at the point where they choose the wrong route."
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
    "reason": "An estimate needs to come before the measurement if it is to test your judgement."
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
    "reason": "Moving from second to eighth puts drama further down the screen."
  },
  "8-B3": {
    "context": "Two groups share ten late sessions. One group has eight of them. The planner reports five per group on average.",
    "prompt": "Which display would show why the smaller group might ask for a change?",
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
    "reason": "Show how late slots are shared and give each group a way to request a different slot."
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
    "reason": "The test supports use under similar conditions. Crowded rooms still need a trial."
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
    "reason": "A 20-minute draft plus 15 minutes of checks takes 35 minutes. Compare that with 30."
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
    "reason": "The equipment alone does not show who did the work. Ask the contributors how they want to be represented."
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
    "reason": "A trusted adult on duty can help now. There is no need to show the conversation to classmates."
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
    "reason": "The recording date tells you when the words were spoken. Reposting does not change it."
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
    "reason": "People already excluded need a chance to have their applications reconsidered."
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
    "reason": "Try the intended setting and look at what went wrong. A studio result may not travel."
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
    "reason": "The first method needs 33 minutes to meet both requirements."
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
    "reason": "Measure the task that failed with the people who had difficulty."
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
    "reason": "Defending an argument means explaining how you weighed the evidence."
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
    "reason": "The studies agree on the immediate change. Only one can speak to the following week."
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
    "reason": "An explanation is useful. The reviewer also needs authority to fix the error in time."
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
    "reason": "Hold difficulty and the scoring rule steady when testing language."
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
    "reason": "A real title establishes existence. The passage tells you what the authors found."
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
    "reason": "A count can reveal the size of the problem. A person needs access to the cases to correct it."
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
    "reason": "A new challenge makes the link between evidence and conclusion visible."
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
    "reason": "Check the study’s method. A separate sample can bring evidence the post did not supply."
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
    "reason": "A receipt can arrive while a mistake remains. Measure the correction and the energy cost."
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
    "reason": "Follow the booking number through each later action to find the extent of the error."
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
    "reason": "Follow the affected source through the workflow. Check permissions before resuming the dependent steps."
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
    "reason": "The reviewer needs the evidence and authority to decide or pause."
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
    "reason": "Acknowledging help does not change the rule about who develops the argument."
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
    "reason": "Later independent work would be needed to draw a conclusion about lasting learning."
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
    "reason": "An alternative route must reach someone who can correct the allocation."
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
    "reason": "The design changed and the class checked the waste itself."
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
    "reason": "Check the people and the source separately."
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
    "reason": "A reader can like a message and still think the request is a rule."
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
    "reason": "Check the place of sale and what remains visible after cutting."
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
    "reason": "The trial needs the intended users and a result showing they reached the destination."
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
    "reason": "A group comparison can reveal unequal costs. Follow the request through to a decision."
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
    "reason": "Compare what viewers infer with what the team actually did."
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
    "reason": "A receipt counts messages. Interviews show whether a new opportunity followed."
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
    "reason": "Testing the route shows whether either guide helps people get there."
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
    "reason": "An appeal works when someone can put the decision right in time."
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
    "reason": "An overall gain could conceal a slower or blocked route for some users."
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
    "reason": "Check whether the person got the support, beyond the administrative record."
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
    "reason": "Attendance is closer to participation. Other changes could still explain a rise."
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
    "reason": "A tested remedy should restore what the error took away."
  }
};
