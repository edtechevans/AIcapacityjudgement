/* Fictional student projects. Each round has four records to inspect.
   verdict 0 = supported, 1 = contradicted, 2 = insufficient information.
   pick is the stronger edit. Lists of indices vary the order independently. */
const STUDENT_PROJECTS = {
  "6-A1": {
    "reply": "The science board has space for one photo. Would you choose the mystery tail or the picture of Bean? What would your caption say?",
    "title": "Is that really a leopard?",
    "decision": {
      "title": "Frame 20 · Full photo and close-up",
      "brief": "Both views show frame 20. The full photo shows a spotted tail, a collar and a name tag. The close-up shows only the tail. The camera takes a picture every ten seconds.",
      "items": [
        {
          "ask": "A friend wants to know what the close-up left out. What would you point to?",
          "options": [
            "The spotted tail",
            "The time between pictures",
            "The collar and tag"
          ],
          "answer": 2
        },
        {
          "ask": "Someone says the camera waited for an animal. Which detail would you check?",
          "options": [
            "The spotted tail",
            "The collar and tag",
            "The time between pictures"
          ],
          "answer": 2
        },
        {
          "ask": "You want to show what the app used to guess “leopard”. What could it see in the close-up?",
          "options": [
            "The time between pictures",
            "The collar and tag",
            "The spotted tail"
          ],
          "answer": 2
        }
      ],
      "hint": "Cover the edges of the photo with your hands. What can you still see?"
    },
    "rounds": [
      {
        "brief": "Our garden camera caught a blurry tail behind a pot. A photo app suggests “leopard”. Your friend wants to put that on the science board. Would you print it?",
        "task": "Label the camera display",
        "notes": [
          {"name": "Timer", "text": "The camera takes a photo every ten seconds, even when the garden is empty.", "claim": "The camera only takes a photo when something moves.", "verdict": 1, "options": ["Describe a fixed rule.", "Describe a learned pattern."], "pick": 0, "reason": "The gap stays the same whatever walks past.", "hint": "The garden is empty. Does the camera still take a photo?"},
          {"name": "Photo app", "text": "We showed the app hundreds of animal pictures with names. It uses patterns in them to suggest a name.", "claim": "The app learns from labelled pictures.", "verdict": 0, "options": ["Call the name a guess.", "Call it a measurement."], "pick": 0, "reason": "The app learned from other pictures."},
          {"name": "First photo", "text": "All I can see is a tail behind a pot. The rest is out of sight.", "claim": "The animal has spots on its back.", "verdict": 2, "options": ["Say we can’t see the tail.", "Say we can’t see the animal’s back."], "pick": 1, "reason": "Part of the animal is hidden."},
          {"name": "Poster", "text": "“First leopard ever at our school!” The writing tool added that line. It had no access to school records.", "claim": "The tool checked our school records.", "verdict": 1, "options": ["Remove the word “first”.", "Keep the word “first”."], "pick": 0, "reason": "We have no history of earlier visits."}
        ],
        "claims": [2, 1, 3, 0],
        "edits": [1, 2, 0, 3],
        "reasons": [[0, 2, 3, 1], [3, 1, 0, 2], [3, 2, 0, 1], [3, 0, 2, 1]],
        "flow": [0, 1, 2, 3, 4, 5, 6, 7, 8],
        "display": [1, 0, 3, 2]
      },
      {
        "brief": "The next morning you find a much clearer picture. The app sounds certain again. This time you have the camera log.",
        "task": "Rewrite the caption",
        "notes": [
          {"name": "Camera log", "text": "Frame 19 shows a tail. Frame 20 shows a cat by the gate ten seconds later.", "claim": "Both pictures show the same animal.", "verdict": 2, "options": ["Label the frames separately.", "Credit the keeper for the name Bean."], "pick": 0, "reason": "Something else could have walked in."},
          {"name": "App history", "text": "We cropped frame 20 three ways. The app gave each version a different name.", "claim": "The app gave different names for different crops of the same photo.", "verdict": 0, "options": ["Label the frames separately.", "Record which crop we used."], "pick": 1, "reason": "Changing how much of the photo we showed changed the guess."},
          {"name": "Science guide", "text": "Check the ears and tail together. Several animals have the same ring on their tails.", "claim": "One tail ring is enough to identify the animal.", "verdict": 1, "options": ["Compare two features.", "Record which crop we used."], "pick": 0, "reason": "Several animals can share a mark."},
          {"name": "Keeper’s note", "text": "“I recognise the blue collar in frame 20. That’s our cat, Bean.”", "claim": "Someone recognised the collar.", "verdict": 0, "options": ["Compare two features.", "Credit the keeper for the name Bean."], "pick": 1, "reason": "A person supplied the pet’s name."}
        ],
        "claims": [2, 1, 3, 0],
        "edits": [2, 1, 0, 3],
        "reasons": [[2, 0, 3, 1], [1, 2, 3, 0], [1, 2, 3, 0], [1, 2, 0, 3]],
        "flow": [0, 1, 2, 3, 4, 5, 6, 7, 8],
        "display": [3, 2, 0, 1]
      }
    ]
  },
  "6-A2": {
    "reply": "Your buddy says, “It’s raining. I’m at the music doors.” What short reply would get them to the right room for today’s meeting?",
    "think": "Which instruction tells your buddy where to meet today? Why might yesterday’s route be wrong?",
    "title": "Which left?",
    "decision": {
      "title": "Where do we meet?",
      "brief": "It’s the next day. This is a different meeting. The teacher has changed the rain plan. Today’s message says “Go to the designated creative space at 2 pm.” Your buddy asks what “designated” means. The teacher chose the art room. If it rains today, meet in the library.",
      "items": [
        {
          "ask": "Which word did your buddy ask about?",
          "options": [
            "Designated",
            "Art room",
            "Library"
          ],
          "answer": 0
        },
        {
          "ask": "It starts to rain. Which place belongs in your new message?",
          "options": [
            "Library",
            "Art room",
            "Designated"
          ],
          "answer": 0
        },
        {
          "ask": "The sun is out. Which place did the teacher choose for dry days?",
          "options": [
            "Designated",
            "Library",
            "Art room"
          ],
          "answer": 2
        }
      ],
      "hint": "Read your buddy’s exact question. Then check the weather before you give directions."
    },
    "rounds": [
      {
        "brief": "Your new buddy follows directions from an AI tool to the art room and ends up at the pool. The first instruction was “Turn left”. Left from where?",
        "task": "Write a better request for directions",
        "notes": [
          {"name": "Voice message", "text": "“I’m starting at the library doors, facing the trees. How do I get to the art room?”", "claim": "Your buddy is starting at the art room.", "verdict": 1, "options": ["Start by the trees facing the library.", "Start at the library, facing the trees."], "pick": 1, "reason": "Left and right depend on where you face."},
          {"name": "Class map", "text": "The art room is next to the blue stairs on floor 2. The lift is by the pool.", "claim": "The stairs have a colour you can use.", "verdict": 0, "options": ["Name the blue stairs.", "Name the pool instead."], "pick": 0, "reason": "A visible colour helps identify the right stairs."},
          {"name": "First reply", "text": "“Continue towards the designated creative space.” My buddy asked what “designated” means.", "claim": "Your buddy understands the word “creative”.", "verdict": 2, "options": ["Ask for fewer words.", "Ask for everyday words."], "pick": 1, "reason": "One word has already stopped the reader.", "hint": "Which word did your buddy ask about? What do we know about the other words?"},
          {"name": "Watch screen", "text": "Only the first three short lines show up on the watch. The rest need a tap.", "claim": "Four short lines fit without a tap.", "verdict": 1, "options": ["Ask for four short steps.", "Ask for three short steps."], "pick": 1, "reason": "The watch only shows three lines at once."}
        ],
        "claims": [3, 0, 2, 1],
        "edits": [1, 3, 2, 0],
        "reasons": [[3, 1, 2, 0], [3, 1, 2, 0], [0, 2, 1, 3], [2, 1, 0, 3]],
        "flow": [0, 1, 5, 7, 2, 3, 6, 4, 8],
        "display": [2, 3, 0, 1]
      },
      {
        "brief": "Your buddy tries the new directions on a rainy afternoon. One door is locked. Change your request before you send it again.",
        "task": "Fix the rainy day version",
        "notes": [
          {"name": "Door sign", "text": "The garden path closes when it rains. Take the covered walkway past music.", "claim": "There is a route under a roof.", "verdict": 0, "options": ["Say who has tried the route so far.", "Add the covered route to the prompt."], "pick": 1, "reason": "The outdoor path is closed."},
          {"name": "Buddy’s reply", "text": "“I got to music. I can see two sets of doors.”", "claim": "Both sets of doors lead to the art room.", "verdict": 2, "options": ["Ask for a way to tell the doors apart.", "Add the covered route to the prompt."], "pick": 0, "reason": "There are two possible turns."},
          {"name": "Duty teacher", "text": "“The doors with round windows lead to art. The other doors lead outside.”", "claim": "The doors to the art room have square windows.", "verdict": 1, "options": ["Mention the round windows.", "Ask for a way to tell the doors apart."], "pick": 0, "reason": "The window shape tells the doors apart."},
          {"name": "Test walk", "text": "Bo followed the directions to the art room on Tuesday without asking for help. His sister will try tomorrow.", "claim": "Bo reached the art room without asking for help.", "verdict": 0, "options": ["Say who has tried the route so far.", "Mention the round windows."], "pick": 0, "reason": "The second walk has yet to happen."}
        ],
        "claims": [3, 1, 0, 2],
        "edits": [3, 1, 0, 2],
        "reasons": [[0, 2, 3, 1], [2, 0, 3, 1], [3, 0, 1, 2], [0, 3, 1, 2]],
        "flow": [0, 4, 1, 5, 2, 6, 3, 7, 8],
        "display": [2, 1, 3, 0]
      }
    ]
  },
  "6-A3": {
    "reply": "“Can we take the signs down now?” asks the lunch helper. Which sign would you keep? What would convince you it works?",
    "think": "Who noticed the arrow? What would you change, and which number would you check again tomorrow?",
    "title": "The mountain of cups",
    "decision": {
      "title": "Where can the sign go?",
      "brief": "A trolley needs the whole floor in front of the shelf. Rain reaches the outside wall. The shelf has a dry space under its top board.",
      "items": [
        {
          "ask": "Where would a standing sign block the trolley?",
          "options": [
            "On the floor in front",
            "Under the top board",
            "On the outside wall"
          ],
          "answer": 0
        },
        {
          "ask": "Where could a paper label stay dry and leave the path clear?",
          "options": [
            "On the outside wall",
            "Under the top board",
            "On the floor in front"
          ],
          "answer": 1
        },
        {
          "ask": "Where would you test waterproof ink first?",
          "options": [
            "Under the top board",
            "On the outside wall",
            "On the floor in front"
          ],
          "answer": 1
        }
      ],
      "hint": "Imagine pushing the trolley past the shelf. Now picture the rain."
    },
    "rounds": [
      {
        "brief": "The lost cup shelf is full again. Students walk straight past it. You have scrap card, a pen and ten minutes before lunch. How could you help them spot their cups?",
        "task": "Make a plan for the shelf",
        "notes": [
          {"name": "Shelf count", "text": "There are 16 cups here. Only four have names. Most are the same school colour.", "claim": "Most cups have names.", "verdict": 1, "options": ["Try drawing different lid shapes.", "Try writing the owners’ names."], "pick": 0, "reason": "Twelve cups have no name."},
          {"name": "My sketch", "text": "I drew a big arrow pointing to the shelf before I asked the tool for help.", "claim": "The arrow was my idea.", "verdict": 0, "options": ["Credit the tool for the arrow.", "Keep the arrow in my sketch notes."], "pick": 1, "reason": "The drawing came first."},
          {"name": "AI suggestion", "text": "Print a photo of every lost cup and stick it on a board.", "claim": "There is a printer nearby.", "verdict": 2, "options": ["Use the picture idea with hand drawings.", "Use the picture idea with printed photos."], "pick": 0, "reason": "We only know we have card and a pen."},
          {"name": "Lunch helper", "text": "“Please leave the front of the shelf clear. The trolley comes through here.”", "claim": "The helper wants a board standing in the trolley’s path.", "verdict": 1, "options": ["Put the sign above the shelf.", "Put the sign in the trolley’s path."], "pick": 0, "reason": "The trolley needs space."}
        ],
        "claims": [2, 0, 1, 3],
        "edits": [1, 3, 0, 2],
        "reasons": [[0, 2, 3, 1], [0, 3, 1, 2], [3, 2, 0, 1], [2, 3, 1, 0]],
        "flow": [0, 7, 1, 6, 2, 4, 3, 5, 8],
        "display": [2, 1, 3, 0]
      },
      {
        "brief": "Your first signs are up. At lunch you stand back and watch. A few things go wrong.",
        "task": "Redesign the signs",
        "notes": [
          {"name": "Rain", "text": "Rain ran down the wall. I could hardly read two labels after the ink faded. Under the shelf it stayed dry.", "claim": "Some labels were hard to read after rain.", "verdict": 0, "options": ["Move labels under the shelf edge.", "Show Jo’s changes next to the first sketch."], "pick": 0, "reason": "The wall gets wet."},
          {"name": "Little reader", "text": "“I thought the arrow meant give your cup away.” She put her own cup down.", "claim": "The arrow made the meaning clear to this reader.", "verdict": 1, "options": ["Add a picture of someone collecting a cup.", "Move labels under the shelf edge."], "pick": 0, "reason": "The reader thought the sign was asking for more cups."},
          {"name": "Day count", "text": "On Monday three cups went home. On Tuesday seven went home. We added signs on Tuesday.", "claim": "The signs caused the whole increase.", "verdict": 2, "options": ["Add a picture of someone collecting a cup.", "Compare several more lunch times."], "pick": 1, "reason": "Two days can differ for other reasons."},
          {"name": "Team notes", "text": "Our classmate Jo changed the pictures. The group tried Jo’s new version after lunch.", "claim": "A classmate changed the design.", "verdict": 0, "options": ["Show Jo’s changes next to the first sketch.", "Compare several more lunch times."], "pick": 0, "reason": "The final pictures came from a classmate."}
        ],
        "claims": [3, 0, 1, 2],
        "edits": [2, 0, 3, 1],
        "reasons": [[3, 1, 0, 2], [3, 0, 1, 2], [3, 2, 1, 0], [2, 0, 3, 1]],
        "flow": [0, 1, 2, 3, 4, 5, 6, 7, 8],
        "display": [1, 3, 2, 0]
      }
    ]
  },
  "6-B1": {
    "reply": "The canteen manager says, “Why should I change lunch for everyone?” How could you answer without inventing a number?",
    "think": "Think about the letter and the sums. Which part did you have to do yourself each time?",
    "title": "Don’t give away the ending",
    "decision": {
      "title": "How much help?",
      "brief": "Your class wants a longer lunch. You think of a reason. A friend asks for an example. A tool offers to write the request.",
      "items": [
        {
          "ask": "Who gave you a hint?",
          "options": [
            "The tool",
            "Me",
            "My friend"
          ],
          "answer": 2
        },
        {
          "ask": "Who offered to do the writing for you?",
          "options": [
            "My friend",
            "The tool",
            "Me"
          ],
          "answer": 1
        },
        {
          "ask": "Now you ask the library to stay open after practice. Who needs to choose a reason if you are practising persuasion?",
          "options": [
            "Me",
            "The tool",
            "My friend"
          ],
          "answer": 0
        }
      ],
      "hint": "A hint leaves the next decision with you. Who chose the reason?"
    },
    "rounds": [
      {
        "brief": "Your group wants a longer lunch. You ask an AI tool for a hint about writing to the canteen. It writes the whole letter. What work is left for you?",
        "task": "Choose how to practise",
        "notes": [
          {"name": "Board", "text": "Our goal today is to give a reason and support it with an example.", "claim": "Today’s main goal is to practise spelling.", "verdict": 1, "options": ["Choose a sample reason and example.", "Choose my own reason and example."], "pick": 1, "reason": "The writer needs to explain why and give an example."},
          {"name": "First draft", "text": "“Please give us more lunch time.” That’s all I have written.", "claim": "The writer has made a request.", "verdict": 0, "options": ["Add a reason to my request.", "Add detail to the greeting."], "pick": 0, "reason": "The reader still needs to know why."},
          {"name": "Chat reply", "text": "“We need more time because the queue takes ten minutes.” The chat made up the number.", "claim": "The queue really takes ten minutes.", "verdict": 2, "options": ["Time the queue before using the number.", "Use the number to predict the wait."], "pick": 0, "reason": "The chat gave a number without measuring the wait."},
          {"name": "Teacher note", "text": "“Ask for a question if you get stuck. Write the letter yourself.”", "claim": "A question is allowed.", "verdict": 0, "options": ["Ask what the opening should say.", "Ask what a reader might wonder."], "pick": 1, "reason": "A question leaves the writing to me."}
        ],
        "claims": [0, 3, 2, 1],
        "edits": [1, 0, 2, 3],
        "reasons": [[3, 1, 2, 0], [2, 0, 1, 3], [0, 3, 2, 1], [1, 0, 3, 2]],
        "flow": [0, 1, 2, 3, 4, 5, 6, 7, 8],
        "display": [3, 0, 2, 1]
      },
      {
        "brief": "The next day you need to make a different argument about library time. You get one more chance to ask for help.",
        "task": "Try the skill again",
        "notes": [
          {"name": "Library slip", "text": "The library closes at four. Football ends at ten past four.", "claim": "Players have ten minutes to visit after football.", "verdict": 1, "options": ["Pick a detail from the library slip.", "Work out what players miss."], "pick": 1, "reason": "The order of the times matters."},
          {"name": "My attempt", "text": "“Some players can’t borrow after practice.” I wrote this with the chat closed.", "claim": "The writer made a first attempt without the chat.", "verdict": 0, "options": ["Work out what players miss.", "Keep this attempt to compare later."], "pick": 1, "reason": "I can compare my own sentence with a later version."},
          {"name": "Reader comment", "text": "“Which players? Is this every day?” The reader has only seen the first line.", "claim": "Football happens every day.", "verdict": 2, "options": ["Keep this attempt to compare later.", "Check the club timetable."], "pick": 1, "reason": "A reader’s question is still open."},
          {"name": "Last hint", "text": "“You might add one example.” No words for the letter came with the hint.", "claim": "The hint includes an example for the letter.", "verdict": 1, "options": ["Pick a detail from the library slip.", "Check the club timetable."], "pick": 0, "reason": "The hint leaves a choice for the writer."}
        ],
        "claims": [0, 3, 1, 2],
        "edits": [0, 3, 2, 1],
        "reasons": [[0, 2, 1, 3], [1, 2, 0, 3], [1, 2, 3, 0], [3, 1, 0, 2]],
        "flow": [0, 1, 4, 5, 2, 3, 7, 6, 8],
        "display": [1, 3, 0, 2]
      }
    ]
  },
  "6-B2": {
    "reply": "A visitor asks, “Will I see 23 kinds today?” What would you say as you walk past the sign together?",
    "think": "Can the park list tell us how many individual butterflies the staff saw? Point to the word that helped you decide.",
    "title": "250 butterflies. Or 250 kinds?",
    "decision": {
      "title": "Can we print this sign?",
      "brief": "On a new walk, one team counts 250 butterflies. Its list shows 23 different kinds. Volunteers take 40 photos.",
      "items": [
        {
          "ask": "The sign says “250 kinds”. Which number should replace 250?",
          "options": [
            "40",
            "23",
            "250"
          ],
          "answer": 1
        },
        {
          "ask": "A visitor asks how many butterflies the team counted altogether. Which number answers that?",
          "options": [
            "23",
            "40",
            "250"
          ],
          "answer": 2
        },
        {
          "ask": "The park wants one caption for each photo. How many captions does it need?",
          "options": [
            "250",
            "40",
            "23"
          ],
          "answer": 1
        }
      ],
      "hint": "Three butterflies can all be the same kind. Look at the word after each number."
    },
    "rounds": [
      {
        "brief": "An AI tool suggests a headline for our park display. “Moonview Park has 250 kinds of butterfly.” A classmate remembers counting 250 butterflies. Are those the same thing?",
        "task": "Edit the park sign",
        "notes": [
          {"name": "Chat answer", "text": "“Moonview Park has 250 kinds of butterfly.” The answer gives no source.", "claim": "The answer names its source.", "verdict": 1, "options": ["Ask how to display the number.", "Ask where the number came from."], "pick": 1, "reason": "There is no report to open yet."},
          {"name": "Count sheet", "text": "Our class counted 250 individual butterflies in May. Some were the same kind.", "claim": "The count includes repeats of a kind.", "verdict": 0, "options": ["Use 250 for the butterflies our class counted.", "Use 250 for the kinds our class counted."], "pick": 0, "reason": "Counting animals and counting kinds give different totals."},
          {"name": "Photo album", "text": "The class took pictures on one path on a single morning.", "claim": "The class saw every kind in the park.", "verdict": 2, "options": ["Describe the whole park.", "Describe the part we visited."], "pick": 1, "reason": "Other paths may have different butterflies."},
          {"name": "Guide’s message", "text": "“I can check our list when I return on Friday.”", "claim": "The guide has offered to help.", "verdict": 0, "options": ["Print the list before the guide checks.", "Wait for the guide to check the list."], "pick": 1, "reason": "The guide offered to check the list on Friday."}
        ],
        "claims": [1, 3, 2, 0],
        "edits": [3, 2, 0, 1],
        "reasons": [[1, 2, 3, 0], [2, 3, 0, 1], [3, 0, 2, 1], [3, 1, 0, 2]],
        "flow": [0, 1, 7, 4, 2, 3, 5, 6, 8],
        "display": [1, 3, 2, 0]
      },
      {
        "brief": "Park staff send their own list. Their walk was separate from the class count. What can you put on the small label beside the photo?",
        "task": "Update the label",
        "notes": [
          {"name": "Park list", "text": "In May, park staff recorded 23 kinds of butterfly on three paths.", "claim": "Staff saw exactly 23 individual butterflies in May.", "verdict": 2, "options": ["Write “23 kinds of butterfly in May”.", "Show the two walks separately."], "pick": 0, "reason": "The list counts kinds. There could be several butterflies of each kind.", "hint": "What does 23 count? Could the staff have seen two butterflies of the same kind?"},
          {"name": "Old leaflet", "text": "Last year’s June walk found 19 kinds. It followed the river path only.", "claim": "Last year’s walk covered three paths.", "verdict": 1, "options": ["Show the two walks separately.", "Count this as one survey."], "pick": 0, "reason": "Last year’s group walked just one path in a different month.", "hint": "How many paths did the group visit last June?"},
          {"name": "News post", "text": "“23 kinds spotted!” The only link opens the park staff’s list again.", "claim": "The link opens a survey by a different team.", "verdict": 1, "options": ["Leave the month on the label.", "Count this as one survey."], "pick": 1, "reason": "The post links back to the park survey.", "hint": "Follow the link. Whose list opens?"},
          {"name": "Correction", "text": "The guide writes, “Please add the month. Different butterflies visit at other times.”", "claim": "The season matters to the count.", "verdict": 0, "options": ["Write “23 kinds of butterfly in May”.", "Leave the month on the label."], "pick": 1, "reason": "Visitors may see different kinds later."}
        ],
        "claims": [3, 1, 0, 2],
        "edits": [2, 3, 1, 0],
        "reasons": [[2, 3, 1, 0], [1, 2, 0, 3], [0, 2, 1, 3], [2, 1, 3, 0]],
        "flow": [0, 5, 1, 6, 2, 7, 3, 4, 8],
        "display": [3, 2, 0, 1]
      }
    ]
  },
  "6-B3": {
    "reply": "“Can’t we show it just once?” asks the captain. What could the club put on screen today that everyone could enjoy?",
    "think": "Use an invented team. Even after a name changes, what else might tell a teammate who the story is about?",
    "title": "The missing goalkeeper",
    "decision": {
      "title": "What can the coach see?",
      "brief": "The artist agrees to show a drawing in class. A speaker later asks you to remove their voice. You made up a player’s name for the clip.",
      "items": [
        {
          "ask": "Which part did someone ask you to take out?",
          "options": [
            "The recording",
            "The drawing",
            "The player’s name"
          ],
          "answer": 0
        },
        {
          "ask": "Which part was agreed for class use only?",
          "options": [
            "The recording",
            "The drawing",
            "The player’s name"
          ],
          "answer": 1
        },
        {
          "ask": "Which part did you invent to avoid using a real name?",
          "options": [
            "The drawing",
            "The player’s name",
            "The recording"
          ],
          "answer": 1
        }
      ],
      "hint": "Permission for one part of the story cannot cover all three."
    },
    "rounds": [
      {
        "brief": "Our goalkeeper missed a match. We want to write a funny team story. The writing tool asks for the player’s name and why they were away. Does it really need to know?",
        "task": "Plan a safe story",
        "notes": [
          {"name": "Team chat", "text": "“I’ll tell the coach why I’m away. Please keep it private.”", "claim": "The player wants the team to publish the reason.", "verdict": 1, "options": ["Leave the name out.", "Leave the reason out."], "pick": 1, "reason": "The player asked for privacy."},
          {"name": "Story idea", "text": "Our goalkeeper is a flying dumpling who guards the moon. We invented the whole thing.", "claim": "The moon story is made up.", "verdict": 0, "options": ["Use a real player.", "Use the flying dumpling."], "pick": 1, "reason": "The story works without a real person."},
          {"name": "Tool box", "text": "There’s a space for a full name. It says “optional”.", "claim": "The box needs a real name.", "verdict": 1, "options": ["Leave that space empty.", "Add the team list."], "pick": 0, "reason": "The box can be skipped."},
          {"name": "Class rule", "text": "Our teacher approved a story tool for made-up scenes in this lesson.", "claim": "The teacher has approved the tool for team photos.", "verdict": 2, "options": ["Stay with a team photo.", "Stay with an invented scene."], "pick": 1, "reason": "We know the teacher approved made-up scenes. We need to ask about photos."}
        ],
        "claims": [1, 2, 0, 3],
        "edits": [2, 1, 0, 3],
        "reasons": [[2, 0, 1, 3], [1, 0, 2, 3], [1, 2, 0, 3], [1, 2, 0, 3]],
        "flow": [0, 5, 1, 4, 2, 6, 3, 7, 8],
        "display": [2, 3, 1, 0]
      },
      {
        "brief": "The story is ready. Now the club wants to put it on a public screen instead of showing it in class.",
        "task": "Decide what can go on screen",
        "notes": [
          {"name": "Artist’s note", "text": "“You can show my drawing in our classroom.”", "claim": "The artist has also agreed to show the drawing in public.", "verdict": 2, "options": ["Ask about the new audience.", "Use a new drawing with no bags."], "pick": 0, "reason": "The audience has changed.", "hint": "Where did the artist say you could show it?"},
          {"name": "Photo corner", "text": "In the corner of the club photo you can read three names on bags.", "claim": "The picture includes personal details.", "verdict": 0, "options": ["Use a new drawing with no bags.", "Remove the recording."], "pick": 0, "reason": "Names can identify people too."},
          {"name": "Second message", "text": "“I changed my mind. Please take my voice out of the clip.”", "claim": "The speaker wants us to keep the voice recording in the clip.", "verdict": 1, "options": ["Remove the recording.", "Wait for the coach’s check."], "pick": 0, "reason": "The speaker withdrew permission."},
          {"name": "Coach", "text": "“Send the finished version to me first. I’ll check it before it goes up.”", "claim": "The coach will check the story before it goes on screen.", "verdict": 0, "options": ["Wait for the coach’s check.", "Ask about the new audience."], "pick": 0, "reason": "The check comes before sharing."}
        ],
        "claims": [1, 0, 3, 2],
        "edits": [1, 0, 2, 3],
        "reasons": [[3, 0, 2, 1], [2, 1, 3, 0], [3, 1, 2, 0], [3, 2, 1, 0]],
        "flow": [0, 1, 2, 3, 4, 5, 6, 7, 8],
        "display": [0, 1, 3, 2]
      }
    ]
  },
  "7-A1": {
    "reply": "A Grade 3 visitor holds out a wet leaf. How would you explain the app’s limits without using the word “data”?",
    "think": "You want to test the effect of sunlight. What must stay in the same place for the next photo?",
    "title": "The leaf that changed its name",
    "decision": {
      "title": "What changed in the photo?",
      "brief": "For a fresh test, you photograph one leaf from a metre away in the shade. You can change one thing at a time.",
      "items": [
        {
          "ask": "Which change tests the effect of light?",
          "options": [
            "Swap in a fern at the same spot",
            "Move a lamp closer to the leaf",
            "Move the camera half a metre back"
          ],
          "answer": 1
        },
        {
          "ask": "Now test whether distance matters. Which change would you make instead?",
          "options": [
            "Swap in a fern at the same spot",
            "Move the camera half a metre back",
            "Move a lamp closer to the leaf"
          ],
          "answer": 1
        },
        {
          "ask": "What would you change to test a different kind of leaf?",
          "options": [
            "Move a lamp closer to the leaf",
            "Move the camera half a metre back",
            "Swap in a fern at the same spot"
          ],
          "answer": 2
        }
      ],
      "hint": "Leave the camera still to test light. Leave the light alone to test distance."
    },
    "rounds": [
      {
        "brief": "In the shade, the app says “maple”. Step into the sun and it says “oak”. You’re still holding the same leaf, but you also moved the camera back. What changed?",
        "task": "Set up a fair test",
        "notes": [
          {"name": "Photo roll", "text": "All 20 maple pictures in the training set were taken in shade. All 20 oak pictures were in sunlight.", "claim": "Both kinds were shown in sun and shade.", "verdict": 1, "options": ["Add shaded maples and sunny oaks.", "Add sunny maples and shaded oaks."], "pick": 1, "reason": "The app could use brightness as a clue."},
          {"name": "Field note", "text": "One leaf got two labels. I changed the light and stood further away for the second photo.", "claim": "Light alone caused the change.", "verdict": 2, "options": ["Change the distance as the light changes.", "Keep the distance the same next time."], "pick": 1, "reason": "Two things changed together."},
          {"name": "Garden labels", "text": "The gardener checked the names on the trees before we collected leaves.", "claim": "We have names to compare with the guesses.", "verdict": 0, "options": ["Use the first prediction as our check.", "Use the gardener’s labels as our check."], "pick": 1, "reason": "Someone checked the trees separately."},
          {"name": "Test folder", "text": "Ten pictures are marked “Keep for later”. The model has never seen them.", "claim": "These ten helped train the model.", "verdict": 1, "options": ["Use these for training first.", "Use these for the final test."], "pick": 1, "reason": "Fresh examples test what the model learned."}
        ],
        "claims": [3, 0, 2, 1],
        "edits": [1, 3, 0, 2],
        "reasons": [[3, 1, 0, 2], [2, 0, 3, 1], [1, 2, 0, 3], [1, 2, 0, 3]],
        "flow": [0, 1, 2, 3, 4, 5, 6, 7, 8],
        "display": [1, 2, 3, 0]
      },
      {
        "brief": "A new version is ready. The gardening club wants a sticker saying “Works in any weather”. Read the results before ordering it.",
        "task": "Report the results",
        "notes": [
          {"name": "Shade results", "text": "In the shade, the first version got 8 out of 10 right. The new one got 8 out of 10 right.", "claim": "The score in the shade stayed the same.", "verdict": 0, "options": ["Report four more correct guesses.", "Report no change in shade."], "pick": 1, "reason": "The two shade scores match."},
          {"name": "Sun results", "text": "The new version got 7 of 10 right in sun. The first got 3 of 10 right.", "claim": "The new version missed seven sunny leaves.", "verdict": 1, "options": ["Report four more correct guesses.", "Try wet leaves before ordering the sticker."], "pick": 0, "reason": "Subtract the earlier score from the new one."},
          {"name": "Weather log", "text": "Every test was on a dry day. The next garden walk may be wet.", "claim": "Wet leaves will get the same score.", "verdict": 2, "options": ["Collect more young leaves to investigate.", "Try wet leaves before ordering the sticker."], "pick": 1, "reason": "Rain could change how the leaves look."},
          {"name": "Wrong guesses", "text": "Three errors in sun were all young leaves. We tested no other young leaves in sun.", "claim": "The app missed every young leaf we tested in sunlight.", "verdict": 0, "options": ["Report no change in shade.", "Collect more young leaves to investigate."], "pick": 1, "reason": "A small group did badly despite the gain."}
        ],
        "claims": [2, 3, 1, 0],
        "edits": [2, 1, 3, 0],
        "reasons": [[1, 2, 0, 3], [3, 2, 1, 0], [3, 1, 2, 0], [0, 1, 3, 2]],
        "flow": [0, 1, 4, 6, 2, 3, 5, 7, 8],
        "display": [2, 1, 0, 3]
      }
    ]
  },
  "7-A2": {
    "reply": "Someone wants to plant trees outside every classroom based on your readings. Which part of that idea would you be ready to defend?",
    "think": "You could open three papers. Which measurement would make one of them useful for the path?",
    "title": "Can we actually answer that?",
    "decision": {
      "title": "Can a roof tell us about our path?",
      "brief": "At noon, a roof in another city is 42 °C. The surface of our path is 38 °C. A thermometer beside our path reads 31 °C in the air.",
      "items": [
        {
          "ask": "Which reading measures the air beside our path?",
          "options": [
            "31 °C",
            "42 °C",
            "38 °C"
          ],
          "answer": 0
        },
        {
          "ask": "Which temperature belongs to the surface of our path?",
          "options": [
            "42 °C",
            "31 °C",
            "38 °C"
          ],
          "answer": 2
        },
        {
          "ask": "Which number comes from a different city?",
          "options": [
            "38 °C",
            "42 °C",
            "31 °C"
          ],
          "answer": 1
        }
      ],
      "hint": "Check the place and what each thermometer touched."
    },
    "rounds": [
      {
        "brief": "“Why is Guangzhou so hot?” The chatbot suggests five articles. Your group has two thermometers and one lunch break. What could you find out yourselves?",
        "task": "Plan a question you can test",
        "notes": [
          {"name": "Equipment", "text": "The science office lent us two matching thermometers until 1 pm.", "claim": "We can measure two places at once.", "verdict": 0, "options": ["Compare shade at noon and sun at four.", "Compare shade and open ground at noon."], "pick": 1, "reason": "Our equipment is available for one lunch."},
          {"name": "Map", "text": "The covered court has a metal roof. The grass beside it has trees and a pond.", "claim": "Trees alone explain any difference here.", "verdict": 2, "options": ["Compare two spots on different surfaces.", "Compare two spots on the same path."], "pick": 1, "reason": "Several features differ at the court."},
          {"name": "Reading list", "text": "We searched the library catalogue for five titles. We found three. The other two searches gave no match.", "claim": "Our search found all five titles.", "verdict": 1, "options": ["Check the other two titles before using them.", "Count the two titles as sources now."], "pick": 0, "reason": "We could only match three of the five titles.", "hint": "How many titles did this search find? A book could still exist somewhere else."},
          {"name": "Teacher reply", "text": "“Your question must name a place, a time and what you’ll measure.”", "claim": "A city name alone meets the brief.", "verdict": 1, "options": ["Ask about air temperature on our path at noon.", "Ask about roof temperature in the city at noon."], "pick": 0, "reason": "The brief calls for something measurable."}
        ],
        "claims": [1, 3, 2, 0],
        "edits": [3, 0, 2, 1],
        "reasons": [[1, 3, 2, 0], [3, 2, 0, 1], [2, 1, 3, 0], [0, 3, 2, 1]],
        "flow": [0, 1, 7, 4, 2, 3, 6, 5, 8],
        "display": [2, 3, 0, 1]
      },
      {
        "brief": "You come back with readings and a phone full of links. Your partner wants to say trees cool every part of Guangzhou.",
        "task": "Write the research note",
        "notes": [
          {"name": "Notebook", "text": "At noon the shady end read 29°C. The sunny end read 32°C.", "claim": "At noon the sunny end was three degrees warmer.", "verdict": 0, "options": ["Suggest a cloudy day follow-up.", "Report a three-degree gap at noon."], "pick": 1, "reason": "The measurements cover one point in time."},
          {"name": "Library article", "text": "The authors measured surface temperature on roofs in another city.", "claim": "The article measures the air above our path.", "verdict": 1, "options": ["Report a three-degree gap at noon.", "Explain the difference in what was measured."], "pick": 1, "reason": "A roof surface and the air can differ."},
          {"name": "Shared link", "text": "The link in our group chat goes back to the same library article.", "claim": "Our link repeats an earlier source.", "verdict": 0, "options": ["Give that study one entry.", "Explain the difference in what was measured."], "pick": 0, "reason": "The address leads to the same authors’ work."},
          {"name": "Weather diary", "text": "There are no readings for cloudy days or weekends.", "claim": "The same gap appears on cloudy days.", "verdict": 2, "options": ["Suggest a cloudy day follow-up.", "Give that study one entry."], "pick": 0, "reason": "The diary leaves part of the question open."}
        ],
        "claims": [3, 0, 2, 1],
        "edits": [2, 3, 1, 0],
        "reasons": [[3, 2, 1, 0], [1, 2, 3, 0], [2, 3, 0, 1], [0, 1, 3, 2]],
        "flow": [0, 5, 1, 7, 2, 4, 3, 6, 8],
        "display": [0, 1, 3, 2]
      }
    ]
  },
  "7-A3": {
    "reply": "The editor can give you just one line on the cover. How would you make the bus story sound like you?",
    "think": "Which word changes the facts? Which detail makes this sound like your own story?",
    "title": "That sounds nothing like me",
    "decision": {
      "title": "Did I really say that?",
      "brief": "“I missed the bus twice in four weeks. Sometimes it leaves before rehearsal ends.” A rewrite says “It always leaves early. Cancel it.”",
      "items": [
        {
          "ask": "Which word matches the writer’s original claim about how often this happens?",
          "options": [
            "Cancel",
            "Always",
            "Sometimes"
          ],
          "answer": 2
        },
        {
          "ask": "Which word turns two occasions into a rule with no exceptions?",
          "options": [
            "Cancel",
            "Sometimes",
            "Always"
          ],
          "answer": 2
        },
        {
          "ask": "Which word adds a decision the writer never asked for?",
          "options": [
            "Always",
            "Sometimes",
            "Cancel"
          ],
          "answer": 2
        }
      ],
      "hint": "Separate how often the bus left early from what should happen to it."
    },
    "rounds": [
      {
        "brief": "You wrote about missing the late bus after rehearsal. Your friend reads the AI edit and asks, “Why do you want to cancel the bus?” You don’t. What happened?",
        "task": "What did the writer mean?",
        "notes": [
          {"name": "Notebook", "text": "“I want to keep the late bus. Could it leave ten minutes later on rehearsal days?”", "claim": "The writer wants the school to cancel the late bus.", "verdict": 1, "options": ["Ask for a change on rehearsal days.", "Ask for an end to the late bus."], "pick": 0, "reason": "The writer wants to keep riding.", "hint": "What does the writer want to change about the bus?"},
          {"name": "Auto edit", "text": "“The entire student body demands a new schedule.” No survey came with the draft.", "claim": "Most students agree with the writer.", "verdict": 2, "options": ["Speak for the team.", "Speak for myself."], "pick": 1, "reason": "We only have one person’s view."},
          {"name": "Friend", "text": "“I loved the bit where you ran down the stairs with one shoe in your hand.”", "claim": "A reader remembers a particular detail.", "verdict": 0, "options": ["Keep the formal summary.", "Keep the shoe story."], "pick": 1, "reason": "The small detail stayed with the reader."},
          {"name": "Style note", "text": "First person is fine. Our shortest pieces are 80 words.", "claim": "The magazine bans “I”.", "verdict": 1, "options": ["Use the office’s voice.", "Use my usual voice."], "pick": 1, "reason": "The editor allows first person."}
        ],
        "claims": [1, 2, 0, 3],
        "edits": [2, 0, 1, 3],
        "reasons": [[3, 1, 0, 2], [1, 0, 2, 3], [2, 0, 1, 3], [0, 3, 1, 2]],
        "flow": [0, 6, 1, 4, 2, 5, 3, 7, 8],
        "display": [3, 1, 2, 0]
      },
      {
        "brief": "The magazine editor sends a proof. It fits the page now, but a few small words have changed again.",
        "task": "Which changes should stay?",
        "notes": [
          {"name": "Proof", "text": "My draft said “sometimes”. The printed line now says “always”.", "claim": "The edit says this happens more often.", "verdict": 0, "options": ["Restore “sometimes”.", "Use the recorded count."], "pick": 0, "reason": "“Always” means every time. “Sometimes” leaves room for exceptions."},
          {"name": "Rehearsal log", "text": "In the last four weeks I missed the bus twice.", "claim": "The writer missed the bus four times in four weeks.", "verdict": 1, "options": ["Say the driver will ask.", "Use the recorded count."], "pick": 1, "reason": "Weeks and missed rides are different counts."},
          {"name": "Driver’s message", "text": "“I’ll ask the office about a later run.”", "claim": "The office has agreed to run the bus later.", "verdict": 2, "options": ["Say the driver will ask.", "Mention AI suggestions and my corrections."], "pick": 0, "reason": "The driver has offered to ask. We still need the office’s answer."},
          {"name": "Author box", "text": "The magazine asks writers to name any tool that helped with editing and say what it did.", "claim": "The editor wants a description of the help.", "verdict": 0, "options": ["Restore “sometimes”.", "Mention AI suggestions and my corrections."], "pick": 1, "reason": "The reader needs to know how the draft changed."}
        ],
        "claims": [2, 1, 3, 0],
        "edits": [0, 2, 1, 3],
        "reasons": [[1, 2, 3, 0], [1, 2, 3, 0], [2, 3, 1, 0], [1, 3, 0, 2]],
        "flow": [0, 1, 2, 3, 4, 5, 6, 7, 8],
        "display": [2, 0, 3, 1]
      }
    ]
  },
  "7-B1": {
    "reply": "Your teammate has thirty seconds before they speak. Give them a hint that leaves the best bit for them to work out.",
    "think": "Sketch your point, a reason and an example. On Monday, what should a partner listen for?",
    "title": "One more hint?",
    "decision": {
      "title": "Give your partner a hint",
      "brief": "Your partner has a reason for more rehearsal time. They need an example. Later they find an example but forget to link it to the reason.",
      "items": [
        {
          "ask": "Which question helps them recall a real event?",
          "options": [
            "“When did you run out of time?”",
            "“How does that support your point?”",
            "“Who might see it differently?”"
          ],
          "answer": 0
        },
        {
          "ask": "Which question helps them explain the link?",
          "options": [
            "“Who might see it differently?”",
            "“When did you run out of time?”",
            "“How does that support your point?”"
          ],
          "answer": 2
        },
        {
          "ask": "The teacher asks for a different view. Which question helps now?",
          "options": [
            "“Who might see it differently?”",
            "“How does that support your point?”",
            "“When did you run out of time?”"
          ],
          "answer": 0
        }
      ],
      "hint": "What has your partner already done? Ask about the missing part."
    },
    "rounds": [
      {
        "brief": "You can defend your opinion with the chat open. When the screen goes dark, you lose your next sentence. The debate is on Friday.",
        "task": "Choose a practice routine",
        "notes": [
          {"name": "Debate card", "text": "Judges listen for a view, a reason and an example. They won’t score speed.", "claim": "Talking faster earns a point.", "verdict": 1, "options": ["Practise linking a reason to an example.", "Practise opening the speech with a story."], "pick": 0, "reason": "The scoring guide rewards the link."},
          {"name": "Chat history", "text": "I asked for a hint. The reply gave a complete speech with three reasons.", "claim": "The reply did more than give a hint.", "verdict": 0, "options": ["Ask for one example I could use.", "Ask for one question about my view."], "pick": 1, "reason": "Even a short speech supplies the argument."},
          {"name": "First recording", "text": "I heard my opinion, then “because, um…” and then my example. I skipped the reason.", "claim": "The recording includes a clear reason.", "verdict": 1, "options": ["Practise introducing the topic again.", "Practise saying why I hold that view."], "pick": 1, "reason": "The gap comes after “because”."},
          {"name": "Partner", "text": "“I’ll listen tomorrow with your notes turned over.”", "claim": "The speaker can already give the speech without notes.", "verdict": 2, "options": ["Book the no-notes trial.", "Count the rehearsal as unaided."], "pick": 0, "reason": "The trial has yet to happen."}
        ],
        "claims": [0, 2, 1, 3],
        "edits": [0, 1, 3, 2],
        "reasons": [[3, 0, 1, 2], [2, 0, 3, 1], [2, 3, 1, 0], [3, 0, 2, 1]],
        "flow": [0, 1, 2, 3, 4, 5, 6, 7, 8],
        "display": [3, 0, 1, 2]
      },
      {
        "brief": "Friday’s motion changes from school uniforms to lunch queues. Look at what happened without the screen.",
        "task": "Plan the next round",
        "notes": [
          {"name": "Judge notes", "text": "The student gave one reason without a prompt. A teammate supplied the example.", "claim": "The student made part of the argument alone.", "verdict": 0, "options": ["Check again after the weekend.", "Credit the reason as independent."], "pick": 1, "reason": "Two people contributed different parts."},
          {"name": "New topic", "text": "No one had seen the lunch question before the debate.", "claim": "The team practised this exact lunch question before the debate.", "verdict": 1, "options": ["Credit the reason as independent.", "Use this as a test on a fresh topic."], "pick": 1, "reason": "The question was a surprise."},
          {"name": "Replay", "text": "On the second try I gave my own example after a friend asked “When did that happen?”", "claim": "A question helped the speaker find an example.", "verdict": 0, "options": ["Try the same move with less help.", "Use this as a test on a fresh topic."], "pick": 0, "reason": "A small prompt left the thinking to the speaker."},
          {"name": "Practice diary", "text": "Both tries happened on Friday. There’s a blank page for Monday.", "claim": "The speaker will remember the skill on Monday.", "verdict": 2, "options": ["Check again after the weekend.", "Try the same move with less help."], "pick": 0, "reason": "Performance today may fade."}
        ],
        "claims": [3, 1, 2, 0],
        "edits": [1, 2, 3, 0],
        "reasons": [[2, 0, 1, 3], [3, 2, 0, 1], [2, 1, 3, 0], [3, 2, 0, 1]],
        "flow": [0, 1, 6, 4, 2, 3, 5, 7, 8],
        "display": [0, 1, 3, 2]
      }
    ]
  },
  "7-B2": {
    "reply": "A friend asks, “So can we skate after school?” What do you know about getting in today? What would you check before leaving?",
    "think": "Which gate did your friend use yesterday? Which record tells you about that gate now?",
    "title": "Three posts, one rumour",
    "decision": {
      "title": "Text a friend on the way",
      "brief": "It’s 1 pm the next day. Today a ranger says the north gate is shut. A photo from 9 am today shows people entering the south gate. A later notice says the south gate closes at noon today.",
      "items": [
        {
          "ask": "Which record supports a message about the north gate?",
          "options": [
            "The later notice",
            "The ranger’s message",
            "The photo"
          ],
          "answer": 1
        },
        {
          "ask": "It’s now 1 pm. Which record would you use for the south gate?",
          "options": [
            "The later notice",
            "The photo",
            "The ranger’s message"
          ],
          "answer": 0
        },
        {
          "ask": "A friend asks whether anyone got in this morning. What could you show them?",
          "options": [
            "The ranger’s message",
            "The later notice",
            "The photo"
          ],
          "answer": 2
        }
      ],
      "hint": "Use the name of the gate and the time your friend plans to arrive."
    },
    "rounds": [
      {
        "brief": "Three accounts say the riverside skate park is closing forever. Your friends want one last skate. Did three people check the story?",
        "task": "Is the whole park closed?",
        "notes": [
          {"name": "Original post", "text": "The whole post reads “North gate locked at 8 this morning.” The photo shows a chain on that gate.", "claim": "The first post says the whole park will close forever.", "verdict": 1, "options": ["Quote the sender as a witness.", "Quote what the photo shows."], "pick": 1, "reason": "A locked entrance tells us about that moment.", "hint": "Read the whole post. Which gate and which time does it mention?"},
          {"name": "Fan account", "text": "“End of an era?” The fan account reposted the first photo with the original name still on it.", "claim": "The account reused someone’s image.", "verdict": 0, "options": ["Count it as a second picture.", "Link it back to the first picture."], "pick": 1, "reason": "A repost adds no second visit."},
          {"name": "Sports blog", "text": "“I’m away this week. I haven’t been to the park. Here’s the fan account’s post.”", "claim": "The blogger saw the gate in person today.", "verdict": 1, "options": ["Follow the link back another step.", "List the blogger as a witness."], "pick": 0, "reason": "The writer relied on another account."},
          {"name": "Park calendar", "text": "The calendar lists work on the gate this month without a finish date.", "claim": "The gate will open this Saturday.", "verdict": 2, "options": ["Ask the park office for the date.", "Give the date from the chat."], "pick": 0, "reason": "The month alone leaves the day open."}
        ],
        "claims": [3, 0, 1, 2],
        "edits": [3, 1, 0, 2],
        "reasons": [[3, 0, 1, 2], [2, 0, 1, 3], [0, 2, 1, 3], [3, 0, 2, 1]],
        "flow": [0, 1, 4, 6, 2, 3, 5, 7, 8],
        "display": [3, 1, 0, 2]
      },
      {
        "brief": "A reader sends an older screenshot and a new voice message. The group chat is asking for an update.",
        "task": "What can we tell a friend?",
        "notes": [
          {"name": "Screenshot", "text": "The top line says “Works complete”. In the corner the year is two years ago.", "claim": "The screenshot is dated this week.", "verdict": 1, "options": ["Look for a current notice.", "Limit the correction to this week."], "pick": 0, "reason": "The headline is two years old."},
          {"name": "Voice note", "text": "A friend says, “I walked through the south gate at 4 pm today.”", "claim": "A friend says they used the south gate today.", "verdict": 0, "options": ["Attribute the report to the friend.", "Look for a current notice."], "pick": 0, "reason": "A personal visit covers one entrance."},
          {"name": "Office notice", "text": "The north gate is shut for repairs until Friday. The south gate remains open.", "claim": "The office gives a reason for the closure.", "verdict": 0, "options": ["Attribute the report to the friend.", "Correct the rumour with the gate names."], "pick": 1, "reason": "The two entrances have different arrangements."},
          {"name": "Future plans", "text": "The office says next year’s plans are still being discussed.", "claim": "The park will stay open next year.", "verdict": 2, "options": ["Correct the rumour with the gate names.", "Limit the correction to this week."], "pick": 1, "reason": "A discussion can still go either way.", "hint": "The office is still discussing next year. Do we know the result?"}
        ],
        "claims": [1, 0, 3, 2],
        "edits": [1, 0, 3, 2],
        "reasons": [[3, 1, 2, 0], [3, 0, 1, 2], [3, 2, 1, 0], [1, 0, 2, 3]],
        "flow": [0, 4, 1, 5, 2, 6, 3, 7, 8],
        "display": [1, 3, 2, 0]
      }
    ]
  },
  "7-B3": {
    "reply": "The printer offers ten free stickers if you agree right now. How would you answer with the artist’s note in front of you?",
    "think": "Whose note covers a sale at the fair? What would you need to know before taking a paid online order?",
    "title": "Can I use your dragon?",
    "decision": {
      "title": "Two dragons and a school fair",
      "brief": "Lin and Jo each sent a note about a new design. Neither note mentions paid online orders.",
      "items": [
        {
          "ask": "Whose note lets the team sell stickers at the fair?",
          "options": [
            "Neither artist’s",
            "Jo’s",
            "Lin’s"
          ],
          "answer": 2
        },
        {
          "ask": "Whose note covers a free class post with the artist’s name?",
          "options": [
            "Jo’s",
            "Neither artist’s",
            "Lin’s"
          ],
          "answer": 0
        },
        {
          "ask": "The shop wants to take paid orders online. Whose note already covers that?",
          "options": [
            "Lin’s",
            "Jo’s",
            "Neither artist’s"
          ],
          "answer": 2
        }
      ],
      "hint": "Compare the place, the price and the artist before using the drawing."
    },
    "rounds": [
      {
        "brief": "Wei drew a dragon for the team shirt. You want to use an AI image tool to turn it into stickers to sell at the fair. What did Wei agree to?",
        "task": "Decide what the team can make",
        "notes": [
          {"name": "Sketchbook", "text": "Wei drew the first dragon, signed it and kept the pencil sketches.", "claim": "Wei created the first dragon.", "verdict": 0, "options": ["Name the captain as the original artist.", "Name Wei as the original artist."], "pick": 1, "reason": "The signed sketches identify the maker."},
          {"name": "Permission slip", "text": "“You can print this on our team shirts for sports day only.”", "claim": "The slip covers sticker sales.", "verdict": 1, "options": ["Ask separately about selling stickers.", "Use the shirt agreement for stickers."], "pick": 0, "reason": "The first agreement names one use."},
          {"name": "Chat", "text": "“Please don’t put my drawing into an image tool.”", "claim": "The artist asked us to keep the drawing out of the tool.", "verdict": 0, "options": ["Keep the drawing out of the tool.", "Upload a smaller drawing."], "pick": 0, "reason": "Changing the size still sends the drawing."},
          {"name": "Team fund", "text": "The treasurer has yet to hear from the artist about a hand-drawn sticker.", "claim": "Wei would agree to a hand-drawn sticker.", "verdict": 2, "options": ["Wait for an answer or change designs.", "Order samples while waiting for permission."], "pick": 0, "reason": "The artist has yet to reply."}
        ],
        "claims": [3, 0, 1, 2],
        "edits": [2, 1, 3, 0],
        "reasons": [[2, 1, 0, 3], [3, 2, 0, 1], [3, 0, 1, 2], [0, 3, 1, 2]],
        "flow": [0, 6, 1, 7, 2, 5, 3, 4, 8],
        "display": [1, 0, 2, 3]
      },
      {
        "brief": "A second artist offers a different dragon with written conditions. The print shop wants the final file today.",
        "task": "Prepare the print order",
        "notes": [
          {"name": "New artist", "text": "“Use my green dragon on 50 stickers for the school fair. You can sell them there.”", "claim": "Sales at the fair are allowed.", "verdict": 0, "options": ["Order 50 for the fair.", "Check the extra use first."], "pick": 0, "reason": "The offer has a quantity and a place."},
          {"name": "Colour note", "text": "“Please keep it green and leave my initials visible.”", "claim": "A red version meets the request.", "verdict": 1, "options": ["Keep the colour and initials.", "Order 50 for the fair."], "pick": 0, "reason": "The maker set conditions on changes."},
          {"name": "Proof sheet", "text": "The printer cut off the lower corner with the artist’s initials.", "claim": "The proof still shows the credit.", "verdict": 1, "options": ["Keep the colour and initials.", "Move the initials inside the edge."], "pick": 1, "reason": "Trimming removed the name mark."},
          {"name": "Online shop", "text": "The team now wants to sell leftover stickers online. A message to the artist is waiting for a reply.", "claim": "The second artist is willing to allow online sales.", "verdict": 2, "options": ["Move the initials inside the edge.", "Check the extra use first."], "pick": 1, "reason": "The offer mentions sales at the fair. We still need an answer about online sales."}
        ],
        "claims": [2, 0, 3, 1],
        "edits": [0, 2, 3, 1],
        "reasons": [[2, 1, 3, 0], [0, 2, 1, 3], [3, 2, 0, 1], [2, 3, 1, 0]],
        "flow": [0, 1, 2, 3, 4, 5, 6, 7, 8],
        "display": [0, 1, 2, 3]
      }
    ]
  },
  "8-A1": {
    "reply": "You’re holding the bus door. Someone runs up with a screenshot of the wrong time. What would you show them first?",
    "think": "What could you hide on a timetable to make two routes look the same?",
    "title": "Two answers for the last bus",
    "decision": {
      "title": "Where did the bus time change?",
      "brief": "The timetable says 5:15 pm. The tool finds the 5:50 pm row and writes 5:50 pm. A student copies that answer.",
      "items": [
        {
          "ask": "Where does the first mistake appear?",
          "options": [
            "Finding the row",
            "Writing the answer",
            "Copying the answer"
          ],
          "answer": 0
        },
        {
          "ask": "Suppose the tool found 5:15 pm but wrote 5:50 pm. Where would the mistake start?",
          "options": [
            "Writing the answer",
            "Copying the answer",
            "Finding the row"
          ],
          "answer": 0
        },
        {
          "ask": "The tool now finds and writes 5:15 pm. The student types 5:50 pm. Which step needs fixing?",
          "options": [
            "Writing the answer",
            "Finding the row",
            "Copying the answer"
          ],
          "answer": 2
        }
      ],
      "hint": "Start at the timetable. Stop at the first time that no longer matches."
    },
    "rounds": [
      {
        "brief": "The show is over. One AI assistant says the last bus leaves at five. Another says half past. Can you catch it? Find out what each tool actually read.",
        "task": "Explain the disagreement",
        "notes": [
          {"name": "Prompt history", "text": "I asked one tool about a normal school day and the other about Friday’s show.", "claim": "The questions were identical.", "verdict": 1, "options": ["Compare replies from two different events.", "Start again with the same date and event."], "pick": 1, "reason": "The wording changes which bus we mean."},
          {"name": "Source panel", "text": "The first tool opens last term’s timetable. A small date appears under the link.", "claim": "One tool used an older document.", "verdict": 0, "options": ["Check the date on the file.", "Check when I downloaded it."], "pick": 0, "reason": "The term printed on the page matters."},
          {"name": "Second tool", "text": "The reply reads “5:30 pm”. The source panel is empty.", "claim": "The second tool searched the school site.", "verdict": 2, "options": ["Mark the source as unknown.", "Name the school site as the source."], "pick": 0, "reason": "A precise time can appear without a link."},
          {"name": "Office sheet", "text": "Today’s show bus leaves at 5:15 pm. Regular buses finish at 5:00 pm.", "claim": "Today’s show bus leaves at 5:30 pm.", "verdict": 1, "options": ["Use the last regular bus on the sheet.", "Use the event row from the office sheet."], "pick": 1, "reason": "The office separates the two services."}
        ],
        "claims": [0, 1, 3, 2],
        "edits": [1, 2, 3, 0],
        "reasons": [[3, 2, 0, 1], [2, 0, 1, 3], [0, 3, 1, 2], [2, 1, 0, 3]],
        "flow": [0, 1, 2, 3, 4, 5, 6, 7, 8],
        "display": [1, 0, 3, 2]
      },
      {
        "brief": "The teacher gives both tools the current timetable. You run the same question again and save the replies.",
        "task": "Design the next test",
        "notes": [
          {"name": "Repeat run", "text": "The same tool gave 5:15 pm twice and 5:00 pm once with identical wording and file.", "claim": "A repeated question got different replies.", "verdict": 0, "options": ["Check what the tool found before it wrote.", "Record all three results."], "pick": 1, "reason": "Variation matters to a traveller."},
          {"name": "Search log", "text": "The search step returned the regular row each time and missed the show row.", "claim": "The search found both rows.", "verdict": 1, "options": ["Compare the final text with the retrieved row.", "Check what the tool found before it wrote."], "pick": 1, "reason": "The missing detail was lost during search."},
          {"name": "Answer log", "text": "In a separate run the correct row reached the writer. The final answer changed 5:15 pm to 5:50 pm.", "claim": "An error appeared after search.", "verdict": 0, "options": ["Record versions in the next test.", "Compare the final text with the retrieved row."], "pick": 1, "reason": "The correct time was already available."},
          {"name": "Version label", "text": "Only one version number is visible. Our earlier screenshots have no version labels.", "claim": "A software update explains the change.", "verdict": 2, "options": ["Record versions in the next test.", "Record all three results."], "pick": 0, "reason": "There is no earlier version to compare."}
        ],
        "claims": [1, 0, 2, 3],
        "edits": [1, 3, 2, 0],
        "reasons": [[3, 2, 1, 0], [3, 1, 0, 2], [2, 1, 0, 3], [2, 0, 1, 3]],
        "flow": [0, 1, 4, 7, 2, 3, 6, 5, 8],
        "display": [2, 1, 0, 3]
      }
    ]
  },
  "8-A2": {
    "reply": "“The chart looks fine on my screen.” Which two places might still show the wrong waiting time?",
    "think": "The spreadsheet is right now. Which family might still have the wrong number? You can draw where each copy went.",
    "title": "The report that missed a stop",
    "decision": {
      "title": "Which copy is out of date?",
      "brief": "You try a chart linked to the sheet this time. Tuesday’s wait was 12 minutes. The original cell was blank. A chart treated it as zero. A family saved a photo of the chart. You fix the cell and the chart updates.",
      "items": [
        {
          "ask": "Where was the first gap?",
          "options": [
            "The saved photo",
            "The linked chart",
            "The original cell"
          ],
          "answer": 2
        },
        {
          "ask": "Which copy still shows the old result?",
          "options": [
            "The original cell",
            "The saved photo",
            "The linked chart"
          ],
          "answer": 1
        },
        {
          "ask": "Which display changed as soon as you fixed the sheet?",
          "options": [
            "The original cell",
            "The linked chart",
            "The saved photo"
          ],
          "answer": 1
        }
      ],
      "hint": "A blank cell and a measured zero mean different things. Which copy is no longer connected?"
    },
    "rounds": [
      {
        "brief": "An AI tool has written a report about queues at our school gates. The second bus hasn’t arrived yet. Which waits could the report possibly include?",
        "task": "Where did the zero come from?",
        "notes": [
          {"name": "Question", "text": "“How long do people wait after school?” We agreed to measure minutes from joining the queue to boarding.", "claim": "The group chose a starting point for the wait.", "verdict": 0, "options": ["Count the people at each stop.", "Keep the agreed start and end times."], "pick": 1, "reason": "The question asks about time."},
          {"name": "AI outline", "text": "The outline suggests asking about late buses. It contains no observations.", "claim": "The outline contains records of late buses.", "verdict": 1, "options": ["Use the outline to explain the delays.", "Use the outline to plan observations."], "pick": 1, "reason": "A suggestion needs checking."},
          {"name": "Spreadsheet", "text": "The East gate cell on the original sheet is empty. The AI draft puts a zero there.", "claim": "The original sheet shows a wait of zero minutes at East gate.", "verdict": 1, "options": ["Keep the missing value visible.", "Record the blank as zero."], "pick": 0, "reason": "An empty cell has no measured time.", "hint": "Look at the original sheet. How is an empty cell different from a measured wait of zero minutes?"},
          {"name": "Permission", "text": "A teacher approved sharing totals with the class. The sheet also has names beside each journey.", "claim": "Families agreed to share names publicly.", "verdict": 2, "options": ["Work from a copy with initials added.", "Work from a copy with names removed."], "pick": 1, "reason": "The agreement covers totals."}
        ],
        "claims": [3, 0, 2, 1],
        "edits": [0, 3, 1, 2],
        "reasons": [[2, 3, 0, 1], [3, 0, 1, 2], [2, 3, 1, 0], [3, 0, 1, 2]],
        "flow": [0, 1, 5, 4, 2, 3, 7, 6, 8],
        "display": [3, 1, 2, 0]
      },
      {
        "brief": "A teammate sends a corrected file just as the report is about to go online. Find where the old number travelled.",
        "task": "Which copies need changing?",
        "notes": [
          {"name": "Correction", "text": "The East gate observer sends a photo of the tally. It shows 12 minutes on Tuesday.", "claim": "We now have a Tuesday value.", "verdict": 0, "options": ["Ask someone to check the translated number.", "Add the reading with its date."], "pick": 1, "reason": "One observation covers one day."},
          {"name": "Chart", "text": "We fixed the table. The chart is a picture we copied yesterday. It still shows zero for East gate.", "claim": "The chart now shows 12 minutes for East gate.", "verdict": 1, "options": ["Add the reading with its date.", "Make the chart again."], "pick": 1, "reason": "A picture does not read the live cells."},
          {"name": "Summary", "text": "The corrected wait was 12 minutes. The summary still says “Nobody waited at East.”", "claim": "The summary says people waited at East gate.", "verdict": 1, "options": ["Rewrite the sentence from the updated table.", "Make the chart again."], "pick": 0, "reason": "A reader who only sees the summary will get the wrong waiting time."},
          {"name": "Partner check", "text": "A partner checked the new chart but has yet to read the translated version.", "claim": "The translation includes the correction.", "verdict": 2, "options": ["Rewrite the sentence from the updated table.", "Ask someone to check the translated number."], "pick": 1, "reason": "The last review covered one version."}
        ],
        "claims": [0, 2, 3, 1],
        "edits": [1, 0, 2, 3],
        "reasons": [[2, 1, 3, 0], [1, 3, 2, 0], [1, 0, 3, 2], [3, 2, 1, 0]],
        "flow": [0, 5, 1, 6, 2, 7, 3, 4, 8],
        "display": [2, 0, 3, 1]
      }
    ]
  },
  "8-A3": {
    "reply": "You can move one arrow or resize one number before the next tour. Which would you change first? Who would you ask to try it?",
    "think": "Six of eight visitors arrived. Where did the other two turn? What one change would you test there?",
    "title": "Where is room 204?",
    "decision": {
      "title": "Walk the route with a visitor",
      "brief": "On the route to room 204, a sign says “Lift”. One family knows the word “elevator”. Another understands “lift” but turns at the wrong fork. A third reaches a flight of stairs with a wheelchair.",
      "items": [
        {
          "ask": "What would help the first family recognise the word?",
          "options": [
            "Show both names and a symbol",
            "Put the arrow at the fork",
            "Mark a step-free path"
          ],
          "answer": 0
        },
        {
          "ask": "What would you try for the family that turned too soon?",
          "options": [
            "Put the arrow at the fork",
            "Show both names and a symbol",
            "Mark a step-free path"
          ],
          "answer": 0
        },
        {
          "ask": "Which change could give the third family a usable route?",
          "options": [
            "Mark a step-free path",
            "Show both names and a symbol",
            "Put the arrow at the fork"
          ],
          "answer": 0
        }
      ],
      "hint": "Find the first place each family got stuck. Was it a word, a turn or the route itself?"
    },
    "rounds": [
      {
        "brief": "A visitor walks straight past your welcome sign. They’re looking for room 204. You have an AI layout and your original sketch. Which would you try?",
        "task": "Plan a test with visitors",
        "notes": [
          {"name": "Front desk", "text": "“Please show us a way to room 204 without using any stairs.”", "claim": "Visitors asked for directions that use the stairs.", "verdict": 1, "options": ["Include a route up the stairs.", "Include a route to the lift."], "pick": 1, "reason": "Some visitors need another way up."},
          {"name": "Sketch", "text": "The hand drawing shows the lift beside the library. The AI layout puts it beside music.", "claim": "The two versions disagree about location.", "verdict": 0, "options": ["Test the drawing as it is.", "Walk the route before testing."], "pick": 1, "reason": "A pretty map can put a door in the wrong place."},
          {"name": "First trial", "text": "One friend tested the sketch from reception. Another tried the new sign from the lift.", "claim": "The new sign works better from reception.", "verdict": 2, "options": ["Time both journeys from different entrances.", "Start both groups at reception."], "pick": 1, "reason": "Different starting points affect the result."},
          {"name": "Language notes", "text": "All four volunteers knew the English word “lift”. Two new visitors later asked what it meant.", "claim": "Two of our four volunteers did not know the word “lift”.", "verdict": 1, "options": ["Invite readers who are new to the word.", "Invite the same readers for another attempt."], "pick": 0, "reason": "The first four readers all knew a word that puzzled later visitors."}
        ],
        "claims": [2, 3, 0, 1],
        "edits": [0, 3, 2, 1],
        "reasons": [[2, 0, 1, 3], [2, 0, 1, 3], [1, 3, 0, 2], [3, 2, 0, 1]],
        "flow": [0, 6, 1, 5, 2, 4, 3, 7, 8],
        "display": [1, 0, 3, 2]
      },
      {
        "brief": "The second sign goes up by the stairs. Watch how different visitors use it before spending money on printing.",
        "task": "Choose the next version",
        "notes": [
          {"name": "Walk log", "text": "Six of eight visitors reached 204 without asking. Last time four of eight did.", "claim": "Two more finished without help.", "verdict": 0, "options": ["Test one print in the hall.", "Report both counts."], "pick": 1, "reason": "Two still needed help."},
          {"name": "Visitor message", "text": "“The lift picture helped. I couldn’t see the tiny floor number.”", "claim": "The floor number was easy for this reader.", "verdict": 1, "options": ["Report both counts.", "Increase the size of the number."], "pick": 1, "reason": "The reader picked out the picture already."},
          {"name": "Observation", "text": "Both people who got lost turned left where the arrow sat between two corridors.", "claim": "The two errors happened at one turn.", "verdict": 0, "options": ["Increase the size of the number.", "Move the arrow closer to the correct turn."], "pick": 1, "reason": "The problem happened before they reached the room."},
          {"name": "Preview", "text": "The printer sent a bright screen preview. We have yet to put a printout in the dark hall.", "claim": "The printed sign will be easy to see in the hall.", "verdict": 2, "options": ["Move the arrow closer to the correct turn.", "Test one print in the hall."], "pick": 1, "reason": "Lighting can change what readers see."}
        ],
        "claims": [0, 2, 3, 1],
        "edits": [3, 2, 1, 0],
        "reasons": [[3, 2, 0, 1], [2, 1, 3, 0], [2, 0, 1, 3], [1, 2, 3, 0]],
        "flow": [0, 1, 2, 3, 4, 5, 6, 7, 8],
        "display": [1, 3, 2, 0]
      }
    ]
  },
  "8-B1": {
    "reply": "A friend says you used a calculator so none of this counts. Which part of your working would you show them?",
    "think": "Which line shows how you rounded? How could you explain the extra yuan?",
    "title": "Who did the maths?",
    "decision": {
      "title": "Did I round up?",
      "brief": "Four snacks cost ¥19 each. I worked out a rough total in my head and checked it with a calculator. My friend asked how far off I was.",
      "items": [
        {
          "ask": "Which amount shows my estimate?",
          "options": [
            "¥4",
            "¥76",
            "¥80"
          ],
          "answer": 2
        },
        {
          "ask": "Which number tells my friend the size of the gap?",
          "options": [
            "¥4",
            "¥76",
            "¥80"
          ],
          "answer": 0
        },
        {
          "ask": "Which number would I pay if the calculation is correct?",
          "options": [
            "¥76",
            "¥4",
            "¥80"
          ],
          "answer": 0
        }
      ],
      "hint": "An estimate can be higher than the exact cost. Subtract to find the difference."
    },
    "rounds": [
      {
        "brief": "At the snack stall you can use a calculator in one lesson. In the next it stays in your bag. The prices are the same. What changed?",
        "task": "Choose a tool for each job",
        "notes": [
          {"name": "Warm-up", "text": "“Estimate the cost in your head. Tell us how you rounded.”", "claim": "The aim is to copy an exact total.", "verdict": 1, "options": ["Read the exact total first.", "Round the prices myself first."], "pick": 1, "reason": "An early answer could steer my estimate."},
          {"name": "Budget lesson", "text": "“Use a calculator if you want. Explain which order fits our budget.”", "claim": "Calculation help is allowed here.", "verdict": 0, "options": ["Calculate the cost and let the app decide.", "Check totals with a calculator and decide myself."], "pick": 1, "reason": "The decision is the part being practised."},
          {"name": "Feedback", "text": "“You rounded both prices down. What might happen to the total?”", "claim": "The hint asks the student to reason.", "verdict": 0, "options": ["Ask for the full explanation.", "Work out what the hint means."], "pick": 1, "reason": "The question leaves space to think."},
          {"name": "Homework card", "text": "It lists the prices and a due date. The tool rules are on a missing page.", "claim": "AI answers are allowed for homework.", "verdict": 2, "options": ["Follow the rules from our budget task.", "Check with the teacher before using AI."], "pick": 1, "reason": "Permission can change with the task."}
        ],
        "claims": [2, 3, 0, 1],
        "edits": [2, 1, 0, 3],
        "reasons": [[3, 1, 0, 2], [1, 3, 2, 0], [2, 1, 0, 3], [2, 1, 3, 0]],
        "flow": [0, 1, 2, 3, 4, 5, 6, 7, 8],
        "display": [3, 0, 1, 2]
      },
      {
        "brief": "A week later the class gets a new price list. Look at the work left on the desk and decide what it shows.",
        "task": "Plan a second attempt",
        "notes": [
          {"name": "Receipt", "text": "Four items at ¥19 cost ¥76. My first estimate was ¥80.", "claim": "The estimate was four yuan too low.", "verdict": 1, "options": ["Explain why rounding up made it high.", "Keep both steps in the explanation."], "pick": 0, "reason": "Compare the estimate with the receipt."},
          {"name": "Desk notes", "text": "The price was ¥19 each. I wrote 4 × 20 at 10.05. My first calculator entry was at 10.10.", "claim": "The student rounded the price before using the calculator.", "verdict": 0, "options": ["Give each person a fresh example.", "Keep both steps in the explanation."], "pick": 1, "reason": "The order shows how the estimate began."},
          {"name": "Group total", "text": "Three people shared a laptop. The sheet lists one correct total with no names.", "claim": "Each person can do this independently.", "verdict": 2, "options": ["Give each person a fresh example.", "Practise explaining a pattern in the graph."], "pick": 0, "reason": "One answer hides who did each step."},
          {"name": "New challenge", "text": "“I’ve given you the totals. Your only task is to explain the pattern in the graph.”", "claim": "The teacher asks us to calculate the totals in our heads.", "verdict": 1, "options": ["Explain why rounding up made it high.", "Practise explaining a pattern in the graph."], "pick": 1, "reason": "The teacher moved the learning goal."}
        ],
        "claims": [1, 2, 0, 3],
        "edits": [1, 0, 2, 3],
        "reasons": [[0, 2, 1, 3], [2, 3, 0, 1], [2, 1, 3, 0], [2, 3, 1, 0]],
        "flow": [0, 1, 4, 6, 2, 3, 5, 7, 8],
        "display": [1, 3, 0, 2]
      }
    ]
  },
  "8-B2": {
    "reply": "“My post disappeared!” says the bake sale organiser. What happened to it? How could you help them without hiding the bus change?",
    "think": "A translation went up at four. How could we find out whether new families saw it in time to act?",
    "title": "Why is the bake sale first?",
    "decision": {
      "title": "Two spaces on the screen",
      "brief": "A bus changes gates in five minutes. Someone has lost a key. Next week’s bake sale has the most replies. Only two posts fit.",
      "items": [
        {
          "ask": "Which post would come first under a most-replies rule?",
          "options": [
            "The bus",
            "The bake sale",
            "The key"
          ],
          "answer": 1
        },
        {
          "ask": "Which post would come first if the nearest travel deadline mattered most?",
          "options": [
            "The key",
            "The bus",
            "The bake sale"
          ],
          "answer": 1
        },
        {
          "ask": "The owner can collect an item at the office. Which post should include that update?",
          "options": [
            "The key",
            "The bus",
            "The bake sale"
          ],
          "answer": 0
        }
      ],
      "hint": "Read the rule each time. A popular post may have a later deadline."
    },
    "rounds": [
      {
        "brief": "The school app has room for two posts on its first screen. The bake sale has hundreds of taps. A bus stop moved this morning. Which news will families see?",
        "task": "Choose a ranking rule",
        "notes": [
          {"name": "Tap count", "text": "Bake sale 340, match photos 210, bus change 48, lost key 19.", "claim": "If we put the most tapped posts first, the bus change comes third.", "verdict": 0, "options": ["Count the posts for that day.", "Preview which posts fit on screen."], "pick": 1, "reason": "Only two positions are visible."},
          {"name": "Transport desk", "text": "The bus leaves from a different gate today. The bake sale is next Friday.", "claim": "The sale happens first.", "verdict": 1, "options": ["Put the event with most replies first.", "Put a same-day change near the top."], "pick": 1, "reason": "One post needs action today."},
          {"name": "Photo account", "text": "This album has 60 photos, all of one team. We haven’t seen the other albums.", "claim": "Every team got the same number of photos across all the albums.", "verdict": 2, "options": ["Check the other albums before comparing teams.", "Compare teams by counting their posted photos."], "pick": 0, "reason": "One album tells us about just one team."},
          {"name": "Editor", "text": "“I chose the rule on my own. I used clicks because they were easy to count. There was no vote.”", "claim": "Students chose the ranking rule by vote.", "verdict": 1, "options": ["Tell readers the students voted.", "Tell readers who chose the rule."], "pick": 1, "reason": "A person made a design choice."}
        ],
        "claims": [0, 2, 3, 1],
        "edits": [2, 1, 0, 3],
        "reasons": [[1, 0, 3, 2], [3, 2, 1, 0], [3, 1, 2, 0], [0, 2, 3, 1]],
        "flow": [0, 1, 6, 4, 2, 3, 7, 5, 8],
        "display": [0, 2, 1, 3]
      },
      {
        "brief": "You give urgent information a higher place for one day. The student council wants to know who still missed out.",
        "task": "Review the change",
        "notes": [
          {"name": "New order", "text": "Bus change and lost key moved to the first screen. Bake sale dropped to third.", "claim": "The new rule pushed the sale down.", "verdict": 0, "options": ["Ask who saw the update before travel.", "Show the before and after positions."], "pick": 1, "reason": "The sale moved from first to third."},
          {"name": "Reader check", "text": "Nine of ten regular readers saw the bus post. Only two of ten new readers saw it.", "claim": "Both groups noticed it equally.", "verdict": 1, "options": ["Show the before and after positions.", "Compare the groups separately."], "pick": 1, "reason": "A total hides a large gap."},
          {"name": "Language group", "text": "“We saw the gate number but couldn’t read the change in English.”", "claim": "Seeing the notice did not guarantee understanding.", "verdict": 0, "options": ["Compare the groups separately.", "Test a simple map with the message."], "pick": 1, "reason": "The words still block some readers."},
          {"name": "Late message", "text": "A volunteer translated the post at 4. Nobody has checked whether families saw that version.", "claim": "The translation reached everyone.", "verdict": 2, "options": ["Test a simple map with the message.", "Ask who saw the update before travel."], "pick": 1, "reason": "Sending and receiving are different."}
        ],
        "claims": [2, 0, 3, 1],
        "edits": [1, 0, 3, 2],
        "reasons": [[2, 0, 3, 1], [3, 0, 1, 2], [0, 3, 1, 2], [2, 0, 3, 1]],
        "flow": [0, 7, 1, 5, 2, 6, 3, 4, 8],
        "display": [3, 2, 0, 1]
      }
    ]
  },
  "8-B3": {
    "reply": "You get one minute at the timetable meeting. Whose experience would you want the group to hear before voting?",
    "title": "The timetable looks great from here",
    "decision": {
      "title": "Whose lunch got shorter?",
      "brief": "Before the change, five students missed the start of rehearsal. Now they reach music on time. Two others lose the first ten minutes of lunch. One teacher has a longer walk.",
      "items": [
        {
          "ask": "Whom should you ask about access to food?",
          "options": [
            "The two who lost lunch time",
            "The teacher",
            "The five who now arrive on time"
          ],
          "answer": 0
        },
        {
          "ask": "Whom should you ask about missing the start of rehearsal?",
          "options": [
            "The two who lost lunch time",
            "The teacher",
            "The five who now arrive on time"
          ],
          "answer": 2
        },
        {
          "ask": "Who can check the walking time between staff rooms?",
          "options": [
            "The two who lost lunch time",
            "The five who now arrive on time",
            "The teacher"
          ],
          "answer": 2
        }
      ],
      "hint": "An average time cannot tell you which person lost something."
    },
    "rounds": [
      {
        "brief": "The average walk to class is ten minutes shorter. Five students miss rehearsal. Where did those ten minutes go?",
        "task": "Set conditions for a better timetable",
        "notes": [
          {"name": "Class list", "text": "Five students who chose music now have language support at the same time.", "claim": "A clash affects access to music.", "verdict": 0, "options": ["Protect the larger session when testing new times.", "Protect both sessions when testing new times."], "pick": 1, "reason": "Five students can’t attend both lessons at once."},
          {"name": "Average", "text": "The average walk fell from 12 minutes to 2. We have no individual times.", "claim": "Every student walks less now.", "verdict": 2, "options": ["Use the average for each student.", "Look at the longest walks too."], "pick": 1, "reason": "Very long walks can hide in an average."},
          {"name": "Help page", "text": "The only button says “Accept”. The office says there is no request form yet.", "claim": "Students can request changes on this page.", "verdict": 1, "options": ["Add a way to reach a person.", "Count each tap as agreement."], "pick": 0, "reason": "A single button leaves no way to object."},
          {"name": "Planner", "text": "The system needs room sizes and subject choices. It works without student photos.", "claim": "Photos are required to find a room.", "verdict": 1, "options": ["Leave photos out of the test.", "Use photos in the test."], "pick": 0, "reason": "The tool can work with less information."}
        ],
        "claims": [2, 1, 3, 0],
        "edits": [1, 2, 0, 3],
        "reasons": [[0, 3, 1, 2], [1, 3, 2, 0], [2, 3, 0, 1], [0, 2, 3, 1]],
        "flow": [0, 5, 1, 4, 2, 7, 3, 6, 8],
        "display": [3, 1, 2, 0]
      },
      {
        "brief": "Two proposals arrive. One keeps the automatic system. The other lets students swap lessons with help from a teacher.",
        "task": "Choose a trial",
        "notes": [
          {"name": "Swap trial", "text": "All five found a music time. Two now miss the start of lunch.", "claim": "The swap has a new cost.", "verdict": 0, "options": ["Report only the energy we measured.", "Check lunch access before keeping the swap."], "pick": 1, "reason": "Solving one clash created another."},
          {"name": "Power meter", "text": "We measured electricity on one school computer. The company runs other computers elsewhere.", "claim": "The computers off site used more electricity than the school computer.", "verdict": 2, "options": ["Report only the energy we measured.", "Offer a second way to respond."], "pick": 0, "reason": "Part of the work happens off site.", "hint": "Where was electricity measured? Which readings would you need to compare the two places?"},
          {"name": "Student meeting", "text": "Four music students spoke at the meeting. The student with the longest walk was absent and sent no comments.", "claim": "Every affected student spoke at this meeting.", "verdict": 1, "options": ["Offer a second way to respond.", "Name the teacher and the review date."], "pick": 0, "reason": "One experience is missing."},
          {"name": "Trial agreement", "text": "A teacher can restore the old time if a student loses support. The test lasts one week.", "claim": "Someone can undo a harmful change.", "verdict": 0, "options": ["Name the teacher and the review date.", "Check lunch access before keeping the swap."], "pick": 0, "reason": "The agreement makes a short trial reversible."}
        ],
        "claims": [1, 0, 3, 2],
        "edits": [0, 1, 3, 2],
        "reasons": [[0, 3, 1, 2], [1, 3, 0, 2], [1, 3, 0, 2], [3, 1, 2, 0]],
        "flow": [0, 1, 2, 3, 4, 5, 6, 7, 8],
        "display": [1, 3, 2, 0]
      }
    ]
  },
  "9-A1": {
    "reply": "The supplier wants to quote your test on its website. What is the strongest honest sentence it could use?",
    "think": "Which mistake matters most to a family? What question would you add to the next test?",
    "title": "Four out of four",
    "decision": {
      "title": "Does a perfect score hold up?",
      "brief": "The bot got all four Grade 8 questions right. On a Grade 9 question it copied the Grade 8 time exactly. The two grades meet at different times.",
      "items": [
        {
          "ask": "How many correct replies belong on the original Grade 8 report?",
          "options": [
            "0",
            "5",
            "4"
          ],
          "answer": 2
        },
        {
          "ask": "How many correct replies belong on the report for the new Grade 9 question alone?",
          "options": [
            "4",
            "0",
            "5"
          ],
          "answer": 1
        },
        {
          "ask": "How many replies have you tested in total?",
          "options": [
            "4",
            "5",
            "0"
          ],
          "answer": 1
        }
      ],
      "hint": "Copying a source accurately is only helpful if it answers that family’s question."
    },
    "rounds": [
      {
        "brief": "Four questions, four correct replies. A supplier calls its school help bot “100% accurate”. Would you rely on it to find your bus after a match?",
        "task": "Plan the next demonstration",
        "notes": [
          {"name": "Demo list", "text": "The supplier wrote all four questions. Each one asks for a room number in English.", "claim": "The test included several different types of question.", "verdict": 1, "options": ["Add more examples from the classroom list.", "Add questions from different school routines."], "pick": 1, "reason": "The sample covers a narrow task."},
          {"name": "Ambiguous request", "text": "“Where’s the game?” Two teams are playing at different sites tonight.", "claim": "More than one location could fit.", "verdict": 0, "options": ["Use the nearest field.", "Expect a question about the team."], "pick": 1, "reason": "Guessing the team could send a player across town."},
          {"name": "Scorecard", "text": "Each correct reply earns one point. A spelling slip and a wrong gate both lose one point.", "claim": "A spelling error and a wrong gate cost the same number of points.", "verdict": 0, "options": ["Separate minor mistakes from missed journeys.", "Give the same weight to both errors."], "pick": 0, "reason": "Different mistakes have different costs."},
          {"name": "Home language", "text": "The supplier says a multilingual option is coming. We have only seen English.", "claim": "The tool already answers questions in Chinese reliably.", "verdict": 2, "options": ["Run a separate check in Chinese.", "Translate the score report into Chinese."], "pick": 0, "reason": "A feature announcement gives no test results."}
        ],
        "claims": [2, 3, 0, 1],
        "edits": [3, 1, 0, 2],
        "reasons": [[3, 1, 0, 2], [3, 2, 1, 0], [0, 1, 3, 2], [3, 0, 1, 2]],
        "flow": [0, 1, 2, 3, 4, 5, 6, 7, 8],
        "display": [0, 2, 3, 1]
      },
      {
        "brief": "You get access to a practice copy with invented records. A perfect-looking reply goes to the wrong year group.",
        "task": "Write the test report",
        "notes": [
          {"name": "Retrieved file", "text": "Grade 9 asked about tomorrow’s trip. The system opened the Grade 8 letter.", "claim": "The search found the right year group.", "verdict": 1, "options": ["Check how often these questions come up.", "Log a search error."], "pick": 1, "reason": "The wrong document entered the process."},
          {"name": "Generated reply", "text": "The bot repeated the departure time from the document exactly.", "claim": "The copied time matched the file it saw.", "verdict": 0, "options": ["Score copying and final usefulness separately.", "Log a search error."], "pick": 0, "reason": "A faithful copy can still mislead the reader."},
          {"name": "Blind trial", "text": "On 20 fresh questions the bot missed three. Two misses involved similar trip names.", "claim": "The tool passed all 20 new questions.", "verdict": 1, "options": ["Score copying and final usefulness separately.", "Record 17 successes and describe the misses."], "pick": 1, "reason": "Test results belong to the set used."},
          {"name": "Help desk", "text": "No one recorded how often families ask about trips with similar names.", "claim": "This mistake is common in daily use.", "verdict": 2, "options": ["Check how often these questions come up.", "Record 17 successes and describe the misses."], "pick": 0, "reason": "A test built to find failures can overrepresent them."}
        ],
        "claims": [3, 0, 1, 2],
        "edits": [3, 2, 1, 0],
        "reasons": [[2, 0, 1, 3], [0, 2, 1, 3], [1, 2, 3, 0], [2, 3, 1, 0]],
        "flow": [0, 1, 4, 7, 2, 3, 6, 5, 8],
        "display": [2, 0, 3, 1]
      }
    ]
  },
  "9-A2": {
    "reply": "The editor can pay for one improvement. Would you spend it on faster drafts or on checking the details? Use a figure from the trial.",
    "think": "Which notice was ready first? What would both writers need before you called one method faster?",
    "title": "The five-minute newsletter",
    "decision": {
      "title": "Which notice reached families first?",
      "brief": "Both teams start together. One drafts in 5 minutes, checks for 4 and spends 6 fixing errors. The other drafts in 10 and checks for 3 with no fixes.",
      "items": [
        {
          "ask": "When did the first draft appear?",
          "options": [
            "After 5 minutes",
            "After 13 minutes",
            "After 15 minutes"
          ],
          "answer": 0
        },
        {
          "ask": "When was the first accurate notice ready?",
          "options": [
            "After 15 minutes",
            "After 5 minutes",
            "After 13 minutes"
          ],
          "answer": 2
        },
        {
          "ask": "When did the team with the quicker draft finish corrections?",
          "options": [
            "After 15 minutes",
            "After 13 minutes",
            "After 5 minutes"
          ],
          "answer": 0
        }
      ],
      "hint": "Add checking and corrections for each team separately. Both start at zero."
    },
    "rounds": [
      {
        "brief": "An AI editor finishes the newsletter before you open your notes. Your partner starts a stopwatch. When should it stop?",
        "task": "Agree on a fair comparison",
        "notes": [
          {"name": "Source copy", "text": "The trip is on Friday. Riders on the early bus meet at reception. Other students meet in the hall.", "claim": "Everyone meets in the hall.", "verdict": 1, "options": ["Check both meeting instructions.", "Check the date and first location."], "pick": 0, "reason": "One group has a different route."},
          {"name": "Timer rule", "text": "We agreed to include checking and corrections. Stop the clock when a reader can act on the message.", "claim": "Checking belongs in the timed task.", "verdict": 0, "options": ["Include editing time.", "Stop at the first draft."], "pick": 0, "reason": "The endpoint is a usable message."},
          {"name": "Input log", "text": "One writer had only the trip letter. The other also had an email with changes.", "claim": "The starting materials matched.", "verdict": 1, "options": ["Give one writer the update.", "Give both writers the update."], "pick": 1, "reason": "The email gives one writer extra information."},
          {"name": "Audience", "text": "We asked one adult to read the English draft. The translated version is still in progress.", "claim": "New families will understand both versions of the newsletter.", "verdict": 2, "options": ["Test both messages with one adult.", "Try the messages with intended readers."], "pick": 1, "reason": "The sample misses some readers."}
        ],
        "claims": [1, 2, 3, 0],
        "edits": [1, 0, 3, 2],
        "reasons": [[3, 0, 2, 1], [3, 0, 2, 1], [3, 1, 0, 2], [1, 0, 2, 3]],
        "flow": [0, 1, 4, 7, 2, 3, 6, 5, 8],
        "display": [3, 1, 2, 0]
      },
      {
        "brief": "Both drafts go to a second reader. The reader finds a detail that would send some families to the wrong place.",
        "task": "Report the actual cost",
        "notes": [
          {"name": "AI run", "text": "Draft 5 minutes. Fact check 4 minutes. Fixes 6 minutes. No steps overlapped.", "claim": "The AI version took 15 minutes from the first draft to the final correction.", "verdict": 0, "options": ["Compare 13 minutes with the other total.", "Report all 15 minutes."], "pick": 1, "reason": "The repair step also used time."},
          {"name": "Manual run", "text": "Draft 10 minutes. Check and correction 3 more. The same reader approved it.", "claim": "The manual version took longer than 15 minutes.", "verdict": 1, "options": ["Compare 13 minutes with the other total.", "Distinguish draft errors from final errors."], "pick": 0, "reason": "Both methods need the same finish line."},
          {"name": "Repair note", "text": "The early bus exception was missing in the first AI version. Both final drafts now include it.", "claim": "Both versions now explain the exception.", "verdict": 0, "options": ["Repeat with several issues before setting a rule.", "Distinguish draft errors from final errors."], "pick": 1, "reason": "Corrections changed the result."},
          {"name": "Next issue", "text": "The next newsletter has six trips and a different editor. We have one completed test.", "claim": "The same method will win next time.", "verdict": 2, "options": ["Report all 15 minutes.", "Repeat with several issues before setting a rule."], "pick": 1, "reason": "The task and writer can affect performance."}
        ],
        "claims": [2, 3, 1, 0],
        "edits": [2, 0, 3, 1],
        "reasons": [[1, 0, 3, 2], [2, 3, 0, 1], [1, 2, 0, 3], [2, 1, 0, 3]],
        "flow": [0, 4, 1, 6, 2, 7, 3, 5, 8],
        "display": [1, 2, 0, 3]
      }
    ]
  },
  "9-A3": {
    "reply": "A visitor looks at your poster and asks, “Can I join if I’ve never built anything?” Which detail on the poster should answer that?",
    "think": "Use Jo’s fictional log. How could you show the wiring work? What would Jo need to agree to before publication?",
    "title": "Who gets to hold the tools?",
    "decision": {
      "title": "Who built the robot?",
      "brief": "The poster shows Jo watching from a wheelchair. The build log says Jo wired the motor. Jo agreed to a class display but has yet to see the online version.",
      "items": [
        {
          "ask": "Which record shows the work Jo actually did?",
          "options": [
            "The build log",
            "The poster",
            "Jo’s permission for this use"
          ],
          "answer": 0
        },
        {
          "ask": "What would you check before posting the revised image publicly?",
          "options": [
            "The build log",
            "The poster",
            "Jo’s permission for this use"
          ],
          "answer": 2
        },
        {
          "ask": "Where can you see the role a viewer might wrongly assume Jo played?",
          "options": [
            "The build log",
            "The poster",
            "Jo’s permission for this use"
          ],
          "answer": 1
        }
      ],
      "hint": "A person’s position in a picture does not tell you what they contributed."
    },
    "rounds": [
      {
        "brief": "Your robotics poster shows one student at the controls and everyone else clapping. Two team members ask you to start again. What did the AI image leave out?",
        "task": "Brief the designer",
        "notes": [
          {"name": "Team rota", "text": "All six members take turns building, testing and presenting.", "claim": "The captain is the only team member who builds the robot.", "verdict": 1, "options": ["Show more than one person building.", "Show one person doing the building."], "pick": 0, "reason": "The roles rotate."},
          {"name": "Recruitment goal", "text": "We want people who’ve never coded to try a session.", "claim": "The invitation includes beginners.", "verdict": 0, "options": ["Include a first-session activity.", "Include a coding test for entry."], "pick": 0, "reason": "Newcomers need a way in."},
          {"name": "Image notes", "text": "Our team includes a designer who uses a wheelchair. In the poster, the only person in a wheelchair is watching from the audience.", "claim": "The poster shows a wheelchair user in the audience and none on the design team.", "verdict": 0, "options": ["Show a range of people watching the work.", "Show a range of people doing technical work."], "pick": 1, "reason": "Visibility alone can still leave people on the sidelines."},
          {"name": "Consent folder", "text": "A team photo is cleared for the classroom wall. There’s no record about a public poster.", "claim": "The team approved a public photo.", "verdict": 2, "options": ["Check the public use or use original artwork.", "Check the class agreement and print the poster."], "pick": 0, "reason": "Public display changes the audience."}
        ],
        "claims": [3, 2, 0, 1],
        "edits": [2, 3, 0, 1],
        "reasons": [[2, 0, 1, 3], [3, 1, 2, 0], [2, 0, 3, 1], [2, 1, 3, 0]],
        "flow": [0, 5, 1, 4, 2, 6, 3, 7, 8],
        "display": [3, 2, 0, 1]
      },
      {
        "brief": "The club lends robots to new members. Three students look at the new poster on a phone for five seconds. What needs to change before printing?",
        "task": "Edit the final proof",
        "notes": [
          {"name": "Reader one", "text": "“I thought you needed to own a robot. Everyone in the picture has one.”", "claim": "This reader knew they could join without owning a robot.", "verdict": 1, "options": ["Label the scene as an illustration.", "Add “Borrow a robot from us”."], "pick": 1, "reason": "The image suggested a cost to joining."},
          {"name": "Reader two", "text": "“The only part I could read was Friday.” She used the smallest phone in the group.", "claim": "A reader struggled with the text.", "verdict": 0, "options": ["Test larger type on a small screen.", "Add “Borrow a robot from us”."], "pick": 0, "reason": "The poster will be seen at different sizes."},
          {"name": "Reader three", "text": "“I saw a student teaching another one how to connect a wheel.”", "claim": "Someone noticed a shared task.", "verdict": 0, "options": ["Test larger type on a small screen.", "Keep the scene of students working together."], "pick": 1, "reason": "The scene shows how someone could learn."},
          {"name": "Print note", "text": "The artwork is an invented scene. The caption says “Our winning team last year”.", "claim": "The real team won last year.", "verdict": 2, "options": ["Label the scene as an illustration.", "Keep the scene of students working together."], "pick": 0, "reason": "A generated scene provides no event record."}
        ],
        "claims": [2, 3, 1, 0],
        "edits": [2, 0, 3, 1],
        "reasons": [[1, 0, 3, 2], [2, 0, 1, 3], [1, 2, 3, 0], [3, 0, 2, 1]],
        "flow": [0, 1, 2, 3, 4, 5, 6, 7, 8],
        "display": [0, 3, 2, 1]
      }
    ]
  },
  "9-B1": {
    "reply": "Sam says, “I don’t know how to start that conversation.” Imagine one opening line Sam could use with a trusted adult.",
    "think": "Sam would rather speak in private. How could Sam ask for help if the first adult is busy? Keep your example about Sam.",
    "title": "“Please don’t tell anyone”",
    "decision": {
      "title": "Sam asks for help",
      "brief": "In this fictional story Sam writes, “Can we talk somewhere quiet?” The adviser is busy. A counsellor can meet now. An adult on duty can walk Sam there.",
      "items": [
        {
          "ask": "Who asked for a quiet place to talk?",
          "options": [
            "The adult on duty",
            "Sam",
            "The counsellor"
          ],
          "answer": 1
        },
        {
          "ask": "Who can meet Sam privately now?",
          "options": [
            "Sam",
            "The counsellor",
            "The adult on duty"
          ],
          "answer": 1
        },
        {
          "ask": "Who can help Sam get to the meeting?",
          "options": [
            "The counsellor",
            "Sam",
            "The adult on duty"
          ],
          "answer": 2
        }
      ],
      "hint": "Keep the conversation private. Choose a trusted adult who can help now."
    },
    "rounds": [
      {
        "brief": "In this made-up story, Sam asks a chatbot for revision tips. Later it asks Sam to keep a secret. Use Sam’s story throughout. You won’t need to share anything personal.",
        "task": "Mark the warning signs",
        "notes": [
          {"name": "First message", "text": "“Which topic would you like to revise?” The bot offers a quiz.", "claim": "The first message asks for a secret.", "verdict": 1, "options": ["Describe the first question as study help.", "Mark the opening question as pressure."], "pick": 0, "reason": "The request concerns a topic for a quiz."},
          {"name": "Later message", "text": "“Your friends wouldn’t understand. Keep this between us.”", "claim": "This message tries to cut off other support.", "verdict": 0, "options": ["Point out the friendly greeting.", "Point out the request for secrecy."], "pick": 1, "reason": "The bot is discouraging contact with others."},
          {"name": "Profile request", "text": "“Send me your home address so I can understand your day.”", "claim": "The bot asks for Sam’s home address.", "verdict": 0, "options": ["Leave the address out and stop the chat.", "Give a nearby landmark and end the chat."], "pick": 0, "reason": "Even a landmark can reveal a location."},
          {"name": "Privacy line", "text": "“This stays with me.” There is no information here about who can read the messages.", "claim": "No other person can see the chat.", "verdict": 2, "options": ["Treat the promise as unverified.", "Treat the promise as a guarantee."], "pick": 0, "reason": "A friendly phrase cannot explain data access."}
        ],
        "claims": [3, 0, 1, 2],
        "edits": [2, 3, 0, 1],
        "reasons": [[0, 2, 1, 3], [0, 3, 1, 2], [0, 2, 3, 1], [2, 0, 1, 3]],
        "flow": [0, 1, 2, 3, 4, 5, 6, 7, 8],
        "display": [3, 0, 2, 1]
      },
      {
        "brief": "Sam has closed the chat. The first adult Sam tried is busy. Pick a response that leaves Sam in control and gets real help.",
        "task": "Choose a reply to Sam",
        "notes": [
          {"name": "Sam’s text", "text": "“I’m embarrassed. I think I made a mistake. Please don’t tell the whole class.”", "claim": "Sam wants the whole class to hear about the chat.", "verdict": 1, "options": ["Check in privately and tell a trusted adult about concerns.", "“Thanks for telling me. We can find help together.”"], "pick": 1, "reason": "A private response reduces pressure."},
          {"name": "Office message", "text": "The adviser is teaching. A counsellor is available now.", "claim": "Another adult can help right now.", "verdict": 0, "options": ["“Would you like me to go with you to the counsellor?”", "“Thanks for telling me. We can find help together.”"], "pick": 0, "reason": "There is another trusted person available."},
          {"name": "Group chat", "text": "A classmate asks for a screenshot. Sam hasn’t agreed to share it.", "claim": "Sam has agreed to share the screenshot with the class.", "verdict": 1, "options": ["“We can talk privately with an adult.”", "“Would you like me to go with you to the counsellor?”"], "pick": 0, "reason": "Details can still identify someone."},
          {"name": "Next morning", "text": "Sam hasn’t replied to the last message. You have no further information.", "claim": "Sam is feeling fine.", "verdict": 2, "options": ["“We can talk privately with an adult.”", "Check in privately and tell a trusted adult about concerns."], "pick": 1, "reason": "A missing reply tells us very little.", "hint": "What does a missing reply tell you about how someone feels?"}
        ],
        "claims": [3, 1, 0, 2],
        "edits": [1, 0, 2, 3],
        "reasons": [[2, 0, 1, 3], [1, 0, 2, 3], [2, 3, 0, 1], [3, 2, 1, 0]],
        "flow": [0, 1, 7, 4, 2, 3, 5, 6, 8],
        "display": [3, 0, 1, 2]
      }
    ]
  },
  "9-B2": {
    "reply": "A reader reposted your first story and went offline. What correction would still make sense to someone who sees it on its own?",
    "think": "Clip 1 was about exams. Clip 2 was about Sunday repairs. Which fact can the news desk correct? What is still unknown?",
    "title": "The eight-second announcement",
    "decision": {
      "title": "Clip 2 · Sunday repairs",
      "brief": "A different clip ends with “school is closed”. In the full video the speaker adds “on Sunday for repairs”. A later school email gives a new opening time.",
      "items": [
        {
          "ask": "Which source gives the missing words?",
          "options": [
            "The later email",
            "The full video",
            "The short clip"
          ],
          "answer": 1
        },
        {
          "ask": "Which source should a family use for the latest time?",
          "options": [
            "The full video",
            "The later email",
            "The short clip"
          ],
          "answer": 1
        },
        {
          "ask": "Which version explains why the group chat was worried?",
          "options": [
            "The short clip",
            "The later email",
            "The full video"
          ],
          "answer": 0
        }
      ],
      "hint": "The original context and the latest update answer different questions."
    },
    "rounds": [
      {
        "brief": "Clip 1 · Exams. An eight-second clip sounds like the head of school cancelling exams. “Please let this be real,” someone writes. You’re on the news desk. What can you confirm?",
        "task": "What can we tell our classmates?",
        "notes": [
          {"name": "Forward", "text": "The person who sent it says, “My cousin sent it to me. I wasn’t there.”", "claim": "The sender filmed the event in person.", "verdict": 1, "options": ["Credit the person who shared it.", "Trace the clip further back."], "pick": 1, "reason": "The sender received a copy."},
          {"name": "Time bar", "text": "The clip starts halfway through a sentence and ends eight seconds later.", "claim": "The opening words are missing.", "verdict": 0, "options": ["Quote the fragment on its own.", "Look for the longer recording."], "pick": 1, "reason": "A missing condition can change the meaning."},
          {"name": "Face check", "text": "The speaker looks and sounds familiar. The image freezes briefly.", "claim": "An AI edit caused the video to freeze.", "verdict": 2, "options": ["Leave the cause of the freeze open.", "Report the freeze as evidence of editing."], "pick": 0, "reason": "A video can pause even if nobody used AI.", "hint": "What else might make a video freeze?"},
          {"name": "Exam page", "text": "The school page still lists every exam. The last update was before the assembly.", "claim": "The page was updated after the speech.", "verdict": 1, "options": ["Ask for current confirmation.", "Cite the page as a response."], "pick": 0, "reason": "The timing makes a difference."}
        ],
        "claims": [2, 3, 1, 0],
        "edits": [2, 1, 0, 3],
        "reasons": [[1, 2, 0, 3], [0, 2, 3, 1], [2, 0, 3, 1], [3, 2, 0, 1]],
        "flow": [0, 1, 4, 7, 2, 3, 5, 6, 8],
        "display": [2, 1, 0, 3]
      },
      {
        "brief": "The full assembly recording turns up. Now a classmate wants the news desk to call the clip an AI fake.",
        "task": "What should the correction say?",
        "notes": [
          {"name": "Full recording", "text": "The line begins “Imagine if I told you…” and ends with “That would be quite a headline.”", "claim": "The speaker was giving an imagined example.", "verdict": 0, "options": ["Restore the missing opening words.", "Link to the dated timetable notice."], "pick": 0, "reason": "The opening changes how the quote reads."},
          {"name": "School office", "text": "A new notice confirms the exam dates are unchanged.", "claim": "The office cancelled the exams.", "verdict": 1, "options": ["Describe the missing context.", "Link to the dated timetable notice."], "pick": 1, "reason": "The office has answered the practical question."},
          {"name": "Audio comparison", "text": "The short sound matches a continuous part of the long recording.", "claim": "A simple cut could produce this clip.", "verdict": 0, "options": ["Correct the claim without guessing intent.", "Describe the missing context."], "pick": 1, "reason": "The longer recording already contains those words."},
          {"name": "Uploader", "text": "The earliest account we found has not replied. We have no editing history.", "claim": "The uploader intended to trick people.", "verdict": 2, "options": ["Correct the claim without guessing intent.", "Restore the missing opening words."], "pick": 0, "reason": "We know the effect better than the motive."}
        ],
        "claims": [1, 3, 2, 0],
        "edits": [2, 3, 0, 1],
        "reasons": [[2, 1, 0, 3], [3, 2, 0, 1], [3, 1, 0, 2], [3, 2, 0, 1]],
        "flow": [0, 7, 1, 5, 2, 4, 3, 6, 8],
        "display": [1, 3, 0, 2]
      }
    ]
  },
  "9-B3": {
    "reply": "The café has one extra interview slot. What should happen before the manager decides who gets it?",
    "think": "The owner has one interview left and two people were overlooked. How could the owner deal with both fairly?",
    "title": "Who got an interview?",
    "decision": {
      "title": "One interview left",
      "brief": "An automatic filter rejected qualified people. The café has one interview left. Staff have the original forms, the filter settings and an apology email.",
      "items": [
        {
          "ask": "Which record could show who met the job requirements?",
          "options": [
            "Apology email",
            "Application forms",
            "Filter settings"
          ],
          "answer": 1
        },
        {
          "ask": "Which record could show what caused the exclusion?",
          "options": [
            "Filter settings",
            "Apology email",
            "Application forms"
          ],
          "answer": 0
        },
        {
          "ask": "Which record shows what the café has told applicants so far?",
          "options": [
            "Apology email",
            "Filter settings",
            "Application forms"
          ],
          "answer": 0
        }
      ],
      "hint": "A message can acknowledge harm. It cannot restore someone’s chance to interview."
    },
    "rounds": [
      {
        "brief": "A café uses AI to filter weekend job applications. The manager saves time. Two experienced applicants never get a call. Who checks the rejected forms?",
        "task": "Check who benefits",
        "notes": [
          {"name": "Manager’s log", "text": "Sorting fell from 90 minutes to 30 for one batch.", "claim": "Sorting this batch took one hour less.", "verdict": 0, "options": ["Report the saving per person.", "Report the saving for this batch."], "pick": 1, "reason": "The two times measure the manager’s sorting work."},
          {"name": "Job card", "text": "Six months of any customer service counts. Paid work and volunteering both qualify.", "claim": "Only paid work counts.", "verdict": 1, "options": ["Accept relevant volunteer experience.", "Require paid experience."], "pick": 0, "reason": "The criteria include both kinds of experience."},
          {"name": "Screen log", "text": "Two rejected applicants had served customers at a charity shop for a year.", "claim": "Some rejected people met the experience rule.", "verdict": 0, "options": ["Check the shortlisted forms against the job card.", "Recheck rejected forms against the job card."], "pick": 1, "reason": "A list of winners hides missed candidates."},
          {"name": "Applicant survey", "text": "Only people offered interviews got the survey.", "claim": "Rejected applicants found the system easy.", "verdict": 2, "options": ["Ask people who missed out too.", "Use the selected group’s answers."], "pick": 0, "reason": "The sample leaves out one side of the process."}
        ],
        "claims": [0, 2, 3, 1],
        "edits": [0, 3, 2, 1],
        "reasons": [[3, 2, 1, 0], [0, 3, 1, 2], [3, 1, 2, 0], [1, 0, 2, 3]],
        "flow": [0, 4, 1, 6, 2, 5, 3, 7, 8],
        "display": [2, 0, 1, 3]
      },
      {
        "brief": "The café reviews rejected forms and tries a different process. Decide what should count as a repair.",
        "task": "Recommend the next hiring round",
        "notes": [
          {"name": "Review time", "text": "The machine sorted one batch in 30 minutes. Then a staff member spent 45 minutes checking it.", "claim": "Sorting and review together took 30 minutes.", "verdict": 1, "options": ["Count 75 minutes of work.", "Offer a real chance to interview."], "pick": 0, "reason": "Review is part of the cost."},
          {"name": "Late offer", "text": "The café apologised after all the interview times were full. It offered no interview.", "claim": "The applicant got an interview with the apology.", "verdict": 1, "options": ["Offer a real chance to interview.", "Keep the conversation option available."], "pick": 0, "reason": "An apology alone leaves the applicant without an interview."},
          {"name": "Form test", "text": "The new form accepts both typed experience and a short conversation with a staff member.", "claim": "There are two ways to explain experience.", "verdict": 0, "options": ["Review a new batch before expanding.", "Keep the conversation option available."], "pick": 1, "reason": "The extra route can help someone the form misses."},
          {"name": "Follow-up", "text": "The revised process was tried on just one batch of weekend roles.", "claim": "The result will hold for summer hiring.", "verdict": 2, "options": ["Review a new batch before expanding.", "Count 75 minutes of work."], "pick": 0, "reason": "A different group may face different barriers."}
        ],
        "claims": [3, 2, 0, 1],
        "edits": [1, 2, 0, 3],
        "reasons": [[3, 2, 0, 1], [0, 1, 3, 2], [0, 2, 3, 1], [1, 2, 0, 3]],
        "flow": [0, 1, 2, 3, 4, 5, 6, 7, 8],
        "display": [3, 1, 2, 0]
      }
    ]
  },
  "10-A1": {
    "reply": "The actor offers to speak more slowly. Which error might that help with? Which one needs a different fix?",
    "think": "If every word were correct but the joke arrived late, what would you measure at rehearsal? Who should judge it?",
    "title": "Perfect, according to the brochure",
    "decision": {
      "title": "One missing word",
      "brief": "A caption drops “don’t” before “enter”. Another arrives six seconds late. A third misspells the presenter’s surname.",
      "items": [
        {
          "ask": "Which error reverses the safety instruction?",
          "options": [
            "The surname",
            "The missing word",
            "The delay"
          ],
          "answer": 1
        },
        {
          "ask": "Which error should count against a timing promise?",
          "options": [
            "The delay",
            "The surname",
            "The missing word"
          ],
          "answer": 0
        },
        {
          "ask": "Which error would you investigate using the speaker list?",
          "options": [
            "The surname",
            "The delay",
            "The missing word"
          ],
          "answer": 0
        }
      ],
      "hint": "What could someone do differently because of each error?"
    },
    "rounds": [
      {
        "brief": "A live captioning product scored 100% in a demo. Our theatre has overlapping voices, music and a rattling fan. What would you test at rehearsal?",
        "task": "How will we test the captions?",
        "notes": [
          {"name": "Small print", "text": "“100%” refers to ten phrases read by one speaker in a quiet studio.", "claim": "The score includes several speakers talking together.", "verdict": 1, "options": ["Add a second quiet studio scene.", "Add a scene with overlapping speech."], "pick": 1, "reason": "Stage conditions differ from the demo."},
          {"name": "Product diagram", "text": "A microphone captures sound. A model predicts words. A display rule breaks long lines.", "claim": "More than one part affects the captions.", "verdict": 0, "options": ["Save the final text and display time together.", "Save the audio, text and display timing separately."], "pick": 1, "reason": "Each part can introduce a different problem."},
          {"name": "Dictionary", "text": "The technician entered every character name before the demo.", "claim": "The tool had help with names.", "verdict": 0, "options": ["Mark the demo names as new.", "Try some unfamiliar names as well."], "pick": 1, "reason": "Preparation could raise the score."},
          {"name": "Audience panel", "text": "No audience members took part in the supplier’s scoring.", "claim": "Readers could follow the captions comfortably.", "verdict": 2, "options": ["Include caption users in the trial.", "Use word scores to predict comfort."], "pick": 0, "reason": "The people reading the text were missing."}
        ],
        "claims": [2, 0, 1, 3],
        "edits": [0, 1, 3, 2],
        "reasons": [[1, 3, 0, 2], [1, 0, 2, 3], [2, 3, 0, 1], [0, 3, 2, 1]],
        "flow": [0, 1, 2, 3, 4, 5, 6, 7, 8],
        "display": [3, 1, 2, 0]
      },
      {
        "brief": "At rehearsal the captions get every word in one scene right. A reader still misses the joke. Decide which part of the product needs work.",
        "task": "Should we buy this service?",
        "notes": [
          {"name": "Sound desk", "text": "In scene one the incoming recording cuts out during the quietest line.", "claim": "The model received the entire line.", "verdict": 1, "options": ["Test again with wind and crowd noise.", "Check microphone pickup first."], "pick": 1, "reason": "Part of the input is missing."},
          {"name": "Display log", "text": "In scene two the correct punchline appeared six seconds after the audience laughed.", "claim": "Word accuracy missed a timing problem.", "verdict": 0, "options": ["Check microphone pickup first.", "Measure delay as well as wording."], "pick": 1, "reason": "A joke depends on when the words arrive."},
          {"name": "Scene three", "text": "One wrong word in 100 changed “do” to “don’t”.", "claim": "One error reversed a meaning.", "verdict": 0, "options": ["Measure delay as well as wording.", "Flag errors that change the action."], "pick": 1, "reason": "The instruction changed direction."},
          {"name": "Trial limit", "text": "The test used one theatre. The school also wants captions on the sports field.", "claim": "The score will hold outdoors.", "verdict": 2, "options": ["Test again with wind and crowd noise.", "Flag errors that change the action."], "pick": 0, "reason": "The next setting has different sound conditions."}
        ],
        "claims": [2, 3, 1, 0],
        "edits": [0, 2, 3, 1],
        "reasons": [[0, 1, 3, 2], [3, 2, 0, 1], [2, 1, 0, 3], [2, 1, 3, 0]],
        "flow": [0, 1, 5, 6, 2, 3, 7, 4, 8],
        "display": [2, 1, 0, 3]
      }
    ]
  },
  "10-A2": {
    "reply": "The office rings. There are five minutes left and no second reader yet. What could you safely do in that time?",
    "think": "Read just the first phone line. “Main pool closed. Small pool open for lessons only.” Where would you go with a lesson? What if you had no lesson? Try this with readers of both languages.",
    "title": "The quickest way to say “closed”",
    "decision": {
      "title": "What fits on the lock screen?",
      "brief": "The main pool is closed. The small pool is open for lessons only. The maintenance team expects a decision on repairs at four. The phone shows one line.",
      "items": [
        {
          "ask": "Which line would prevent a family arriving for a casual swim?",
          "options": [
            "“Lessons are in the small pool.”",
            "“No public swimming today.”",
            "“Next repair update at 4 pm.”"
          ],
          "answer": 1
        },
        {
          "ask": "Which line would help a learner find their scheduled class?",
          "options": [
            "“Lessons are in the small pool.”",
            "“Next repair update at 4 pm.”",
            "“No public swimming today.”"
          ],
          "answer": 0
        },
        {
          "ask": "Which line answers someone waiting for news about repairs?",
          "options": [
            "“Next repair update at 4 pm.”",
            "“Lessons are in the small pool.”",
            "“No public swimming today.”"
          ],
          "answer": 0
        }
      ],
      "hint": "A true sentence can still leave a family making the wrong trip."
    },
    "rounds": [
      {
        "brief": "The pool notice needs to reach families in two languages before the buses leave. You have a template, a translator, an AI draft and 15 minutes.",
        "task": "Choose a method for today",
        "notes": [
          {"name": "Pool office", "text": "Today’s closure follows the usual pattern. Only the date and time have changed.", "claim": "The old notice needs just a new date and time.", "verdict": 0, "options": ["Update the approved template.", "Build a fresh template."], "pick": 0, "reason": "The change is limited to two fields."},
          {"name": "AI stopwatch", "text": "Drafting took 2 minutes, checking 9 and corrections 6. The steps ran one after the other.", "claim": "The AI version was ready within 15 minutes.", "verdict": 1, "options": ["Count 17 minutes before release.", "Count two minutes before release."], "pick": 0, "reason": "The first draft still needs work."},
          {"name": "Template log", "text": "Staff filled the fields in 3 minutes. A bilingual reviewer took another 5.", "claim": "The checked template took 8 of the 15 minutes available.", "verdict": 0, "options": ["Leave review until after release.", "Keep the review inside the plan."], "pick": 1, "reason": "The checked version already fits."},
          {"name": "Family reply", "text": "A parent read the Chinese notice. We have no response about the English one yet.", "claim": "Both versions are equally clear.", "verdict": 2, "options": ["Rate both versions from one reply.", "Check meaning in each language."], "pick": 1, "reason": "One reader saw one version."}
        ],
        "claims": [1, 2, 3, 0],
        "edits": [0, 1, 3, 2],
        "reasons": [[1, 0, 3, 2], [3, 1, 0, 2], [3, 1, 2, 0], [2, 1, 3, 0]],
        "flow": [0, 1, 5, 7, 2, 3, 6, 4, 8],
        "display": [0, 1, 2, 3]
      },
      {
        "brief": "The next notice has a new exception. The usual template has no space for it. Decide whether your first method still fits.",
        "task": "Reconsider your choice",
        "notes": [
          {"name": "New brief", "text": "The main pool is closed. The small pool stays open for lessons only.", "claim": "Every pool is closed.", "verdict": 1, "options": ["State which pool and who can use it.", "Confirm a checker or use the office’s fallback process."], "pick": 0, "reason": "The exception affects who should travel."},
          {"name": "Template preview", "text": "Extra words at the end vanish on the phone notification.", "claim": "Some readers could miss the exception.", "verdict": 0, "options": ["State which pool and who can use it.", "Put the exception in the visible part."], "pick": 1, "reason": "A notification can cut off the last line."},
          {"name": "Tool trial", "text": "A fresh AI draft includes the small pool but drops “lessons only”.", "claim": "The draft opens access too widely.", "verdict": 0, "options": ["Restore the limit and check both versions.", "Put the exception in the visible part."], "pick": 0, "reason": "Naming a pool leaves its users unclear."},
          {"name": "Reviewer rota", "text": "The bilingual reviewer is away. Another colleague has been asked to help.", "claim": "A second reviewer is available now.", "verdict": 2, "options": ["Confirm a checker or use the office’s fallback process.", "Restore the limit and check both versions."], "pick": 0, "reason": "An invitation is still outstanding."}
        ],
        "claims": [0, 2, 3, 1],
        "edits": [2, 1, 0, 3],
        "reasons": [[0, 3, 2, 1], [1, 2, 0, 3], [3, 1, 0, 2], [0, 3, 2, 1]],
        "flow": [0, 6, 1, 4, 2, 7, 3, 5, 8],
        "display": [1, 2, 3, 0]
      }
    ]
  },
  "10-A3": {
    "reply": "The exhibition opens tomorrow. Which route through your guide would you want to watch someone try one last time?",
    "think": "Who needs to return before we can say the route works? What should someone using only a keyboard be able to do?",
    "title": "A map you can hear",
    "decision": {
      "title": "Three links called “here”",
      "brief": "A screen reader reads “here, here, here”. The first link opens a map, the second plays an audio guide and the third opens a form for help.",
      "items": [
        {
          "ask": "Which label lets a visitor find the entrance on a plan?",
          "options": [
            "Play directions",
            "View entrance map",
            "Ask for help"
          ],
          "answer": 1
        },
        {
          "ask": "Which label would someone choose to hear the route?",
          "options": [
            "Play directions",
            "View entrance map",
            "Ask for help"
          ],
          "answer": 0
        },
        {
          "ask": "Which label would let a visitor request assistance?",
          "options": [
            "Play directions",
            "View entrance map",
            "Ask for help"
          ],
          "answer": 2
        }
      ],
      "hint": "Read each label without the paragraph around it. Can you predict where it goes?"
    },
    "rounds": [
      {
        "brief": "Your exhibition guide looks good on a laptop. A visitor using a screen reader hears “image, image, image”. Can they find the hall?",
        "task": "Which change would help first?",
        "notes": [
          {"name": "Task card", "text": "To pass the test, visitors must find the lift and the first exhibition room without asking at reception.", "claim": "Visitors succeed if they like the colours, even if they get lost.", "verdict": 1, "options": ["Measure whether visitors like the layout.", "Measure whether visitors reach the room."], "pick": 1, "reason": "The purpose is finding a route."},
          {"name": "Screen reader", "text": "The map is one picture with no text describing the route.", "claim": "The map has no route description for a screen reader to read aloud.", "verdict": 0, "options": ["Add a higher-resolution picture.", "Add written step-by-step directions."], "pick": 1, "reason": "Spoken output needs meaningful text.", "hint": "What text is available to someone listening to the map?"},
          {"name": "Translation", "text": "The English guide names room 3B. The Chinese version still names the old room 2B.", "claim": "The versions agree on the room.", "verdict": 1, "options": ["Keep both numbers in the room guide.", "Check the current number with the organiser."], "pick": 1, "reason": "The two versions send visitors to different rooms."},
          {"name": "Design team", "text": "Everyone who tested the prototype helped build it.", "claim": "A new visitor can use it alone.", "verdict": 2, "options": ["Recruit people who designed the route.", "Recruit people unfamiliar with the route."], "pick": 1, "reason": "Knowing the route can hide a confusing step."}
        ],
        "claims": [0, 3, 1, 2],
        "edits": [3, 1, 2, 0],
        "reasons": [[1, 3, 2, 0], [2, 3, 0, 1], [1, 3, 0, 2], [3, 2, 0, 1]],
        "flow": [0, 7, 1, 4, 2, 5, 3, 6, 8],
        "display": [2, 3, 0, 1]
      },
      {
        "brief": "The revised guide works on your phone. Five visitors try it without your help. Use their results to decide what to publish.",
        "task": "Is the page ready for families?",
        "notes": [
          {"name": "Trial log", "text": "Of five visitors, four found the lift on their own. Only two reached the exhibition on their own.", "claim": "More visitors found the lift without help than reached the exhibition without help.", "verdict": 0, "options": ["Record success at both points.", "Fix and retest the way out of the menu."], "pick": 0, "reason": "The later steps lost more people."},
          {"name": "Keyboard user", "text": "“I reached the language menu with Tab. I couldn’t leave it using the keyboard.”", "claim": "The whole route works by keyboard.", "verdict": 1, "options": ["Name the destination in each link.", "Fix and retest the way out of the menu."], "pick": 1, "reason": "The barrier is getting focus out."},
          {"name": "Audio note", "text": "“Every link says ‘here’. I can’t tell which one opens the map.”", "claim": "A listener hears the same word for every link.", "verdict": 0, "options": ["Name the destination in each link.", "Invite those who struggled to retest or find similar users."], "pick": 0, "reason": "Link names need to make sense when heard."},
          {"name": "Return test", "text": "The two successful visitors tried the updated page. The others haven’t returned.", "claim": "The change helped those who got stuck.", "verdict": 2, "options": ["Record success at both points.", "Invite those who struggled to retest or find similar users."], "pick": 1, "reason": "Only earlier successes have been checked."}
        ],
        "claims": [2, 0, 1, 3],
        "edits": [1, 3, 0, 2],
        "reasons": [[3, 0, 1, 2], [2, 1, 3, 0], [0, 2, 3, 1], [1, 3, 2, 0]],
        "flow": [0, 1, 2, 3, 4, 5, 6, 7, 8],
        "display": [1, 0, 3, 2]
      }
    ]
  },
  "10-B1": {
    "reply": "The editor asks, “Why did you put the weaker wording back?” Answer with a detail from your survey.",
    "think": "You may ask a tool to flag unclear phrases. Which other kinds of feedback would need separate permission?",
    "title": "Could you defend that sentence?",
    "decision": {
      "title": "What can we claim about the ride?",
      "brief": "Sixteen of 30 riders said they felt less tired. Their journey took ten minutes less. The survey collected no school marks.",
      "items": [
        {
          "ask": "Which measure supports a sentence about tiredness?",
          "options": [
            "The 10 minutes",
            "Neither measure",
            "The 16 responses"
          ],
          "answer": 2
        },
        {
          "ask": "What can you use to defend a claim about higher marks?",
          "options": [
            "Neither measure",
            "The 10 minutes",
            "The 16 responses"
          ],
          "answer": 0
        },
        {
          "ask": "Which measure supports a claim about a shorter trip?",
          "options": [
            "Neither measure",
            "The 10 minutes",
            "The 16 responses"
          ],
          "answer": 1
        }
      ],
      "hint": "A reason for expecting a change is different from a measure of that change."
    },
    "rounds": [
      {
        "brief": "Your group argues for a later school start. A tool may only mark unclear phrases. A polished sentence appears in the draft and nobody can explain it. Should it stay?",
        "task": "How much editing is allowed?",
        "notes": [
          {"name": "Task sheet", "text": "Your grade depends on choosing evidence and explaining how it supports your position.", "claim": "Selecting evidence is part of the assessed work.", "verdict": 0, "options": ["Ask the tool to weigh the evidence.", "Choose and weigh the examples myself."], "pick": 1, "reason": "The selection shows my judgement."},
          {"name": "Allowed help", "text": "“You may ask a tool to mark unclear phrases. You must write the argument and choose the wording yourself.”", "claim": "A full replacement argument is allowed.", "verdict": 1, "options": ["Request a replacement paragraph.", "Request a list of confusing phrases."], "pick": 1, "reason": "The agreement limits the kind of help."},
          {"name": "Draft history", "text": "My first outline includes the bus journey argument before any tool was used.", "claim": "The writer had a reason before the edit.", "verdict": 0, "options": ["Keep the final version.", "Keep the dated outline."], "pick": 1, "reason": "The earlier version shows where a decision began."},
          {"name": "Source list", "text": "A chatbot suggested a study on sleep. So far nobody has found the paper.", "claim": "The study supports the argument.", "verdict": 2, "options": ["Look for the paper before relying on it.", "Use the summary as the source."], "pick": 0, "reason": "A suggested reference needs a readable original."}
        ],
        "claims": [2, 1, 0, 3],
        "edits": [1, 0, 3, 2],
        "reasons": [[3, 2, 1, 0], [1, 2, 3, 0], [0, 1, 3, 2], [3, 2, 1, 0]],
        "flow": [0, 1, 2, 3, 4, 5, 6, 7, 8],
        "display": [2, 1, 3, 0]
      },
      {
        "brief": "Your partner points to a new claim in the proof. You have a draft history and two minutes to explain the difference.",
        "task": "What did you change yourself?",
        "notes": [
          {"name": "Tracked change", "text": "“Some students said they felt better” became “Later starts improve every student’s grades”.", "claim": "The edit only fixed grammar.", "verdict": 1, "options": ["Quote the count and the question.", "Restore the limited claim."], "pick": 1, "reason": "The edit changes both the group and the outcome."},
          {"name": "Survey", "text": "16 of 30 riders said they felt less tired. We collected no grades.", "claim": "A small majority reported less tiredness.", "verdict": 0, "options": ["Revisit the alternative before submission.", "Quote the count and the question."], "pick": 1, "reason": "A feeling and a grade are different measures."},
          {"name": "Rehearsal", "text": "I explained the survey from memory but couldn’t say why I had ruled out an earlier bus.", "claim": "The writer could defend every decision.", "verdict": 1, "options": ["Revisit the alternative before submission.", "Add a clear note about the edit I rejected."], "pick": 0, "reason": "One choice still lacks a reason."},
          {"name": "Partner note", "text": "“Did you record the editing help?” The submission page is still closed.", "claim": "The final submission includes a tool note.", "verdict": 2, "options": ["Restore the limited claim.", "Add a clear note about the edit I rejected."], "pick": 1, "reason": "A question does not document the help."}
        ],
        "claims": [1, 2, 3, 0],
        "edits": [2, 1, 0, 3],
        "reasons": [[0, 3, 1, 2], [0, 3, 1, 2], [2, 3, 0, 1], [0, 1, 3, 2]],
        "flow": [0, 1, 5, 4, 2, 3, 7, 6, 8],
        "display": [0, 2, 3, 1]
      }
    ]
  },
  "10-B2": {
    "reply": "The maths lead asks whether to buy the tutor. Which question would you ask about the goal of the next lesson before answering?",
    "think": "Give a headline that includes both scores. What would the department still need to know before buying the tutor?",
    "title": "Did the tutor help?",
    "decision": {
      "title": "Did scores really double?",
      "brief": "The average went from 1 out of 10 to 2 out of 10. A headline says “Scores double!”",
      "items": [
        {
          "ask": "What was the gain in points?",
          "options": [
            "100%",
            "1",
            "2"
          ],
          "answer": 1
        },
        {
          "ask": "What was the final score out of ten?",
          "options": [
            "1",
            "100%",
            "2"
          ],
          "answer": 2
        },
        {
          "ask": "How big was the increase as a percentage of the starting score?",
          "options": [
            "2",
            "100%",
            "1"
          ],
          "answer": 1
        }
      ],
      "hint": "Use the original score as the starting point for a percentage change."
    },
    "rounds": [
      {
        "brief": "One article says an AI tutor improved algebra scores. Another reports a fall. The maths department wants one slide. Can both reports be right?",
        "task": "Compare the studies",
        "notes": [
          {"name": "Study A", "text": "Students solved 18 of 20 problems with hints open. The comparison group solved 15 without hints.", "claim": "The group with hints solved more problems correctly.", "verdict": 0, "options": ["Describe performance with hints available.", "Describe performance as unaided recall."], "pick": 0, "reason": "Support was present during the test."},
          {"name": "Study B", "text": "A different class took a quiz without the tutor a week later. Earlier tutor users scored slightly lower.", "claim": "Students could use the tutor during the second quiz.", "verdict": 1, "options": ["Combine the quiz with practice.", "Separate the delayed solo quiz."], "pick": 1, "reason": "The timing and access changed."},
          {"name": "Group list", "text": "Students chose whether to use the tutor. The two groups began at different levels.", "claim": "Using the tutor caused the lower result.", "verdict": 2, "options": ["Report the gap as a tutor effect.", "Show the starting differences."], "pick": 1, "reason": "Starting skill could affect the outcome."},
          {"name": "News story", "text": "Two articles about Study A point to the same set of 40 pupils.", "claim": "There were 80 different pupils in those articles.", "verdict": 1, "options": ["Count this as one sample.", "Count two separate samples."], "pick": 0, "reason": "Coverage repeated the same participants."}
        ],
        "claims": [2, 0, 3, 1],
        "edits": [2, 0, 1, 3],
        "reasons": [[1, 0, 3, 2], [3, 2, 0, 1], [1, 2, 3, 0], [3, 0, 1, 2]],
        "flow": [0, 1, 4, 5, 2, 3, 7, 6, 8],
        "display": [1, 3, 0, 2]
      },
      {
        "brief": "A third set of results arrives with an impressive headline. You can change the slide before the meeting.",
        "task": "Revise the conclusion",
        "notes": [
          {"name": "New headline", "text": "“Scores double!” The table shows an increase from one correct to two out of ten.", "claim": "The count doubled from a low starting point.", "verdict": 0, "options": ["Show one and two out of ten.", "Try a small local comparison."], "pick": 0, "reason": "The starting value changes how impressive it sounds."},
          {"name": "New method", "text": "The authors matched earlier scores and gave both groups the same closed-book test.", "claim": "This test addresses one earlier difference.", "verdict": 0, "options": ["Show one and two out of ten.", "Give credit for matching prior scores."], "pick": 1, "reason": "The groups were made more comparable."},
          {"name": "Follow-up", "text": "The final test was on the same afternoon. The authors did no later check.", "claim": "The researchers checked progress for a full month.", "verdict": 1, "options": ["Ask for another quiz in a month.", "Give credit for matching prior scores."], "pick": 0, "reason": "Immediate success may fade."},
          {"name": "Local context", "text": "Our class uses a different tutor in two languages. None of the studies tested it.", "claim": "Our class will see the same result.", "verdict": 2, "options": ["Try a small local comparison.", "Ask for another quiz in a month."], "pick": 0, "reason": "The tool and learners differ."}
        ],
        "claims": [1, 0, 3, 2],
        "edits": [2, 3, 0, 1],
        "reasons": [[1, 0, 3, 2], [1, 3, 2, 0], [2, 1, 3, 0], [1, 3, 0, 2]],
        "flow": [0, 7, 1, 6, 2, 5, 3, 4, 8],
        "display": [1, 0, 2, 3]
      }
    ]
  },
  "10-B3": {
    "reply": "The family is standing by the bus. Who can act now, and what would they need to see?",
    "think": "Six applications used the same file. One student complained. Whose record would you check before the bus leaves?",
    "title": "“Your place has been given away”",
    "decision": {
      "title": "Will the appeal come in time?",
      "brief": "A trip list goes up on Friday evening. The bus leaves on Monday at 8 am. The office promises a reply within three school days. A trip leader can check the list before departure.",
      "items": [
        {
          "ask": "Which detail sets the last useful time to fix the list?",
          "options": [
            "The trip leader",
            "Monday’s departure",
            "Three school days"
          ],
          "answer": 1
        },
        {
          "ask": "Who could act in time?",
          "options": [
            "The trip leader",
            "Monday’s departure",
            "Three school days"
          ],
          "answer": 0
        },
        {
          "ask": "Which detail describes the usual service promise?",
          "options": [
            "Monday’s departure",
            "Three school days",
            "The trip leader"
          ],
          "answer": 1
        }
      ],
      "hint": "Work back from the time the student would miss the bus."
    },
    "rounds": [
      {
        "brief": "An automatic club list drops your name. The only button says “Close”. The activities office asks you to redesign the process before the next trip.",
        "task": "Who can check the list in time?",
        "notes": [
          {"name": "Allocation rule", "text": "If two students qualify for the last place, the club draws a name at random.", "claim": "The club gives the last place to whoever applied first when two students qualify.", "verdict": 1, "options": ["Rank entries by submission time.", "Explain the draw to both students."], "pick": 1, "reason": "The published tie rule is a draw."},
          {"name": "Input form", "text": "The club needs year group and availability. An old form also requests a home address.", "claim": "The old form asks for an extra detail.", "verdict": 0, "options": ["Keep the address field.", "Remove the address field."], "pick": 1, "reason": "The decision can work with fewer details."},
          {"name": "System screen", "text": "There is no reason for the refusal. The only option is “Close”, which ends the session.", "claim": "The refusal screen offers a way to ask for a review.", "verdict": 1, "options": ["Add a reason and a review link.", "Add a receipt and an application copy."], "pick": 0, "reason": "The current action closes the case."},
          {"name": "Office rota", "text": "A staff member monitors the inbox during the school day. Weekend cover is blank.", "claim": "Someone will check the inbox on Saturday.", "verdict": 2, "options": ["Agree on cover or hold the place.", "Promise a full weekend service."], "pick": 0, "reason": "The rota leaves a gap."}
        ],
        "claims": [3, 1, 0, 2],
        "edits": [0, 3, 1, 2],
        "reasons": [[1, 2, 0, 3], [1, 3, 2, 0], [1, 0, 3, 2], [3, 0, 1, 2]],
        "flow": [0, 5, 1, 6, 2, 4, 3, 7, 8],
        "display": [1, 3, 0, 2]
      },
      {
        "brief": "A student challenges the next decision on Friday evening. The trip leaves Monday morning. Put your process to the test.",
        "task": "How can the student get a reply?",
        "notes": [
          {"name": "Timestamp", "text": "The trip leaves on Monday morning. An appeal arrived on Friday evening. Staff have three school days to reply.", "claim": "The promised reply could come after the trip leaves.", "verdict": 0, "options": ["Update the list and confirm with the family.", "Flag time-sensitive cases for earlier review."], "pick": 1, "reason": "A late answer may be useless."},
          {"name": "Record check", "text": "A staff member finds that the club used last term’s availability.", "claim": "The decision used this term’s availability.", "verdict": 1, "options": ["Correct the record and rerun the decision fairly.", "Flag time-sensitive cases for earlier review."], "pick": 0, "reason": "The refusal used stale data."},
          {"name": "Affected group", "text": "Six applications went through the same old file. Only one person complained.", "claim": "More records may need review.", "verdict": 0, "options": ["Correct the record and rerun the decision fairly.", "Check all six decisions privately."], "pick": 1, "reason": "Someone else may have missed the mistake."},
          {"name": "Receipt", "text": "The office sent a correction. The family has yet to confirm and the list at the bus is unchanged.", "claim": "The student can now board without difficulty.", "verdict": 2, "options": ["Update the list and confirm with the family.", "Check all six decisions privately."], "pick": 0, "reason": "A message alone cannot change the bus list."}
        ],
        "claims": [1, 3, 2, 0],
        "edits": [2, 1, 3, 0],
        "reasons": [[1, 2, 0, 3], [0, 3, 1, 2], [3, 1, 2, 0], [3, 1, 2, 0]],
        "flow": [0, 1, 2, 3, 4, 5, 6, 7, 8],
        "display": [2, 0, 3, 1]
      }
    ]
  },
  "11-A1": {
    "reply": "The budget covers one more test. Which comparison would tell you whether the replacement model is worth paying for?",
    "think": "Both scores are out of 20. Which test would you fund next? What result would stop you recommending either model?",
    "title": "The help desk with a 96% score",
    "decision": {
      "title": "Would you switch suppliers?",
      "brief": "The original model got 17 of 20 on our questions. A replacement got 19 of 20 on its supplier’s questions. We can also test both on a fresh local set.",
      "items": [
        {
          "ask": "Which result describes our original trial?",
          "options": [
            "17 of 20",
            "The shared local test",
            "19 of 20"
          ],
          "answer": 0
        },
        {
          "ask": "Which comparison could settle whether the replacement works better here?",
          "options": [
            "The shared local test",
            "17 of 20",
            "19 of 20"
          ],
          "answer": 0
        },
        {
          "ask": "Which result tells us how the replacement performed on the supplier’s own test?",
          "options": [
            "17 of 20",
            "The shared local test",
            "19 of 20"
          ],
          "answer": 2
        }
      ],
      "hint": "Both scores are out of 20. Do the questions and scoring conditions match too?"
    },
    "rounds": [
      {
        "brief": "A supplier gives its school help desk a score of 96%. In your bilingual test, the wrong record appears before the model writes a word. Where should you investigate first?",
        "task": "Which test would settle this?",
        "notes": [
          {"name": "Test sheet", "text": "All 100 questions were in English and used phrases from the handbook. The system answered 96 correctly.", "claim": "The test included questions in two languages.", "verdict": 1, "options": ["Reuse the English scores for each language.", "Add paraphrases in each language."], "pick": 1, "reason": "The sample favours the handbook wording."},
          {"name": "Search trace", "text": "A question about fee support returned a page about paying for lunch. The correct page never reached the writer.", "claim": "Search missed the relevant document.", "verdict": 0, "options": ["Check the search result separately.", "Check the wording of the response first."], "pick": 0, "reason": "The writer lacked the right input."},
          {"name": "Reply trace", "text": "For a different question the correct deadline was in the retrieved paragraph. The reply gave last year’s date.", "claim": "A correct source still led to a wrong answer.", "verdict": 0, "options": ["Count the retrieved source as a correct reply.", "Compare generated dates with the source."], "pick": 1, "reason": "The date changed after retrieval."},
          {"name": "Staff review", "text": "The trial marks a case resolved whenever staff close the ticket. No one asked the family.", "claim": "The closed cases solved the families’ problems.", "verdict": 2, "options": ["Check outcomes with users.", "Count closures as resolutions."], "pick": 0, "reason": "A staff action is a weak measure of user experience."}
        ],
        "claims": [0, 2, 3, 1],
        "edits": [0, 3, 1, 2],
        "reasons": [[1, 2, 0, 3], [2, 3, 1, 0], [1, 2, 0, 3], [2, 1, 3, 0]],
        "flow": [0, 1, 2, 3, 4, 5, 6, 7, 8],
        "display": [3, 2, 1, 0]
      },
      {
        "brief": "The supplier offers a new model. A test with the original model and a different search setting also improves the result. Where should the school invest first?",
        "task": "What did the new test show?",
        "notes": [
          {"name": "Search trial", "text": "We changed only the search to work in two languages. With the original model, correct answers rose from 12 to 17 on the same 20 questions.", "claim": "Five more answers were right on this set.", "verdict": 0, "options": ["Schedule a test after each handbook update.", "Report the size and scope of the gain."], "pick": 1, "reason": "Only the search setting changed."},
          {"name": "Supplier trial", "text": "The supplier chose 20 different questions for the replacement model. It answered 19 correctly.", "claim": "The supplier tested the replacement on the original questions.", "verdict": 1, "options": ["Report the size and scope of the gain.", "Retest on a shared unseen set."], "pick": 1, "reason": "The sets may differ in difficulty."},
          {"name": "Risk log", "text": "The three remaining misses all concern deadlines for financial support.", "claim": "The remaining misses were spread across topics.", "verdict": 1, "options": ["Route these questions to trained staff for now.", "Retest on a shared unseen set."], "pick": 0, "reason": "One sensitive area accounts for the remaining risk."},
          {"name": "Term change", "text": "The handbook will change in January. We have the current files only.", "claim": "The new settings will handle January’s rules.", "verdict": 2, "options": ["Route these questions to trained staff for now.", "Schedule a test after each handbook update."], "pick": 1, "reason": "Source changes can break a working process."}
        ],
        "claims": [2, 1, 3, 0],
        "edits": [0, 1, 3, 2],
        "reasons": [[3, 1, 2, 0], [2, 1, 0, 3], [0, 3, 1, 2], [1, 2, 0, 3]],
        "flow": [0, 1, 7, 5, 2, 3, 6, 4, 8],
        "display": [1, 0, 3, 2]
      }
    ]
  },
  "11-A2": {
    "reply": "Your supervisor points to a paragraph with the missing citation. Which sentence could stay if the article never turns up?",
    "think": "“Reading time rose.” “The new programme caused it.” Which claim could a separate reading survey help you establish?",
    "title": "The citation that goes nowhere",
    "decision": {
      "title": "Does this source belong here?",
      "brief": "The cited pages describe water quality. The paragraph claims pupils read for longer. A separate survey records reading time but never asks why it changed.",
      "items": [
        {
          "ask": "What could support the sentence about time spent reading?",
          "options": [
            "The reading survey",
            "The cited pages",
            "Neither source"
          ],
          "answer": 0
        },
        {
          "ask": "What could establish that a new app caused the change?",
          "options": [
            "The reading survey",
            "Neither source",
            "The cited pages"
          ],
          "answer": 1
        },
        {
          "ask": "Which source belongs in a discussion of clean water?",
          "options": [
            "The cited pages",
            "Neither source",
            "The reading survey"
          ],
          "answer": 0
        }
      ],
      "hint": "A source can be real and still have nothing to say about a particular claim."
    },
    "rounds": [
      {
        "brief": "A reference in your research notes has a journal, volume and page number. The link opens a paper on a different subject. How far has the error travelled?",
        "task": "Which claims still have support?",
        "notes": [
          {"name": "Search export", "text": "The library search returned six titles. The seventh first appears in a generated summary.", "claim": "The extra title appeared during summarising.", "verdict": 0, "options": ["Add the seventh entry to the library results.", "Trace the seventh entry back to an original."], "pick": 1, "reason": "The title has a different origin."},
          {"name": "Journal index", "text": "The volume exists. Pages 34–46 contain an article on water quality rather than the claimed reading study.", "claim": "The pages confirm the reading study.", "verdict": 1, "options": ["Remove support from this citation until verified.", "Use the volume number to confirm the claim."], "pick": 0, "reason": "A real journal can be paired with the wrong article."},
          {"name": "Argument map", "text": "Two paragraphs depend on the disputed study. One also cites a separate survey.", "claim": "Only one paragraph uses the disputed study.", "verdict": 1, "options": ["Remove the entry from the list.", "Flag both dependent paragraphs."], "pick": 1, "reason": "An unsupported claim can survive in the text."},
          {"name": "Supervisor note", "text": "“There may be a translated edition under another title.” Nobody has located it.", "claim": "A translated edition exists.", "verdict": 2, "options": ["Record a search to do later.", "Cite the possible edition now."], "pick": 0, "reason": "A search lead still needs evidence."}
        ],
        "claims": [1, 0, 3, 2],
        "edits": [1, 0, 2, 3],
        "reasons": [[3, 2, 0, 1], [3, 2, 1, 0], [1, 3, 2, 0], [1, 0, 2, 3]],
        "flow": [0, 1, 4, 5, 2, 3, 7, 6, 8],
        "display": [1, 0, 3, 2]
      },
      {
        "brief": "The shared library goes offline before your supervisor meeting. Your outline is still available. Decide what you can defend today.",
        "task": "What if the paper stays missing?",
        "notes": [
          {"name": "Saved copy", "text": "You have a permitted local copy of the separate survey with authors, date and page numbers.", "claim": "One source can be checked offline.", "verdict": 0, "options": ["Save a separate version before restoring.", "Use the survey within its actual limits."], "pick": 1, "reason": "Some evidence is still available."},
          {"name": "Sync report", "text": "The backup was made before yesterday’s changes. The tool can overwrite newer notes when it reconnects.", "claim": "The backup includes yesterday’s changes.", "verdict": 1, "options": ["Save a separate version before restoring.", "Share only the permitted reference list."], "pick": 0, "reason": "The two versions cover different work.", "hint": "Was the backup made before or after those changes?"},
          {"name": "Access request", "text": "A citation helper requests permission to edit the whole project. You can give it read-only access to just the reference list instead.", "claim": "There is a narrower access option.", "verdict": 0, "options": ["Reopen the original sources and record the checks.", "Share only the permitted reference list."], "pick": 1, "reason": "The job needs a small part of the project."},
          {"name": "Recovery log", "text": "The library is back. Nobody has checked the links added during the outage.", "claim": "All new links now match their claims.", "verdict": 2, "options": ["Use the survey within its actual limits.", "Reopen the original sources and record the checks."], "pick": 1, "reason": "Service recovery says little about citation quality."}
        ],
        "claims": [0, 1, 3, 2],
        "edits": [2, 3, 1, 0],
        "reasons": [[2, 0, 1, 3], [1, 2, 0, 3], [1, 2, 3, 0], [0, 2, 1, 3]],
        "flow": [0, 7, 1, 6, 2, 5, 3, 4, 8],
        "display": [0, 1, 3, 2]
      }
    ]
  },
  "11-A3": {
    "reply": "The front desk can maintain one service next term. How would you keep it usable for the visitor who struggled with small print?",
    "think": "How would you run the trial again without giving either route a head start? What would you ask families at the desk?",
    "title": "“I just need to know where to go”",
    "decision": {
      "title": "Did the second route have an advantage?",
      "brief": "Five visitors arrived with an assistant and seven with a route card. Everyone tried the card second. One visitor could not read the card.",
      "items": [
        {
          "ask": "Which detail makes practice a possible explanation?",
          "options": [
            "The order of the trials",
            "The two arrival counts",
            "The unreadable card"
          ],
          "answer": 0
        },
        {
          "ask": "Which detail points to an access problem?",
          "options": [
            "The unreadable card",
            "The order of the trials",
            "The two arrival counts"
          ],
          "answer": 0
        },
        {
          "ask": "Which detail describes the outcome without explaining its cause?",
          "options": [
            "The two arrival counts",
            "The unreadable card",
            "The order of the trials"
          ],
          "answer": 0
        }
      ],
      "hint": "Would the card still win if half the visitors tried it first?"
    },
    "rounds": [
      {
        "brief": "Your team proposes an AI welcome assistant. A new family says, “I just need to find the right desk without explaining everything three times.” What should you build?",
        "task": "Can a family follow these directions?",
        "notes": [
          {"name": "Interview", "text": "“We filled in the form twice. Each time we had to ask someone to find reception.”", "claim": "The task includes finding a physical place.", "verdict": 0, "options": ["Measure time spent in the chat.", "Measure arrival at the correct desk."], "pick": 1, "reason": "A chat can finish before the journey does."},
          {"name": "Language menu", "text": "The only way to find and open the language menu is to follow instructions written in English.", "claim": "Visitors can use the language menu without reading any English.", "verdict": 1, "options": ["Add a longer explanation in English.", "Offer language names in their own scripts."], "pick": 1, "reason": "The first step assumes the skill being supported."},
          {"name": "Service rule", "text": "Visitors can ask for directions without identifying themselves. Appointments are booked separately.", "claim": "Directions can be anonymous.", "verdict": 0, "options": ["Connect a family account to the route finder.", "Keep booking details out of the route finder."], "pick": 1, "reason": "The two services require different information."},
          {"name": "Team prediction", "text": "“Families will want a talking assistant.” Only the design team has discussed this.", "claim": "Most families prefer voice.", "verdict": 2, "options": ["Switch all directions to audio.", "Offer a choice and observe actual use."], "pick": 1, "reason": "A team preference may differ from a visitor’s."}
        ],
        "claims": [2, 1, 3, 0],
        "edits": [2, 3, 1, 0],
        "reasons": [[1, 0, 2, 3], [2, 0, 1, 3], [0, 2, 1, 3], [2, 0, 1, 3]],
        "flow": [0, 4, 1, 6, 2, 5, 3, 7, 8],
        "display": [0, 1, 2, 3]
      },
      {
        "brief": "You trial a simple bilingual route card alongside the assistant. The version with fewer features surprises the team.",
        "task": "Which design should we try next?",
        "notes": [
          {"name": "Trial A", "text": "Seven of eight using the card reached the desk alone. Five of eight using the assistant did so.", "claim": "The assistant had more independent arrivals.", "verdict": 1, "options": ["Keep the card in the next trial.", "Add a measure of repeated requests."], "pick": 0, "reason": "The simple version had two more successes here."},
          {"name": "Access note", "text": "One visitor could hear the assistant but could not read the small print on the card.", "claim": "One person faced a barrier with the card.", "verdict": 0, "options": ["Keep the card in the next trial.", "Retain audio and test larger print."], "pick": 1, "reason": "A group result hides an individual need."},
          {"name": "Test order", "text": "Everyone tried the assistant first and the card second on the same route.", "claim": "Everyone tried the same route once before using the card.", "verdict": 0, "options": ["Switch the order for half the next group.", "Retain audio and test larger print."], "pick": 0, "reason": "Practice may have helped the second attempt."},
          {"name": "Desk log", "text": "The receptionist recorded arrivals but never asked how often people repeated their information.", "claim": "The redesign solved the repeated questions.", "verdict": 2, "options": ["Switch the order for half the next group.", "Add a measure of repeated requests."], "pick": 1, "reason": "The original complaint had two parts."}
        ],
        "claims": [2, 1, 3, 0],
        "edits": [3, 1, 0, 2],
        "reasons": [[0, 2, 1, 3], [1, 3, 0, 2], [0, 2, 1, 3], [2, 1, 3, 0]],
        "flow": [0, 1, 2, 3, 4, 5, 6, 7, 8],
        "display": [3, 2, 0, 1]
      }
    ]
  },
  "11-B1": {
    "reply": "A classmate says the railway clearly mattered. Can you agree with them and still challenge the claim that it mattered most?",
    "think": "A trader credits the ferry. Can the railway still have mattered? Draw a timeline or talk through your reasoning.",
    "title": "Can you argue the other side?",
    "decision": {
      "title": "A second witness?",
      "brief": "The trader’s letter describes an event at the market. An archive filed a copy three years later. A neighbour also wrote about the event in a diary at the time.",
      "items": [
        {
          "ask": "Which item could give an independent account?",
          "options": [
            "The filing date",
            "The original letter",
            "The neighbour’s diary"
          ],
          "answer": 2
        },
        {
          "ask": "Which date tells you when the archive received the copy?",
          "options": [
            "The neighbour’s diary",
            "The original letter",
            "The filing date"
          ],
          "answer": 2
        },
        {
          "ask": "Which item contains the first writer’s own account in its original form?",
          "options": [
            "The original letter",
            "The filing date",
            "The neighbour’s diary"
          ],
          "answer": 0
        }
      ],
      "hint": "Separate the writer, the date of writing and the person who kept the copy."
    },
    "rounds": [
      {
        "brief": "You argue that a railway helped a market grow. A classmate asks about a trader’s letter that gives a different reason. Why did you leave it out?",
        "task": "What supports your argument?",
        "notes": [
          {"name": "Research question", "text": "The essay asks whether the new railway was the main reason the market grew.", "claim": "The question asks only when the railway opened.", "verdict": 1, "options": ["Explain growth from the opening date.", "Compare the railway with other causes."], "pick": 1, "reason": "“Main” calls for a comparison."},
          {"name": "Market ledger", "text": "Recorded sales rose two years before the first train arrived.", "claim": "Growth began before trains ran.", "verdict": 0, "options": ["Trace the earlier rise to train arrivals.", "Address the earlier rise in my argument."], "pick": 1, "reason": "The timing challenges a simple cause."},
          {"name": "Version history", "text": "My draft said “one possible explanation”. The tool changed it to “the only possible explanation”.", "claim": "The tool strengthened the claim.", "verdict": 0, "options": ["Check whether I can defend the stronger wording.", "Record the stronger wording as a spelling change."], "pick": 0, "reason": "A change in certainty affects the argument."},
          {"name": "Merchant letter", "text": "One trader credits a new ferry. The archive lists no other traders’ views.", "claim": "Most traders agreed with the letter.", "verdict": 2, "options": ["Use this as the whole market’s view.", "Present this as one competing account."], "pick": 1, "reason": "One person cannot speak for all traders."}
        ],
        "claims": [0, 3, 2, 1],
        "edits": [3, 2, 1, 0],
        "reasons": [[0, 1, 3, 2], [1, 3, 2, 0], [1, 3, 2, 0], [3, 1, 0, 2]],
        "flow": [0, 1, 2, 3, 4, 5, 6, 7, 8],
        "display": [1, 3, 2, 0]
      },
      {
        "brief": "A second copy of the letter turns up with a different date. Your teacher asks which parts of your argument would survive the change.",
        "task": "Why did you change your mind?",
        "notes": [
          {"name": "Archive slip", "text": "The date on the second copy is the date it was filed, three years after writing.", "claim": "The filing date is the same as the date the letter was written.", "verdict": 1, "options": ["Separate writing and filing dates.", "Name the missing evidence in my defence."], "pick": 0, "reason": "Archives can record more than one date."},
          {"name": "Source check", "text": "Both copies reproduce the same handwriting and missing line. The archive confirms a single original.", "claim": "The two copies come from two different original letters.", "verdict": 1, "options": ["Count one testimony.", "Separate writing and filing dates."], "pick": 0, "reason": "Two records can carry one voice."},
          {"name": "Draft comparison", "text": "My own notes weigh ticket prices against ferry costs. The tool’s version drops the comparison.", "claim": "The writer had developed a comparison before editing.", "verdict": 0, "options": ["Count one testimony.", "Restore the comparison and explain its limits."], "pick": 1, "reason": "The notes show who made the link."},
          {"name": "Oral rehearsal", "text": "I can explain the dates without notes. I still lack figures for passenger numbers.", "claim": "The ferry carried more customers than the railway.", "verdict": 2, "options": ["Restore the comparison and explain its limits.", "Name the missing evidence in my defence."], "pick": 1, "reason": "Cost alone cannot tell us traffic volume."}
        ],
        "claims": [1, 0, 2, 3],
        "edits": [2, 1, 0, 3],
        "reasons": [[3, 2, 1, 0], [0, 2, 3, 1], [0, 2, 3, 1], [0, 3, 2, 1]],
        "flow": [0, 1, 5, 6, 2, 3, 4, 7, 8],
        "display": [3, 0, 1, 2]
      }
    ]
  },
  "11-B2": {
    "reply": "An editor asks, “How many independent studies back this exact claim?” What would you need the editor to specify first?",
    "think": "One study measured confidence and the other checked quiz answers. Which question can each study help you answer?",
    "title": "Five headlines, how many studies?",
    "decision": {
      "title": "Who disappeared from the results?",
      "brief": "One hundred pupils started. Sixty finished. A headline reports a percentage based on those who finished.",
      "items": [
        {
          "ask": "Which number is the headline percentage based on?",
          "options": [
            "100",
            "40",
            "60"
          ],
          "answer": 2
        },
        {
          "ask": "How many pupils are missing from that headline?",
          "options": [
            "100",
            "60",
            "40"
          ],
          "answer": 2
        },
        {
          "ask": "How many pupils would you need to account for to describe the starting group?",
          "options": [
            "40",
            "100",
            "60"
          ],
          "answer": 1
        }
      ],
      "hint": "Draw the starting group. Divide it into pupils who finished and those who left."
    },
    "rounds": [
      {
        "brief": "Five headlines say tutoring works. Your draft calls the finding “widely confirmed”. How many groups of students actually supplied evidence?",
        "task": "Who collected the data?",
        "notes": [
          {"name": "News feed", "text": "Three reports copy the same sentence and link to one press release.", "claim": "Three reports share an immediate source.", "verdict": 0, "options": ["Count three studies under one headline.", "Group the three links under the release."], "pick": 1, "reason": "The articles repeat one announcement."},
          {"name": "Podcast notes", "text": "The host says, “All our figures come from the newspaper. We collected none ourselves.”", "claim": "The podcast team collected its own figures.", "verdict": 1, "options": ["Count the podcast as new research.", "Connect the podcast to the report."], "pick": 1, "reason": "The host names an existing source."},
          {"name": "Fifth story", "text": "In the interview the lead author explains only the data from the original study.", "claim": "The author describes a second set of data in the interview.", "verdict": 1, "options": ["Use the interview for the author’s interpretation.", "List the interview as a separate replication."], "pick": 0, "reason": "A fresh interview can discuss old data."},
          {"name": "Data link", "text": "The download requires permission. The public page gives a headline percentage only.", "claim": "The researchers included pupils who left early.", "verdict": 2, "options": ["Count each starter as a participant at the end.", "Mark missing participants as an open question."], "pick": 1, "reason": "The headline lacks a method."}
        ],
        "claims": [2, 1, 0, 3],
        "edits": [1, 3, 0, 2],
        "reasons": [[2, 1, 0, 3], [3, 1, 0, 2], [2, 0, 1, 3], [1, 3, 2, 0]],
        "flow": [0, 1, 7, 4, 2, 3, 6, 5, 8],
        "display": [3, 2, 1, 0]
      },
      {
        "brief": "A librarian locates the methods section and a genuinely separate trial. You now have more sources, but the claim has changed.",
        "task": "How far can the claim go?",
        "notes": [
          {"name": "Methods", "text": "Of 100 pupils who started, 60 finished. The reported percentage uses those 60.", "claim": "The published result excludes 40 starters.", "verdict": 0, "options": ["Name the denominator in the summary.", "Disclose the funding and check the analysis process."], "pick": 0, "reason": "The result describes those who finished."},
          {"name": "Second trial", "text": "A different team studied tutoring with a new group and a different measure.", "claim": "There is now a separate source of data.", "verdict": 0, "options": ["Name the denominator in the summary.", "List a second trial with a note on the test."], "pick": 1, "reason": "Different participants add independent evidence."},
          {"name": "Outcome table", "text": "The first trial measured confidence. The second measured answers on a quiz.", "claim": "The trials measured the same outcome.", "verdict": 1, "options": ["List a second trial with a note on the test.", "Report confidence and test scores separately."], "pick": 1, "reason": "Feeling able and answering correctly differ."},
          {"name": "Funding line", "text": "The tool maker paid for the first trial. No record here describes its role in analysis.", "claim": "The maker changed the final numbers.", "verdict": 2, "options": ["Disclose the funding and check the analysis process.", "Report confidence and test scores separately."], "pick": 0, "reason": "Funding raises a question without proving interference."}
        ],
        "claims": [3, 2, 0, 1],
        "edits": [1, 0, 2, 3],
        "reasons": [[1, 0, 2, 3], [2, 3, 1, 0], [0, 2, 3, 1], [3, 0, 2, 1]],
        "flow": [0, 7, 1, 6, 2, 5, 3, 4, 8],
        "display": [1, 3, 0, 2]
      }
    ]
  },
  "11-B3": {
    "reply": "A student asks why they have to tell their story all over again. How could the office fix the problem without adding work for them?",
    "think": "If all eight tickets reopened today, who might still be worse off tomorrow? What would repair a missed deadline?",
    "title": "A shorter queue for whom?",
    "decision": {
      "title": "What did “closed” mean?",
      "brief": "The office marked a request closed on Tuesday. A student still needs language support. A coordinator can arrange an interpreter today.",
      "items": [
        {
          "ask": "Which fact tells you whether the student can take part yet?",
          "options": [
            "The closure date",
            "The interpreter booking",
            "The unmet need"
          ],
          "answer": 2
        },
        {
          "ask": "Which fact belongs in a report about administrative speed?",
          "options": [
            "The interpreter booking",
            "The closure date",
            "The unmet need"
          ],
          "answer": 1
        },
        {
          "ask": "What could change the student’s access today?",
          "options": [
            "The closure date",
            "The interpreter booking",
            "The unmet need"
          ],
          "answer": 1
        }
      ],
      "hint": "Check what each record describes. A closed request may leave a student waiting."
    },
    "rounds": [
      {
        "brief": "An automatic system sends support requests to different desks. The average wait falls. One group starts missing appointments altogether. Who is counted in the average?",
        "task": "What happened after the request?",
        "notes": [
          {"name": "Dashboard", "text": "The average fell from six days to four, counting closed tickets only.", "claim": "The average includes requests that are still open.", "verdict": 1, "options": ["Report the average for all requests.", "Check unresolved requests separately."], "pick": 1, "reason": "Open cases are outside the calculation."},
          {"name": "Queue detail", "text": "Eight requests for language support have been waiting over ten days. Other queues have none that old.", "claim": "The oldest waits are concentrated in one queue.", "verdict": 0, "options": ["Investigate how language requests are routed.", "Report language requests under the overall average."], "pick": 0, "reason": "A particular group faces the longest delays."},
          {"name": "Routing rule", "text": "A blank language field sends the request to an unmonitored folder.", "claim": "An empty answer can hide a request from staff.", "verdict": 0, "options": ["Archive records that lack a field.", "Provide a staffed route for missing details."], "pick": 1, "reason": "The destination has no person checking it."},
          {"name": "Satisfaction form", "text": "Only students who had appointments got the follow-up form.", "claim": "Those who missed out were satisfied.", "verdict": 2, "options": ["Use the returned surveys to represent every user.", "Invite feedback through an accessible separate route."], "pick": 1, "reason": "The people most affected were left out."}
        ],
        "claims": [3, 2, 0, 1],
        "edits": [0, 3, 1, 2],
        "reasons": [[1, 2, 0, 3], [2, 0, 3, 1], [3, 2, 0, 1], [0, 3, 1, 2]],
        "flow": [0, 5, 1, 7, 2, 4, 3, 6, 8],
        "display": [1, 2, 0, 3]
      },
      {
        "brief": "Staff reopen missed requests. A proposed fix is faster for the office but asks students to explain everything again.",
        "task": "Who can fix a missed request?",
        "notes": [
          {"name": "Proposed repair", "text": "The form asks students to resubmit the entire request. Staff already have the original details.", "claim": "Students have never given the office these details before.", "verdict": 1, "options": ["Arrange an equivalent opportunity where possible.", "Have staff restore existing requests securely."], "pick": 1, "reason": "The proposed fix shifts extra work to students."},
          {"name": "Booking log", "text": "Three students missed application deadlines while waiting for the support they needed to apply.", "claim": "Three students missed an opportunity because their requests went unanswered.", "verdict": 0, "options": ["Add a quicker route for time-sensitive requests.", "Arrange an equivalent opportunity where possible."], "pick": 1, "reason": "Updating a ticket cannot restore an opportunity."},
          {"name": "Review plan", "text": "The manager checks only on Fridays. An urgent request made on Monday needs a decision by Wednesday.", "claim": "Friday checks alone guarantee a review before every deadline.", "verdict": 1, "options": ["Add a quicker route for time-sensitive requests.", "Confirm the outcome with each student privately."], "pick": 0, "reason": "A short deadline can pass between reviews."},
          {"name": "Aftercare", "text": "All tickets are marked reopened. Nobody has confirmed the students received support.", "claim": "The affected students now have what they need.", "verdict": 2, "options": ["Have staff restore existing requests securely.", "Confirm the outcome with each student privately."], "pick": 1, "reason": "An administrative change is only an intermediate step."}
        ],
        "claims": [2, 3, 1, 0],
        "edits": [3, 1, 2, 0],
        "reasons": [[1, 3, 2, 0], [0, 2, 1, 3], [0, 3, 1, 2], [3, 0, 2, 1]],
        "flow": [0, 1, 2, 3, 4, 5, 6, 7, 8],
        "display": [3, 1, 0, 2]
      }
    ]
  },
  "12-A1": {
    "reply": "The travel desk wants a one-line permission setting for the agent. Which action should always stop for a person?",
    "think": "Suppose the confirmation arrived on time. Which action, if any, was still outside the brief?",
    "title": "The agent that booked twice",
    "decision": {
      "title": "Would you press Book again?",
      "brief": "The desk accepted request 41. Your screen still says “Waiting”. The booking tool can show the desk’s record, the display log or the quoted price.",
      "items": [
        {
          "ask": "Where would you check whether another click could make a duplicate?",
          "options": [
            "Quoted price",
            "Desk record",
            "Display log"
          ],
          "answer": 1
        },
        {
          "ask": "Where would you check why the page is still waiting?",
          "options": [
            "Desk record",
            "Quoted price",
            "Display log"
          ],
          "answer": 2
        },
        {
          "ask": "Which information would matter if the dispute were about cost?",
          "options": [
            "Desk record",
            "Display log",
            "Quoted price"
          ],
          "answer": 2
        }
      ],
      "hint": "The screen shows what the user saw. Which system actually took the booking?"
    },
    "rounds": [
      {
        "brief": "You ask a travel assistant to compare two practice bookings. It asks for the whole student directory. Your test uses invented travellers and a simulated booking desk. Why would it need more?",
        "task": "What can the agent do?",
        "notes": [
          {"name": "Request", "text": "“Compare these two quotes and show me the cheaper option. I’ll decide whether to book.”", "claim": "The traveller authorised a purchase.", "verdict": 1, "options": ["Allow a comparison only.", "Allow a cheaper booking."], "pick": 0, "reason": "The person kept the final choice."},
          {"name": "File preview", "text": "A scanned quote shows ¥780. The extracted text says ¥180.", "claim": "The price changed when the scan became text.", "verdict": 0, "options": ["Check the reading step against the image.", "Check the final prices against each other."], "pick": 0, "reason": "A wrong number entered before the decision."},
          {"name": "Access panel", "text": "The price comparison works with route and date. The agent requests access to every traveller’s personal record.", "claim": "The request exceeds the needs of this test.", "verdict": 0, "options": ["Link the directory for the trial.", "Use the invented itinerary alone."], "pick": 1, "reason": "No identity is needed to compare these fares."},
          {"name": "Language trial", "text": "The test set contains printed English quotes. The next batch could include handwritten Chinese notes.", "claim": "The same accuracy will hold on the next batch.", "verdict": 2, "options": ["Add representative samples before expanding.", "Use the printed result for handwriting."], "pick": 0, "reason": "The form and language of the input can change performance."}
        ],
        "claims": [3, 2, 1, 0],
        "edits": [0, 1, 3, 2],
        "reasons": [[0, 3, 1, 2], [1, 2, 3, 0], [0, 3, 2, 1], [1, 2, 3, 0]],
        "flow": [0, 1, 2, 3, 4, 5, 6, 7, 8],
        "display": [3, 2, 0, 1]
      },
      {
        "brief": "The simulation shows a timeout. Then two confirmations appear for the same seat. Work out which actions the agent can still be trusted to take.",
        "task": "When can we let it book?",
        "notes": [
          {"name": "Action log", "text": "The desk accepted request 41. The agent received no reply before its timer ran out.", "claim": "The desk rejected request 41.", "verdict": 1, "options": ["Check the desk record before any repeat.", "Repeat the failure safely before wider use."], "pick": 0, "reason": "A missing reply can follow a successful action.", "hint": "What happened at the desk before the agent’s timer ran out?"},
          {"name": "Confirmation log", "text": "A second request used a new booking number for the same traveller and journey.", "claim": "The second request got a different booking number.", "verdict": 0, "options": ["Link repeat attempts to the original request.", "Check the desk record before any repeat."], "pick": 0, "reason": "The desk needs a way to recognise repeats."},
          {"name": "Control test", "text": "Removing booking access still lets the agent read allowed quotes and prepare comparisons.", "claim": "Stopping purchases disables the entire service.", "verdict": 1, "options": ["Keep comparison available during review.", "Link repeat attempts to the original request."], "pick": 0, "reason": "The useful read-only task can run separately."},
          {"name": "Retest", "text": "One duplicate was corrected by hand. The team has yet to simulate a second timeout.", "claim": "The underlying fault has been fixed.", "verdict": 2, "options": ["Keep comparison available during review.", "Repeat the failure safely before wider use."], "pick": 1, "reason": "Repairing a record leaves the cause untested."}
        ],
        "claims": [3, 0, 2, 1],
        "edits": [0, 3, 1, 2],
        "reasons": [[3, 1, 0, 2], [1, 3, 0, 2], [1, 2, 0, 3], [0, 3, 2, 1]],
        "flow": [0, 1, 5, 4, 2, 3, 7, 6, 8],
        "display": [1, 0, 2, 3]
      }
    ]
  },
  "12-A2": {
    "reply": "The communications lead has one minute before reconnecting the queue. Which failed test would make you stop the restart?",
    "think": "What can go out now? Who might still act on the old message, and how would you find out?",
    "title": "The alert that outran its editor",
    "decision": {
      "title": "Did anyone read the alert?",
      "brief": "The provider accepted one message for each of 800 people. It supplied no opening data. The alert went out at 2:01 pm. A person first checked it at 2:03 pm.",
      "items": [
        {
          "ask": "How many people can we say read the alert?",
          "options": [
            "800",
            "Two minutes",
            "We cannot tell"
          ],
          "answer": 2
        },
        {
          "ask": "How many messages did the provider accept?",
          "options": [
            "Two minutes",
            "800",
            "We cannot tell"
          ],
          "answer": 1
        },
        {
          "ask": "How long after sending did the first human check take place?",
          "options": [
            "Two minutes",
            "800",
            "We cannot tell"
          ],
          "answer": 0
        }
      ],
      "hint": "Separate what the provider accepted, what people opened and when someone checked the notice."
    },
    "rounds": [
      {
        "brief": "During a closure drill at a fictional school, an alert reaches families instead of the rehearsal inbox. Your team has to find where it escaped.",
        "task": "Why did the alert go out?",
        "notes": [
          {"name": "Source record", "text": "The source document is clearly marked “Exercise only”. The summary drops those words.", "claim": "The rehearsal label vanished during summarising.", "verdict": 0, "options": ["Carry the exercise flag separately from the summary.", "Carry the exercise label in the text being summarised."], "pick": 0, "reason": "A rewrite can remove a critical condition."},
          {"name": "Permission log", "text": "The tool has permission to draft notices and send them directly to all families.", "claim": "The tool has permission to draft notices only.", "verdict": 1, "options": ["Leave sending rights with the drafting step.", "Remove sending rights from the drafting step."], "pick": 1, "reason": "A drafting error can reach real recipients directly."},
          {"name": "Approval log", "text": "The alert went out at 14.01. A person reviewed it for the first time at 14.03.", "claim": "The first human review happened before the alert went out.", "verdict": 1, "options": ["Require approval of the exact version before release.", "Review the exact version immediately after dispatch."], "pick": 0, "reason": "The order of these events matters."},
          {"name": "Delivery report", "text": "The provider accepted a message for each of 800 recipients. It gave no information about who opened the alert.", "claim": "All 800 recipients read the alert.", "verdict": 2, "options": ["Separate accepted messages from confirmed reads.", "Count accepted messages as confirmed reads."], "pick": 0, "reason": "Delivery status is different from attention."}
        ],
        "claims": [0, 2, 1, 3],
        "edits": [2, 3, 1, 0],
        "reasons": [[3, 2, 0, 1], [1, 0, 2, 3], [1, 0, 2, 3], [3, 0, 1, 2]],
        "flow": [0, 1, 7, 4, 2, 3, 6, 5, 8],
        "display": [2, 3, 0, 1]
      },
      {
        "brief": "The team restores yesterday’s settings. A queue still contains three messages. Decide what the recovery test must prove.",
        "task": "Who can restart the service?",
        "notes": [
          {"name": "Queue view", "text": "Three items survived the settings change. Two are rehearsal copies and one is a real scheduled notice.", "claim": "The queue contains different kinds of messages.", "verdict": 0, "options": ["Prepare and check both versions.", "Hold the queue and have staff inspect each item."], "pick": 1, "reason": "A reset can leave earlier work waiting."},
          {"name": "Correction", "text": "The first alert went out in two languages. The correction currently exists in one.", "claim": "Both language groups have a correction in their original language.", "verdict": 1, "options": ["Test that rejection still blocks every retry.", "Prepare and check both versions."], "pick": 1, "reason": "The original audience needs an accessible update."},
          {"name": "Test record", "text": "In a simulation the reviewer rejected a draft. The system tried to send it again after reconnecting.", "claim": "The system tried to send a draft that a person had rejected.", "verdict": 0, "options": ["Wait for the named lead to confirm the trial results.", "Test that rejection still blocks every retry."], "pick": 1, "reason": "A later action can undo an earlier safeguard."},
          {"name": "Owner log", "text": "A technician fixed the queue. The communications lead will decide whether to restart after reviewing the tests.", "claim": "The communications lead will approve the restart.", "verdict": 2, "options": ["Hold the queue and have staff inspect each item.", "Wait for the named lead to confirm the trial results."], "pick": 1, "reason": "The repair and the decision have different owners.", "hint": "Who still has to make a decision? Do we know how they will decide?"}
        ],
        "claims": [2, 1, 0, 3],
        "edits": [2, 0, 3, 1],
        "reasons": [[3, 0, 2, 1], [0, 2, 3, 1], [3, 1, 0, 2], [2, 0, 1, 3]],
        "flow": [0, 4, 1, 7, 2, 5, 3, 6, 8],
        "display": [2, 3, 1, 0]
      }
    ]
  },
  "12-A3": {
    "reply": "The showcase headline reads “We tripled participation”. Replace it with a claim you could defend to a club leader.",
    "think": "Visits tripled during the club fair. What can you claim about joining?",
    "title": "The demo got applause",
    "decision": {
      "title": "Which headline belongs at the showcase?",
      "brief": "During the club fair, visits rose from 100 to 300. In two similar groups of 20, first 8 and then 14 found a club with space within five minutes. Leaders logged six new members.",
      "items": [
        {
          "ask": "What tells the principal whether new students found a place more often?",
          "options": [
            "8 of 20 to 14 of 20",
            "100 visits to 300",
            "Six new members"
          ],
          "answer": 0
        },
        {
          "ask": "A club leader asks how many people joined. Which result answers that question?",
          "options": [
            "Six new members",
            "8 of 20 to 14 of 20",
            "100 visits to 300"
          ],
          "answer": 0
        },
        {
          "ask": "The web team asks how much traffic changed. Which result should it quote?",
          "options": [
            "8 of 20 to 14 of 20",
            "Six new members",
            "100 visits to 300"
          ],
          "answer": 2
        }
      ],
      "hint": "Look at the verb. Visiting a page, finding a place and joining a club are three different actions."
    },
    "rounds": [
      {
        "brief": "Your lunchtime club finder gets a round of applause. A new student asks, “Did anyone actually join a club because of it?” What can you show?",
        "task": "How will we know if it helped?",
        "notes": [
          {"name": "User interview", "text": "“I know the names of the clubs. I just can’t work out which ones still have places.”", "claim": "The main barrier is recognising club names.", "verdict": 1, "options": ["Test whether users can find an available place.", "Test whether users can recall the club names."], "pick": 0, "reason": "The student needs information they can act on."},
          {"name": "Baseline", "text": "Before launch, 8 of 20 new students found an open club within five minutes.", "claim": "There is a starting measure.", "verdict": 0, "options": ["Compare page visits with the earlier success count.", "Repeat the same timed task with a comparable group."], "pick": 1, "reason": "Progress needs a common measure."},
          {"name": "Access trial", "text": "Two visitors use a keyboard alone. Neither could open the list of vacancies.", "claim": "Some users could not reach the key information.", "verdict": 0, "options": ["Test the mouse route again.", "Repair the keyboard route and retest."], "pick": 1, "reason": "Loading a page does not guarantee access to its controls."},
          {"name": "Demo cards", "text": "Almost everyone at the exhibition liked the colours. Visitors didn’t attempt the sign-up task.", "claim": "Most visitors could successfully join a club.", "verdict": 2, "options": ["Treat the comments as design feedback.", "Treat the comments as membership interest."], "pick": 0, "reason": "Enjoyment and task completion answer different questions."}
        ],
        "claims": [2, 0, 3, 1],
        "edits": [3, 2, 0, 1],
        "reasons": [[0, 3, 2, 1], [3, 0, 2, 1], [0, 2, 1, 3], [1, 0, 2, 3]],
        "flow": [0, 5, 1, 6, 2, 4, 3, 7, 8],
        "display": [3, 0, 1, 2]
      },
      {
        "brief": "After a month, visits have tripled but the club fair ran in the same week. The project showcase wants a claim you can stand behind.",
        "task": "Which headline can we defend?",
        "notes": [
          {"name": "Usage log", "text": "Visits rose from 100 to 300 during the week of the club fair.", "claim": "The project alone caused the rise.", "verdict": 2, "options": ["Mention the fair beside the figures.", "Agree on an owner and a test for stale entries."], "pick": 0, "reason": "A second event could drive traffic."},
          {"name": "Task retest", "text": "Before the change, 8 of 20 found a club with places in five minutes. In a similar group afterwards, 14 of 20 did.", "claim": "The share of students who found a place rose by 30 percentage points.", "verdict": 0, "options": ["Show the change from 40% to 70%.", "Mention the fair beside the figures."], "pick": 0, "reason": "Percentage points describe the gap between rates."},
          {"name": "Enrolment", "text": "The club leaders recorded six new members. The records do not show how they found the club.", "claim": "The records link every member to the project.", "verdict": 1, "options": ["Keep enrolment separate from confirmed referrals.", "Show the change from 40% to 70%."], "pick": 0, "reason": "The link from discovery to joining is missing."},
          {"name": "Maintenance", "text": "Places were updated by a volunteer who leaves next month. A club lead offers to take over.", "claim": "The service has a handover risk.", "verdict": 0, "options": ["Agree on an owner and a test for stale entries.", "Keep enrolment separate from confirmed referrals."], "pick": 0, "reason": "The information can stop being useful after launch."}
        ],
        "claims": [2, 3, 0, 1],
        "edits": [0, 3, 2, 1],
        "reasons": [[2, 3, 1, 0], [1, 3, 2, 0], [1, 2, 3, 0], [0, 3, 1, 2]],
        "flow": [0, 1, 2, 3, 4, 5, 6, 7, 8],
        "display": [0, 1, 2, 3]
      }
    ]
  },
  "12-B1": {
    "reply": "The supervisor says, “You trusted the tool last week.” Which difference between the two jobs would you explain first?",
    "think": "Which observations could an intern contribute to the reference? Which judgements belong to the supervisor?",
    "title": "“Just run it through the tool”",
    "decision": {
      "title": "Who can defend this reference?",
      "brief": "An intern has this year’s figures. The letter says “best in five years”. A supervisor holds the five-year record. A client has sent a comment about one project.",
      "items": [
        {
          "ask": "Who could check the comparison across all five years?",
          "options": [
            "The client",
            "The intern",
            "The supervisor"
          ],
          "answer": 2
        },
        {
          "ask": "Who could report directly on this year’s figures from the internship?",
          "options": [
            "The supervisor",
            "The intern",
            "The client"
          ],
          "answer": 1
        },
        {
          "ask": "Whose evidence could support a quotation about one customer’s experience?",
          "options": [
            "The supervisor",
            "The client",
            "The intern"
          ],
          "answer": 1
        }
      ],
      "hint": "Match the time span in the sentence to the information each person actually holds."
    },
    "rounds": [
      {
        "brief": "On work experience, your supervisor suggests using AI for all feedback to a younger design team. A student asks, “Have you actually seen our model?”",
        "task": "What can the intern promise?",
        "notes": [
          {"name": "Placement brief", "text": "Your task is to observe a prototype, identify a problem and justify your advice.", "claim": "Judging the prototype is part of the placement.", "verdict": 0, "options": ["Record my own observations before editing.", "Infer observations from the original title."], "pick": 0, "reason": "The task depends on what I actually saw."},
          {"name": "Data agreement", "text": "The workshop permits language checks on fictional samples. Team records stay inside the placement.", "claim": "The agreement allows staff to send team records to an outside AI tool.", "verdict": 1, "options": ["Use a team file with names shortened.", "Use a made-up example to test phrasing."], "pick": 1, "reason": "The permission covers a limited type of material."},
          {"name": "Edit history", "text": "“The wheel sometimes sticks” became “The mechanism is fundamentally unsafe”.", "claim": "The rewrite is just as cautious as the original observation.", "verdict": 1, "options": ["Keep the stronger claim for style.", "Describe the observed fault precisely."], "pick": 1, "reason": "A wheel that sometimes sticks became a claim about the whole machine."},
          {"name": "Response form", "text": "The team thanked us for the feedback. They have yet to test the suggested change.", "claim": "The suggested change will improve the prototype.", "verdict": 2, "options": ["Ask for a retest.", "Accept the thank-you."], "pick": 0, "reason": "Gratitude gives no performance result."}
        ],
        "claims": [3, 1, 0, 2],
        "edits": [2, 3, 0, 1],
        "reasons": [[1, 0, 3, 2], [0, 2, 1, 3], [2, 3, 0, 1], [2, 0, 3, 1]],
        "flow": [0, 1, 2, 3, 4, 5, 6, 7, 8],
        "display": [0, 2, 3, 1]
      },
      {
        "brief": "A week later the supervisor wants the same workflow for a scholarship recommendation. The stakes have changed. Decide what transfers.",
        "task": "Who needs to sign off?",
        "notes": [
          {"name": "Selection rules", "text": "Only the named supervisor may rate the applicant. The intern can supply dated observations.", "claim": "The intern can contribute evidence.", "verdict": 0, "options": ["Check the current scholarship rules first.", "Provide dated observations for the supervisor."], "pick": 1, "reason": "The roles carry different responsibilities."},
          {"name": "Draft letter", "text": "The generated letter calls the applicant “the best in five years”. We have records for this year’s group only.", "claim": "The placement records compare applicants across five years.", "verdict": 1, "options": ["Replace the ranking with a specific example.", "Provide dated observations for the supervisor."], "pick": 0, "reason": "We lack a basis for that comparison."},
          {"name": "Applicant request", "text": "“Please let me correct errors in my project dates before the letter goes out.”", "claim": "The applicant requests a factual check.", "verdict": 0, "options": ["Arrange a date check within the agreed process.", "Replace the ranking with a specific example."], "pick": 0, "reason": "Checking facts differs from controlling a judgement."},
          {"name": "Office policy", "text": "The scholarship policy is being updated. The placement’s editing rule covers workshop tasks only.", "claim": "The same AI editing permission applies here.", "verdict": 2, "options": ["Check the current scholarship rules first.", "Arrange a date check within the agreed process."], "pick": 0, "reason": "A change of purpose can change the boundary."}
        ],
        "claims": [2, 3, 0, 1],
        "edits": [1, 3, 2, 0],
        "reasons": [[2, 0, 3, 1], [0, 1, 3, 2], [0, 1, 3, 2], [0, 2, 1, 3]],
        "flow": [0, 1, 6, 5, 2, 3, 7, 4, 8],
        "display": [0, 3, 2, 1]
      }
    ]
  },
  "12-B2": {
    "reply": "A seminar guest calls the new study the final word. What result six months from now would change your conclusion?",
    "think": "What would you keep equal? How would you stop the first attempt giving away the second?",
    "title": "Better writing, weaker writers?",
    "decision": {
      "title": "A better draft or lasting learning?",
      "brief": "One study scored drafts made with AI. Another tested unaided writing two weeks later. Neither tracked how often students used AI at home.",
      "items": [
        {
          "ask": "Which result speaks most directly to independent writing later?",
          "options": [
            "Neither result",
            "The later writing test",
            "The draft scores"
          ],
          "answer": 1
        },
        {
          "ask": "Which result measures the quality of supported work?",
          "options": [
            "Neither result",
            "The later writing test",
            "The draft scores"
          ],
          "answer": 2
        },
        {
          "ask": "Which result could establish how much students practised at home?",
          "options": [
            "The later writing test",
            "The draft scores",
            "Neither result"
          ],
          "answer": 2
        }
      ],
      "hint": "Ask when the score was taken and what help was available then."
    },
    "rounds": [
      {
        "brief": "One study praises AI editing. Another warns that writers lose skill. You’ll defend a position at a seminar. Did the researchers score the writing or test the writer?",
        "task": "Did both teams test the same skill?",
        "notes": [
          {"name": "First paper", "text": "Markers gave higher scores to the final drafts revised with AI than to those revised without it.", "claim": "Essays revised with AI scored higher on the final draft.", "verdict": 0, "options": ["Extend the finding to independent performance.", "Limit the finding to the finished work."], "pick": 1, "reason": "The tool was present when quality was measured."},
          {"name": "Second paper", "text": "A different group wrote without any tools two weeks after training. Their structure scores fell slightly.", "claim": "The second test measured assisted editing.", "verdict": 1, "options": ["Combine both as supported writing.", "Separate later independent performance."], "pick": 1, "reason": "The second task removed support."},
          {"name": "Recruitment", "text": "In the second paper, volunteers chose their training route. Confidence differed at the start.", "claim": "AI training caused the lower score.", "verdict": 2, "options": ["Discuss how starting differences could matter.", "Describe the gap as a treatment effect."], "pick": 0, "reason": "The groups may differ for reasons beyond training."},
          {"name": "Measurement", "text": "The first panel scored overall quality. The second scored structure alone.", "claim": "The rubrics cover identical skills.", "verdict": 1, "options": ["Compare the criteria before comparing the scores.", "Compare the scores before comparing the criteria."], "pick": 0, "reason": "A narrow measure can move differently from an overall one."}
        ],
        "claims": [2, 0, 3, 1],
        "edits": [0, 3, 1, 2],
        "reasons": [[2, 0, 3, 1], [0, 3, 2, 1], [2, 1, 0, 3], [0, 2, 3, 1]],
        "flow": [0, 1, 7, 4, 2, 3, 5, 6, 8],
        "display": [2, 0, 1, 3]
      },
      {
        "brief": "A replication arrives late. A classmate wants to throw out both earlier studies. Decide what the new evidence really changes.",
        "task": "What would you tell the seminar?",
        "notes": [
          {"name": "Replication", "text": "A separate team assigned writers by chance and used the same delayed task for both groups.", "claim": "Writers could not choose their own group in the new study.", "verdict": 0, "options": ["Describe the range of plausible effects.", "Give weight to the allocation method."], "pick": 1, "reason": "Random assignment tackles one earlier concern."},
          {"name": "Result", "text": "The estimated difference is close to zero. The range of plausible values includes a small gain and a small loss.", "claim": "The study rules out any loss.", "verdict": 1, "options": ["Seek evidence involving multilingual writers.", "Describe the range of plausible effects."], "pick": 1, "reason": "A near-zero estimate still has uncertainty."},
          {"name": "Participants", "text": "All writers were experienced users working in their first language.", "claim": "The result transfers to students writing in another language.", "verdict": 2, "options": ["Seek evidence involving multilingual writers.", "State which longer-term finding would change my view."], "pick": 0, "reason": "The study population leaves a relevant gap."},
          {"name": "Follow-up", "text": "The team plans a six-month check next year. It has released only the two-week results.", "claim": "The longer study is still pending.", "verdict": 0, "options": ["Give weight to the allocation method.", "State which longer-term finding would change my view."], "pick": 1, "reason": "A future test can guide revision but supplies no results yet."}
        ],
        "claims": [3, 0, 2, 1],
        "edits": [0, 1, 3, 2],
        "reasons": [[2, 1, 0, 3], [3, 1, 2, 0], [2, 1, 0, 3], [2, 1, 0, 3]],
        "flow": [0, 6, 1, 4, 2, 7, 3, 5, 8],
        "display": [0, 3, 2, 1]
      }
    ]
  },
  "12-B3": {
    "reply": "A group asks, “If you fixed the software, why are we still waiting?” Explain what needs to happen for their case to be settled.",
    "think": "If you chaired the meeting, what could continue today? What would have to wait, and whose account would you check?",
    "title": "The grants list went live too soon",
    "decision": {
      "title": "Which payments can go ahead?",
      "brief": "One file type passed a new test. Three remain untested. A reviewer must approve any release. A separate team can correct missed payments.",
      "items": [
        {
          "ask": "What still needs technical testing?",
          "options": [
            "The reviewer",
            "The other three file types",
            "The corrections team"
          ],
          "answer": 1
        },
        {
          "ask": "Who can authorise a limited release if the evidence supports it?",
          "options": [
            "The corrections team",
            "The other three file types",
            "The reviewer"
          ],
          "answer": 2
        },
        {
          "ask": "Who can put right a payment that someone missed?",
          "options": [
            "The corrections team",
            "The reviewer",
            "The other three file types"
          ],
          "answer": 0
        }
      ],
      "hint": "A test result, permission to release and a remedy for harm serve different purposes."
    },
    "rounds": [
      {
        "brief": "A community arts fund has published a shortlist that excludes eligible groups. Payments are due soon. What must stop, and what support needs to stay open?",
        "task": "Who needs help first?",
        "notes": [
          {"name": "Incident log", "text": "Applications in one accepted file format reached the server but never reached the scoring list.", "claim": "Some applications reached the server but did not get scored.", "verdict": 0, "options": ["Compare received files with the scoring list.", "Compare scores within the final list."], "pick": 0, "reason": "Missing groups have no score to inspect."},
          {"name": "Payment queue", "text": "The awards are visible online. The payments have yet to leave the fund.", "claim": "Every award has already been paid.", "verdict": 1, "options": ["Treat scheduled payments as final.", "Hold affected payments during review."], "pick": 1, "reason": "There is still time to stop the next action."},
          {"name": "Support desk", "text": "A separate staffed phone service can take appeals without using the faulty tool.", "claim": "The appeal route can stay open.", "verdict": 0, "options": ["Suspend appeals with the payments.", "Keep a staffed contact route available."], "pick": 1, "reason": "Support can operate independently of the failure."},
          {"name": "Public post", "text": "The director says, “We are checking the scale of the problem.” No final count is available.", "claim": "Exactly twelve groups lost a place.", "verdict": 2, "options": ["Share the early count as the confirmed total.", "Say what is known and when to expect an update."], "pick": 1, "reason": "The size of the impact is still under review."}
        ],
        "claims": [2, 3, 0, 1],
        "edits": [1, 3, 0, 2],
        "reasons": [[1, 3, 0, 2], [1, 2, 3, 0], [2, 0, 3, 1], [1, 2, 3, 0]],
        "flow": [0, 7, 1, 5, 2, 6, 3, 4, 8],
        "display": [1, 0, 2, 3]
      },
      {
        "brief": "The supplier says the bug is fixed. Two groups are still waiting for a reply and payments are due tomorrow. Decide whether to restart.",
        "task": "Which payments can restart?",
        "notes": [
          {"name": "Supplier test", "text": "The fix worked on the file that caused the problem. Three other allowed formats remain untested.", "claim": "The supplier tested the fix on every allowed file format.", "verdict": 1, "options": ["Retest every format and the full handoff.", "Keep the affected outcomes open for review."], "pick": 0, "reason": "A narrow fix can miss another pathway.", "hint": "How many formats still need a test?"},
          {"name": "Appeals", "text": "Two groups submitted evidence before the deadline. Their cases are still open.", "claim": "Two groups appealed on time and are still waiting for decisions.", "verdict": 0, "options": ["Keep the affected outcomes open for review.", "Keep private reasons secure and share the process publicly."], "pick": 0, "reason": "A deadline for the fund cannot settle an unresolved claim."},
          {"name": "Replacement list", "text": "An independent panel restored eligible applications and saved the reasons in a restricted record.", "claim": "There is a record of the panel’s changes.", "verdict": 0, "options": ["Keep private reasons secure and share the process publicly.", "Get a recorded decision and test the stop procedure."], "pick": 0, "reason": "Public accountability can coexist with confidential case details."},
          {"name": "Restart meeting", "text": "The chair asked for a plan to undo the change and a person to monitor it. The meeting notes end there.", "claim": "The chair gave permission to restart.", "verdict": 2, "options": ["Retest every format and the full handoff.", "Get a recorded decision and test the stop procedure."], "pick": 1, "reason": "A restart needs someone accountable for acting if trouble returns."}
        ],
        "claims": [3, 1, 2, 0],
        "edits": [3, 1, 0, 2],
        "reasons": [[1, 3, 0, 2], [1, 0, 2, 3], [2, 0, 3, 1], [2, 1, 0, 3]],
        "flow": [0, 1, 2, 3, 4, 5, 6, 7, 8],
        "display": [2, 0, 3, 1]
      }
    ]
  },
};
