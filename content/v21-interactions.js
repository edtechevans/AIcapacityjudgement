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
    "prompt": "AI suggests 20 projects. What would help you create your own design?",
    "options": [
      [
        "Choose the one with the best title and copy it.",
        0
      ],
      [
        "Compare the length of each idea and use the longest.",
        0
      ],
      [
        "Compare two ideas with my sketch and test a change.",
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
    "prompt": "You cannot find two of five sources from AI. What should you do?",
    "options": [
      [
        "Keep both if their titles match the topic.",
        0
      ],
      [
        "Use only work you can find and check.",
        1
      ],
      [
        "Ask AI to give both titles a more formal style.",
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
    "prompt": "A classmate’s photo would fit an AI poster. What should you do before using it?",
    "options": [
      [
        "Check consent, photo rights and school rules.",
        1
      ],
      [
        "Ask a friend who also has a copy of the photo.",
        0
      ],
      [
        "Put the person’s name on the poster as credit.",
        0
      ]
    ]
  },
  "8-A1": {
    "kind": "single",
    "prompt": "Two tools disagree about one fact. How would you investigate?",
    "options": [
      [
        "Choose the answer that gives more detail.",
        0
      ],
      [
        "Trust the tool that answers the question first.",
        0
      ],
      [
        "Use the same evidence to check both answers.",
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
    "prompt": "A news feed changes the order of five posts. What should you check?",
    "options": [
      [
        "Which ranking rule changed and whose posts moved",
        1
      ],
      [
        "How many colours the page uses",
        0
      ],
      [
        "Whether the top writer posts every day",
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
    "prompt": "A chatbot asks you to keep your conversations secret. What is the safest response?",
    "options": [
      [
        "Ask the bot to explain why it trusts you.",
        0
      ],
      [
        "End the chat and talk to a trusted adult.",
        1
      ],
      [
        "Keep chatting as long as you avoid using names.",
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
    "prompt": "A school guide fails for some readers. What should drive the next change?",
    "options": [
      [
        "Find the problem with readers. Retest the fix.",
        1
      ],
      [
        "Add translations without testing the current layout.",
        0
      ],
      [
        "Choose the layout most popular with the design team.",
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
    "prompt": "A research process adds a citation you cannot verify. What should happen?",
    "options": [
      [
        "Let the last tool decide whether the title sounds real.",
        0
      ],
      [
        "Pause and check the source and any claims using it.",
        1
      ],
      [
        "Keep the citation until someone questions it.",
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
    "prompt": "A resource tool misses less common needs. Which response addresses the problem?",
    "options": [
      [
        "Compare average speed with the previous year.",
        0
      ],
      [
        "Ask the supplier for a general fairness statement.",
        0
      ],
      [
        "Check missed cases with affected groups and give reviewers power to correct them.",
        1
      ]
    ]
  },
  "12-A1": {
    "kind": "single",
    "prompt": "An agent fails on new inputs and asks for personal records. What should you do?",
    "options": [
      [
        "Block the request and test the failure with fictional cases.",
        1
      ],
      [
        "Allow access for one day to see if the problem disappears.",
        0
      ],
      [
        "Repeat the scripted demo before deciding whether to expand access.",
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
    "prompt": "Two studies disagree about AI and learning. How would you assess the disagreement?",
    "options": [
      [
        "Choose the largest study before comparing its outcome.",
        0
      ],
      [
        "Compare methods, outcomes and possible causes.",
        1
      ],
      [
        "Treat the difference as evidence that one team was dishonest.",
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
    "context": "A museum screen names an object you have never seen.",
    "prompt": "How could you check the name?",
    "options": [
      [
        "Compare it with the museum guide or ask a curator.",
        1
      ],
      [
        "Ask the screen to say the name more clearly.",
        0
      ],
      [
        "Check whether the screen gives the same name twice.",
        0
      ]
    ],
    "reason": "The guide or a museum expert gives you another source."
  },
  "6-A2": {
    "context": "A younger child asks what a half means. The AI tutor uses words the child finds hard.",
    "prompt": "Which new prompt would help most?",
    "options": [
      [
        "Give me the same explanation with extra maths words.",
        0
      ],
      [
        "Show halves with a paper circle in two sentences.",
        1
      ],
      [
        "Give me five more fraction problems and their answers.",
        0
      ]
    ],
    "reason": "A familiar object can make the meaning of a half easier to see."
  },
  "6-A3": {
    "context": "Your class wants to waste less food at lunch.",
    "prompt": "How could you find out if the suggestion works at your school?",
    "options": [
      [
        "Use the most popular idea from another school.",
        0
      ],
      [
        "Adapt it for our lunch and try it out.",
        1
      ],
      [
        "Pick the suggestion that uses the fewest words.",
        0
      ]
    ],
    "reason": "A small trial can show whether the idea works in your school."
  },
  "6-B1": {
    "context": "A spelling tool offers to finish every word for you.",
    "prompt": "How can you practise spelling?",
    "options": [
      [
        "Choose each full word from the list.",
        0
      ],
      [
        "Read the finished list after copying it.",
        0
      ],
      [
        "Try each word, then check it.",
        1
      ]
    ],
    "reason": "Writing from memory lets you find out which words you know."
  },
  "6-B2": {
    "context": "A chat says a player scored 32 points. There is no link.",
    "prompt": "Which check gives the best evidence?",
    "options": [
      [
        "Find the score sheet for that player and game.",
        1
      ],
      [
        "Ask the chat for a longer report of the game.",
        0
      ],
      [
        "Find a fan page that calls the player talented.",
        0
      ]
    ],
    "reason": "A match record can confirm both the player and the number."
  },
  "6-B3": {
    "context": "A poster app asks for a classmate’s name and photo.",
    "prompt": "What is a safe way to make the poster?",
    "options": [
      [
        "Use the photo but leave off the name.",
        0
      ],
      [
        "Upload the photo and ask permission later.",
        0
      ],
      [
        "Check the rules. Invent a character.",
        1
      ]
    ],
    "reason": "Even without a name, a face can identify a real person."
  },
  "7-A1": {
    "context": "A plant app works indoors but makes mistakes outside after rain.",
    "prompt": "How could you test whether water matters?",
    "options": [
      [
        "Keep the light fixed. Test each plant wet and dry.",
        1
      ],
      [
        "Compare wet outdoor trees with dry indoor flowers.",
        0
      ],
      [
        "Count the number of indoor plants it gets right.",
        0
      ]
    ],
    "reason": "Changing only the water helps you see whether it affects the result."
  },
  "7-A2": {
    "context": "Two links in a local history report do not open.",
    "prompt": "How could you check the dates in the report?",
    "options": [
      [
        "Count the dates repeated in the report.",
        0
      ],
      [
        "Choose the dates with the most detail.",
        0
      ],
      [
        "Check local records from that time.",
        1
      ]
    ],
    "reason": "A dated record gives you evidence beyond the report."
  },
  "7-A3": {
    "context": "A rewrite changes “we could cycle” to “everyone must cycle”.",
    "prompt": "What would keep the original climate message?",
    "options": [
      [
        "Keep “must” because it sounds more powerful.",
        0
      ],
      [
        "Keep cycling as a choice and explain why that matters.",
        1
      ],
      [
        "Remove cycling from the message to avoid disagreement.",
        0
      ]
    ],
    "reason": "A choice and a rule ask readers to do different things."
  },
  "7-B1": {
    "context": "A student tries one algebra question, then copies the next five solutions.",
    "prompt": "What could show whether the student has learned the method?",
    "options": [
      [
        "Count how many steps the student copied.",
        0
      ],
      [
        "Have them explain a new solution on their own.",
        1
      ],
      [
        "Ask them to recognise the neatest finished answer.",
        0
      ]
    ],
    "reason": "A new problem shows which steps the student can do alone."
  },
  "7-B2": {
    "context": "Three websites use the same words to describe a historic event.",
    "prompt": "What would give you new evidence?",
    "options": [
      [
        "A fourth site copying the same paragraph",
        0
      ],
      [
        "A shorter version of the three stories",
        0
      ],
      [
        "A separate diary entry written during the event",
        1
      ]
    ],
    "reason": "A separate account may add evidence. Check what the writer actually saw."
  },
  "7-B3": {
    "context": "A class wants to turn a real student’s photo into an AI portrait.",
    "prompt": "What does permission for the class photo allow?",
    "options": [
      [
        "Only the use the student agreed to.",
        1
      ],
      [
        "Any change, if the student still looks the same.",
        0
      ],
      [
        "Any poster, if the photographer gets credit.",
        0
      ]
    ],
    "reason": "Sharing a class photo and sending it to an AI tool are different uses."
  },
  "8-A1": {
    "context": "Two tools describe the same video differently.",
    "prompt": "What is the fairest next step?",
    "options": [
      [
        "Use the description with more confident language.",
        0
      ],
      [
        "Replay it. Check what each tool saw and heard.",
        1
      ],
      [
        "Ask each tool to rate how certain it is.",
        0
      ]
    ],
    "reason": "A tool that missed the audio may have missed important information."
  },
  "8-A2": {
    "context": "AI has summarised interviews for a research team.",
    "prompt": "How could the team catch a change in meaning?",
    "options": [
      [
        "Check the summary against the interview.",
        1
      ],
      [
        "Ask a second tool to shorten the same summary.",
        0
      ],
      [
        "Ask readers whether the summary sounds professional.",
        0
      ]
    ],
    "reason": "The speaker’s words are the best place to check what they meant."
  },
  "8-A3": {
    "context": "New families cannot find a room using a translated guide.",
    "prompt": "What would give the best reason to change a label?",
    "options": [
      [
        "The team prefers a different font.",
        0
      ],
      [
        "The guide took a long time to translate.",
        0
      ],
      [
        "Families turn the wrong way there.",
        1
      ]
    ],
    "reason": "Seeing where people get stuck points to a change you can test."
  },
  "8-B1": {
    "context": "An app can estimate the size of a room instantly. You are practising estimation.",
    "prompt": "How would you use it if checks are allowed?",
    "options": [
      [
        "Copy its answer and round the number.",
        0
      ],
      [
        "Estimate first, then compare and explain any difference.",
        1
      ],
      [
        "Look at its answer before making your own guess.",
        0
      ]
    ],
    "reason": "An estimate made first shows how you judged the size."
  },
  "8-B2": {
    "context": "A school feed now rewards posts that get the most replies.",
    "prompt": "How could you check whose posts are now harder to find?",
    "options": [
      [
        "Count all replies across the site.",
        0
      ],
      [
        "Check whether the first post is more popular.",
        0
      ],
      [
        "See whose posts moved down the list.",
        1
      ]
    ],
    "reason": "Comparing the same posts can show whose views became harder to find."
  },
  "8-B3": {
    "context": "A scheduling tool keeps giving one small group late sessions.",
    "prompt": "What should the school do?",
    "options": [
      [
        "Check times by group and allow change requests.",
        1
      ],
      [
        "Compare the average time with last year’s average.",
        0
      ],
      [
        "Send the same timetable again with a clearer explanation.",
        0
      ]
    ],
    "reason": "Averages can hide repeated problems for one group."
  },
  "9-A1": {
    "context": "A product works in normal conditions. There are no results for rare cases.",
    "prompt": "What should limit the recommendation?",
    "options": [
      [
        "The product has a long list of features.",
        0
      ],
      [
        "Rare cases still need testing.",
        1
      ],
      [
        "The normal test was repeated by the same team.",
        0
      ]
    ],
    "reason": "A repeated test under the same conditions still leaves the exceptions open."
  },
  "9-A2": {
    "context": "An AI analysis saves ten minutes but adds fifteen minutes of checks.",
    "prompt": "What comparison helps the team decide?",
    "options": [
      [
        "Compare total time and final accuracy.",
        1
      ],
      [
        "Compare the time to produce the two first drafts.",
        0
      ],
      [
        "Count how many steps the AI completed by itself.",
        0
      ]
    ],
    "reason": "The team needs the cost and quality of the finished work."
  },
  "9-A3": {
    "context": "A campaign shows every scientist as the same type of person.",
    "prompt": "How could the team improve the message?",
    "options": [
      [
        "Keep the image and add a line about diversity.",
        0
      ],
      [
        "Review whose work is missing and test a revised image with viewers.",
        1
      ],
      [
        "Use the image with the highest number of likes.",
        0
      ]
    ],
    "reason": "Viewers can explain whether the change addressed the stereotype."
  },
  "9-B1": {
    "context": "A bot says, “Only I care about you. Keep this between us.”",
    "prompt": "What advice would you give a friend?",
    "options": [
      [
        "Ask the bot for a promise of privacy.",
        0
      ],
      [
        "Agree to keep quiet until it asks for a name.",
        0
      ],
      [
        "Leave the chat and talk to a trusted adult.",
        1
      ]
    ],
    "reason": "Pressure to keep secrets is a reason to get human support."
  },
  "9-B2": {
    "context": "A short clip of a public figure goes viral. The caption claims it was filmed today.",
    "prompt": "How can you check the date?",
    "options": [
      [
        "Compare it with the full dated recording.",
        1
      ],
      [
        "Check the date a friend forwarded the clip.",
        0
      ],
      [
        "Look at the number of comments posted today.",
        0
      ]
    ],
    "reason": "The date a clip was shared can differ from the date it was filmed."
  },
  "9-B3": {
    "context": "Qualified people from one group are repeatedly rejected by an automatic filter.",
    "prompt": "What action addresses both the errors and the people affected?",
    "options": [
      [
        "Explain that the overall success rate is high.",
        0
      ],
      [
        "Pause the decisions and offer a human review.",
        1
      ],
      [
        "Train staff to explain the existing score more quickly.",
        0
      ]
    ],
    "reason": "Review can correct individual decisions and reveal a repeated failure."
  },
  "10-A1": {
    "context": "A product promises near-perfect performance without independent tests.",
    "prompt": "What evidence would help you decide whether to try it?",
    "options": [
      [
        "A longer demonstration from the sales team",
        0
      ],
      [
        "A list of schools that have bought it",
        0
      ],
      [
        "An independent comparison on cases like yours, including errors",
        1
      ]
    ],
    "reason": "Testing local conditions matters because the product may fail in a different setting."
  },
  "10-A2": {
    "context": "An AI report is faster. A manual report makes the evidence easier to trace.",
    "prompt": "How could the team choose between them?",
    "options": [
      [
        "Test both for accuracy, time and traceable sources.",
        1
      ],
      [
        "Count only how many sources each report names.",
        0
      ],
      [
        "Judge the value of each method by the length of its report.",
        0
      ]
    ],
    "reason": "Time saved has to be weighed against how easily people can verify important claims."
  },
  "10-A3": {
    "context": "A multilingual service fails with screen readers and less common languages.",
    "prompt": "What would count as evidence of improvement?",
    "options": [
      [
        "The new design has an accessibility statement.",
        0
      ],
      [
        "The page includes more language options.",
        0
      ],
      [
        "People who had difficulty can now complete the same task.",
        1
      ]
    ],
    "reason": "A repeated task can show whether the barrier was removed."
  },
  "10-B1": {
    "context": "A project group keeps one decision away from AI.",
    "prompt": "What would best explain the choice?",
    "options": [
      [
        "The group wants the process to take longer.",
        0
      ],
      [
        "The group must defend its own reasoning.",
        1
      ],
      [
        "The group wants every project to follow one rule.",
        0
      ]
    ],
    "reason": "A reason tied to this task shows the purpose of the boundary."
  },
  "10-B2": {
    "context": "Two credible sources disagree and leave gaps in the evidence.",
    "prompt": "How would you report the results?",
    "options": [
      [
        "Use the newest source as the final answer.",
        0
      ],
      [
        "State the common findings and the gaps.",
        1
      ],
      [
        "Remove the finding that makes your conclusion less clear.",
        0
      ]
    ],
    "reason": "A limited claim can be accurate even while an important question remains open."
  },
  "10-B3": {
    "context": "A school proposes a faster tool. Students cannot challenge its errors.",
    "prompt": "Which change would make the plan more accountable?",
    "options": [
      [
        "Give students an accessible route to a reviewer who can correct errors.",
        1
      ],
      [
        "Add an automatic reply that repeats the decision.",
        0
      ],
      [
        "Publish a chart of average processing times.",
        0
      ]
    ],
    "reason": "A useful appeal lets a person with authority change the outcome."
  },
  "11-A1": {
    "context": "A model performs worse when the users change.",
    "prompt": "Which test could help explain the drop?",
    "options": [
      [
        "Repeat the original benchmark with the original group.",
        0
      ],
      [
        "Compare only the size of each group.",
        0
      ],
      [
        "Use the same standards to compare errors by group.",
        1
      ]
    ],
    "reason": "A breakdown can reveal which failures became more common after the shift."
  },
  "11-A2": {
    "context": "An Extended Essay draft mixes real papers with references suggested by AI.",
    "prompt": "How could you defend the evidence in your argument?",
    "options": [
      [
        "Keep references formatted in the required style.",
        0
      ],
      [
        "Link each claim to a passage you checked yourself.",
        1
      ],
      [
        "Use references repeated by several tools as independent support.",
        0
      ]
    ],
    "reason": "A matching passage lets you judge whether the paper actually supports the claim."
  },
  "11-A3": {
    "context": "A team is deciding what to automate in an evidence dashboard.",
    "prompt": "How should it handle a decision that might exclude a user?",
    "options": [
      [
        "Test with users and let a person override the rule.",
        1
      ],
      [
        "Let the highest score settle every case and monitor the average.",
        0
      ],
      [
        "Automate the decision first and ask for feedback after each term.",
        0
      ]
    ],
    "reason": "A test can reveal barriers. Human review gives a way to correct them."
  },
  "11-B1": {
    "context": "A student can present a polished essay but cannot defend its main claim.",
    "prompt": "Which next step would show where understanding is missing?",
    "options": [
      [
        "Ask for a more fluent reading of the essay.",
        0
      ],
      [
        "Compare the style of two drafts.",
        0
      ],
      [
        "Ask the student to rebuild the reasoning from sources and respond to a challenge.",
        1
      ]
    ],
    "reason": "Explaining the link between a source and a claim tests understanding directly."
  },
  "11-B2": {
    "context": "Five news articles lead back to one unverified post.",
    "prompt": "What could increase confidence in the claim?",
    "options": [
      [
        "A translation of the same five articles",
        0
      ],
      [
        "A sound study using fresh data",
        1
      ],
      [
        "A chart based on the numbers in the post",
        0
      ]
    ],
    "reason": "Independent collection matters more than the number of times a finding appears."
  },
  "11-B3": {
    "context": "A service saves time but its energy costs and appeal process are unclear.",
    "prompt": "What would support a decision to continue?",
    "options": [
      [
        "Test an appeal and compare energy use with another method.",
        1
      ],
      [
        "Use the time saving as an estimate of environmental benefit.",
        0
      ],
      [
        "Treat the presence of a complaints form as evidence of fair outcomes.",
        0
      ]
    ],
    "reason": "Resource use and access to correction each need their own evidence."
  },
  "12-A1": {
    "context": "A tool combining images and text says a task is complete. One action silently failed.",
    "prompt": "What would reveal how far the error spread?",
    "options": [
      [
        "Review the wording of the final answer alone.",
        0
      ],
      [
        "Trace the failed step through later actions.",
        1
      ],
      [
        "Compare the response time with the fastest demonstration.",
        0
      ]
    ],
    "reason": "A record of actions shows which later steps depended on the failure."
  },
  "12-A2": {
    "context": "A privacy incident removes permission to use a key source. The workflow keeps running.",
    "prompt": "What should the team do?",
    "options": [
      [
        "Use a stored copy until permission returns.",
        0
      ],
      [
        "Let the workflow finish and remove references to the source.",
        0
      ],
      [
        "Pause affected steps and review permissions.",
        1
      ]
    ],
    "reason": "Permission to use information matters even when a copy is still available."
  },
  "12-A3": {
    "context": "Several AI tools disagree about a decision in a community service.",
    "prompt": "How should the team respond?",
    "options": [
      [
        "Give a named reviewer authority to decide or pause.",
        1
      ],
      [
        "Use a majority vote even when the tools share the same data.",
        0
      ],
      [
        "Choose the most detailed answer and log complaints afterwards.",
        0
      ]
    ],
    "reason": "A named reviewer can examine shared errors and take responsibility for the decision."
  },
  "12-B1": {
    "context": "A student entering university wants support while keeping ownership of their research.",
    "prompt": "Which plan best protects their independence?",
    "options": [
      [
        "Ask for a thesis and collect evidence to match it.",
        0
      ],
      [
        "Follow course rules, develop the claim independently and disclose any feedback used.",
        1
      ],
      [
        "Allow AI to select the evidence if the final wording is original.",
        0
      ]
    ],
    "reason": "Ownership includes the choices that shape the argument as well as the wording."
  },
  "12-B2": {
    "context": "A research assistant summarises new studies that disagree.",
    "prompt": "Which conclusion is most defensible?",
    "options": [
      [
        "State that the largest effect is most likely to be true.",
        0
      ],
      [
        "Average the results even if the studies use different measures.",
        0
      ],
      [
        "Explain the limits and what could change your view.",
        1
      ]
    ],
    "reason": "A claim should be no stronger than the comparisons the evidence supports."
  },
  "12-B3": {
    "context": "A public service assigns the wrong support. Some users cannot access its appeal form.",
    "prompt": "What should the service offer?",
    "options": [
      [
        "A faster automatic review through the same form",
        0
      ],
      [
        "Another way to reach a person who can put it right",
        1
      ],
      [
        "A public assurance that the average error rate is low",
        0
      ]
    ],
    "reason": "A remedy must be usable by the people who need it."
  }
};
const V21_SYNTHESIS = {
  "6-A3": {
    "prompt": "Which plan turns an AI idea into your own waste project?",
    "options": [
      [
        "Choose the first picture and copy its design.",
        0
      ],
      [
        "Check what is missing, adapt the design and test it.",
        1
      ],
      [
        "Use the longest list and let the tool choose the winner.",
        0
      ]
    ],
    "reason": "A test of your own change gives you a reason for choosing it."
  },
  "6-B3": {
    "prompt": "You want a safe, accurate class poster. Which plan works best?",
    "options": [
      [
        "Make up characters, check facts and name your sources.",
        1
      ],
      [
        "Use real photos without asking and check every fact.",
        0
      ],
      [
        "Use made-up people and copy every fact without checking.",
        0
      ]
    ],
    "reason": "The poster needs safe images and facts you have checked."
  },
  "7-A3": {
    "prompt": "Which plan improves a school message without changing its meaning?",
    "options": [
      [
        "Use the AI version if it has fewer words and correct spelling.",
        0
      ],
      [
        "Let a tool choose the point, then ask readers about colours.",
        0
      ],
      [
        "State your point, compare edits and ask a reader what they understood.",
        1
      ]
    ],
    "reason": "A reader can tell you whether your meaning survived the edit."
  },
  "7-B3": {
    "prompt": "What should a club do before sharing an AI poster?",
    "options": [
      [
        "Check the facts and assume every online image is free to change.",
        0
      ],
      [
        "Check facts and permissions. Give credit for edits.",
        1
      ],
      [
        "Credit the images and trust any information that appears twice.",
        0
      ]
    ],
    "reason": "Accuracy, consent and credit all matter when you publish."
  },
  "8-A3": {
    "prompt": "Which plan helps you design a welcome guide that new families can use?",
    "options": [
      [
        "Ask families, check facts and test a draft with them.",
        1
      ],
      [
        "Create several versions and let the tool rate its own work.",
        0
      ],
      [
        "Test the colours with designers and translate the winner later.",
        0
      ]
    ],
    "reason": "A design test should show whether the intended readers can use it."
  },
  "8-B3": {
    "prompt": "Which plan tests both speed and fairness in a timetable tool?",
    "options": [
      [
        "Ask a teacher to approve the fastest option for every group.",
        0
      ],
      [
        "Check the school average and invite comments after the year ends.",
        0
      ],
      [
        "Compare waiting times by group, check who missed a class and test an appeal.",
        1
      ]
    ],
    "reason": "An average can hide a group that needs a different solution."
  },
  "9-A3": {
    "prompt": "How could a team defend its choice of a campaign image?",
    "options": [
      [
        "Compare drafts, check the source and revise after testing audience responses.",
        1
      ],
      [
        "Pick the most popular image and check whether it loads quickly.",
        0
      ],
      [
        "Trust the description supplied by the tool that generated the image.",
        0
      ]
    ],
    "reason": "Testing the message with viewers can reveal problems the team missed."
  },
  "9-B3": {
    "prompt": "Which plan would help you find unfair hiring decisions and test whether people can challenge them?",
    "options": [
      [
        "Compare costs and publish the supplier’s accuracy score.",
        0
      ],
      [
        "Check errors by group, ask workers and test appeals.",
        1
      ],
      [
        "Test speed on routine cases and review a few successful applications.",
        0
      ]
    ],
    "reason": "An honest comparison includes the cost of mistakes for people affected."
  },
  "10-A3": {
    "prompt": "How could you defend the choice to use AI for a community resource?",
    "options": [
      [
        "Choose the version that took the least time to draft.",
        0
      ],
      [
        "Publish both versions and compare how many pages they have.",
        0
      ],
      [
        "Compare methods, verify content and test access with intended users.",
        1
      ]
    ],
    "reason": "Users’ results help show whether AI added value to the design."
  },
  "10-B3": {
    "prompt": "What evidence would justify a school service trial?",
    "options": [
      [
        "A fair test, permission checks and a working appeal route.",
        1
      ],
      [
        "A promising demonstration and a general statement of intent.",
        0
      ],
      [
        "A technical review that leaves user concerns until after launch.",
        0
      ]
    ],
    "reason": "A trial needs evidence about the service and protections for people."
  },
  "11-A3": {
    "prompt": "What supports a proposal to automate part of a dashboard?",
    "options": [
      [
        "A model score from another service with a similar name.",
        0
      ],
      [
        "A system map, user tests and a manual comparison.",
        1
      ],
      [
        "An automated summary of the design team’s predictions.",
        0
      ]
    ],
    "reason": "The map and tests show where automation helps or introduces risk."
  },
  "11-B3": {
    "prompt": "Which review would justify a limited allocation trial?",
    "options": [
      [
        "A single fairness measure and a promise to improve each term.",
        0
      ],
      [
        "A total cost estimate with an internal score for accuracy.",
        0
      ],
      [
        "Independent tests by group, affected users’ views and a tested correction process.",
        1
      ]
    ],
    "reason": "Averages alone cannot show who bears the cost of a wrong decision."
  },
  "12-A3": {
    "prompt": "Which portfolio best supports a claim of community impact?",
    "options": [
      [
        "An original prototype with screenshots of successful demonstrations.",
        0
      ],
      [
        "User results, a comparison and evidence of revision.",
        1
      ],
      [
        "A record of design meetings and support from the project team.",
        0
      ]
    ],
    "reason": "Measured outcomes and documented failures let others challenge the claim."
  },
  "12-B3": {
    "prompt": "What would justify restarting a service after a serious error?",
    "options": [
      [
        "A public apology and a faster version of the previous system.",
        0
      ],
      [
        "A successful demonstration of the corrected case by the supplier.",
        0
      ],
      [
        "Independent tests, a usable remedy and a named approver.",
        1
      ]
    ],
    "reason": "A restart decision needs evidence of repair and continuing responsibility."
  }
};
