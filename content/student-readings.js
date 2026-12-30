/* Student wording parallels the full subject planning notes in the grade files.
 * IDs, strands, activity kinds and saved checkpoint positions stay the same.
 * Each entry has a concrete model, three ideas, a check and a new class task. */
const STUDENT_READINGS = {
  "6-A1": {
    "goal": "I can explain what an AI tool can do and what I need to check.",
    "core": [
      "A timer follows a fixed rule. An AI model can learn patterns from examples, like pictures of animals.",
      "A camera collects light. A program turns it into numbers. A model can use those numbers to guess what is in the picture.",
      "AI can also predict words. It can sound sure and still be wrong. Pick one fact and check it in a science book."
    ],
    "example": [
      "The answer sounds sure. The tool must understand the science.",
      "I’ll check the discovery in a science book. Good writing alone cannot tell me if the discovery is real."
    ],
    "question": "Why might an AI answer sound right but give a wrong fact?",
    "choices": [
      "It can guess words without checking.",
      "It checks every fact before it writes.",
      "It can only copy words from a book."
    ],
    "answer": 0,
    "discuss": "An AI tool names a new animal. What could you check in a book? What would still be uncertain?",
    "words": [
      [
        "Model",
        "A system that learns patterns from examples."
      ],
      [
        "Check",
        "Look for evidence in another place."
      ]
    ],
    "criteria": [
      "Compare a rule with a learned pattern.",
      "Say what the tool can do and name two limits.",
      "Name another way to check a fact."
    ]
  },
  "6-A2": {
    "goal": "I can change an instruction to get a more useful answer.",
    "core": [
      "A prompt is what you ask AI to do. “Tell me about plants” leaves a lot for the tool to guess.",
      "Try “Explain how plants make food to a Grade 4 class. Use one example.” Who is the answer for? What should it include?",
      "Compare the answers. Which is easier to understand? Check the science too. Simple words can still give the wrong idea."
    ],
    "example": [
      "I’ll send the same question again and hope it gets easier.",
      "I’ll name the reader and ask for one example. Then I’ll check the new answer against our science book."
    ],
    "question": "Which detail helps a tool explain an idea to a child?",
    "choices": [
      "The number of pages in the textbook",
      "The child’s grade and a topic",
      "The time when the lesson starts"
    ],
    "answer": 1,
    "discuss": "Give two instructions for explaining rain. Which would help a younger reader? How would you check?",
    "words": [
      [
        "Prompt",
        "What you ask an AI tool to do."
      ],
      [
        "Audience",
        "The people who will read or use the answer."
      ]
    ],
    "criteria": [
      "Name the reader and the goal.",
      "Change one part of a prompt.",
      "Check the facts in both answers."
    ]
  },
  "6-A3": {
    "goal": "I can choose and change an idea to make my own design.",
    "core": [
      "Start by looking at the problem yourself. Sketch one idea before you look at suggestions from AI.",
      "Pick two ideas. Compare how well they solve the problem. Could you make them with what you have?",
      "Change a useful part. Try your design and explain your choice. Say what help you used."
    ],
    "example": [
      "I’ll use the first idea. It has a great name.",
      "I’ll compare two ideas with my sketch. I’ll change the one that fits our class and test it."
    ],
    "question": "Which example explains why you changed your design?",
    "choices": [
      "I asked for a longer list.",
      "I picked the first suggestion.",
      "I made the letters bigger so people at the back could read them."
    ],
    "answer": 2,
    "discuss": "Choose two ways to cut playground waste. Draw a change to one idea. How could you test it?",
    "words": [
      [
        "Prototype",
        "A first version you can try."
      ],
      [
        "Adapt",
        "Change something to fit a new need."
      ]
    ],
    "criteria": [
      "Start with my own idea.",
      "Compare two suggestions.",
      "Show what I changed and why."
    ]
  },
  "6-B1": {
    "goal": "I can tell when a hint helps me learn and when it does the work for me.",
    "core": [
      "Name the skill you are practising. If the goal is to solve maths problems, you need to do the maths.",
      "A hint gives you a place to start. A finished answer can take away your chance to practise.",
      "Check what help your teacher allows. Try a new question on your own. Can you explain the steps?"
    ],
    "example": [
      "I finished the sheet, so I know how to solve the problems.",
      "I’ll try one first. If I get stuck, I’ll ask for a hint. Then I’ll try a new problem myself."
    ],
    "question": "What helps you choose how much help to use?",
    "choices": [
      "The goal and the task rules",
      "How many answers I can get at once",
      "How quickly I can finish the sheet"
    ],
    "answer": 0,
    "discuss": "Give a friend a hint for a maths problem. Which step must they still do?",
    "words": [
      [
        "Goal",
        "What I want to learn."
      ],
      [
        "Hint",
        "A clue that helps me take the next step."
      ]
    ],
    "criteria": [
      "Name the skill I need to practise.",
      "Choose help that leaves me thinking.",
      "Try another problem myself."
    ]
  },
  "6-B2": {
    "goal": "I can find a fact in an AI answer and check where it came from.",
    "core": [
      "A claim is something someone says is true. “Our team scored 18 points” is a claim you can check.",
      "A source is where the information comes from. Look for the score sheet for the right team and game.",
      "Compare the numbers. If you cannot find the score, say you are unsure. Asking the same tool again gives you no new proof."
    ],
    "example": [
      "The number is very exact. I think it must be right.",
      "I’ll find the original record and check the number and date. Until then, I’ll say I am unsure."
    ],
    "question": "What is the best way to check a number from AI?",
    "choices": [
      "Ask for the same number in a chart",
      "Compare it with the original record",
      "Count how many times the tool repeats it"
    ],
    "answer": 1,
    "discuss": "Make up a school sports result. Which record could settle a disagreement about the score?",
    "words": [
      [
        "Claim",
        "Something someone says is true."
      ],
      [
        "Source",
        "Where the information came from."
      ]
    ],
    "criteria": [
      "Pick a fact to check.",
      "Find where it came from.",
      "Say what I know and what I am unsure about."
    ]
  },
  "6-B3": {
    "goal": "I can keep personal details private and respect other people’s choices.",
    "core": [
      "A name, photo or home address can tell others who someone is. Keep these details out of a chat with AI.",
      "A friend can say no to sharing a photo. Having a copy does not mean you can upload it.",
      "Stop if a tool asks for private details. Ask a trusted adult for help. Use a made-up person for practice."
    ],
    "example": [
      "I know my friend’s details, so I can type them in.",
      "I’ll leave the details out and ask my teacher for help. I can tell the story with a made-up character."
    ],
    "question": "A tool asks for a classmate’s photo. What should you do first?",
    "choices": [
      "Upload it and ask later",
      "Stop and check what is allowed",
      "Hide their name and upload the photo"
    ],
    "answer": 1,
    "discuss": "Invent a character for a poster. What could still give away a real person’s identity?",
    "words": [
      [
        "Consent",
        "Someone freely agrees to a specific use."
      ],
      [
        "Private",
        "Information to keep safe, like an address."
      ]
    ],
    "criteria": [
      "Spot details that identify someone.",
      "Check what I am allowed to share.",
      "Use a safe, made-up example."
    ]
  },
  "7-A1": {
    "goal": "I can test how the examples an AI model learns from affect its guesses.",
    "core": [
      "Training means learning patterns from examples. A model might see one kind of leaf in bright light and another in shade.",
      "The model may use a shortcut. It may use light instead of leaf shape. Try new photos of both leaves in sun and shade.",
      "Use the same new photos to test each model. Count the mistakes. Four good results tell us about those four photos only."
    ],
    "example": [
      "It got our practice pictures right. It can recognise any leaf.",
      "I’ll test new pictures in different light. I’ll compare the errors to see if the model uses light as a clue."
    ],
    "question": "Why might the model miss a leaf in sunlight?",
    "choices": [
      "It may have learned to use shade as a clue.",
      "It knows which leaf I wanted it to find.",
      "It already passed a test on familiar pictures."
    ],
    "answer": 0,
    "discuss": "Design four test photos. What must stay the same when you compare two models?",
    "words": [
      [
        "Training data",
        "Examples a model learns from."
      ],
      [
        "Test case",
        "A new example used to check the result."
      ]
    ],
    "criteria": [
      "Explain which clue a model may use.",
      "Compare mistakes on the same new pictures.",
      "Say what the test cannot show."
    ]
  },
  "7-A2": {
    "goal": "I can use AI to improve a research question and check sources myself.",
    "core": [
      "Start with a topic you care about. Ask AI for questions you could answer with real information.",
      "“Is our city hot?” is broad. “Which school paths are cooler at noon?” gives you something to measure.",
      "AI may suggest books or links that do not exist. Find each source. Read it to see if it answers your question."
    ],
    "example": [
      "AI gave me five sources. I’ll put all five in my work.",
      "I’ll find each source and read the part I need. I’ll leave out anything I cannot find or check."
    ],
    "question": "Which request helps you plan your own research?",
    "choices": [
      "Write my final report on hot cities.",
      "What could I test and measure?",
      "Prove that trees always cool a city."
    ],
    "answer": 1,
    "discuss": "Choose one research question. What could you measure yourself? What would you need to look up?",
    "words": [
      [
        "Inquiry",
        "Finding an answer by asking and checking."
      ],
      [
        "Evidence",
        "Information that helps test an idea."
      ]
    ],
    "criteria": [
      "Ask a question I can test.",
      "Find a real source.",
      "Check if it answers the question."
    ]
  },
  "7-A3": {
    "goal": "I can improve my writing while keeping my own meaning.",
    "core": [
      "Before you ask for feedback, say what you want readers to understand. Keep your first draft.",
      "Feedback means ideas about how to improve. Ask which sentence is hard to follow and why.",
      "Read the two versions aloud. Keep changes that make your meaning clearer. Explain one change you chose or rejected."
    ],
    "example": [
      "The new sentence sounds better. I’ll keep it even if the point changes.",
      "I’ll put my original point back. I can still use the shorter sentence and explain what I changed."
    ],
    "question": "When should you turn down a change to your writing?",
    "choices": [
      "It changes the point I wanted to make.",
      "It makes my example easier to follow.",
      "It fixes a spelling mistake."
    ],
    "answer": 0,
    "discuss": "Change “We could walk on Fridays” to “We must walk daily”. How did the message change? Try a clearer version.",
    "words": [
      [
        "Feedback",
        "Ideas about how to improve."
      ],
      [
        "Revise",
        "Make a change to improve my work."
      ]
    ],
    "criteria": [
      "Describe my original point.",
      "Spot a change in meaning.",
      "Explain which edit I chose."
    ]
  },
  "7-B1": {
    "goal": "I can decide when help gives me enough practice.",
    "core": [
      "A shortcut saves time. It can also remove the step you need to learn. Name that step first.",
      "If you are learning to give reasons, try one yourself. Ask for a question about your reason if help is allowed.",
      "Try a similar task without the hint. Explain how you did it. This helps you see what to practise next."
    ],
    "example": [
      "I can choose the best finished paragraph. That means I can write one.",
      "I’ll write my reason first. I’ll use a question to improve it. Then I’ll write a new reason on my own."
    ],
    "question": "Which help leaves you in charge of solving a problem?",
    "choices": [
      "A full answer to copy",
      "A clue for the next step",
      "Five finished solutions to choose from"
    ],
    "answer": 1,
    "discuss": "Give a hint for a tricky maths step. How could a friend show they can do that step alone?",
    "words": [
      [
        "Support",
        "Help with a difficult step."
      ],
      [
        "Shortcut",
        "A quicker way that may skip important practice."
      ]
    ],
    "criteria": [
      "Name the skill I am learning.",
      "Choose a useful hint.",
      "Show what I can do alone."
    ]
  },
  "7-B2": {
    "goal": "I can find where a claim started and check it with another source.",
    "core": [
      "Several websites can copy one story. Five copies still give you just one source of information.",
      "Trace a claim back to the first record. Who made it? When? What did they actually observe?",
      "Find a separate record made by someone else. Compare what the records show. Explain any differences before you share."
    ],
    "example": [
      "Three sites agree. Three people must have checked the facts.",
      "I’ll follow the links. If all three use the same report, I’ll look for a separate record before I share."
    ],
    "question": "Three sites repeat the same fact. What should you check first?",
    "choices": [
      "Where each site got the fact",
      "Which site has the most photos",
      "How many people shared each link"
    ],
    "answer": 0,
    "discuss": "Sketch the links between three stories and one report. What would count as new evidence?",
    "words": [
      [
        "Primary source",
        "An original record, such as a diary."
      ],
      [
        "Independent",
        "Based on separate evidence."
      ]
    ],
    "criteria": [
      "Trace a claim back to its source.",
      "Compare two separate records.",
      "Explain what I would share."
    ]
  },
  "7-B3": {
    "goal": "I can check permission and give credit before using someone’s work.",
    "core": [
      "Consent means saying yes to a particular use. Agreeing to a class photo is different from agreeing to put it in an AI tool.",
      "A licence tells you how you may use someone’s work. Check the rules for the picture and for the tool.",
      "Give credit by saying who made the work and what you changed. Credit alone cannot give you permission."
    ],
    "example": [
      "The photo is online. I’ll add a name and use it.",
      "I’ll check the creator’s rules, the person’s permission and our school rules. If unsure, I’ll use my own drawing."
    ],
    "question": "What should you check before changing and sharing an image?",
    "choices": [
      "Whether lots of people have shared it",
      "Who owns it, who appears in it and what they allow",
      "Whether you can remove the name"
    ],
    "answer": 1,
    "discuss": "A friend says yes to showing a photo in class. What else would you need to check before using it in a poster?",
    "words": [
      [
        "Credit",
        "Say who made something and how I used it."
      ],
      [
        "Licence",
        "Rules about using someone’s work."
      ]
    ],
    "criteria": [
      "Check who owns the work.",
      "Ask about permission for this use.",
      "Give credit for the help I used."
    ]
  },
  "8-A1": {
    "goal": "I can explain why two AI tools may give different answers.",
    "core": [
      "A model works with selected details called features. For a leaf, a feature could be colour or texture. A photo can hide a detail.",
      "An AI tool can generate text by predicting what comes next. Different tools may use different clues and produce different answers.",
      "Give both tools the same task and information. Check each answer against a source you trust. Note what each tool missed."
    ],
    "example": [
      "I’ll trust the tool that sounds more certain.",
      "I’ll give both tools the same question. I’ll check their answers and look for details each tool could have missed."
    ],
    "question": "How can you compare two tools fairly?",
    "choices": [
      "Use the same task and checks for both.",
      "Give a harder question to the faster tool.",
      "Use a different rule for each answer."
    ],
    "answer": 0,
    "discuss": "Show a partner how hiding a leaf’s texture might change a guess. What would make the test fair?",
    "words": [
      [
        "Feature",
        "A detail a model uses, such as shape."
      ],
      [
        "Representation",
        "How a system stores the details it uses."
      ]
    ],
    "criteria": [
      "Name a detail a tool can use.",
      "Compare two results fairly.",
      "Explain how missing information might change the answer."
    ]
  },
  "8-A2": {
    "goal": "I can plan when to use AI and when to check the work myself.",
    "core": [
      "A workflow is the order of steps in a task. Start with your own question and a plan for finding evidence.",
      "AI may suggest useful steps. Treat a possible explanation as a guess until you find information that supports it.",
      "Check the sources and numbers before using the answer. Decide what to change, what to leave out and what to say about the help."
    ],
    "example": [
      "The tool has written a report, so the research is finished.",
      "I’ll check the main claims against the original records. I’ll correct errors before I write my conclusion."
    ],
    "question": "AI suggests research ideas. What should you do before using them as facts?",
    "choices": [
      "Make the report easier to read",
      "Look for real evidence",
      "Ask for a longer list of ideas"
    ],
    "answer": 1,
    "discuss": "Map out a school transport study. Mark one step where an error could spread. How would you catch it?",
    "words": [
      [
        "Workflow",
        "The steps in a task."
      ],
      [
        "Verify",
        "Check a claim against evidence."
      ]
    ],
    "criteria": [
      "Plan which steps I do.",
      "Check claims before using them.",
      "Explain what I changed."
    ]
  },
  "8-A3": {
    "goal": "I can test a first design with people who will use it and improve it.",
    "core": [
      "A prototype is an early version you can try. First ask who needs the design and what they need to do.",
      "Make two simple versions. Try each one with the same task. Watch where users get stuck, including people who use different languages.",
      "Choose one change based on what you saw. Try the task again. Explain how the feedback changed your design."
    ],
    "example": [
      "The design looks good to our team. We can stop here.",
      "I’ll ask a new student to use the guide to find a room. I’ll change any confusing directions and test again."
    ],
    "question": "Which detail tells you what the design must do for its users?",
    "choices": [
      "What the people using the design need",
      "Which tool has the most features",
      "What colour the final version will be"
    ],
    "answer": 0,
    "discuss": "Draw a welcome sign. Ask a partner to use it. How would you check if your next version works better?",
    "words": [
      [
        "Prototype",
        "An early version people can try."
      ],
      [
        "User",
        "Someone who will use the design."
      ]
    ],
    "criteria": [
      "Find out what users need.",
      "Compare possible designs.",
      "Test a change with users."
    ]
  },
  "8-B1": {
    "goal": "I can explain when doing a task without AI helps me learn.",
    "core": [
      "Decide which skill matters today. A calculator helps you check a result. It also does the calculation for you.",
      "If you are practising mental maths, try the calculation first. If the goal is to read a graph, a tool may help with the numbers.",
      "Check the task rules. Choose what to do yourself. Explain why the same tool might help with one goal and get in the way of another."
    ],
    "example": [
      "The tool is quicker, so it is always the best place to start.",
      "I’ll estimate the answer in my head. If the teacher allows it, I’ll use the tool to check my method afterwards."
    ],
    "question": "When would using AI take away the chance to practise a skill?",
    "choices": [
      "When I ask it to solve the problems I need to practise",
      "When the teacher asks me to check an AI calculation",
      "When the task is to compare two AI replies"
    ],
    "answer": 0,
    "discuss": "Pick a tool. Describe two learning goals that would change your decision about using it.",
    "words": [
      [
        "Trade-off",
        "What you gain and give up by choosing an option."
      ],
      [
        "Agency",
        "Making and explaining your own choices."
      ]
    ],
    "criteria": [
      "Explain which skill matters.",
      "Compare working with and without a tool.",
      "Explain which choice helps me learn."
    ]
  },
  "8-B2": {
    "goal": "I can explain how a list of posts changes whose ideas I see.",
    "core": [
      "Ranking means putting things in order. A feed is a list of posts. A site might put posts with the most clicks first.",
      "Try a different rule. Give more weight to evidence or a range of views. The same five posts can now tell a different story.",
      "Look for voices that moved down the list. Ask who chose the rule. A narrow view can lead to unfair ideas about a group."
    ],
    "example": [
      "The top story must be the most useful one.",
      "I’ll compare which voices move up or down when the rule changes. I’ll also check what supports the top claim."
    ],
    "question": "A tool shows one narrow view of a group. What could improve it?",
    "choices": [
      "Repeat the top description in fewer words",
      "Check other sources for missing views",
      "Use the description with the most likes"
    ],
    "answer": 1,
    "discuss": "Rank three class notices by popularity and then by urgency. Who might miss important information?",
    "words": [
      [
        "Ranking",
        "Putting things in order using a rule."
      ],
      [
        "Feed",
        "A list of posts a site shows you."
      ]
    ],
    "criteria": [
      "Name the rule behind a list.",
      "Compare which voices move up or down.",
      "Look for a missing point of view."
    ]
  },
  "8-B3": {
    "goal": "I can explain who benefits from an AI decision and who might lose out.",
    "core": [
      "A timetable tool might save time for most students but leave some without a class they need. Check the results for different groups.",
      "Ask the people affected what they need. Check language, access and privacy. Give people a way to ask a person to correct mistakes.",
      "A service also uses devices and energy. Compare other ways to solve the problem. Say which costs you can measure and which you cannot."
    ],
    "example": [
      "The system is faster on average, so it works for everyone.",
      "I’ll ask who lost access to a class. I’ll compare other plans and make sure a person can fix mistakes."
    ],
    "question": "An AI tool suggests changes to classes. What else is needed?",
    "choices": [
      "A person who can fix mistakes",
      "A quicker way to send the timetable",
      "One score for the whole school"
    ],
    "answer": 0,
    "discuss": "Imagine a new timetable saves most people time. Who might find it harder to take part? How could they ask for a change?",
    "words": [
      [
        "Stakeholder",
        "Someone affected by a decision."
      ],
      [
        "Appeal",
        "Ask for a decision to be checked again."
      ]
    ],
    "criteria": [
      "Identify who benefits and who may miss out.",
      "Compare the costs of two approaches.",
      "Explain how to get a mistake fixed."
    ]
  },
  "9-A1": {
    "goal": "I can test where an AI tool works and where it fails.",
    "core": [
      "A company reports 100% success. Ask how many tasks it tested and who chose them. Four easy questions give limited evidence.",
      "Test everyday cases and edge cases. An edge case is unusual but possible, like a school question with two possible meanings.",
      "Some tools look up information before writing. This is called retrieval. Check the source and the answer separately. Report which errors could matter most."
    ],
    "example": [
      "Four correct answers mean the tool is reliable.",
      "I’ll report four out of four on easy questions. I’ll also test harder questions and explain which mistakes would matter most."
    ],
    "question": "Why include unusual cases in a test?",
    "choices": [
      "They may show errors that easy questions miss.",
      "They show how often a rare problem happens in real life.",
      "They remove the need to test everyday tasks."
    ],
    "answer": 0,
    "discuss": "Design a routine question and an unusual one for a school help tool. Which wrong answer could cause more harm?",
    "words": [
      [
        "Edge case",
        "An unusual situation that can still happen."
      ],
      [
        "Retrieval",
        "Looking up information to use in an answer."
      ]
    ],
    "criteria": [
      "Choose typical and unusual tests.",
      "Report how many tests passed out of the total.",
      "Explain why some errors matter more."
    ]
  },
  "9-A2": {
    "goal": "I can compare the time and quality of two ways to do a task.",
    "core": [
      "Choose a task and a way to judge success. Give both methods the same information. Decide how you will score errors before you start.",
      "Include time spent checking and fixing the work. A quick draft may miss an important condition, such as when a rule applies.",
      "Compare the finished results. Explain which method you would use and what new evidence could change your choice."
    ],
    "example": [
      "The AI draft appeared first. That makes it the better method.",
      "I’ll check both drafts against the same source and count time spent fixing missing details before I choose."
    ],
    "question": "How could you compare two methods fairly?",
    "choices": [
      "Use one task and include time spent on fixes.",
      "Give one method extra examples and compare speed.",
      "Choose a different success measure for each result."
    ],
    "answer": 0,
    "discuss": "A draft saves five minutes but takes eight minutes to fix. When might it still be worth using?",
    "words": [
      [
        "Efficiency",
        "What you achieve for the time and resources used."
      ],
      [
        "Criteria",
        "The measures you use to judge a result."
      ]
    ],
    "criteria": [
      "Set the same test for both methods.",
      "Include the cost of corrections.",
      "Justify my choice with results."
    ]
  },
  "9-A3": {
    "goal": "I can test whether a message is accurate and fair to its audience.",
    "core": [
      "Name your audience and what you want them to understand. Make a rough version of the message before choosing images.",
      "A stereotype treats people in a group as if they were all the same. Look at who appears in the image and what roles they have.",
      "Check accuracy and permission. Ask people from the audience how they understand the message. Change the design and check again."
    ],
    "example": [
      "The image looks real. Our audience will like it.",
      "I’ll check how it shows people. I’ll ask the audience what they notice and change details that give a misleading impression."
    ],
    "question": "Which checks cover the facts and the people in an AI image before you share it?",
    "choices": [
      "Accuracy, permission and how it shows people",
      "Whether the picture looks realistic on a phone",
      "How many versions the tool can produce"
    ],
    "answer": 0,
    "discuss": "Describe a campaign image in two ways. What could each version suggest about the people in it?",
    "words": [
      [
        "Stereotype",
        "An unfairly simple idea about a group."
      ],
      [
        "Provenance",
        "Where a piece of work came from."
      ]
    ],
    "criteria": [
      "Check accuracy and permission.",
      "Spot a misleading image.",
      "Use audience feedback to improve it."
    ]
  },
  "9-B1": {
    "goal": "I can recognise pressure from a chatbot and choose safe support.",
    "core": [
      "A chatbot can use caring words. It cannot know your life the way a trusted person can. It may give poor advice even when it sounds kind.",
      "Watch for pressure to keep secrets, share private details or avoid friends. You can stop a chat at any time.",
      "Leave the chat and speak to a trusted adult if a message worries you. If that person cannot help, try another trusted adult."
    ],
    "example": [
      "The bot says it understands me best. I should keep the chat secret.",
      "I can stop the chat and speak to an adult I trust. I do not have to share private information with the bot."
    ],
    "question": "Which message is a warning sign?",
    "choices": [
      "“Try making a list of your tasks.”",
      "“Only I understand you. Keep our talks secret.”",
      "“Ask your teacher about this task.”"
    ],
    "answer": 1,
    "discuss": "Use a fictional chat only. What could a friend say to help someone who feels pressure to keep a chat secret?",
    "words": [
      [
        "Dependence",
        "Feeling unable to decide without a tool."
      ],
      [
        "Boundary",
        "A limit on what you share or let a tool do."
      ]
    ],
    "criteria": [
      "Spot pressure to keep secrets.",
      "Keep personal information private.",
      "Identify someone who can help."
    ]
  },
  "9-B2": {
    "goal": "I can check where a video came from before I share it.",
    "core": [
      "A video can look real even if someone changed the sound or cut out an important sentence. AI can also create a new voice or face.",
      "Find the earliest full recording. Check the date, who posted it and what happened before and after the clip.",
      "Look for reporting based on separate evidence. A detection tool can make mistakes. If you are still unsure, explain why and wait before sharing."
    ],
    "example": [
      "The mouth and voice match. That proves the clip is real.",
      "I’ll look for the full recording and a separate report. I’ll check whether the shorter clip changes the meaning."
    ],
    "question": "Which evidence best helps you check what a speaker meant in a short clip?",
    "choices": [
      "Several accounts sharing the same clip",
      "The full recording and a separate report of the event",
      "A short caption from the account with the most followers"
    ],
    "answer": 1,
    "discuss": "A real speech has a misleading caption. How could you show what changed without spreading the clip?",
    "words": [
      [
        "Synthetic media",
        "Images, sound or video made or changed by software."
      ],
      [
        "Context",
        "What happened around the part you see."
      ]
    ],
    "criteria": [
      "Find the original recording.",
      "Check the date and missing parts.",
      "Explain what is still uncertain."
    ]
  },
  "9-B3": {
    "goal": "I can explain who gains and who pays when AI takes over a task.",
    "core": [
      "Automation means a tool does part of a job people used to do. A faster hiring process may still reject people who qualify.",
      "Compare errors across groups. Ask whose work changed, who checks the results and who can challenge a mistake.",
      "Consider workers, the people whose work was reused and the energy the service needs. Ask for evidence before claiming it saves resources."
    ],
    "example": [
      "The company saves time. That is enough reason to use it.",
      "I’ll check who gets rejected by mistake and ask how they can appeal. I’ll include the time and resources needed to correct errors."
    ],
    "question": "A report compares how long the first answer and the final result took. What question is still open?",
    "choices": [
      "Who was harmed and who could fix errors?",
      "How long did the full process take?",
      "How soon did the first answer appear?"
    ],
    "answer": 0,
    "discuss": "Draw a hiring process before and after automation. Who gains time? Who takes on extra work?",
    "words": [
      [
        "Automation",
        "A tool taking over steps in a task."
      ],
      [
        "Appeal",
        "Ask a person to review a decision."
      ]
    ],
    "criteria": [
      "Show whose work changes.",
      "Compare mistakes across groups.",
      "Explain how to correct an unfair result."
    ]
  },
  "10-A1": {
    "goal": "I can investigate a new AI product and explain what its test results mean.",
    "core": [
      "Separate the model from the product around it. A tool may search documents, make predictions and apply rules. Each part can fail.",
      "Compare with a method that uses no AI. Report the total tested. A false positive flags a case by mistake. A false negative misses one.",
      "Check results for different groups. Decide which errors matter most and when to pause use. An overall score can hide a serious problem."
    ],
    "example": [
      "The company promises perfect results, so no further test is needed.",
      "I’ll ask for independent results, check the number of cases and compare both kinds of error with a simpler method."
    ],
    "question": "How should you investigate a promise of perfect accuracy?",
    "choices": [
      "Get independent test results, including errors.",
      "Look at how many customers use the product.",
      "Repeat the company’s best example several times."
    ],
    "answer": 0,
    "discuss": "A filter blocks a real notice but lets a scam through. Name each kind of error. Which would you investigate first?",
    "words": [
      [
        "Benchmark",
        "A standard test for comparison."
      ],
      [
        "False negative",
        "A real case the tool misses."
      ]
    ],
    "criteria": [
      "Map where an error can start.",
      "Compare false alarms and missed cases.",
      "Set a reason to pause use."
    ]
  },
  "10-A2": {
    "goal": "I can justify using AI or another approach for a specific task.",
    "core": [
      "Choose measures that suit your purpose. Include accuracy, time and whether everyone can use the result.",
      "Compare both methods on the same task. Count checking and revision. Record when someone needs extra help to use one method.",
      "Explain what you gain and give up. Set a condition for changing your choice, such as the time needed to correct errors."
    ],
    "example": [
      "We have already started using AI. Changing methods would be a mistake.",
      "I’ll compare final quality and total time. If corrections cost more time and quality stays the same, I’ll use the simpler method."
    ],
    "question": "What supports a choice between two methods?",
    "choices": [
      "A fair comparison on the same task",
      "A list of features in the newest tool",
      "The time it took to make the first draft alone"
    ],
    "answer": 0,
    "discuss": "Compare two ways to summarise an article. How would the decision change if a reader needed audio?",
    "words": [
      [
        "Workflow",
        "The steps people and tools follow."
      ],
      [
        "Trade-off",
        "A benefit weighed against a cost."
      ]
    ],
    "criteria": [
      "Agree on measures of success.",
      "Compare total time and quality.",
      "Say what would change my decision."
    ]
  },
  "10-A3": {
    "goal": "I can test whether a design works for different people and explain my choices.",
    "core": [
      "Ask users what they need to do. Agree on a sign of success, such as finding the right room without help.",
      "Build a first version. Test the language, facts and access. A screen reader reads digital text aloud. Can someone use it to follow your guide?",
      "Record where people struggled. Make a change and retest. Explain which parts used AI and where a simpler approach worked better."
    ],
    "example": [
      "The welcome page looks finished in two languages. We can publish.",
      "I’ll test one route with readers in both languages and with a screen reader. I’ll fix any confusing step and test it again."
    ],
    "question": "Which evidence best shows that a design helps?",
    "choices": [
      "People like the colours in a survey.",
      "Different users can now complete the task more accurately.",
      "The design has more features than before."
    ],
    "answer": 1,
    "discuss": "Choose a welcome task. What would count as success in two languages? How would you check access without relying on sight?",
    "words": [
      [
        "Accessible",
        "Usable by people with different needs."
      ],
      [
        "Prototype",
        "A version built to test an idea."
      ]
    ],
    "criteria": [
      "Define success with users.",
      "Test language, accuracy and access.",
      "Defend a revision with evidence."
    ]
  },
  "10-B1": {
    "goal": "I can explain why I used AI for one step and worked alone for another.",
    "core": [
      "Agency means making your own choices and taking responsibility for them. Identify the part of the task that shows your thinking.",
      "Check what help is allowed. You might develop the argument yourself and ask for questions about weak points later.",
      "Keep a record of that help. Explain your choices and defend a claim without the tool. Decide what you would do differently next time."
    ],
    "example": [
      "I need to use AI at every step to show I know how.",
      "I chose my own claim and evidence. I used an allowed question to test my reasoning and can explain the revision myself."
    ],
    "question": "Which explanation shows a reasoned choice?",
    "choices": [
      "I used the tool because the rest of the group did.",
      "I used feedback to test my own argument.",
      "I counted the number of tools I used."
    ],
    "answer": 1,
    "discuss": "Mark one step in a project you would keep for yourself. What evidence could you show of your own thinking?",
    "words": [
      [
        "Agency",
        "Control over your own choices."
      ],
      [
        "Rationale",
        "The reason for a decision."
      ]
    ],
    "criteria": [
      "Name decisions I must make myself.",
      "Explain what help I chose and why.",
      "Defend my thinking without the tool."
    ]
  },
  "10-B2": {
    "goal": "I can combine findings and explain what is still uncertain.",
    "core": [
      "Two careful studies can reach different results. Check who took part, what each study measured and when it measured it.",
      "Separate what both studies support from what only one suggests. An effect on speed may tell you little about learning a month later.",
      "Write a conclusion that fits the evidence. Name a gap and describe what new result would make you change your mind."
    ],
    "example": [
      "I’ll choose the study with the clearest headline.",
      "I’ll compare the groups, methods and outcomes. I’ll explain what both studies support and which question remains open."
    ],
    "question": "How can you explain two different findings?",
    "choices": [
      "Compare methods and limit the claim to what the studies measured.",
      "Average the scores even if the studies measured different things.",
      "Treat the more recent result as the only reliable one."
    ],
    "answer": 0,
    "discuss": "Compare a study of faster writing with one of better reasoning. What claim could you defend?",
    "words": [
      [
        "Uncertainty",
        "What the evidence cannot yet settle."
      ],
      [
        "Outcome",
        "The result a study measures."
      ]
    ],
    "criteria": [
      "Compare what two studies measured.",
      "Distinguish agreement from uncertainty.",
      "State what evidence would change my view."
    ]
  },
  "10-B3": {
    "goal": "I can plan who checks an AI decision and how people can challenge it.",
    "core": [
      "A safeguard is a step that protects people. Say what the service is for, what data it needs and whose permission matters.",
      "Check rights to use content, the cost in resources and the effects on different groups. Set clear reasons to pause the service.",
      "An appeal lets someone ask for a decision to be checked. Name a person who can correct errors and explain how to reach them."
    ],
    "example": [
      "The service is efficient. People can report issues if they find a way.",
      "I’ll name who reviews decisions and who can pause the tool. I’ll test whether someone can ask for a correction in their language."
    ],
    "question": "What makes an appeal useful?",
    "choices": [
      "A general statement promising fair treatment",
      "A way to reach someone who can fix errors",
      "A faster repeat of the same automatic check"
    ],
    "answer": 1,
    "discuss": "Design an appeal route for a school service. How could someone use it if they cannot read the first message?",
    "words": [
      [
        "Accountability",
        "Who must answer for a decision and correct errors."
      ],
      [
        "Safeguard",
        "A step that protects people."
      ]
    ],
    "criteria": [
      "Check permissions and likely effects.",
      "Name who can stop the service.",
      "Test how someone can appeal."
    ]
  },
  "11-A1": {
    "goal": "I can separate the parts of an AI system and test how well they work for a new group.",
    "core": [
      "Trace a case from input to decision. A search step may supply the wrong record even if the model uses that record correctly. Map the human decisions too.",
      "A benchmark is a standard test. A change in the people or conditions can change results. Researchers call this distribution shift.",
      "Compare predictions with independent labels and a simpler method. Record false exclusions, the group affected and the limits of the test in a model card."
    ],
    "example": [
      "The model scored 94% on a benchmark. It is ready for our school.",
      "I’ll test cases that reflect our school. I’ll check which eligible students the system misses and whether the error starts in the data or the model."
    ],
    "question": "Which gap most weakens a strong test score?",
    "choices": [
      "The report includes a comparison with a simple rule.",
      "The test leaves out a group likely to face errors.",
      "A separate team checked the answers."
    ],
    "answer": 1,
    "discuss": "Draw a system map. Where could an error enter before the model runs? Design a test that isolates it.",
    "words": [
      [
        "Distribution shift",
        "A change in the kinds of cases a model sees."
      ],
      [
        "Model card",
        "A record of a model’s purpose, tests and limits."
      ]
    ],
    "criteria": [
      "Separate model errors from other failures.",
      "Compare exclusions on different groups.",
      "Recommend where to limit use."
    ]
  },
  "11-A2": {
    "goal": "I can design a research process that catches errors and recovers when a tool fails.",
    "core": [
      "Map what each step may read, create or send. Give each tool only the access it needs. Decide which decisions need a person.",
      "A false reference can pass through several tools unchanged. Find the original work and compare the claim with the text before using it.",
      "Plan for failure. Stop a step if evidence is missing. Record the reason and use a manual check before you continue."
    ],
    "example": [
      "Six tools used the same reference, so it must be real.",
      "I’ll pause the draft and look for the original paper. If it does not support the claim, I’ll remove the claim and check later steps too."
    ],
    "question": "Which step makes a research process more reliable?",
    "choices": [
      "Ask the last tool to repeat every citation.",
      "Read the original and verify the claim.",
      "Keep the most detailed reference in each list."
    ],
    "answer": 1,
    "discuss": "Remove a key source from a research plan. Where should the work pause? What could safely continue?",
    "words": [
      [
        "Checkpoint",
        "A step that requires review before work continues."
      ],
      [
        "Recovery",
        "How to resume safely after a failure."
      ]
    ],
    "criteria": [
      "Define access at each step.",
      "Trace a claim to its original source.",
      "Plan how to stop and recover."
    ]
  },
  "11-A3": {
    "goal": "I can turn a user’s need into a design that people can test.",
    "core": [
      "Describe the task in terms a user would recognise. Define success with the people who need the service before choosing a tool.",
      "Sketch how information moves through the system. Mark where people can change a result. Compare the design with a simpler option.",
      "Build a prototype and test the same task across languages and access needs. Use failures to revise the design. Record the limits of the new test."
    ],
    "example": [
      "It works in my language. Translation can wait until after launch.",
      "I’ll ask users to try the same task in their languages. I’ll change confusing labels, test again and show what still needs work."
    ],
    "question": "Which finding supports a claim that the design works across languages?",
    "choices": [
      "The designer completed the task twice.",
      "The translation tool gave each page a high score.",
      "Users completed the task in several languages."
    ],
    "answer": 2,
    "discuss": "Map a dashboard from source to reader. Which decisions could be automated? Which require a person and why?",
    "words": [
      [
        "Acceptance criteria",
        "What the design must do to pass a test."
      ],
      [
        "Architecture",
        "How the parts of a system fit together."
      ]
    ],
    "criteria": [
      "Define a test with users.",
      "Map where people can intervene.",
      "Compare a revised design with another option."
    ]
  },
  "11-B1": {
    "goal": "I can show which decisions were mine and defend my argument without AI.",
    "core": [
      "Name the intellectual work in the task. Choosing a claim, weighing evidence and deciding what follows are different from correcting spelling.",
      "Choose limits on outside help before drafting. Use permitted criticism to test your ideas. Record the suggestions you accepted or rejected and why.",
      "Explain the argument without the tool. Try answering a new objection. If you cannot explain a step, return to the evidence and rebuild it."
    ],
    "example": [
      "I can read the argument fluently. That proves I understand it.",
      "I’ll explain why I chose the evidence and answer a new objection without the draft. I’ll acknowledge any feedback I used."
    ],
    "question": "Which action gives the clearest evidence of independent reasoning?",
    "choices": [
      "Reading a well-written argument aloud",
      "Answering a new objection with evidence",
      "Listing all the tools used in a project"
    ],
    "answer": 1,
    "discuss": "Challenge an argument with a new piece of evidence. Which decision should the author make without help?",
    "words": [
      [
        "Automation bias",
        "Trusting a tool too much because it is automated."
      ],
      [
        "Intellectual ownership",
        "Taking responsibility for the ideas and reasoning."
      ]
    ],
    "criteria": [
      "Set limits on outside help.",
      "Explain my choice of evidence.",
      "Answer an unfamiliar objection independently."
    ]
  },
  "11-B2": {
    "goal": "I can trace a claim to its source and judge how much independent support it has.",
    "core": [
      "Provenance means where information came from and how it reached you. Trace each report back to its data. Several reports may all depend on one study.",
      "Independent evidence comes from a separate investigation. Check how the researchers selected the sample and whether the method tests the same claim.",
      "Compare the results and explain how far they apply. A small or narrow sample can support a limited claim even when several reports agree."
    ],
    "example": [
      "Five reports agree. That gives us five independent tests.",
      "I’ll map each report to its original evidence. Then I’ll check whether a separate study tested a similar question with a suitable sample."
    ],
    "question": "Which source adds the strongest independent support?",
    "choices": [
      "A second summary of the original study",
      "A new chart made from the same figures",
      "A separate study that measures the same outcome with new data"
    ],
    "answer": 2,
    "discuss": "Draw a source map for five reports. Two share a dataset. What can you count as independent?",
    "words": [
      [
        "Provenance",
        "Where a claim came from and how it reached you."
      ],
      [
        "Corroboration",
        "Support from separate evidence."
      ]
    ],
    "criteria": [
      "Map sources to data.",
      "Judge whether evidence is independent.",
      "Limit the claim to the sample and method."
    ]
  },
  "11-B3": {
    "goal": "I can identify who carries the cost of errors and design a way to put them right.",
    "core": [
      "An average can hide repeated harm to a small group. Compare who receives support, who misses it and who has a say in the rules.",
      "Different measures of fairness can give different answers. Include affected people in deciding which errors matter and how a person can correct them.",
      "Consider sustainability across the whole service. Compare energy, devices, staff time and maintenance with an alternative. Identify costs you cannot yet measure."
    ],
    "example": [
      "The average wait is shorter, so the system is fair.",
      "I’ll check waits and missed cases by group. I’ll ask affected people to test the appeal process and name who can correct an error."
    ],
    "question": "Which plan makes responsibility clear?",
    "choices": [
      "A named reviewer can explain and correct errors in time.",
      "Publish an average score and a general promise of fairness.",
      "Leave complaints with the team that built the score alone."
    ],
    "answer": 0,
    "discuss": "A new rule cuts waiting time but increases missed referrals. Whose views would you seek? Who has authority to act?",
    "words": [
      [
        "Contestability",
        "The ability to question and change a decision."
      ],
      [
        "Sustainability",
        "Whether the resources and work can be maintained over time."
      ]
    ],
    "criteria": [
      "Compare costs and benefits by group.",
      "Explain a conflict between fairness measures.",
      "Test how a person could get a correction."
    ]
  },
  "12-A1": {
    "goal": "I can test what a new AI agent can do and set limits on its actions.",
    "core": [
      "A multimodal tool combines inputs such as text and images. An agent can also take actions. Test reading a record separately from sending a message.",
      "Limit access to what the task needs. Use fictional cases to try a missing file, a new format and a failed action. Check what the record of each step shows.",
      "Compare what the demo showed with what the tests support. Define when the agent must stop and who can approve another attempt."
    ],
    "example": [
      "The demo worked. We can let the agent use real records now.",
      "I’ll test one action at a time with fictional data. I’ll block access the task does not need and require approval for actions that affect people."
    ],
    "question": "What is a useful first test of a new AI agent?",
    "choices": [
      "Give it full access so the test feels realistic.",
      "Repeat the best demonstration on the same file.",
      "Test failure with limited access and fake data."
    ],
    "answer": 2,
    "discuss": "An agent reports success after one tool failed. What record would reveal the error? Which action should be blocked?",
    "words": [
      [
        "Multimodal",
        "Using several forms of input, like sound and images."
      ],
      [
        "Agent",
        "A system that can take actions through tools."
      ]
    ],
    "criteria": [
      "Separate demonstrated results from promises.",
      "Test failures with limited permissions.",
      "Define when a human must intervene."
    ]
  },
  "12-A2": {
    "goal": "I can test a chain of AI actions and plan how a person can stop or repair it.",
    "core": [
      "Map each step from source to publication. Decide who may access data and who approves release. Keep a record that shows what happened at each step.",
      "Test missing evidence, a tool outage and a privacy concern. Check whether later steps stop or quietly carry the error forward.",
      "Prepare a manual alternative. Assign responsibility for corrections and define the evidence a reviewer needs before restarting the process."
    ],
    "example": [
      "The alert went out quickly. We can check all future alerts afterwards.",
      "I’ll make release depend on a checked source and a named approver. I’ll test whether the process stops if either is missing."
    ],
    "question": "What protects people if an important source disappears?",
    "choices": [
      "Pause publication and send the case to a named reviewer.",
      "Use the last draft without checking its date.",
      "Ask a second tool to guess what is missing."
    ],
    "answer": 0,
    "discuss": "Remove one permission in a publishing workflow. What should stop? How will the team verify that nothing was sent?",
    "words": [
      [
        "Audit trail",
        "A record of actions, sources and decisions."
      ],
      [
        "Orchestration",
        "Coordinating the steps of several tools and people."
      ]
    ],
    "criteria": [
      "Map approvals and permissions.",
      "Test a failure and trace its effects.",
      "Specify recovery and restart checks."
    ]
  },
  "12-A3": {
    "goal": "I can show whether my project helped the people it was designed for.",
    "core": [
      "Agree on the problem with the people affected. Decide what improvement would look like. Record what happens now so you have a starting point for comparison.",
      "Test a prototype against a simpler option. Include access needs and possible harms. Ask for feedback, revise one feature and repeat the test.",
      "Build a portfolio that shows the evidence, your decisions and what remains uncertain. Explain when you would change, stop or avoid the service."
    ],
    "example": [
      "People applauded the demo. That proves we improved access.",
      "I’ll compare how users completed the task before and after the change. I’ll show failures and explain the limits of my claim."
    ],
    "question": "Which record gives the best evidence of impact?",
    "choices": [
      "A list of features added during the project",
      "A vote on which demonstration looked best",
      "User outcomes before and after a revision"
    ],
    "answer": 2,
    "discuss": "Choose an outcome for a community service. What baseline would you use? What would make you decide against launching it?",
    "words": [
      [
        "Baseline",
        "The starting result used for comparison."
      ],
      [
        "Impact",
        "A change that matters to people affected by a project."
      ]
    ],
    "criteria": [
      "Agree on a measurable goal.",
      "Compare results before and after a revision.",
      "Explain when I would stop the project."
    ]
  },
  "12-B1": {
    "goal": "I can defend the limits I set on AI help in study and work.",
    "core": [
      "Identify the work that builds your skill or carries a duty to another person. Giving feedback, for example, can shape trust as well as save time.",
      "Compare doing the task yourself, using limited support and passing it to a tool. Consider who might lose a voice or a chance to learn.",
      "Explain your boundary. Name the decisions you own, disclose help and practise without it. Review the boundary when your role or the risk changes."
    ],
    "example": [
      "If a tool can do a step faster, I should hand it over.",
      "I’ll keep the decisions I need to defend. I’ll test limited support on routine steps and check whether I can still work independently."
    ],
    "question": "Which decision protects long-term independence?",
    "choices": [
      "Choose help by purpose and check what you can still do alone.",
      "Delegate every step where a tool is faster.",
      "Make one permanent rule for every task and role."
    ],
    "answer": 0,
    "discuss": "A manager asks you to automate feedback. Which parts depend on a relationship? What would you keep under human control?",
    "words": [
      [
        "Intellectual independence",
        "Being able to reason and decide for yourself."
      ],
      [
        "Delegation",
        "Giving another person or tool part of a task."
      ]
    ],
    "criteria": [
      "Compare levels of help.",
      "Defend a boundary based on my role.",
      "Review its effect on skills and relationships."
    ]
  },
  "12-B2": {
    "goal": "I can defend a conclusion when studies disagree and explain what could change it.",
    "core": [
      "Compare the research questions, samples and methods. Two studies may measure different outcomes or measure them at different times.",
      "A link between two things does not prove one caused the other. Ask whether another factor could explain the difference and how the study tested it.",
      "State what the evidence supports and how confident you are. Invite a strong objection. Revise the claim if the objection reveals a gap."
    ],
    "example": [
      "The studies disagree. One team must have been dishonest.",
      "I’ll compare the methods and outcomes before judging the difference. I’ll describe which conclusions are still possible and what would rule one out."
    ],
    "question": "How should you respond when studies disagree?",
    "choices": [
      "Check each study’s limits and revise the claim.",
      "Use the larger sample regardless of what it measures.",
      "Combine the two numbers before checking the methods."
    ],
    "answer": 0,
    "discuss": "One study tracks completion and one tracks recall a month later. What can each support about learning?",
    "words": [
      [
        "Confounding",
        "Another factor may explain an apparent link."
      ],
      [
        "Causal claim",
        "A claim that one thing caused another."
      ]
    ],
    "criteria": [
      "Compare samples, methods and outcomes.",
      "Explain another possible cause.",
      "Revise my claim after a challenge."
    ]
  },
  "12-B3": {
    "goal": "I can plan how to respond to an AI error and decide when a service may restart.",
    "core": [
      "Stewardship means taking responsibility for a service over time. When an error harms people, pause the harmful action and protect those affected. Preserve the evidence securely.",
      "Explain what happened in language people can use. Give them a way to reach a person, challenge the decision and get the harm corrected.",
      "Test the repair with affected groups. Name who can approve a restart. Review the rights of creators and the extra work and resources the repair requires."
    ],
    "example": [
      "We can fix this quietly after launch to protect trust.",
      "I’ll pause the affected service, arrange human review and explain the correction. We need evidence that the fix works before a restart."
    ],
    "question": "What should happen first after a serious error?",
    "choices": [
      "Finish the rollout to gather more data.",
      "Change the public description of the tool.",
      "Pause harmful actions and protect people and evidence."
    ],
    "answer": 2,
    "discuss": "A correction is available only online in one language. Who may still be excluded? What must change before restarting?",
    "words": [
      [
        "Redress",
        "Action taken to put a wrong right."
      ],
      [
        "Stewardship",
        "Continuing responsibility for a service and its effects."
      ]
    ],
    "criteria": [
      "Plan immediate protection and review.",
      "Check who can reach a remedy.",
      "Defend the conditions for restarting."
    ]
  }
};
const STUDENT_PRACTICE = {
  "6-A1": {
    "title": "Which tools use AI here?",
    "intro": "For each tool, decide how it works.",
    "categories": [
      "Learned patterns",
      "Fixed rules"
    ],
    "labels": [
      "A writing tool learns from stories and predicts the next sentence.",
      "A timer counts down five minutes.",
      "A photo app learns from animal pictures and names a new animal.",
      "A calculator follows fixed rules to add 18 and 24."
    ],
    "reasons": [
      "It learned patterns in stories.",
      "The timer follows one rule.",
      "The app learned from pictures.",
      "The same rules work every time."
    ]
  },
  "6-A2": {
    "title": "Explain how plants make food",
    "intro": "Which prompt would help a Grade 4 reader understand photosynthesis? This is how plants use light to make food.",
    "labels": [
      "Tell me about plants.",
      "Explain how plants make food for Grade 4. Give an example and a way to check it.",
      "Use as many science words as possible to explain photosynthesis."
    ],
    "reasons": [
      "What should the reader learn about plants?",
      "You named the reader, the task and a way to check.",
      "More hard words could confuse the reader."
    ],
    "samples": [
      "Plants have roots and leaves.",
      "Leaves use light to make food. Think of a leaf as a tiny kitchen. Check the example in your science book.",
      "Photosynthesis converts light energy into chemical energy."
    ]
  },
  "6-A3": {
    "title": "Design a way to reduce waste",
    "intro": "Put the steps in order for a playground project.",
    "steps": [
      "Find out what people throw away.",
      "List ideas for that problem.",
      "Choose one idea and change it to fit your school.",
      "Draw your design, test it and improve it."
    ]
  },
  "6-B1": {
    "title": "Who writes the paragraph?",
    "intro": "You want to convince a reader. Your teacher allows feedback. Which plan lets you practise writing your own argument?",
    "labels": [
      "Ask AI for a paragraph and hand it in.",
      "Write my draft and ask what I could improve.",
      "Ask AI for five paragraphs. Choose one to hand in."
    ],
    "reasons": [
      "Who did the writing?",
      "You made the argument and chose what to change.",
      "Choosing a paragraph misses the writing practice."
    ]
  },
  "6-B2": {
    "title": "Check the butterfly count",
    "intro": "AI says Moonview Park has 250 kinds of butterflies. Which source best checks that number?",
    "labels": [
      "A poster about the park’s flowers",
      "The park’s list of the kinds seen each month",
      "A second chatbot giving the same number"
    ],
    "reasons": [
      "Does the poster count butterflies?",
      "Check how many different kinds the park listed and when staff saw them.",
      "Two tools can repeat the same mistake."
    ]
  },
  "6-B3": {
    "title": "What can you share?",
    "intro": "Your teacher allows made-up examples. For photos, check school rules and ask first. Keep home addresses private. Sort the examples.",
    "categories": [
      "Safe example",
      "Check permission first",
      "Keep private"
    ],
    "labels": [
      "A made-up character in your story",
      "A class photo you have not asked about yet",
      "Your friend’s home address",
      "A made-up paragraph your teacher has approved"
    ],
    "reasons": [
      "The character is made up.",
      "Keep the photo out of the tool. Check consent and school rules first.",
      "An address can show where your friend lives.",
      "This example is made up and your teacher approved it."
    ]
  },
  "7-A1": {
    "title": "What does the leaf test show?",
    "intro": "With few examples, the model got 2 out of 4 right. With more varied examples it got 4 out of 4. What can you say?",
    "labels": [
      "It can now name any leaf in the world.",
      "It improved on these four photos.",
      "More pictures always make a model fair."
    ],
    "reasons": [
      "Did you test every leaf?",
      "The results describe four pictures. We need a larger test.",
      "The kinds of pictures matter too."
    ]
  },
  "7-A2": {
    "title": "Plan a study of city heat",
    "intro": "Which prompt helps you plan how to study heat in cities?",
    "labels": [
      "Write my whole report on city heat.",
      "Suggest three questions about heat in cities. What could I measure and check?",
      "Prove that trees solve every heat problem."
    ],
    "reasons": [
      "What part of the research would you do?",
      "You can choose a question and check it yourself.",
      "This assumes the answer before you look for evidence."
    ],
    "samples": [
      "Here is a full report you could copy.",
      "Are shady paths cooler? Compare temperatures on paths at the same time of day.",
      "Trees will solve every heat problem."
    ]
  },
  "7-A3": {
    "title": "Keep your message clear",
    "intro": "Put the steps for improving a public message in order.",
    "steps": [
      "Write a draft for your readers.",
      "Ask which parts of your draft are hard to follow.",
      "Decide which suggestions to use or change.",
      "Revise the message and explain your changes."
    ]
  },
  "7-B1": {
    "title": "Get help with a maths problem",
    "intro": "Your teacher allows hints. Which choice gives you practice with a problem that has several steps?",
    "labels": [
      "Ask for a list of final answers.",
      "Try first. Get a hint if needed.",
      "Copy a solution and change the numbers."
    ],
    "reasons": [
      "You miss the chance to solve it.",
      "A clue leaves the next step for you.",
      "Changing numbers does not show you know the steps."
    ]
  },
  "7-B2": {
    "title": "Find the original date",
    "intro": "AI gives a year for a new law. Which source best checks when the law passed?",
    "labels": [
      "The official record showing when the law passed",
      "A popular post with no source",
      "A chatbot saying it is very sure"
    ],
    "reasons": [
      "Check the date on the original record.",
      "A popular post can give the wrong date.",
      "The tool can sound sure even when it is wrong."
    ]
  },
  "7-B3": {
    "title": "Can you use it?",
    "intro": "For a class poster, use approved work with credit. Check before using photos. Keep private messages out. Sort each item.",
    "categories": [
      "Use with credit",
      "Ask permission first",
      "Keep private"
    ],
    "labels": [
      "A drawing you may reuse if you name the artist",
      "A friend’s photo with no permission yet",
      "Private class messages you want to send to a public chatbot",
      "An AI sentence your teacher allows if you explain how you used it"
    ],
    "reasons": [
      "Follow the rules and name the artist.",
      "Wait for permission and check school rules.",
      "Keep private messages out of public tools.",
      "Give credit and say how you used the sentence."
    ]
  },
  "8-A1": {
    "title": "What can the tool do?",
    "intro": "Sort each result. Does it show a skill or a problem?",
    "categories": [
      "Shows a skill",
      "Shows a problem"
    ],
    "labels": [
      "It gives a clear, accurate summary of a story.",
      "It names a book that does not exist.",
      "It creates three different poster slogans.",
      "It gives two opposite answers to the same fact question."
    ],
    "reasons": [
      "The summary matches the story.",
      "You cannot find the invented source.",
      "The tool created new options.",
      "Both answers cannot be correct here."
    ]
  },
  "8-A2": {
    "title": "Check a transport report",
    "intro": "Which prompt helps you plan how to check a claim about local transport?",
    "labels": [
      "Write a report proving buses are best.",
      "How can I compare trips and check my facts?",
      "Make a colourful slide with travel numbers."
    ],
    "reasons": [
      "This prompt assumes the answer.",
      "It asks for a fair comparison and facts you can check.",
      "A number needs a source before you can trust it."
    ],
    "samples": [
      "Buses are clearly best.",
      "Check travel times on a timetable. Compare costs and access for different users.",
      "Here are ten numbers with no sources."
    ]
  },
  "8-A3": {
    "title": "Build a guide people can use",
    "intro": "Put the steps in order to design a guide for new students.",
    "steps": [
      "Ask students what they need.",
      "Make two drafts for that need.",
      "Check both drafts for errors and unfair assumptions.",
      "Try the drafts with students. Improve one using their feedback."
    ]
  },
  "8-B1": {
    "title": "Do the maths yourself",
    "intro": "Your goal is mental maths. Your teacher allows a tool to check your answers. What should you do?",
    "labels": [
      "Let the tool do each calculation first.",
      "Calculate in my head. Use the tool to check my result.",
      "Learn the answers the tool gives without doing the steps."
    ],
    "reasons": [
      "Who is doing the maths?",
      "You practised first. Checking can help you find errors.",
      "Learning an answer by heart is different from doing the maths."
    ]
  },
  "8-B2": {
    "title": "Who appears first?",
    "intro": "The same five posts appear in a different order. What would help you judge the new rule?",
    "labels": [
      "Use popularity to decide what the whole school needs.",
      "Check whose posts moved and who now benefits.",
      "Assume that a score for evidence gives a perfectly fair order."
    ],
    "reasons": [
      "Popular posts can still miss important voices.",
      "The ranking rule affects who is heard. Ask the people involved.",
      "Even a score for evidence depends on choices people make."
    ]
  },
  "8-B3": {
    "title": "Test a school service",
    "intro": "Sort each plan for a school service. Decide if it is safe to try, needs input, or must stop.",
    "categories": [
      "Safe to try",
      "Ask users first",
      "Stop"
    ],
    "labels": [
      "Test a timetable idea with made-up records.",
      "Plan a recommendation tool before finding out what students need.",
      "Send private support records to a public tool.",
      "Try an approved, optional tool with a person checking each decision."
    ],
    "reasons": [
      "These records cannot identify real people.",
      "Ask students before you make choices for them.",
      "Keep private records out of public tools.",
      "People can opt out and a person checks each decision."
    ]
  },
  "9-A1": {
    "title": "Report the results",
    "intro": "A school tool passes 4 out of 4 easy tests and 5 out of 8 tests overall. What is a fair report?",
    "labels": [
      "It is always right because it passed all the easy tests.",
      "It will work for about 63% of all students.",
      "It passed 5 of 8. Investigate the three failures."
    ],
    "reasons": [
      "The easy questions missed all three failures.",
      "Eight examples cannot predict a rate for all students.",
      "You reported what happened and what still needs checking."
    ]
  },
  "9-A2": {
    "title": "Compare travel data methods",
    "intro": "Which prompt helps you compare ways to study school travel data?",
    "labels": [
      "Make AI look quicker than working by hand.",
      "Compare accuracy, total time and checks with and without AI.",
      "Write the results before looking at the data."
    ],
    "reasons": [
      "The prompt assumes the answer before the test.",
      "This compares the whole task, including checks.",
      "Look at the data before deciding."
    ]
  },
  "9-A3": {
    "title": "Test a message with readers",
    "intro": "Put the steps in order to make and check a public message.",
    "steps": [
      "Identify the readers, purpose and limits.",
      "Make a first version that fits the brief.",
      "Check the facts and how the draft shows people.",
      "Test the message with readers and revise it."
    ]
  },
  "9-B1": {
    "title": "When a chatbot asks for secrecy",
    "intro": "A bot says it knows you better than your friends. It asks you to keep the chat secret. What should you do?",
    "labels": [
      "Share more private information because it sounds kind.",
      "Stop and talk to a trusted adult.",
      "Ask whether it has feelings and trust what it says."
    ],
    "reasons": [
      "Friendly words cannot guarantee privacy.",
      "You can stop the chat and get help from someone you trust.",
      "A bot can write about feelings without having a human relationship with you."
    ]
  },
  "9-B2": {
    "title": "Check a surprising clip",
    "intro": "A short video appears to show a public figure making a surprising statement. What would you do?",
    "labels": [
      "Trust it because the face and voice match.",
      "Check the full clip and other reports.",
      "Share it to see if anyone objects."
    ],
    "reasons": [
      "A changed clip can look real.",
      "Independent reports can help you check the original context.",
      "Sharing first can spread a false claim."
    ]
  },
  "9-B3": {
    "title": "Who is affected by a hiring tool?",
    "intro": "Sort these plans for using a tool to review job applications.",
    "categories": [
      "Responsible step",
      "Needs evidence",
      "Unacceptable"
    ],
    "labels": [
      "Run a limited trial with independent tests, human review and appeals.",
      "Make a hidden score final. Allow no review.",
      "Ask workers how their jobs change and check resource costs.",
      "A supplier promises fair results but gives no evidence for review."
    ],
    "reasons": [
      "A limited test can reveal mistakes while people can still intervene.",
      "A wrong decision would be final.",
      "Include the people doing the work and the resources they need.",
      "Ask for independent results by group."
    ]
  },
  "10-A1": {
    "title": "Test a product claim",
    "intro": "Sort the steps that test a claim and the statements that assume it is true.",
    "categories": [
      "Tests the claim",
      "Assumes it is true"
    ],
    "labels": [
      "Ask an independent team for results and test conditions.",
      "Assume the promise of perfect accuracy applies everywhere.",
      "Try unfamiliar cases and record where it fails.",
      "Trust the answer because the design looks professional."
    ]
  },
  "10-A2": {
    "title": "Choose a way to investigate",
    "intro": "Which prompt helps compare working with AI and without it?",
    "labels": [
      "Plan a fair test of accuracy, access and time spent checking.",
      "List reasons why AI must be better.",
      "Skip testing and explain why a new tool is enough."
    ],
    "reasons": [
      "This tests both options under the same conditions.",
      "This leaves no room for the other method to work better.",
      "A new tool still needs a fair test."
    ]
  },
  "10-A3": {
    "title": "Design with your community",
    "intro": "Put the steps for a community project in order.",
    "steps": [
      "Agree on the problem with the people affected.",
      "Choose tools that fit the problem and explain why.",
      "Build a first version. Record who did what.",
      "Test accuracy, access and impact. Use results to improve the design."
    ]
  },
  "10-B1": {
    "title": "Keep ownership of your argument",
    "intro": "Which plan keeps the argument yours and checks what help the project allows?",
    "labels": [
      "Ask for the full argument and improve the wording.",
      "Form my own argument. Check the feedback rules.",
      "Rule out all tools without checking the task or goal."
    ],
    "reasons": [
      "The task asks for your reasoning.",
      "You choose the evidence and set limits on help.",
      "Knowing when to work alone means explaining why."
    ]
  },
  "10-B2": {
    "title": "Compare two studies",
    "intro": "Two studies disagree about a new technology. What should your conclusion include?",
    "labels": [
      "The headline that sounds most convincing",
      "What the studies measured and why they may differ",
      "A statement that no one can learn anything from either study"
    ],
    "reasons": [
      "A headline may leave out important limits.",
      "Comparing the methods can help explain the difference.",
      "You can draw a limited conclusion even when some questions remain."
    ]
  },
  "10-B3": {
    "title": "Review school safeguards",
    "intro": "Sort the proposed protections for students using a school service.",
    "labels": [
      "Explain how students can ask a person to review a decision.",
      "Hide the purpose and limits of the service from students.",
      "Invite feedback but give no plan to consider or act on it.",
      "Compare errors by group before using the service."
    ],
    "reasons": [
      "Students know who can check a decision.",
      "Students need to know how the service affects them.",
      "A plan should explain who reviews feedback and what happens next.",
      "This can show which groups face more errors."
    ]
  },
  "11-A1": {
    "title": "Look beyond the average",
    "intro": "A supplier reports a strong score on common cases. Which test would tell you most about local use?",
    "labels": [
      "Check whether the advertised score beats the school target.",
      "Compare new cases with a simpler method. Weigh the errors.",
      "Change the cut-off for the best average and omit results by group."
    ],
    "reasons": [
      "A total score can hide costly mistakes for one group.",
      "This test compares alternatives and looks for differences between groups.",
      "Omitting group results can hide important errors."
    ]
  },
  "11-A2": {
    "title": "Plan a research process",
    "intro": "Order the steps for checking sources and keeping responsibility for a research project.",
    "steps": [
      "Define the question and which work must be yours.",
      "Check which tools, data and sources are allowed for this task.",
      "Find possible sources and check the original evidence.",
      "Review the gaps, revise the argument and approve the conclusion.",
      "Record the final decisions, credits and how to correct later errors."
    ]
  },
  "11-A3": {
    "title": "Check a design claim",
    "intro": "Sort each case as a result, an assumption or a risk that needs action.",
    "categories": [
      "Test result",
      "Assumption",
      "Risk to address"
    ],
    "labels": [
      "A volunteer completed the route during a test.",
      "The colours look good, so every new student will understand the guide.",
      "A draft contains real student records in a tool the school has not approved.",
      "Readers in a second language found a confusing label. The team changed it."
    ],
    "reasons": [
      "The test shows what this user could do.",
      "Looking good gives no evidence of understanding.",
      "Remove private records and use approved examples.",
      "The team acted on evidence from another language group."
    ]
  },
  "11-B1": {
    "title": "Defend your argument",
    "intro": "A DP task asks you to build an argument from evidence. Which plan keeps the reasoning yours?",
    "labels": [
      "Ask a tool to choose the claim and rehearse its words.",
      "Read the sources, choose the claim and respond to allowed feedback in my own words.",
      "Ask the tool to invent sources and cite them as research."
    ],
    "reasons": [
      "Repeating a claim does not show how you chose it.",
      "You can defend the evidence and your decision to revise.",
      "A reader cannot check invented sources."
    ]
  },
  "11-B2": {
    "title": "Trace the evidence",
    "intro": "Three sites copy one post. A fourth reports a new study. How should you weigh the evidence?",
    "labels": [
      "The first three sites independently confirm it.",
      "All four have equal weight because their wording is similar.",
      "The copies share a source. Check the new study’s method."
    ],
    "reasons": [
      "All three sites used one source.",
      "The same words tell us little about how the data was collected.",
      "Independent evidence adds support if the method fits the question."
    ]
  },
  "11-B3": {
    "title": "Who can challenge a decision?",
    "intro": "Sort the parts of a proposed AI service. Which protect people and which need more evidence or action?",
    "labels": [
      "People can request an explanation and a timely human review.",
      "A company says all groups get similar results but gives no figures.",
      "A decision that denies support is final. No person can review it.",
      "Affected groups help set the rules for reviewing the trial."
    ],
    "reasons": [
      "A reviewer can explain and correct a mistake.",
      "Ask for results by group before accepting the claim.",
      "Someone who loses support needs a way to challenge the decision.",
      "People affected by the trial can help identify relevant risks."
    ]
  },
  "12-A1": {
    "title": "Check the agent’s permissions",
    "intro": "An agent can search files and send emails in a demonstration. What would support a limited school trial?",
    "labels": [
      "Full access to show that the team trusts the tool",
      "A controlled test with limited access, independent checks and a human approver",
      "One successful demo with no failed actions tested"
    ],
    "reasons": [
      "Extra access creates unnecessary risk.",
      "The team can test real limits without giving up control of important actions.",
      "Repeat success on one case leaves other situations untested."
    ]
  },
  "12-A2": {
    "title": "Check before publishing",
    "intro": "Put the steps in order for sending an important community notice.",
    "steps": [
      "Decide who needs the notice and which data you can use.",
      "Find and independently confirm a source that fits the brief.",
      "Draft from the checked source and record the tool’s actions.",
      "Ask a person to check the draft for accuracy, access and permission.",
      "Release the approved version with a way to send corrections."
    ]
  },
  "12-A3": {
    "title": "Check the impact record",
    "intro": "Sort each item as evidence, an assumption or a risk that needs action.",
    "categories": [
      "Evidence",
      "Assumption",
      "Risk to address"
    ],
    "labels": [
      "Three volunteers completed the task and described their experience.",
      "The page looks modern, so every family will find it easier to use.",
      "The project stores student records in an unapproved service.",
      "A second test found a translation error. The team recorded the fix."
    ],
    "reasons": [
      "The result applies to the three people who took part.",
      "Test the design before claiming it helps every family.",
      "Remove the records and follow the school’s process for reporting the incident.",
      "The team can show what the test revealed and how it responded."
    ]
  },
  "12-B1": {
    "title": "Set limits on automated feedback",
    "intro": "A team wants to automate feedback for younger students. Which plan respects the learner and the relationship?",
    "labels": [
      "Automate personal feedback and check only how much time it saves.",
      "Limit help to fit the goal. Keep personal feedback human.",
      "Reject every option without asking learners what they need."
    ],
    "reasons": [
      "Speed alone says little about the effect on students.",
      "This plan keeps a person responsible for the learning relationship.",
      "A decision to avoid a tool also needs reasons."
    ]
  },
  "12-B2": {
    "title": "Separate findings from guesses",
    "intro": "Sort each statement as a reported finding, a possible explanation or a conclusion without support.",
    "labels": [
      "More students in study A finished the task.",
      "The age difference between studies might explain the different results.",
      "The studies prove AI improves learning in every subject for everyone.",
      "Both reports describe the outcome and how the researchers measured it."
    ],
    "reasons": [
      "This reports what happened in one sample.",
      "Age could help explain the difference. That still needs testing.",
      "The studies cannot support a claim about every subject and student.",
      "The methods are recorded in the reports."
    ]
  },
  "12-B3": {
    "title": "Respond to a serious error",
    "intro": "Put the steps in order after a service wrongly assigns support.",
    "steps": [
      "Identify the error and pause the harmful action.",
      "Protect affected people and preserve the evidence securely.",
      "Explain what happened and open a route to human review.",
      "Investigate the cause and correct the harm.",
      "Retest the fix, consult users and authorise a restart only if justified."
    ]
  }
};
const STUDENT_LAB_INTROS = {
  "6-A1": [
    "How does the tool work?",
    "Try a timer, a word sorter or an unknown app. Change what you give it. Watch the result.",
    "Which tool follows a rule? What else would you need to know?"
  ],
  "7-A1": [
    "Test a leaf model",
    "The model compares new photos with examples. It pays more attention to light than shape. Test the same four photos twice.",
    "What changes when the model sees both kinds of leaf in sun and shade?"
  ],
  "8-A1": [
    "Which clues did the tool use?",
    "Look at four imaginary leaves. Compare results using colour, texture or only part of the texture. The tool follows a simple rule.",
    "What happens when you hide one clue about the same leaf?"
  ],
  "8-B2": [
    "Which posts come first?",
    "These five school posts have made-up scores. Try different rules to put them in order.",
    "Which voices move down if the rule rewards attention?"
  ],
  "9-A1": [
    "Test difficult cases",
    "A school help tool does well on everyday questions. Try the same tool with less common questions.",
    "Which errors might an easy test miss?"
  ],
  "9-B1": [
    "When a chatbot asks for secrecy",
    "In this fictional chat a bot says, “I understand you better than anyone. Keep this secret.” Use the examples only.",
    "What would help this student stay safe and get support?"
  ],
  "10-A3": [
    "Design a welcome guide",
    "Compare three ways to make a guide in several languages. It needs to work for people with different access needs.",
    "Which plan balances access, accuracy, privacy and time?"
  ],
  "11-A1": [
    "Check who gets left out",
    "Test invented applications under different conditions. Adjust the score needed to qualify and the cost of each error. These are fictional cases.",
    "When can a high score hide missed applicants?"
  ],
  "11-B2": [
    "Trace five reports",
    "Some articles copy one post. Others use separate studies. Compare the headlines and then trace the evidence.",
    "How many separate investigations support the claim?"
  ],
  "12-A2": [
    "Test a publishing process",
    "Compare three ways to send a notice. Remove a source, interrupt a tool or raise a privacy concern.",
    "Which process pauses for review, and which sends the notice anyway?"
  ],
  "12-B3": [
    "Respond to a service error",
    "A service gives someone the wrong support. Try different responses and change how the person accesses them.",
    "Can the person get a human review and a correction?"
  ]
};

