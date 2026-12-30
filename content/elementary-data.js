/* Fictional classroom examples. Keep question order aligned with saved checkpoints. */
globalThis.ELEMENTARY_MODULES=[
  {
    "grade": 4,
    "code": "A1",
    "track": "capacity",
    "title": "AI or not AI?",
    "goal": "I can say how a timer and an AI tool work differently.",
    "teach": [
      "A timer follows a rule. It rings when time runs out.",
      "Some AI tools learn from examples. A photo app can learn from many pictures of cats.",
      "The app may call a toy cat a real cat. You can check what it says."
    ],
    "example": "A torch turns on when you press a button. It can do this without learning from examples.",
    "activity": "Choose two tools in your classroom. What does each tool do? Tell a partner which one might learn from examples.",
    "words": "AI: short for artificial intelligence. Some AI tools learn from examples; Pattern: something you see many times",
    "questions": [
      [
        "Which tool probably learned from examples?",
        [
          "A timer that rings after five minutes",
          "An app that spots animals in new photos",
          "A calculator that adds two numbers"
        ],
        1,
        "The app can learn from pictures of many animals.",
        "Which tool needs to spot an animal it has never seen?"
      ],
      [
        "An app calls a toy dog a real dog. Why might it do this?",
        [
          "The toy looks like dogs in other photos",
          "The app checked that the dog could move",
          "The app knows why I took the photo"
        ],
        0,
        "The ears and nose may look the same on both dogs.",
        "Think about what a toy and a real dog look like."
      ],
      [
        "A tool suggests a word for your story. How can you check that it fits your idea?",
        [
          "Use it because it knows my idea",
          "Use it if the spelling is right",
          "Check if it says what I mean"
        ],
        2,
        "You know what you want to say. A tool makes a guess.",
        "Who knows how you want your story to end?"
      ]
    ],
    "subject": "How the World Works / technology",
    "teacher": "Listen for a reason based on patterns, not how clever a tool looks.",
    "bridge": "G5 A1 explores training examples; G6 A1 compares models and human thinking.",
    "lab": {
      "title": "Which tools learn from examples?",
      "intro": "Open all three cards. See what each tool does.",
      "items": [
        [
          "Timer",
          "It rings after five minutes.",
          "It follows a rule. It does not need examples."
        ],
        [
          "Photo app",
          "It calls a photo a cat.",
          "It learned from pictures. Check the photo to see if it is right."
        ],
        [
          "Word helper",
          "It suggests your next word.",
          "It might use a rule or learn from examples. We need to know how it works."
        ]
      ]
    },
    "transfer": "Choose a new tool. What can it do? What would you check yourself?",
    "tlf": "Agency · ATL thinking and communication"
  },
  {
    "grade": 4,
    "code": "A2",
    "track": "capacity",
    "title": "Clear instructions",
    "goal": "I can ask clearly and choose an idea that helps.",
    "teach": [
      "Tell the tool what you need. This is called a prompt.",
      "Say who will use the answer. You can also say how many ideas you want.",
      "Read the answer. Does it help you do your task?"
    ],
    "example": "“Tell me about frogs” may give a long answer. Try “Give our class two facts about frogs.” Check the facts in a book.",
    "activity": "Ask a partner to draw a house. Look at the drawing. Give one clearer instruction. Compare the two drawings.",
    "words": "Prompt: a question or instruction you give an AI tool",
    "questions": [
      [
        "Your class needs a poster about saving water. Which prompt helps most?",
        [
          "Tell us what water is",
          "List ten places to find water",
          "Give our class two ways to save water"
        ],
        2,
        "The prompt says what the class needs for the poster.",
        "What should people learn from the poster?"
      ],
      [
        "The words in the answer are hard. What could you ask?",
        [
          "Please use everyday words for Grade 4.",
          "Give me the same answer again",
          "Tell me five more facts"
        ],
        0,
        "You told the tool who is reading and asked for easier words.",
        "Which prompt tells the tool who will read the answer?"
      ],
      [
        "The tool says to grow plants on the school roof. What should you do first?",
        [
          "Choose the idea because it sounds fun",
          "Check with a teacher first",
          "Ask for a picture of the garden"
        ],
        1,
        "An adult can help you check if the idea is safe.",
        "Who can help you check what your school allows?"
      ]
    ],
    "subject": "Language / How We Express Ourselves",
    "teacher": "Use partner drawing and fictional outputs; ask which change improved the directions.",
    "bridge": "G5 A2 compares prompts and adapts ideas; G6 A2 and A3 develop iteration and creation.",
    "lab": {
      "title": "Try three instructions",
      "intro": "Your class wants to save water. Open each card. Which answer helps your class?",
      "items": [
        [
          "Tell me about water.",
          "What might the tool say?",
          "“Water is in rivers and seas.” This does not tell us how to save water."
        ],
        [
          "Give our class two ways to save water.",
          "Who is the answer for?",
          "“Turn off the tap after washing. Tell an adult if a tap drips.” We can try both ideas."
        ],
        [
          "List all the ways to save water.",
          "How many ideas do we need?",
          "We get a long list for farms and factories. Which ideas could we use in class?"
        ]
      ]
    },
    "transfer": "Ask your partner to draw something new. Which words helped the most?",
    "tlf": "Creativity · Collaboration · ATL communication"
  },
  {
    "grade": 4,
    "code": "B1",
    "track": "judgement",
    "title": "My brain first",
    "goal": "I can choose help that lets me do the thinking.",
    "teach": [
      "Think about the skill you want to practise.",
      "Try the task. If you get stuck, ask for a hint.",
      "Use the hint. Try the next step yourself."
    ],
    "example": "For 8 + 5, a friend says, “Start at 8. Count on five more.” You still find the answer.",
    "activity": "Pick a puzzle. Give a partner a small hint. Swap roles. What did each person work out?",
    "words": "Hint: a small clue that helps you keep going",
    "questions": [
      [
        "You want to practise adding. Which help lets you do the maths?",
        [
          "Get a hint, then try it myself",
          "Ask someone to tell me the answer",
          "Copy the answers and read them later"
        ],
        0,
        "A hint leaves the adding for you to do.",
        "Who will add the numbers?"
      ],
      [
        "You want to write your own story. How could you start?",
        [
          "Copy a story and change the names",
          "Choose my characters and give them a problem",
          "Use a whole story from an AI tool"
        ],
        1,
        "You decided who was in the story and what happened.",
        "Which choice lets you invent something?"
      ],
      [
        "Your teacher says to work on your own. You get stuck. What do you do?",
        [
          "Get a hint from AI without asking",
          "Ask a friend to solve it for me",
          "Ask my teacher what help I can use"
        ],
        2,
        "Your teacher can explain the rules for this task.",
        "Who set the task?"
      ]
    ],
    "subject": "Approaches to Learning / any subject",
    "teacher": "Emphasise that needing help is normal. Ask students what kind of help keeps them learning.",
    "bridge": "G5 B1 adds learning goals and credit; G6 B1 distinguishes support from substitution.",
    "lab": {
      "title": "Which help lets you practise?",
      "intro": "You are adding 8 + 5. Open each card to see who does the maths.",
      "items": [
        [
          "A hint",
          "Start at 8. Count on five more.",
          "You do the adding."
        ],
        [
          "An answer",
          "Copy the answer, 13.",
          "You miss the chance to add the numbers."
        ],
        [
          "An example",
          "Watch a friend add 6 + 4.",
          "If your teacher allows this, try the same steps for 8 + 5."
        ]
      ]
    },
    "transfer": "Pick a different task. What hint could you give without saying the answer?",
    "tlf": "Agency · Personalisation · ATL self-management"
  },
  {
    "grade": 4,
    "code": "B2",
    "track": "judgement",
    "title": "Stop, check, protect",
    "goal": "I can check an answer and keep personal details safe.",
    "teach": [
      "Stop if a message surprises you or makes you feel worried.",
      "Check facts in a class book or ask a teacher.",
      "Keep names, photos and addresses private. Tell a trusted adult if something feels wrong."
    ],
    "example": "An app asks where you live. Leave the box empty. Show a trusted adult.",
    "activity": "Imagine a game asks for a photo. What would you do? Show a partner how you would ask an adult for help. Use pretend details only.",
    "words": "Private: something to keep safe, like your address; Check: find out if an idea is true",
    "questions": [
      [
        "An AI tool says penguins can fly. How can you check this without using AI?",
        [
          "Ask the same tool twice",
          "See if another chatbot agrees",
          "Look in a class animal book or ask a teacher"
        ],
        2,
        "A class book can show you how penguins move.",
        "Where could you look outside the chat?"
      ],
      [
        "You are making up a story. Which detail should you keep private?",
        [
          "My real home address",
          "My pretend hero’s favourite colour",
          "The name of a made-up planet"
        ],
        0,
        "Your address tells someone where to find you.",
        "Which detail is about the real you?"
      ],
      [
        "An app asks for a photo of your friend. How can you finish without sharing their photo?",
        [
          "Share it because I have a copy",
          "Make up a person instead",
          "Cut off part of the photo and share it"
        ],
        1,
        "A made-up person keeps your friend’s photo private.",
        "Which choice keeps the photo out of the app?"
      ]
    ],
    "subject": "Digital citizenship / library",
    "teacher": "Use fictional examples only and practise asking a trusted adult for help.",
    "bridge": "G5 B2 adds evidence and fairness; G6 B2/B3 deepen verification and safe sharing.",
    "lab": {
      "title": "When should I ask for help?",
      "intro": "Open each card. Practise saying what you could do.",
      "items": [
        [
          "A surprising answer",
          "AI says penguins can fly.",
          "Check an animal book. Penguins swim but cannot fly."
        ],
        [
          "A private detail",
          "An app asks for your address.",
          "Stop. Leave it blank. Ask a trusted adult for help."
        ],
        [
          "A worrying message",
          "An app makes you feel upset.",
          "Move away from the screen. Tell an adult you trust. You can ask another adult too."
        ]
      ]
    },
    "transfer": "Imagine a new message that makes you worry. Who could you tell?",
    "tlf": "Agency · Taking Action · ATL social skills"
  },
  {
    "grade": 5,
    "code": "A1",
    "track": "capacity",
    "title": "How does AI learn?",
    "goal": "I can explain how examples change an AI tool’s guesses.",
    "teach": [
      "An AI model learns patterns from examples. This is called training.",
      "Imagine it sees only red apples. It might learn that all apples are red.",
      "Try a new picture of a green apple. Does the model recognise it?"
    ],
    "example": "A tool may call a green pear an apple if it only looks at colour. Shape could help too.",
    "activity": "Draw red apples and yellow bananas. Ask a partner to sort them by colour. Add a green apple. What rule would work better?",
    "words": "Model: a system that learns patterns from examples; Prediction: a guess based on a pattern",
    "questions": [
      [
        "Which set of photos helps a model recognise many kinds of dogs?",
        [
          "The same dog in many places",
          "Dogs of many shapes, sizes and colours",
          "Many photos of two small brown dogs"
        ],
        1,
        "The model sees more sizes, colours and shapes.",
        "How many kinds of dogs will the model see?"
      ],
      [
        "A model misses green apples in our test photos. How can we teach it and check again?",
        [
          "Show it more red apples and test only red ones",
          "Remove green apples from the test",
          "Train it with other green apple photos. Use the same test photos again."
        ],
        2,
        "The model learns from new photos. We use the same test photos to compare its guesses.",
        "How can you make the test fair for both models?"
      ],
      [
        "The new model gets two pictures right. What do you know?",
        [
          "It got these two right. It needs more tests.",
          "It can name every fruit now.",
          "It has seen every kind of fruit."
        ],
        0,
        "Two pictures tell us about two cases.",
        "Did you test every fruit?"
      ]
    ],
    "subject": "How the World Works / mathematics",
    "teacher": "Compare two training sets using the same new test cards. Ask why variety matters.",
    "bridge": "G6 A1 compares pattern finding and generated text; G7 A1 develops controlled tests.",
    "lab": {
      "title": "Test a fruit model",
      "intro": "Our pretend model only uses colour. Test A and B with the same two new pictures. One apple is red. One is green.",
      "items": [
        [
          "Model A",
          "It learned from red apples and yellow bananas.",
          "It gets 1 out of 2 right. It has never seen a green apple."
        ],
        [
          "Model B",
          "It also saw green apples during training.",
          "It gets 2 out of 2 right. Both colours match apples it saw before."
        ],
        [
          "A new test",
          "Show model B a green pear.",
          "It may call the pear an apple. Colour alone can lead to mistakes."
        ]
      ]
    },
    "transfer": "Draw a new fruit card that could confuse the model. Explain your choice.",
    "tlf": "Authenticity · Creativity · ATL research"
  },
  {
    "grade": 5,
    "code": "A2",
    "track": "capacity",
    "title": "Ask, compare and create",
    "goal": "I can improve a prompt and use ideas in my own design.",
    "teach": [
      "Start with your own idea. Decide who will use it.",
      "Ask for suggestions. Compare them with your idea. Check any facts.",
      "Choose what helps. Change your design and explain why."
    ],
    "example": "You draw a poster for younger children. You change “Reduce water use” to “Turn off the tap”.",
    "activity": "Draw one way to waste less at school. Compare it with a reuse box, a reminder sign and a recycling helper. Change your drawing or explain why you kept it.",
    "words": "Prompt: what you ask an AI tool to do; Revise: change your work to improve it",
    "questions": [
      [
        "Which prompt asks for an answer that Grade 2 can understand?",
        [
          "Write a long report on plant science",
          "Explain light and plants for Grade 2",
          "List words for a plant dictionary"
        ],
        1,
        "It says who will read it and how long it should be.",
        "Which prompt tells us the age of the readers?"
      ],
      [
        "The answer is easy to read. You are unsure about one fact. What next?",
        [
          "Use it because the words are easy",
          "Choose a longer answer instead",
          "Check it in a class book first."
        ],
        2,
        "Clear words can still give wrong information.",
        "Where could you check the fact?"
      ],
      [
        "How could you use a suggestion in your own design?",
        [
          "Change my sketch and explain my choice",
          "Copy the design and sign my name",
          "Pick the nicest picture and use it all"
        ],
        0,
        "You chose what to change and can say why.",
        "Who made the important design choices?"
      ]
    ],
    "subject": "How We Express Ourselves / Sharing the Planet",
    "teacher": "Have students sketch before comparing sample suggestions; look for purposeful revision.",
    "bridge": "G6 A2 iterates prompts; G6 A3 selects, combines and tests original ideas.",
    "lab": {
      "title": "Which answer helps?",
      "intro": "Make a poster for younger children. They need one easy way to save water. Open each card.",
      "items": [
        [
          "Answer A",
          "“Reduce water consumption.”",
          "This means “Use less water.” Which words would younger children know?"
        ],
        [
          "Answer B",
          "“Turn off the tap while you soap your hands.”",
          "This gives one clear action. Check that it works at your school."
        ],
        [
          "Answer C",
          "“Copy my whole poster. Add your name.”",
          "You can choose a useful idea and make your own poster."
        ]
      ]
    },
    "transfer": "Choose another class problem. Compare two ideas. Which part would you change?",
    "tlf": "Creativity · Authenticity · ATL thinking"
  },
  {
    "grade": 5,
    "code": "B1",
    "track": "judgement",
    "title": "Help or shortcut?",
    "goal": "I can explain what help I used and what I did myself.",
    "teach": [
      "Name the skill you want to practise.",
      "Ask what help is allowed. Does it leave the skill for you to practise?",
      "Tell your teacher what helped and what you changed."
    ],
    "example": "You can study a sample paragraph to find its main idea. Copying it will not help you practise writing.",
    "activity": "Pick spelling, posters or fractions. Tell a partner one way to get help. When would that help do too much for you?",
    "words": "Learning goal: the skill you want to practise; Credit: saying who or what helped you",
    "questions": [
      [
        "Your teacher allows hints. You want to practise fractions. What would help?",
        [
          "Ask for a clue and try the next step",
          "Copy a finished answer with all the steps",
          "Read the answers instead of trying"
        ],
        0,
        "You still work with the fractions.",
        "Who will solve the problem?"
      ],
      [
        "Your teacher allowed AI tips. You used one tip to change your draft. How would you explain the help?",
        [
          "I typed it, so I got no help",
          "AI gave me a tip. I rewrote this part.",
          "AI did all the writing for me"
        ],
        1,
        "You explained the help and the part you did.",
        "What did the tool do? What did you do?"
      ],
      [
        "When can you use a sample paragraph to practise reading?",
        [
          "When I need to write my own paragraph",
          "When I need to describe my weekend in my own words",
          "When I need to find the main idea"
        ],
        2,
        "You can find the main idea in someone else’s paragraph. You still have to do the thinking.",
        "Are you learning to write or to find an idea?"
      ]
    ],
    "subject": "Approaches to Learning / language / mathematics",
    "teacher": "Compare the same type of help in two different tasks; ask students to use the learning goal in their explanation.",
    "bridge": "G6 B1 distinguishes support and substitution; G6 A3/B3 extend ownership and responsibility.",
    "lab": {
      "title": "Same help, different goals",
      "intro": "Open each task. Who is doing the important thinking?",
      "items": [
        [
          "Write on your own",
          "A tool writes the whole paragraph.",
          "You miss the chance to practise writing it."
        ],
        [
          "Study a paragraph",
          "Your teacher gives you a paragraph. You find the main idea.",
          "You practise finding the main idea yourself."
        ],
        [
          "Improve your writing",
          "Your teacher lets a tool ask about your draft.",
          "You decide what to change. Explain how the question helped."
        ]
      ]
    },
    "transfer": "When could a sample answer help you learn? When might it do the work for you?",
    "tlf": "Agency · Personalisation · ATL self-management"
  },
  {
    "grade": 5,
    "code": "B2",
    "track": "judgement",
    "title": "Check before you trust",
    "goal": "I can check a claim, spot unfair ideas and protect privacy.",
    "teach": [
      "A claim is something someone says is true. Check it with evidence.",
      "Question ideas that treat everyone in a group as the same. People have different interests.",
      "Use made-up names and details to protect real people."
    ],
    "example": "“Everyone likes quiet rooms.” Some people like music as they work. Ask whose ideas you are missing.",
    "activity": "Imagine someone says, “All students learn best in silence.” Think of a different view. How could you check without naming anyone?",
    "words": "Evidence: facts or examples that help you check a claim; Fairness: giving people a fair chance and listening to different needs",
    "questions": [
      [
        "An AI tool says whales are fish. Which check helps most?",
        [
          "Ask the tool to sound certain",
          "Check a class animal book",
          "Find a photo of a whale swimming"
        ],
        1,
        "The book explains how whales feed their young.",
        "Which source explains what kind of animal a whale is?"
      ],
      [
        "A tool says only boys like building machines. How would you respond?",
        [
          "Use the idea because I have heard it before",
          "Ask for more examples of boys building machines",
          "Ask who the idea leaves out."
        ],
        2,
        "People of any gender can enjoy building machines.",
        "Who does this idea leave out?"
      ],
      [
        "How can you protect a classmate in a pretend example?",
        [
          "Make up a person and follow school rules",
          "Use my friend’s first name and photo",
          "Use a real photo without a name"
        ],
        0,
        "Someone can recognise a classmate in a photo.",
        "Which choice leaves real people out?"
      ]
    ],
    "subject": "Who We Are / library / digital citizenship",
    "teacher": "Check the whale claim using a reference; discuss unfair generalisations respectfully using fictional examples.",
    "bridge": "G6 B2 verifies claims; G6 B3 develops privacy, fairness and responsible sharing.",
    "lab": {
      "title": "Are whales fish?",
      "intro": "A pretend AI says whales are fish. Open the cards. Which one helps you check?",
      "items": [
        [
          "Ask again",
          "The tool repeats its answer.",
          "Hearing the same answer twice gives you no new evidence."
        ],
        [
          "Animal book",
          "Whales breathe air and feed milk to their young.",
          "The book explains why whales are mammals."
        ],
        [
          "Photo",
          "A whale swims in the sea.",
          "Lots of animals swim. A picture of the sea cannot tell us which animals are fish."
        ]
      ]
    },
    "transfer": "Choose a surprising claim. What would you check? What would you keep private?",
    "tlf": "Agency · Taking Action · ATL research and social skills"
  }
];
