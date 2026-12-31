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
      "Some AI tools learn from examples. A photo app can learn from many pictures of dogs.",
      "The app may call a toy dog a real dog. You can check what it says."
    ],
    "example": "A torch turns on when you press a button. It can do this without learning from examples.",
    "activity": "Choose two tools in your classroom. What does each tool do? Tell a partner which one might learn from examples.",
    "words": "AI: short for artificial intelligence. Some AI tools learn from examples; Pattern: something you see many times",
    "questions": [
      [
        "Which tool uses examples to make a new guess?",
        [
          "A camera taking a photo every minute.",
          "A photo app naming a dog it has never seen.",
          "A photo album sorting pictures by date."
        ],
        1,
        "The app has seen other dogs. It looks for a match in a new photo.",
        "Which tool would need to see other dogs first?",
        "A clock rings at noon every day. Would it need a photo of noon to do that? Now look for the tool that needs examples."
      ],
      [
        "My toy dog is sitting on my bed. Why might the app call it a real dog?",
        [
          "Its ears look like ears in dog photos.",
          "The picture was taken inside my room.",
          "I took a close photo with the flash on."
        ],
        0,
        "A toy can have the same shape as a real dog.",
        "Cover the background. What still looks like a dog?",
        "Draw a toy with floppy ears. Could you tell from the drawing whether the ears move?"
      ],
      [
        "I wrote “My dog ran home.” The app suggests “My dog walked home.” What changed?",
        [
          "Where my dog went.",
          "Who was going home.",
          "How my dog moved."
        ],
        2,
        "Both words are spelled correctly. Only “ran” tells my story.",
        "Act out each sentence. What did you do differently?",
        "Replace “ran” with “skipped”. Point to the part that tells you where the dog went. Did that part change?"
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
    "activity": "Draw a water-saving poster with a partner. Cover the words. Can a younger child tell what to do from the picture? Add one short instruction.",
    "words": "Prompt: a question or instruction you give an AI tool",
    "questions": [
      [
        "Our poster needs two things children can do to save water at school. What should we ask for?",
        [
          "Two ways our school uses water.",
          "Two facts about water in our city.",
          "Two ways to use less water in class."
        ],
        2,
        "A poster needs actions people can try.",
        "Which request could give you something to do tomorrow?",
        "Try “We use water for drinking.” Is that a way to save it or a way we use it?"
      ],
      [
        "Our poster says “Reduce water consumption.” Younger readers look puzzled. What would help?",
        [
          "Make the letters much bigger.",
          "Give a number for the water used.",
          "Say it in words children know."
        ],
        2,
        "“Use less water” keeps the idea and is easier to read.",
        "They can see the words. Can they tell you what the words mean?",
        "Imagine the whole sentence is on the board in huge letters. Do you know what “consumption” means now?"
      ],
      [
        "The poster says our class can save 20 bottles of water a day. What would help us check that number?",
        [
          "Measure what we use before and after the change.",
          "Count the full bottles in our room this morning.",
          "Find the size of the bottles in our lunch bags."
        ],
        0,
        "We need to see how much less water we use after the change.",
        "What two days could you compare?",
        "Suppose we used 50 bottles yesterday and 30 today. Which two numbers help you see what we saved?"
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
        "I’m stuck on 8 + 7. Which friend helps me get started and leaves the sum for me?",
        [
          "“How many more does eight need to make ten?”",
          "“I made ten and added five. It’s fifteen.”",
          "“Copy my sum first. I got fifteen too.”"
        ],
        0,
        "You still have to split the seven and finish the sum.",
        "Which friend leaves the answer for you to find?",
        "Try 9 + 5 instead. Would “How many more to make ten?” leave you a job to do?"
      ],
      [
        "I need to think of my own ending. Which help still leaves that job for me?",
        [
          "“Try my ending in your own words.”",
          "“What did your character want most?”",
          "“Choose one of these two endings.”"
        ],
        1,
        "A question can bring back your own idea for the ending.",
        "Who thought of the ending in each choice?",
        "Your character wants to find a lost pet. Does knowing that tell you how the story ends?"
      ],
      [
        "I must solve a puzzle by myself. I don’t know what “circle” means in the instructions. What could I ask my teacher?",
        [
          "“Which answer should I circle?”",
          "“Can you show me how to circle a word?”",
          "“Is the last answer right?”"
        ],
        1,
        "You can ask about an instruction and still solve the puzzle yourself.",
        "What part of the task is about English?",
        "Pretend the teacher shows you a circle on a blank page. Does that give away the puzzle answer?"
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
        "Can penguins fly through the air? Which page would help you decide?",
        [
          "A picture of one jumping out of the sea.",
          "A diagram showing where penguins live.",
          "A page about how penguins use their wings."
        ],
        2,
        "A jump can look like flight in one photo. Find out how the bird moves.",
        "Can a single photo show what happens next?",
        "A dolphin jumps out of the water. Would that single picture prove it can fly?"
      ],
      [
        "Which line gives away where a real classmate lives?",
        [
          "“My friend lives at Flat 4, 8 Cloud Road.”",
          "“My story takes place on a floating island.”",
          "“My character has a yellow front door.”"
        ],
        0,
        "A real home address can help someone find a person. Use a made-up place.",
        "Which detail could someone use to find a front door?",
        "Imagine giving someone directions to a house. Which line would take them right to a door?"
      ],
      [
        "Our story app asks for a picture. We have no permission to share class photos. What can we use?",
        [
          "A class photo with the names rubbed out.",
          "A dragon we drew for the story.",
          "A photo of a friend wearing a hat."
        ],
        1,
        "Our own dragon drawing works without sharing a photo of anyone.",
        "Could a classmate still recognise someone?",
        "Imagine a family member sees the picture. Could they still recognise your friend by their clothes?"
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
        "Which set would teach a model to recognise many kinds of dogs?",
        [
          "Ten dogs of different sizes and colours.",
          "One dog in ten different rooms.",
          "Ten close photos of the same puppy."
        ],
        0,
        "The first set shows how different dogs can look.",
        "What changes in each set, the room or the dog?",
        "Imagine ten pictures of the same tiny puppy. Has the app seen a large dog yet?"
      ],
      [
        "We added green apples to the photos the model learned from. Which photo could test a new green apple?",
        [
          "One green apple photo it learned from.",
          "Another copy of the same photo.",
          "A green apple photo we took today."
        ],
        2,
        "A fresh photo tells us if the tool can use what it learned on a new example.",
        "Has the model seen the picture before?",
        "Cover the colour of an apple the model has already seen. Is a copy a new example?"
      ],
      [
        "The model got two test pictures right. What can we tell the class so far?",
        [
          "It knows every apple in our fruit bowl.",
          "It named both apples in this test.",
          "It knows more fruit than the old model."
        ],
        1,
        "We only have results for those two photos.",
        "How many pictures did we actually test?",
        "If the next photo shows a yellow apple, do we know the answer yet?"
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
        "A younger child asks why a plant leans towards a window. Which request gives the child a way to test the idea?",
        [
          "Explain how a leaf uses light in three lines.",
          "Show how to turn the pot and watch the plant grow.",
          "Tell a short story about a plant by a window."
        ],
        1,
        "Turning the pot gives the child a change they can observe over several days.",
        "Which answer lets the child do something with a real plant?",
        "Imagine you have a real pot and a window. Which request would give you something to do with them?"
      ],
      [
        "The tool says the plant will turn in one hour. How could we check the time?",
        [
          "Read a page about the parts of a leaf.",
          "Mark its position now and look again in an hour.",
          "Ask for the same idea in shorter words."
        ],
        1,
        "You can compare the plant with your mark. Keep watching if it takes longer.",
        "What would you need to record at the start?",
        "Draw the plant now. How will you find out if it moved by the time lunch ends?"
      ],
      [
        "A tool suggests a reuse box. Our class loses pencils every day. How could we adapt the idea?",
        [
          "Copy a picture of a paper box into our plan.",
          "Ask for three more names for a reuse box.",
          "Draw a pencil return box beside the door."
        ],
        2,
        "A pencil box by the door gives people a place to put found pencils.",
        "What keeps going missing in our classroom?",
        "A book box helps return books. What would a pencil box help you return?"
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
        "I want to work out one half of twelve. What help leaves the counting to me?",
        [
          "Show six dots on each side of a line.",
          "Give me the answer so I can draw it.",
          "Give me twelve dots to split into two equal groups."
        ],
        2,
        "You still have to make the two groups and count one of them.",
        "Which picture would you get to finish?",
        "Try one half of eight instead. Draw eight dots. What do you still have to work out?"
      ],
      [
        "I used one AI tip about my story and wrote a new ending myself. Which note explains what happened?",
        [
          "AI suggested a change. I wrote the ending.",
          "AI wrote the ending. I changed a few words.",
          "I wrote the ending. AI checked the spelling."
        ],
        0,
        "This tells the teacher who gave the tip and who wrote the words.",
        "Who actually wrote the last sentence?",
        "Imagine your friend says “Try a happier ending.” Who decides the words you write next?"
      ],
      [
        "When would a short paragraph written by a tool be useful for practice?",
        [
          "When I need a new text to read aloud.",
          "When the teacher wants my own story idea.",
          "When I need to describe my weekend in my words."
        ],
        0,
        "Reading aloud is the skill you are practising. Someone else can supply the text.",
        "Is your job to write the words or read them?",
        "Would you use a poem someone else wrote to practise reading? What if your job was to write the poem?"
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
    "activity": "Imagine your team built a machine. Each person draws the part they worked on. What would be missing if you only showed the person holding the tools?",
    "words": "Evidence: facts or examples that help you check a claim; Fairness: giving people a fair chance and listening to different needs",
    "questions": [
      [
        "A tool says whales are fish. Which page would help you check?",
        [
          "A map of places whales swim.",
          "A diagram comparing whale and fish breathing.",
          "A photo of a whale beside a large fish."
        ],
        1,
        "Whales use lungs to breathe air. Fish use gills. A shared home can be misleading.",
        "Which page compares how the animals work?",
        "A seal and a fish can both swim. Would a map show how they breathe?"
      ],
      [
        "Only the students holding tools appear on our machine poster. Others designed and tested it. How could we show everyone’s work?",
        [
          "Give everyone the same tool in the picture.",
          "Show the people standing nearest the machine.",
          "Ask who made each part and show their work."
        ],
        2,
        "The class can tell us who designed, built and tested the machine.",
        "Would you know what each person did from where they stood?",
        "Someone made the wheels but missed photo day. How could you find out who it was?"
      ],
      [
        "Our story is about a classmate. How could we share the idea without classmates guessing who it is?",
        [
          "Invent a new character and change the details.",
          "Use the first letter of their name and their real team.",
          "Keep their photo and give them a different name."
        ],
        0,
        "A photo or a team can give a person away even if we change the name.",
        "What might a friend recognise?",
        "Imagine a pupil is the only goalkeeper in the year. Would changing their name hide who they are?"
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