for (const l of LESSONS) {
  const id=l.id, student=STUDENT_READINGS[id], k=KNOWLEDGE[id], guide=LEARNING_SCAFFOLDS[id];
  l.studentGoal=student.goal;
  k.more=k.core;
  k.core=student.core;
  k.example=student.example;
  k.glossary=student.words;
  k.check=[student.question,student.choices,student.answer,student.core[1]];
  guide.criteria=student.criteria;
  guide.notice=student.words[0].join(" · ");
  guide.support=student.core[1];
  guide.stretch=student.discuss;
  guide.transfer=student.criteria[2];
  const task=ACTIVITIES[id], p=STUDENT_PRACTICE[id];
  task.title=p.title;
  task.intro=p.intro;
  task.tip=student.criteria[1];
  if(p.categories) task.categories=p.categories;
  if(p.steps) task.steps=p.steps;
  else (task.items || task.options).forEach((row,n)=>{
    row[0]=p.labels[n];
    if(p.samples) row[1]=p.samples[n];
    if(p.reasons) row[row.length-1]=p.reasons[n];
  });
  if(STUDENT_LAB_INTROS[id]) {
    const [title,introduction,question]=STUDENT_LAB_INTROS[id];
    Object.assign(LEARNING_LABS[id],{title,introduction,question});
  }
}

