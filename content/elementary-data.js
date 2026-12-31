/* Fictional classroom examples. Keep question order aligned with saved checkpoints. */
globalThis.ELEMENTARY_MODULES=[
  {
    "grade": 4,
    "code": "A1",
    "track": "capacity",
    "title": "AI or not AI?",
    "goal": "I can say how a timer and an AI tool work differently.",
    "teach": [
      "Put a toy dog on the bed. Set the camera timer. It takes a photo after five seconds.",
      "The photo app calls the toy a real dog. Its AI learned from lots of dog pictures.",
      "Point to each job. What takes the picture after five seconds? What guesses what’s in it?"
    ],
    "example": "Your toy has floppy ears. So do lots of real dogs. What else could you look at?",
    "activity": "Draw the toy dog. Tell a partner when the camera takes a photo. Then point to a part that might fool the app.",
    "words": "AI: short for artificial intelligence. Some AI tools learn from examples; Pattern: something you see many times",
    "questions": [
      [
        "Which tool learned from other pictures to make a guess about your dog?",
        [
          "A camera taking a photo every minute.",
          "A photo app naming a dog it has never seen.",
          "A photo album sorting pictures by date."
        ],
        1,
        "The app has seen other dogs. It looks for a match in a new photo.",
        "Which tool would need to see other dogs first?",
        "The camera takes a photo even if the bed is empty. Which tool needs to recognise a dog?"
      ],
      [
        "The app calls my toy a real dog. What might have fooled it?",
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
        "I write a story about the toy. I type “My dog ran home.” The word helper suggests “My dog walked home.” What changed?",
        [
          "Where my dog went.",
          "Who was going home.",
          "How my dog moved."
        ],
        2,
        "“Ran” and “walked” tell us how the dog moved. You decide which word fits your story.",
        "Act out each sentence. What did you do differently?",
        "Replace “ran” with “skipped”. Point to the part that tells you where the dog went. Did that part change?"
      ]
    ],
    "subject": "How the World Works / technology",
    "teacher": "Listen for a reason based on patterns, not how clever a tool looks.",
    "bridge": "G5 A1 explores training examples; G6 A1 compares models and human thinking.",
    "lab": {
      "title": "Which tools learn from examples?",
      "intro": "Open each card. Meet the timer, the photo app and a tool that helps you write about the dog.",
      "items": [
        [
          "Timer",
          "It takes a picture after five seconds.",
          "It follows a rule. It does not need examples."
        ],
        [
          "Photo app",
          "It calls the toy a dog.",
          "It learned from pictures. Look for the toy’s stitched nose. What did the app miss?"
        ],
        [
          "Word helper",
          "It suggests your next word.",
          "It might use a rule or learn from examples. We need to know how it works."
        ]
      ]
    },
    "transfer": "Think of another tool at school. Does it follow a rule or learn from examples? How could you find out?",
    "tlf": "Agency · ATL thinking and communication",
    "opening": "Can the camera spot a toy dog?"
  },
  {
    "grade": 4,
    "code": "A2",
    "track": "capacity",
    "title": "Clear instructions",
    "goal": "I can ask clearly and choose an idea that helps.",
    "teach": [
      "You want to help younger children save water. An AI tool can suggest ideas. What will you ask it?",
      "The words you give the tool are called a prompt. Say who will read the poster and how many ideas you need.",
      "Read each idea. Can children try it at a school sink?"
    ],
    "example": "“Water is important” tells us why we care. “Turn off the tap while you soap your hands” tells us what to do.",
    "activity": "Draw a water poster. Cover the words. Can a partner show you what to do at the sink? Ask which words would help. Add one short instruction.",
    "words": "Prompt: a question or instruction you give an AI tool",
    "questions": [
      [
        "We need two things children can do to save water at school. Which request fits our poster?",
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
        "A child can read “Reduce water consumption” but asks what it means. How could we help?",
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
        "Our poster says we can save 20 bottles of water each day. How could we check that number?",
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
      "intro": "Open the three cards. Which request gets ideas your class can use?",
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
    "transfer": "Give a partner instructions for drawing a different poster. Which words helped them know what to draw?",
    "tlf": "Creativity · Collaboration · ATL communication",
    "opening": "What should our water poster say?"
  },
  {
    "grade": 4,
    "code": "B1",
    "track": "judgement",
    "title": "My brain first",
    "goal": "I can choose help that lets me do the thinking.",
    "teach": [
      "You are making a puzzle book. The first puzzle asks you to add 8 + 5. Try it yourself.",
      "If you get stuck, ask for a hint. A hint helps you start.",
      "Can you still do the adding yourself? That’s the part you need to practise."
    ],
    "example": "A friend says, “Start at 8. Count on five more.” You still get to find the answer.",
    "activity": "Who still has to finish the sum after a hint? Make up a new sum. Give a partner one hint and swap jobs.",
    "words": "Hint: a small clue that helps you keep going",
    "questions": [
      [
        "My next puzzle is 8 + 7. Which friend helps me start and leaves the adding to me?",
        [
          "“Eight plus what makes ten?”",
          "“I got fifteen. Did you too?”",
          "“Try copying my sum. It’s fifteen.”"
        ],
        0,
        "You still have to split the seven and finish the sum.",
        "Which friend leaves the answer for you to find?",
        "Try 9 + 5 instead. Would “How many more to make ten?” leave you a job to do?"
      ],
      [
        "The next page asks me to finish a story. Which hint lets me think of my own ending?",
        [
          "“Try telling my ending in your words.”",
          "“What did your character want?”",
          "“Pick one of my two endings.”"
        ],
        1,
        "A question can bring back your own idea for the ending.",
        "Who thought of the ending in each choice?",
        "Your character wants to find a lost pet. Does knowing that tell you how the story ends?"
      ],
      [
        "The last puzzle says “circle your answer”. I don’t know what “circle” means. What could I ask without giving away the answer?",
        [
          "“Which answer do I circle?”",
          "“Could you circle a word for me?”",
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
      "intro": "Open each card for 8 + 5. Who gets to do the adding?",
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
    "transfer": "Imagine a friend gets stuck drawing a map. What hint could you give without drawing it for them?",
    "tlf": "Agency · Personalisation · ATL self-management",
    "opening": "Can you give me a hint?"
  },
  {
    "grade": 4,
    "code": "B2",
    "track": "judgement",
    "title": "Stop, check, protect",
    "goal": "I can check an answer and keep personal details safe.",
    "teach": [
      "You are making a penguin story. An app says penguins can fly. Stop and check before you use that as a fact.",
      "Look in an animal book or ask a teacher. What do penguins do with their wings?",
      "Now the app asks for your home address. Leave it blank. Keep names, photos and addresses private. Ask a trusted adult for help."
    ],
    "example": "You can make up a home for your penguin. It could live in an ice castle. You never need to type your real address here.",
    "activity": "Pretend the app asks for a photo of your class. Show a partner how you would ask an adult for help. Use made-up details.",
    "words": "Private: something to keep safe, like your address; Check: find out if an idea is true",
    "questions": [
      [
        "The app says penguins can fly through the air. Which page would help you check?",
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
        "We need a place for our penguin story. Which line would give away a classmate’s home address?",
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
        "Our story app asks for a picture. We cannot share class photos. What could we use?",
        [
          "A class photo with the names rubbed out.",
          "A penguin we drew for the story.",
          "A photo of a friend wearing a hat."
        ],
        1,
        "A drawing of our penguin works without sharing a photo of anyone.",
        "Could a classmate still recognise someone?",
        "Imagine a family member sees the picture. Could they still recognise your friend by their clothes?"
      ]
    ],
    "subject": "Digital citizenship / library",
    "teacher": "Use fictional examples only and practise asking a trusted adult for help.",
    "bridge": "G5 B2 adds evidence and fairness; G6 B2/B3 deepen verification and safe sharing.",
    "lab": {
      "title": "When should I ask for help?",
      "intro": "Two different jobs! For the flying penguin, show where you would look for clues. For the box asking for a home address, show where you would stop. Use the pretend story. Keep your details private.",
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
    "transfer": "Imagine a different game sends a worrying message. Which trusted adult could help? Who else could you ask?",
    "tlf": "Agency · Taking Action · ATL social skills",
    "opening": "Can our penguin fly?"
  },
  {
    "grade": 5,
    "code": "A1",
    "track": "capacity",
    "title": "How does AI learn?",
    "goal": "I can explain how examples change an AI tool’s guesses.",
    "teach": [
      "Your class is teaching a pretend AI model to name fruit. It learns patterns from examples. We call this training.",
      "You show it only red apples. It might learn to look for red.",
      "Now try a photo of a green apple. What might the model miss?"
    ],
    "example": "Imagine the model uses only colour. A red tomato could fool it. What other clue could help?",
    "activity": "Draw red apples and yellow bananas. Ask a partner to sort by colour. Add a green apple. What would you change about the rule?",
    "words": "Model: a system that learns patterns from examples; Prediction: a guess based on a pattern",
    "questions": [
      [
        "You want the model to recognise many kinds of apple. Which set of pictures would help?",
        [
          "Ten different apples in several colours.",
          "One red apple in ten different rooms.",
          "Ten close photos of the same red apple."
        ],
        0,
        "The first set shows that apples can look different from one another.",
        "What changes in each set, the room or the apple?",
        "Imagine ten pictures of the same red apple. Has the model seen a green one yet?"
      ],
      [
        "We added green apples to the training photos. Which picture could test the model on a new green apple?",
        [
          "One green apple photo it learned from.",
          "Another copy of the same photo.",
          "A green apple photo we took today."
        ],
        2,
        "A fresh photo tells us if the tool can use what it learned on a new example.",
        "Has the model seen the picture before?",
        "Imagine printing two copies of yesterday’s photo. Has the model seen a different apple?"
      ],
      [
        "The model named both test apples correctly. What can we tell the class so far?",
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
      "intro": "Test two models that use colour. Give both the same two new photos, one red apple and one green apple. Then try a pear.",
      "items": [
        [
          "Model A · Red apple and yellow banana",
          "It learned from red apples and yellow bananas.",
          "It gets 1 out of 2 right. It has never seen a green apple."
        ],
        [
          "Model B · Green apple added",
          "It also saw green apples during training.",
          "It gets 2 out of 2 right. Both colours match apples it saw before."
        ],
        [
          "New test · Green pear",
          "Model B gets just one clue, the colour green. What could go wrong with this pear?",
          "It may call the pear an apple. Colour alone can lead to mistakes."
        ]
      ]
    },
    "transfer": "You want to teach a tool to recognise dogs. What pictures would you include? Which would you save for a test?",
    "tlf": "Authenticity · Creativity · ATL research",
    "opening": "Is a green apple still an apple?"
  },
  {
    "grade": 5,
    "code": "A2",
    "track": "capacity",
    "title": "Ask, compare and create",
    "goal": "I can improve a prompt and use ideas in my own design.",
    "teach": [
      "Your class is making a guide for younger children. It has ideas for saving water, growing plants and reusing things.",
      "Sketch your own idea for the water page. Then ask an AI tool for a suggestion. Your request is called a prompt.",
      "Compare the two ideas. Check any facts. Which part would you use or change?"
    ],
    "example": "You drew a tap. A tool suggests “Reduce water use”. You write “Turn off the tap” beside your drawing. Which words tell a child what to do?",
    "activity": "Sketch the reuse page. Compare your idea with a reuse box, a reminder sign and a recycling helper. Tell a partner what you kept and why.",
    "words": "Prompt: what you ask an AI tool to do; Revise: change your work to improve it",
    "questions": [
      [
        "For the plant page, a child asks why a plant leans towards a window. Which request gives them a way to test the idea?",
        [
          "Explain how a leaf uses light in three lines.",
          "Show how to turn the pot and watch the plant.",
          "Tell a short story about a plant by a window."
        ],
        1,
        "Turning the pot gives the child a change they can observe over several days.",
        "Which answer lets the child do something with a real plant?",
        "Imagine you have a real pot and a window. Which request would give you something to do with them?"
      ],
      [
        "The tool says the plant will turn in one hour. How could we check that time?",
        [
          "Read a page about the parts of a leaf.",
          "Mark its position. Check in one hour.",
          "Ask for the same idea in shorter words."
        ],
        1,
        "You can compare the plant with your mark. Keep watching if it takes longer.",
        "What would you need to record at the start?",
        "Draw the plant now. How will you find out if it moved by the time lunch ends?"
      ],
      [
        "Back on the reuse page, the tool suggests a box. We lose pencils every day. How could we change the idea to help?",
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
      "intro": "Open each answer for the water page. Which suggestion could a child try at a sink?",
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
    "transfer": "Choose another page for the guide. Compare two ideas for it. Which part would you change for a younger reader?",
    "tlf": "Creativity · Authenticity · ATL thinking",
    "opening": "Can a younger child use our idea?",
    "checkHeadings": [
      "Plant page · Help a child test an idea",
      "Plant page · Check the time",
      "Reuse page · Help return lost pencils"
    ]
  },
  {
    "grade": 5,
    "code": "B1",
    "track": "judgement",
    "title": "Help or shortcut?",
    "goal": "I can explain what help I used and what I did myself.",
    "teach": [
      "You’re keeping a learning diary. Today’s entries are about writing, maths and reading. What did you do yourself?",
      "Ask what help is allowed. Does it leave you the part you need to practise?",
      "Record the help you used. Explain which choices you made afterwards."
    ],
    "example": "“I read a sample paragraph. I found the main idea myself.” If the job were to write your own paragraph, would copying it help?",
    "activity": "Choose one diary entry. Tell a partner what you practised and what help you used. Would that help ever do too much?",
    "words": "Learning goal: the skill you want to practise; Credit: saying who or what helped you",
    "questions": [
      [
        "For my maths entry, I need to find half of twelve. Which kind of help leaves the counting to me?",
        [
          "Show six dots on each side of a line.",
          "Give me the answer so I can draw it.",
          "Give me twelve dots to split equally."
        ],
        2,
        "You still have to make the two groups and count one of them.",
        "Which picture would you get to finish?",
        "Try one half of eight instead. Draw eight dots. What do you still have to work out?"
      ],
      [
        "For my story, I used one AI tip and wrote a new ending myself. Which diary entry explains what happened?",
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
        "When would using a paragraph written by a tool still let me practise the skill I need?",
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
      "intro": "Start with the writing page of your diary. Open each card and see how the job changes.",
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
    "transfer": "Think about a sample answer in science. When could it help you learn? When might it do the work for you?",
    "tlf": "Agency · Personalisation · ATL self-management",
    "opening": "Who did which part?"
  },
  {
    "grade": 5,
    "code": "B2",
    "track": "judgement",
    "title": "Check before you trust",
    "goal": "I can check a claim, spot unfair ideas and protect privacy.",
    "teach": [
      "Our class built a moving whale for the science fair. A tool wrote “Whales are fish.” That’s a claim, something someone says is true. How can we check?",
      "The poster only shows students holding tools. Did anyone draw the plans or test the moving parts?",
      "A funny story about the build could give away a classmate’s private details. Invent a character and change the details too."
    ],
    "example": "“Everyone likes building things” leaves people out. One student might love drawing. Another might enjoy testing the tail.",
    "activity": "A classmate who designed the whale’s tail missed photo day. Draw a display that shows their work without sharing their photo. How will visitors know who made each part?",
    "words": "Evidence: facts or examples that help you check a claim; Fairness: giving people a fair chance and listening to different needs",
    "questions": [
      [
        "The tool says whales are fish. Which page would help you check the claim?",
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
        "Our whale poster shows only the builders. Other students designed and tested it. How could we show everyone’s work?",
        [
          "Give everyone the same tool in the picture.",
          "Show the people standing nearest the machine.",
          "Ask who made each part and show their work."
        ],
        2,
        "Ask who drew the plans, built the whale and tested its moving parts. Show each job.",
        "Would you know what each person did from where they stood?",
        "Someone designed the tail but missed photo day. How could you find out who it was?"
      ],
      [
        "The story beside the whale is about a classmate. How could we share the idea without giving away who it is?",
        [
          "Invent a new character and change the details.",
          "Use the first letter of their name and their real team.",
          "Keep their photo and give them a different name."
        ],
        0,
        "A photo or a team can give a person away even if we change the name.",
        "What might a friend recognise?",
        "Only one person designed the tail. Would changing just their name hide who they are?"
      ]
    ],
    "subject": "Who We Are / library / digital citizenship",
    "teacher": "Check the whale claim using a reference; discuss unfair generalisations respectfully using fictional examples.",
    "bridge": "G6 B2 verifies claims; G6 B3 develops privacy, fairness and responsible sharing.",
    "lab": {
      "title": "Are whales fish?",
      "intro": "Start with the whale fact. Open the cards. Which one gives you evidence about the kind of animal a whale is?",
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
    "transfer": "Plan a class news page. Which fact would you check? Whose work might be missing? What would you keep private?",
    "tlf": "Agency · Taking Action · ATL research and social skills",
    "opening": "Is our whale display ready?"
  }
];