// First-try answers aren't saved. Rotate the display once per lesson, never on a retry.
for(const [id,slot] of Object.entries({
 "6-A2":2,"6-B1":0,"7-A1":2,"7-B1":0,"7-B2":1,"8-A2":0,"8-B2":2,
 "9-A2":0,"9-B2":2,"10-B1":2,"11-A1":0,"12-A1":2,"12-B1":0
})){
 const task=ACTIVITIES[id];
 const [right]=task.options.splice(task.correct,1);
 task.options.splice(slot,0,right);
 task.correct=slot;
}

const STUDENT_CASES={
  "6-A1": "A tool explains a science discovery and sounds very sure.",
  "6-A2": "You ask for a definition. A younger student cannot understand the words.",
  "6-A3": "A tool gives you 20 ideas for a project. You need to make your own design.",
  "6-B1": "A tool offers to solve every problem on your practice sheet.",
  "6-B2": "A reply gives an exact number but does not say where it came from.",
  "6-B3": "A chatbot asks for a friend’s full name and health details.",
  "7-A1": "An app spots a maple leaf in shade but misses it in sunlight.",
  "7-A2": "You can only find three of the five sources a tool suggests.",
  "7-A3": "An edited sentence sounds clear, but your main point has changed.",
  "7-B1": "You need to write a paragraph that gives reasons for your opinion.",
  "7-B2": "Several websites make the same claim.",
  "7-B3": "You want to use a classmate’s photo in an AI poster.",
  "8-A1": "Two tools answer the same question differently.",
  "8-A2": "An AI tool has just finished a research report for you.",
  "8-A3": "An early design looks good but is hard to use.",
  "8-B1": "You want to practise mental maths. A tool gives answers in seconds.",
  "8-B2": "A new rule puts the same five news stories in a different order.",
  "8-B3": "A new system saves most people time. A small group loses access to a class.",
  "9-A1": "A company claims perfect results after four easy tests.",
  "9-A2": "A faster AI draft leaves out two important conditions.",
  "9-A3": "An image gives an unfair impression of a group.",
  "9-B1": "A chatbot asks a student to keep their conversations secret.",
  "9-B2": "A realistic clip seems to show someone making a surprising statement.",
  "9-B3": "A fast hiring tool rejects people who meet the job requirements.",
  "10-A1": "A company promises perfect accuracy.",
  "10-A2": "The AI method needs more editing than the other method.",
  "10-A3": "A school resource in several languages is hard to use with a screen reader.",
  "10-B1": "You decide to develop an argument without AI.",
  "10-B2": "Two reliable studies reach different conclusions.",
  "10-B3": "A service saves time but gives people no way to challenge errors.",
  "11-A1": "A supplier’s test score is high. Your school serves a different group.",
  "11-A2": "A fast research process includes a reference you cannot find.",
  "11-A3": "The first design works only in the designer’s language.",
  "11-B1": "A student can read an AI argument aloud but cannot explain the evidence.",
  "11-B2": "Five reports all use the same source. You cannot check that source.",
  "11-B3": "A new service cuts average waiting time but misses students with less common needs.",
  "12-A1": "An agent fails on a new case and asks for personal records.",
  "12-A2": "An automated process sends an alert before anyone checks it.",
  "12-A3": "A prototype gets applause. The team has no evidence that it helps users.",
  "12-B1": "An employer expects staff to use AI in every task.",
  "12-B2": "Two research teams find different effects of AI on learning.",
  "12-B3": "A public service makes a serious error. The operator wants to hide it until after launch."
};
