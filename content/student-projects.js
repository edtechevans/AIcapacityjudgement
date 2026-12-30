/* Fictional student projects. Each round has four records to inspect.
   verdict 0 = supported, 1 = contradicted, 2 = insufficient information.
   pick is the stronger edit. Lists of indices vary the order independently. */
const STUDENT_PROJECTS = {
  "6-A1": {
    "reply": "The science board has space for one photo. Would you choose the mystery tail or the picture of Bean? What would your caption say?",
    "title": "Is that really a leopard?",
    "rounds": [
      {
        "brief": "A blurry tail appears on the garden camera. The class wants to put the picture on the science board. Someone has already made a poster.",
        "task": "Label the camera display",
        "notes": [
          {"name": "Timer", "text": "The camera takes a photo every ten seconds, even when the garden is empty.", "claim": "The camera only takes a photo when something moves.", "verdict": 1, "options": ["Describe a fixed rule.", "Describe a tool that learns when to take pictures."], "pick": 0, "reason": "The gap stays the same whatever walks past.", "hint": "The garden is empty. Does the camera still take a photo?"},
          {"name": "Photo app", "text": "We showed the app hundreds of animal pictures with names. It uses patterns in them to suggest a name.", "claim": "The app learns from labelled pictures.", "verdict": 0, "options": ["Call the name a guess.", "Call the name a direct measurement."], "pick": 0, "reason": "The app learned from other pictures."},
          {"name": "First photo", "text": "All I can see is a tail behind a pot. The rest is out of sight.", "claim": "The animal has spots on its back.", "verdict": 2, "options": ["Draw in the spots on the display.", "Say we can’t see the animal’s back."], "pick": 1, "reason": "Part of the animal is hidden."},
          {"name": "Poster", "text": "“First leopard ever at our school!” The writing tool added that line. It had no access to school records.", "claim": "The tool checked our school records.", "verdict": 1, "options": ["Remove the word “first”.", "Keep “first” in the headline."], "pick": 0, "reason": "We have no history of earlier visits."}
        ],
        "claims": [2, 1, 3, 0],
        "edits": [1, 2, 0, 3],
        "reasons": [[0, 2, 3, 1], [3, 1, 0, 2], [3, 2, 0, 1], [3, 0, 2, 1]]
      },
      {
        "brief": "The next morning you find a much clearer picture. The app sounds certain again. This time you have the camera log.",
        "task": "Rewrite the caption",
        "notes": [
          {"name": "Camera log", "text": "Frame 19 shows a tail. Frame 20 shows a cat by the gate ten seconds later.", "claim": "Both pictures show the same animal.", "verdict": 2, "options": ["Label the frames separately.", "Join the frames as one animal’s journey."], "pick": 0, "reason": "Something else could have walked in."},
          {"name": "App history", "text": "We cropped frame 20 three ways. The app gave each version a different name.", "claim": "The app gave different names for different crops of the same photo.", "verdict": 0, "options": ["Report just the last name.", "Record which crop we used."], "pick": 1, "reason": "Changing how much of the photo we showed changed the guess."},
          {"name": "Science guide", "text": "Check the ears and tail together. Several animals have the same ring on their tails.", "claim": "One tail ring is enough to identify the animal.", "verdict": 1, "options": ["Compare two features.", "Check the tail alone."], "pick": 0, "reason": "Several animals can share a mark."},
          {"name": "Keeper’s note", "text": "“I recognise the blue collar in frame 20. That’s our cat, Bean.”", "claim": "Someone recognised the collar.", "verdict": 0, "options": ["Credit the camera for the name Bean.", "Credit the keeper for the name Bean."], "pick": 1, "reason": "A person supplied the pet’s name."}
        ],
        "claims": [2, 1, 3, 0],
        "edits": [2, 1, 0, 3],
        "reasons": [[2, 0, 3, 1], [1, 2, 3, 0], [1, 2, 3, 0], [1, 2, 0, 3]]
      }
    ]
  },
  "6-A2": {
    "reply": "Your buddy messages, “I’m at the music doors now.” What’s the shortest reply that would get them to the right room?",
    "title": "Which left?",
    "rounds": [
      {
        "brief": "Your new buddy needs directions to the art room. You send a route from an AI tool. Five minutes later your buddy ends up at the pool.",
        "task": "Write a better request for directions",
        "notes": [
          {"name": "Voice message", "text": "“I’m starting at the library doors, facing the trees. How do I get to the art room?”", "claim": "Your buddy is starting at the art room.", "verdict": 1, "options": ["Start at the art room door.", "Start at the library, facing the trees."], "pick": 1, "reason": "Left and right depend on where you face."},
          {"name": "Class map", "text": "The art room is next to the blue stairs on floor 2. The lift is by the pool.", "claim": "The stairs have a colour you can use.", "verdict": 0, "options": ["Name the blue stairs.", "Use the pool as the final landmark."], "pick": 0, "reason": "A visible colour helps identify the right stairs."},
          {"name": "First reply", "text": "“Continue towards the designated creative space.” My buddy asked what “designated” means.", "claim": "Your buddy understands the word “creative”.", "verdict": 2, "options": ["Ask for a more formal message.", "Ask for everyday words."], "pick": 1, "reason": "One word has already stopped the reader.", "hint": "Which word did your buddy ask about? What do we know about the other words?"},
          {"name": "Phone screen", "text": "Only the first three short lines show up on the watch. The rest need a tap.", "claim": "Four short lines fit without a tap.", "verdict": 1, "options": ["Ask for four lines on one screen.", "Ask for three short steps."], "pick": 1, "reason": "The watch only shows three lines at once."}
        ],
        "claims": [3, 0, 2, 1],
        "edits": [1, 3, 2, 0],
        "reasons": [[3, 1, 2, 0], [3, 1, 2, 0], [0, 2, 1, 3], [2, 1, 0, 3]]
      },
      {
        "brief": "Your buddy tries the new directions on a rainy afternoon. One door is locked. Change your request before you send it again.",
        "task": "Fix the rainy day version",
        "notes": [
          {"name": "Door sign", "text": "The garden path closes when it rains. Take the covered walkway past music.", "claim": "There is a route under a roof.", "verdict": 0, "options": ["Shorten the garden route.", "Add the covered route to the prompt."], "pick": 1, "reason": "The outdoor path is closed."},
          {"name": "Buddy’s reply", "text": "“I got to music. I can see two sets of doors.”", "claim": "Both sets of doors lead to the art room.", "verdict": 2, "options": ["Ask for a way to tell the doors apart.", "Say to choose either door."], "pick": 0, "reason": "There are two possible turns."},
          {"name": "Duty teacher", "text": "“The doors with round windows lead to art. The other doors lead outside.”", "claim": "The doors to the art room have square windows.", "verdict": 1, "options": ["Mention the round windows.", "Mention square windows."], "pick": 0, "reason": "The window shape tells the doors apart."},
          {"name": "Test walk", "text": "Bo followed the directions to the art room on Tuesday without asking for help. His sister will try tomorrow.", "claim": "Bo reached the art room without asking for help.", "verdict": 0, "options": ["Say who has tried the route so far.", "Say both readers reached art."], "pick": 0, "reason": "The second walk has yet to happen."}
        ],
        "claims": [3, 1, 0, 2],
        "edits": [3, 1, 0, 2],
        "reasons": [[0, 2, 3, 1], [2, 0, 3, 1], [3, 0, 1, 2], [0, 3, 1, 2]]
      }
    ]
  },
  "6-A3": {
    "reply": "“Can we take the signs down now?” asks the lunch helper. Which sign would you keep? What would convince you it works?",
    "title": "The mountain of cups",
    "rounds": [
      {
        "brief": "By Friday the lost cup shelf is full again. You have a box of scrap card, a pen and ten minutes before lunch.",
        "task": "Make a plan for the shelf",
        "notes": [
          {"name": "Shelf count", "text": "There are 16 cups here. Only four have names. Most are the same school colour.", "claim": "Most cups have names.", "verdict": 1, "options": ["Try drawing different lid shapes.", "Sort all cups by name."], "pick": 0, "reason": "Twelve cups have no name."},
          {"name": "My sketch", "text": "I drew a big arrow pointing to the shelf before I asked the tool for help.", "claim": "The arrow was my idea.", "verdict": 0, "options": ["List the arrow as an AI idea.", "Keep the arrow in my sketch notes."], "pick": 1, "reason": "The drawing came first."},
          {"name": "AI suggestion", "text": "Print a photo of every lost cup and stick it on a board.", "claim": "There is a printer nearby.", "verdict": 2, "options": ["Use the picture idea with hand drawings.", "Plan to print all the photos at lunch."], "pick": 0, "reason": "We only know we have card and a pen."},
          {"name": "Lunch helper", "text": "“Please leave the front of the shelf clear. The trolley comes through here.”", "claim": "The helper wants a sign on the floor in front of the shelf.", "verdict": 1, "options": ["Put the sign above the shelf.", "Stand the sign in front."], "pick": 0, "reason": "The trolley needs space."}
        ],
        "claims": [2, 0, 1, 3],
        "edits": [1, 3, 0, 2],
        "reasons": [[0, 2, 3, 1], [0, 3, 1, 2], [3, 2, 0, 1], [2, 3, 1, 0]]
      },
      {
        "brief": "Your first signs are up. At lunch you stand back and watch. A few things go wrong.",
        "task": "Redesign the signs",
        "notes": [
          {"name": "Rain", "text": "Rain ran down the wall. I could hardly read two labels after the ink faded. Under the shelf it stayed dry.", "claim": "Some labels were hard to read after rain.", "verdict": 0, "options": ["Move labels under the shelf edge.", "Add more ink in the same spot."], "pick": 0, "reason": "The wall gets wet."},
          {"name": "Little reader", "text": "“I thought the arrow meant give your cup away.” She put her own cup down.", "claim": "The arrow made the meaning clear to this reader.", "verdict": 1, "options": ["Add a picture of someone collecting a cup.", "Make the arrow twice as big."], "pick": 0, "reason": "The reader thought the sign was asking for more cups."},
          {"name": "Day count", "text": "On Monday three cups went home. On Tuesday seven went home. We added signs on Tuesday.", "claim": "The signs caused the whole increase.", "verdict": 2, "options": ["Promise four extra returns every day.", "Compare several more lunch times."], "pick": 1, "reason": "Two days can differ for other reasons."},
          {"name": "Team notes", "text": "Our classmate Jo changed the pictures. The group tried Jo’s new version after lunch.", "claim": "A classmate changed the design.", "verdict": 0, "options": ["Show Jo’s changes next to the first sketch.", "Show the tool’s suggestion as the finished design."], "pick": 0, "reason": "The final pictures came from a classmate."}
        ],
        "claims": [3, 0, 1, 2],
        "edits": [2, 0, 3, 1],
        "reasons": [[3, 1, 0, 2], [3, 0, 1, 2], [3, 2, 1, 0], [2, 0, 3, 1]]
      }
    ]
  },
  "6-B1": {
    "reply": "The canteen manager says, “Why should I change lunch for everyone?” How could you answer without inventing a number?",
    "title": "Don’t give away the ending",
    "rounds": [
      {
        "brief": "Your group is writing to the canteen about a longer lunch. You want a hint. The chat window fills with a whole letter.",
        "task": "Choose how to practise",
        "notes": [
          {"name": "Board", "text": "Our goal today is to give a reason and support it with an example.", "claim": "Today’s main goal is to practise spelling.", "verdict": 1, "options": ["Spend the session fixing spelling.", "Choose my own reason and example."], "pick": 1, "reason": "The writer needs to explain why and give an example."},
          {"name": "First draft", "text": "“Please give us more lunch time.” That’s all I have written.", "claim": "The writer has made a request.", "verdict": 0, "options": ["Add a reason to my request.", "Start by adding a second request."], "pick": 0, "reason": "The reader still needs to know why."},
          {"name": "Chat reply", "text": "“We need more time because the queue takes ten minutes.” The chat made up the number.", "claim": "The queue really takes ten minutes.", "verdict": 2, "options": ["Time the queue before using the number.", "Use ten minutes as a measured fact."], "pick": 0, "reason": "The chat gave a number without measuring the wait."},
          {"name": "Teacher note", "text": "“Ask for a question if you get stuck. Write the letter yourself.”", "claim": "A question is allowed.", "verdict": 0, "options": ["Ask for a new opening paragraph.", "Ask what a reader might wonder."], "pick": 1, "reason": "A question leaves the writing to me."}
        ],
        "claims": [0, 3, 2, 1],
        "edits": [1, 0, 2, 3],
        "reasons": [[3, 1, 2, 0], [2, 0, 1, 3], [0, 3, 2, 1], [1, 0, 3, 2]]
      },
      {
        "brief": "The next day you need to make a different argument about library time. You get one more chance to ask for help.",
        "task": "Try the skill again",
        "notes": [
          {"name": "Library slip", "text": "The library closes at four. Football ends at ten past four.", "claim": "Players have ten minutes to visit after football.", "verdict": 1, "options": ["Tell readers football ends before the library closes.", "Work out what players miss."], "pick": 1, "reason": "The order of the times matters."},
          {"name": "My attempt", "text": "“Some players can’t borrow after practice.” I wrote this with the chat closed.", "claim": "The writer made a first attempt without the chat.", "verdict": 0, "options": ["Replace it before I compare drafts.", "Keep this attempt to compare later."], "pick": 1, "reason": "I can compare my own sentence with a later version."},
          {"name": "Reader comment", "text": "“Which players? Is this every day?” The reader has only seen the first line.", "claim": "Football happens every day.", "verdict": 2, "options": ["Use “every day” in the letter.", "Check the club timetable."], "pick": 1, "reason": "A reader’s question is still open."},
          {"name": "Last hint", "text": "“You might add one example.” No words for the letter came with the hint.", "claim": "The hint includes an example for the letter.", "verdict": 1, "options": ["Pick a detail from the library slip.", "Credit the tool with writing the example."], "pick": 0, "reason": "The hint leaves a choice for the writer."}
        ],
        "claims": [0, 3, 1, 2],
        "edits": [0, 3, 2, 1],
        "reasons": [[0, 2, 1, 3], [1, 2, 0, 3], [1, 2, 3, 0], [3, 1, 0, 2]]
      }
    ]
  },
  "6-B2": {
    "reply": "A visitor asks, “Will I see 23 kinds today?” What would you say as you walk past the sign together?",
    "title": "250 butterflies. Or 250 kinds?",
    "rounds": [
      {
        "brief": "The park display is ready to print. The headline says there are 250 kinds of butterfly. A classmate has a different number.",
        "task": "Edit the park sign",
        "notes": [
          {"name": "Chat answer", "text": "“Moonview Park has 250 kinds of butterfly.” The answer gives no source.", "claim": "The answer names its source.", "verdict": 1, "options": ["Cite the answer as a park report.", "Ask where the number came from."], "pick": 1, "reason": "There is no report to open yet."},
          {"name": "Count sheet", "text": "Our class counted 250 individual butterflies in May. Some were the same kind.", "claim": "The count includes repeats of a kind.", "verdict": 0, "options": ["Use 250 for the butterflies our class counted.", "Use 250 for different kinds."], "pick": 0, "reason": "Counting animals and counting kinds give different totals."},
          {"name": "Photo album", "text": "The class took pictures on one path on a single morning.", "claim": "The class saw every kind in the park.", "verdict": 2, "options": ["Describe the whole park as checked.", "Describe the part we visited."], "pick": 1, "reason": "Other paths may have different butterflies."},
          {"name": "Guide’s message", "text": "“I can check our list when I return on Friday.”", "claim": "The guide has offered to help.", "verdict": 0, "options": ["Print the promised list today.", "Wait for the guide to check the list."], "pick": 1, "reason": "The guide offered to check the list on Friday."}
        ],
        "claims": [1, 3, 2, 0],
        "edits": [3, 2, 0, 1],
        "reasons": [[1, 2, 3, 0], [2, 3, 0, 1], [3, 0, 2, 1], [3, 1, 0, 2]]
      },
      {
        "brief": "Park staff send their own list. Their walk was separate from the class count. What can you put on the small label beside the photo?",
        "task": "Update the label",
        "notes": [
          {"name": "Park list", "text": "In May, park staff recorded 23 kinds of butterfly on three paths.", "claim": "Staff saw exactly 23 individual butterflies in May.", "verdict": 2, "options": ["Write “23 kinds of butterfly in May”.", "Write “23 butterflies in total in May”."], "pick": 0, "reason": "The list counts kinds. There could be several butterflies of each kind.", "hint": "What does 23 count? Could the staff have seen two butterflies of the same kind?"},
          {"name": "Old leaflet", "text": "Last year’s June walk found 19 kinds. It followed the river path only.", "claim": "Last year’s walk covered three paths.", "verdict": 1, "options": ["Show the two walks separately.", "Say the park gained four kinds."], "pick": 0, "reason": "Last year’s group walked just one path in a different month.", "hint": "How many paths did the group visit last June?"},
          {"name": "News post", "text": "“23 kinds spotted!” The only link opens the park staff’s list again.", "claim": "The link opens a survey by a different team.", "verdict": 1, "options": ["Count this as two surveys.", "Count this as one survey."], "pick": 1, "reason": "The post links back to the park survey.", "hint": "Follow the link. Whose list opens?"},
          {"name": "Correction", "text": "The guide writes, “Please add the month. Different butterflies visit at other times.”", "claim": "The season matters to the count.", "verdict": 0, "options": ["Give one total for every month.", "Leave the month on the label."], "pick": 1, "reason": "Visitors may see different kinds later."}
        ],
        "claims": [3, 1, 0, 2],
        "edits": [2, 3, 1, 0],
        "reasons": [[2, 3, 1, 0], [1, 2, 0, 3], [0, 2, 1, 3], [2, 1, 3, 0]]
      }
    ]
  },
  "6-B3": {
    "reply": "“Can’t we show it just once?” asks the captain. What could the club put on screen today that everyone could enjoy?",
    "title": "The missing goalkeeper",
    "rounds": [
      {
        "brief": "A player is away. You want a funny story for the team page. A writing tool asks for the player’s name and why they missed the match. Use only the made-up details here.",
        "task": "Plan a safe story",
        "notes": [
          {"name": "Team chat", "text": "“I’ll tell the coach why I’m away. Please keep it private.”", "claim": "The player wants the team to publish the reason.", "verdict": 1, "options": ["Use the reason without the name.", "Leave the reason out."], "pick": 1, "reason": "The player asked for privacy."},
          {"name": "Story idea", "text": "Our goalkeeper is a flying dumpling who guards the moon. We invented the whole thing.", "claim": "The moon story is made up.", "verdict": 0, "options": ["Build the character from the absent player.", "Use the flying dumpling."], "pick": 1, "reason": "The story works without a real person."},
          {"name": "Tool box", "text": "There’s a space for a full name. It says “optional”.", "claim": "The box needs a real name.", "verdict": 1, "options": ["Leave that space empty.", "Fill in the team list."], "pick": 0, "reason": "The box can be skipped."},
          {"name": "Class rule", "text": "Our teacher approved a story tool for made-up scenes in this lesson.", "claim": "The teacher has approved the tool for team photos.", "verdict": 2, "options": ["Upload the team picture too.", "Stay with an invented scene."], "pick": 1, "reason": "We know the teacher approved made-up scenes. We need to ask about photos."}
        ],
        "claims": [1, 2, 0, 3],
        "edits": [2, 1, 0, 3],
        "reasons": [[2, 0, 1, 3], [1, 0, 2, 3], [1, 2, 0, 3], [1, 2, 0, 3]]
      },
      {
        "brief": "The story is ready. Now the club wants to put it on a public screen instead of showing it in class.",
        "task": "Decide what can go on screen",
        "notes": [
          {"name": "Artist’s note", "text": "“You can show my drawing in our classroom.”", "claim": "The artist has also agreed to show the drawing in public.", "verdict": 2, "options": ["Ask about the new audience.", "Use the classroom yes for the screen."], "pick": 0, "reason": "The audience has changed.", "hint": "Where did the artist say you could show it?"},
          {"name": "Photo corner", "text": "In the corner of the club photo you can read three names on bags.", "claim": "The picture includes personal details.", "verdict": 0, "options": ["Use a new drawing with no bags.", "Cover faces and keep the bags."], "pick": 0, "reason": "Names can identify people too."},
          {"name": "Second message", "text": "“I changed my mind. Please take my voice out of the clip.”", "claim": "The speaker wants us to keep the voice recording in the clip.", "verdict": 1, "options": ["Remove the recording.", "Play the voice more quietly."], "pick": 0, "reason": "The speaker withdrew permission."},
          {"name": "Coach", "text": "“Send the finished version to me first. I’ll check it before it goes up.”", "claim": "The coach will check the story before it goes on screen.", "verdict": 0, "options": ["Wait for the coach’s check.", "Put it up while the coach reads."], "pick": 0, "reason": "The check comes before sharing."}
        ],
        "claims": [1, 0, 3, 2],
        "edits": [1, 0, 2, 3],
        "reasons": [[3, 0, 2, 1], [2, 1, 3, 0], [3, 1, 2, 0], [3, 2, 1, 0]]
      }
    ]
  },
  "7-A1": {
    "reply": "A Grade 3 visitor holds out a wet leaf. How would you explain the app’s limits without using the word “data”?",
    "title": "The leaf that changed its name",
    "rounds": [
      {
        "brief": "You move the same leaf from under a tree into the sun. The app changes its answer. How can you find out why?",
        "task": "Set up a fair test",
        "notes": [
          {"name": "Photo roll", "text": "All 20 maple pictures in the training set were taken in shade. All 20 oak pictures were in sunlight.", "claim": "Both kinds were shown in sun and shade.", "verdict": 1, "options": ["Double the current set by copying it.", "Add sunny maples and shaded oaks."], "pick": 1, "reason": "The app could use brightness as a clue."},
          {"name": "Field note", "text": "One leaf got two labels. I changed the light and stood further away for the second photo.", "claim": "Light alone caused the change.", "verdict": 2, "options": ["Move further away again in the sun.", "Keep the distance the same next time."], "pick": 1, "reason": "Two things changed together."},
          {"name": "Garden labels", "text": "The gardener checked the names on the trees before we collected leaves.", "claim": "We have names to compare with the guesses.", "verdict": 0, "options": ["Use the app’s first guess as our check.", "Use the gardener’s labels as our check."], "pick": 1, "reason": "Someone checked the trees separately."},
          {"name": "Test folder", "text": "Ten pictures are marked “Keep for later”. The model has never seen them.", "claim": "These ten helped train the model.", "verdict": 1, "options": ["Add them before testing on them.", "Use these for the final test."], "pick": 1, "reason": "Fresh examples test what the model learned."}
        ],
        "claims": [3, 0, 2, 1],
        "edits": [1, 3, 0, 2],
        "reasons": [[3, 1, 0, 2], [2, 0, 3, 1], [1, 2, 0, 3], [1, 2, 0, 3]]
      },
      {
        "brief": "A new version is ready. The gardening club wants a sticker saying “Works in any weather”. Read the results before ordering it.",
        "task": "Report the results",
        "notes": [
          {"name": "Shade results", "text": "In the shade, the first version got 8 out of 10 right. The new one got 8 out of 10 right.", "claim": "The score in the shade stayed the same.", "verdict": 0, "options": ["Claim a gain in both conditions.", "Report no change in shade."], "pick": 1, "reason": "The two shade scores match."},
          {"name": "Sun results", "text": "The new version got 7 of 10 right in sun. The first got 3 of 10 right.", "claim": "The new version missed seven sunny leaves.", "verdict": 1, "options": ["Report four more correct guesses.", "Report seven extra correct guesses."], "pick": 0, "reason": "Subtract the earlier score from the new one."},
          {"name": "Weather log", "text": "Every test was on a dry day. The next garden walk may be wet.", "claim": "Wet leaves will get the same score.", "verdict": 2, "options": ["Print the all-weather sticker now.", "Try wet leaves before ordering the sticker."], "pick": 1, "reason": "Rain could change how the leaves look."},
          {"name": "Wrong guesses", "text": "Three errors in sun were all young leaves. We tested no other young leaves in sun.", "claim": "The app missed every young leaf we tested in sunlight.", "verdict": 0, "options": ["Remove young leaves from the report.", "Collect more young leaves to investigate."], "pick": 1, "reason": "A small group did badly despite the gain."}
        ],
        "claims": [2, 3, 1, 0],
        "edits": [2, 1, 3, 0],
        "reasons": [[1, 2, 0, 3], [3, 2, 1, 0], [3, 1, 2, 0], [0, 1, 3, 2]]
      }
    ]
  },
  "7-A2": {
    "reply": "Someone wants to plant trees outside every classroom based on your readings. Which part of that idea would you be ready to defend?",
    "title": "Can we actually answer that?",
    "rounds": [
      {
        "brief": "“Why is the city so hot?” gets you five impressive titles from a chatbot. Your group has two thermometers and one lunch break.",
        "task": "Plan a question you can test",
        "notes": [
          {"name": "Equipment", "text": "The science office lent us two matching thermometers until 1 pm.", "claim": "We can measure two places at once.", "verdict": 0, "options": ["Compare shade today with open ground next week.", "Compare shade and open ground at noon."], "pick": 1, "reason": "Our equipment is available for one lunch."},
          {"name": "Map", "text": "The covered court has a metal roof. The grass beside it has trees and a pond.", "claim": "Trees alone explain any difference here.", "verdict": 2, "options": ["Compare the court with grass by the pond.", "Compare two spots on the same path."], "pick": 1, "reason": "Several features differ at the court."},
          {"name": "Reading list", "text": "We searched the library catalogue for five titles. We found three. The other two searches gave no match.", "claim": "Our search found all five titles.", "verdict": 1, "options": ["Check the other two titles before using them.", "Include all five in the source count."], "pick": 0, "reason": "We could only match three of the five titles.", "hint": "How many titles did this search find? A book could still exist somewhere else."},
          {"name": "Teacher reply", "text": "“Your question must name a place, a time and what you’ll measure.”", "claim": "A city name alone meets the brief.", "verdict": 1, "options": ["Ask about air temperature on our path at noon.", "Ask why some cities feel warmer."], "pick": 0, "reason": "The brief calls for something measurable."}
        ],
        "claims": [1, 3, 2, 0],
        "edits": [3, 0, 2, 1],
        "reasons": [[1, 3, 2, 0], [3, 2, 0, 1], [2, 1, 3, 0], [0, 3, 2, 1]]
      },
      {
        "brief": "You come back with readings and a phone full of links. Your partner wants to say trees cool every part of Guangzhou.",
        "task": "Write the research note",
        "notes": [
          {"name": "Notebook", "text": "At noon the shady end read 29°C. The sunny end read 32°C.", "claim": "At noon the sunny end was three degrees warmer.", "verdict": 0, "options": ["Report a daily drop of three degrees.", "Report a three-degree gap at noon."], "pick": 1, "reason": "The measurements cover one point in time."},
          {"name": "Library article", "text": "The authors measured surface temperature on roofs in another city.", "claim": "The article measures the air above our path.", "verdict": 1, "options": ["Treat the study as a repeat of our test.", "Explain the difference in what was measured."], "pick": 1, "reason": "A roof surface and the air can differ."},
          {"name": "Shared link", "text": "The link in our group chat goes back to the same library article.", "claim": "Our link repeats an earlier source.", "verdict": 0, "options": ["Give that study one entry.", "Give each link a separate study number."], "pick": 0, "reason": "The address leads to the same authors’ work."},
          {"name": "Weather diary", "text": "There are no readings for cloudy days or weekends.", "claim": "The same gap appears on cloudy days.", "verdict": 2, "options": ["Suggest a cloudy day follow-up.", "Describe the result as true in all weather."], "pick": 0, "reason": "The diary leaves part of the question open."}
        ],
        "claims": [3, 0, 2, 1],
        "edits": [2, 3, 1, 0],
        "reasons": [[3, 2, 1, 0], [1, 2, 3, 0], [2, 3, 0, 1], [0, 1, 3, 2]]
      }
    ]
  },
  "7-A3": {
    "reply": "The editor can give you just one line on the cover. How would you make the bus story sound like you?",
    "title": "That sounds nothing like me",
    "rounds": [
      {
        "brief": "You wrote a short piece for the school magazine about the late bus. After an AI edit, your friend asks why you want the bus cancelled.",
        "task": "Recover the writer’s meaning",
        "notes": [
          {"name": "Notebook", "text": "“I want to keep the late bus. Could it leave ten minutes later on rehearsal days?”", "claim": "The writer wants the school to cancel the late bus.", "verdict": 1, "options": ["Ask for a change on rehearsal days.", "Ask the school to end the service."], "pick": 0, "reason": "The writer wants to keep riding.", "hint": "What does the writer want to change about the bus?"},
          {"name": "Auto edit", "text": "“The entire student body demands a new schedule.” No survey came with the draft.", "claim": "Most students agree with the writer.", "verdict": 2, "options": ["Speak for everyone in school.", "Speak for myself."], "pick": 1, "reason": "We only have one person’s view."},
          {"name": "Friend", "text": "“I loved the bit where you ran down the stairs with one shoe in your hand.”", "claim": "A reader remembers a particular detail.", "verdict": 0, "options": ["Replace the scene with “I was delayed”.", "Keep the shoe story."], "pick": 1, "reason": "The small detail stayed with the reader."},
          {"name": "Style note", "text": "First person is fine. Our shortest pieces are 80 words.", "claim": "The magazine bans “I”.", "verdict": 1, "options": ["Change every “I” to “the author”.", "Use my usual voice."], "pick": 1, "reason": "The editor allows first person."}
        ],
        "claims": [1, 2, 0, 3],
        "edits": [2, 0, 1, 3],
        "reasons": [[3, 1, 0, 2], [1, 0, 2, 3], [2, 0, 1, 3], [0, 3, 1, 2]]
      },
      {
        "brief": "The magazine editor sends a proof. It fits the page now, but a few small words have changed again.",
        "task": "Send the final edits",
        "notes": [
          {"name": "Proof", "text": "My draft said “sometimes”. The printed line now says “always”.", "claim": "The edit says this happens more often.", "verdict": 0, "options": ["Restore “sometimes”.", "Approve the stronger word."], "pick": 0, "reason": "“Always” means every time. “Sometimes” leaves room for exceptions."},
          {"name": "Rehearsal log", "text": "In the last four weeks I missed the bus twice.", "claim": "The writer missed the bus four times in four weeks.", "verdict": 1, "options": ["Use one miss for each week.", "Use the recorded count."], "pick": 1, "reason": "Weeks and missed rides are different counts."},
          {"name": "Driver’s message", "text": "“I’ll ask the office about a later run.”", "claim": "The office has agreed to run the bus later.", "verdict": 2, "options": ["Say the driver will ask.", "Announce the new time."], "pick": 0, "reason": "The driver has offered to ask. We still need the office’s answer."},
          {"name": "Author box", "text": "The magazine asks writers to name any tool that helped with editing and say what it did.", "claim": "The editor wants a description of the help.", "verdict": 0, "options": ["Put only my name under the story.", "Mention AI suggestions and my corrections."], "pick": 1, "reason": "The reader needs to know how the draft changed."}
        ],
        "claims": [2, 1, 3, 0],
        "edits": [0, 2, 1, 3],
        "reasons": [[1, 2, 3, 0], [1, 2, 3, 0], [2, 3, 1, 0], [1, 3, 0, 2]]
      }
    ]
  },
  "7-B1": {
    "reply": "Your teammate has thirty seconds before they speak. Give them a hint that leaves the best bit for them to work out.",
    "title": "One more hint?",
    "rounds": [
      {
        "brief": "You can explain your opinion with the chat open. When the screen goes dark you lose your next sentence. Your debate is on Friday.",
        "task": "Choose a practice routine",
        "notes": [
          {"name": "Debate card", "text": "Judges listen for a view, a reason and an example. They won’t score speed.", "claim": "Talking faster earns a point.", "verdict": 1, "options": ["Practise linking a reason to an example.", "Aim to finish first."], "pick": 0, "reason": "The scoring guide rewards the link."},
          {"name": "Chat history", "text": "I asked for a hint. The reply gave a complete speech with three reasons.", "claim": "The reply did more than give a hint.", "verdict": 0, "options": ["Ask for a shorter complete speech.", "Ask for one question about my view."], "pick": 1, "reason": "Even a short speech supplies the argument."},
          {"name": "First recording", "text": "I heard my opinion, then “because, um…” and then my example. I skipped the reason.", "claim": "The recording includes a clear reason.", "verdict": 1, "options": ["Add another opening line.", "Practise saying why I hold that view."], "pick": 1, "reason": "The gap comes after “because”."},
          {"name": "Partner", "text": "“I’ll listen tomorrow with your notes turned over.”", "claim": "The speaker can already give the speech without notes.", "verdict": 2, "options": ["Book the no-notes trial.", "Mark independent practice as passed."], "pick": 0, "reason": "The trial has yet to happen."}
        ],
        "claims": [0, 2, 1, 3],
        "edits": [0, 1, 3, 2],
        "reasons": [[3, 0, 1, 2], [2, 0, 3, 1], [2, 3, 1, 0], [3, 0, 2, 1]]
      },
      {
        "brief": "Friday’s motion changes from school uniforms to lunch queues. Look at what happened without the screen.",
        "task": "Plan the next round",
        "notes": [
          {"name": "Judge notes", "text": "The student gave one reason without a prompt. A teammate supplied the example.", "claim": "The student made part of the argument alone.", "verdict": 0, "options": ["Credit the whole speech as independent.", "Credit the reason as independent."], "pick": 1, "reason": "Two people contributed different parts."},
          {"name": "New topic", "text": "No one had seen the lunch question before the debate.", "claim": "The team practised this exact lunch question before the debate.", "verdict": 1, "options": ["Count it as a repeat of the uniform speech.", "Use this as a test on a fresh topic."], "pick": 1, "reason": "The question was a surprise."},
          {"name": "Replay", "text": "On the second try I gave my own example after a friend asked “When did that happen?”", "claim": "A question helped the speaker find an example.", "verdict": 0, "options": ["Try the same move with less help.", "Have the friend supply a full example next time."], "pick": 0, "reason": "A small prompt left the thinking to the speaker."},
          {"name": "Practice diary", "text": "Both tries happened on Friday. There’s a blank page for Monday.", "claim": "The speaker will remember the skill on Monday.", "verdict": 2, "options": ["Check again after the weekend.", "Skip the delayed check."], "pick": 0, "reason": "Performance today may fade."}
        ],
        "claims": [3, 1, 2, 0],
        "edits": [1, 2, 3, 0],
        "reasons": [[2, 0, 1, 3], [3, 2, 0, 1], [2, 1, 3, 0], [3, 2, 0, 1]]
      }
    ]
  },
  "7-B2": {
    "reply": "A friend asks, “So can we skate after school?” What do you know about getting in today? What would you check before leaving?",
    "title": "Three posts, one rumour",
    "rounds": [
      {
        "brief": "Three accounts say the old riverside skate park will close forever. Your friends are planning a farewell session. You have a small window to check.",
        "task": "Trace the rumour",
        "notes": [
          {"name": "Original post", "text": "The whole post reads “North gate locked at 8 this morning.” The photo shows a chain on that gate.", "claim": "The first post says the whole park will close forever.", "verdict": 1, "options": ["Call it a permanent closure.", "Quote what the photo shows."], "pick": 1, "reason": "A locked entrance tells us about that moment.", "hint": "Read the whole post. Which gate and which time does it mention?"},
          {"name": "Fan account", "text": "“End of an era?” The fan account reposted the first photo with the original name still on it.", "claim": "The account reused someone’s image.", "verdict": 0, "options": ["Count another person at the gate.", "Link it back to the first picture."], "pick": 1, "reason": "A repost adds no second visit."},
          {"name": "Sports blog", "text": "“I’m away this week. I haven’t been to the park. Here’s the fan account’s post.”", "claim": "The blogger saw the gate in person today.", "verdict": 1, "options": ["Follow the link back another step.", "List the blog as an eyewitness."], "pick": 0, "reason": "The writer relied on another account."},
          {"name": "Park calendar", "text": "The calendar lists work on the gate this month without a finish date.", "claim": "The gate will open this Saturday.", "verdict": 2, "options": ["Ask the park office for the date.", "Set a Saturday return date."], "pick": 0, "reason": "The month alone leaves the day open."}
        ],
        "claims": [3, 0, 1, 2],
        "edits": [3, 1, 0, 2],
        "reasons": [[3, 0, 1, 2], [2, 0, 1, 3], [0, 2, 1, 3], [3, 0, 2, 1]]
      },
      {
        "brief": "A reader sends an older screenshot and a new voice message. The group chat is asking for an update.",
        "task": "Prepare a correction",
        "notes": [
          {"name": "Screenshot", "text": "The top line says “Works complete”. In the corner the year is two years ago.", "claim": "The screenshot is dated this week.", "verdict": 1, "options": ["Look for a current notice.", "Use the old headline as today’s update."], "pick": 0, "reason": "The headline is two years old."},
          {"name": "Voice note", "text": "A friend says, “I walked through the south gate at 4 today.”", "claim": "A friend says they used the south gate today.", "verdict": 0, "options": ["Attribute the report to the friend.", "Say the office announced full access."], "pick": 0, "reason": "A personal visit covers one entrance."},
          {"name": "Office notice", "text": "The north gate is shut for repairs until Friday. The south gate remains open.", "claim": "The office gives a reason for the closure.", "verdict": 0, "options": ["Repeat that the whole park is closed.", "Correct the rumour with the gate names."], "pick": 1, "reason": "The two entrances have different arrangements."},
          {"name": "Future plans", "text": "The office says next year’s plans are still being discussed.", "claim": "The park will stay open next year.", "verdict": 2, "options": ["Promise access next year.", "Limit the correction to this week."], "pick": 1, "reason": "A discussion can still go either way.", "hint": "The office is still discussing next year. Do we know the result?"}
        ],
        "claims": [1, 0, 3, 2],
        "edits": [1, 0, 3, 2],
        "reasons": [[3, 1, 2, 0], [3, 0, 1, 2], [3, 2, 1, 0], [1, 0, 2, 3]]
      }
    ]
  },
  "7-B3": {
    "reply": "The printer offers ten free stickers if you agree right now. How would you answer with the artist’s note in front of you?",
    "title": "Can I use your dragon?",
    "rounds": [
      {
        "brief": "Your classmate drew the dragon for a team shirt. Someone wants to put it through an AI image tool and sell stickers at the fair.",
        "task": "Decide what the team can make",
        "notes": [
          {"name": "Sketchbook", "text": "Wei drew the first dragon, signed it and kept the pencil sketches.", "claim": "Wei created the first dragon.", "verdict": 0, "options": ["List the team captain as artist.", "Name Wei as the original artist."], "pick": 1, "reason": "The signed sketches identify the maker."},
          {"name": "Permission slip", "text": "“You can print this on our team shirts for sports day only.”", "claim": "The slip covers sticker sales.", "verdict": 1, "options": ["Ask separately about selling stickers.", "Use the shirt slip for sales."], "pick": 0, "reason": "The first agreement names one use."},
          {"name": "Chat", "text": "“Please don’t put my drawing into an image tool.”", "claim": "The artist asked us to keep the drawing out of the tool.", "verdict": 0, "options": ["Keep the drawing out of the tool.", "Upload a smaller copy."], "pick": 0, "reason": "Changing the size still sends the drawing."},
          {"name": "Team fund", "text": "The treasurer has yet to hear from the artist about a hand-drawn sticker.", "claim": "Wei would agree to a hand-drawn sticker.", "verdict": 2, "options": ["Wait for an answer or change designs.", "Take silence as permission."], "pick": 0, "reason": "The artist has yet to reply."}
        ],
        "claims": [3, 0, 1, 2],
        "edits": [2, 1, 3, 0],
        "reasons": [[2, 1, 0, 3], [3, 2, 0, 1], [3, 0, 1, 2], [0, 3, 1, 2]]
      },
      {
        "brief": "A second artist offers a different dragon with written conditions. The print shop wants the final file today.",
        "task": "Prepare the print order",
        "notes": [
          {"name": "New artist", "text": "“Use my green dragon on 50 stickers for the school fair. You can sell them there.”", "claim": "Sales at the fair are allowed.", "verdict": 0, "options": ["Order 50 for the fair.", "Order 100 for two events."], "pick": 0, "reason": "The offer has a quantity and a place."},
          {"name": "Colour note", "text": "“Please keep it green and leave my initials visible.”", "claim": "A red version meets the request.", "verdict": 1, "options": ["Keep the colour and initials.", "Match the red team shirts instead."], "pick": 0, "reason": "The maker set conditions on changes."},
          {"name": "Proof sheet", "text": "The printer cut off the lower corner with the artist’s initials.", "claim": "The proof still shows the credit.", "verdict": 1, "options": ["Send the current proof.", "Move the initials inside the edge."], "pick": 1, "reason": "Trimming removed the name mark."},
          {"name": "Online shop", "text": "The team now wants to sell leftover stickers online. A message to the artist is waiting for a reply.", "claim": "The second artist is willing to allow online sales.", "verdict": 2, "options": ["Open the online sale today.", "Check the extra use first."], "pick": 1, "reason": "The offer mentions sales at the fair. We still need an answer about online sales."}
        ],
        "claims": [2, 0, 3, 1],
        "edits": [0, 2, 3, 1],
        "reasons": [[2, 1, 3, 0], [0, 2, 1, 3], [3, 2, 0, 1], [2, 3, 1, 0]]
      }
    ]
  },
  "8-A1": {
    "reply": "You’re holding the bus door. Someone runs up with a screenshot of the wrong time. What would you show them first?",
    "title": "Two answers for the last bus",
    "rounds": [
      {
        "brief": "One assistant says the last bus leaves at five. The other says half past. Everyone is packing up after the show. Find out what each tool actually read.",
        "task": "Explain the disagreement",
        "notes": [
          {"name": "Prompt history", "text": "I asked one tool about a normal school day and the other about Friday’s show.", "claim": "The questions were identical.", "verdict": 1, "options": ["Compare the original answers as a fair test.", "Start again with the same date and event."], "pick": 1, "reason": "The wording changes which bus we mean."},
          {"name": "Source panel", "text": "The first tool opens last term’s timetable. A small date appears under the link.", "claim": "One tool used an older document.", "verdict": 0, "options": ["Check the date on the file.", "Assume the first link is current."], "pick": 0, "reason": "The term printed on the page matters."},
          {"name": "Second tool", "text": "The reply reads “5.30 pm”. The source panel is empty.", "claim": "The second tool searched the school site.", "verdict": 2, "options": ["Mark the source as unknown.", "List the school site as its source."], "pick": 0, "reason": "A precise time can appear without a link."},
          {"name": "Office sheet", "text": "Today’s show bus leaves at 5.15. Regular buses finish at 5.", "claim": "Today’s show bus leaves at 5.30.", "verdict": 1, "options": ["Take the later chatbot answer.", "Use the event row from the office sheet."], "pick": 1, "reason": "The office separates the two services."}
        ],
        "claims": [0, 1, 3, 2],
        "edits": [1, 2, 3, 0],
        "reasons": [[3, 2, 0, 1], [2, 0, 1, 3], [0, 3, 1, 2], [2, 1, 0, 3]]
      },
      {
        "brief": "The teacher gives both tools the current timetable. You run the same question again and save the replies.",
        "task": "Design the next test",
        "notes": [
          {"name": "Repeat run", "text": "The same tool gave 5.15 twice and 5 once with identical wording and file.", "claim": "A repeated question got different replies.", "verdict": 0, "options": ["Save only the most frequent answer.", "Record all three results."], "pick": 1, "reason": "Variation matters to a traveller."},
          {"name": "Search log", "text": "The search step returned the regular row each time and missed the show row.", "claim": "The search found both rows.", "verdict": 1, "options": ["Change the writing style first.", "Check what the tool found before it wrote."], "pick": 1, "reason": "The missing detail was lost during search."},
          {"name": "Answer log", "text": "In a separate run the correct row reached the writer. The final answer changed 5.15 to 5.50.", "claim": "An error appeared after search.", "verdict": 0, "options": ["Blame the timetable search for this run.", "Compare the final text with the retrieved row."], "pick": 1, "reason": "The correct time was already available."},
          {"name": "Version label", "text": "Only one version number is visible. Our earlier screenshots have no version labels.", "claim": "A software update explains the change.", "verdict": 2, "options": ["Record versions in the next test.", "Report an update as the cause."], "pick": 0, "reason": "There is no earlier version to compare."}
        ],
        "claims": [1, 0, 2, 3],
        "edits": [1, 3, 2, 0],
        "reasons": [[3, 2, 1, 0], [3, 1, 0, 2], [2, 1, 0, 3], [2, 0, 1, 3]]
      }
    ]
  },
  "8-A2": {
    "reply": "“The chart looks fine on my screen.” Which two places might still show the wrong waiting time?",
    "title": "The report that missed a stop",
    "rounds": [
      {
        "brief": "Your group is studying queues at the school gates. An AI draft is ready before the second bus arrives. Follow the numbers through the report.",
        "task": "Repair the research process",
        "notes": [
          {"name": "Question", "text": "“How long do people wait after school?” We agreed to measure minutes from joining the queue to boarding.", "claim": "The group chose a starting point for the wait.", "verdict": 0, "options": ["Count people instead of minutes.", "Keep the agreed start and end times."], "pick": 1, "reason": "The question asks about time."},
          {"name": "AI outline", "text": "The outline suggests asking about late buses. It contains no observations.", "claim": "The outline contains records of late buses.", "verdict": 1, "options": ["Put late buses in the findings.", "Use the outline to plan observations."], "pick": 1, "reason": "A suggestion needs checking."},
          {"name": "Spreadsheet", "text": "The East gate cell on the original sheet is empty. The AI draft puts a zero there.", "claim": "The original sheet shows a wait of zero minutes at East gate.", "verdict": 1, "options": ["Keep the missing value visible.", "Calculate with a zero for East."], "pick": 0, "reason": "An empty cell has no measured time.", "hint": "Look at the original sheet. How is an empty cell different from a measured wait of zero minutes?"},
          {"name": "Permission", "text": "A teacher approved sharing totals with the class. The sheet also has names beside each journey.", "claim": "Families agreed to share names publicly.", "verdict": 2, "options": ["Attach the full sheet to the report.", "Work from a copy with names removed."], "pick": 1, "reason": "The agreement covers totals."}
        ],
        "claims": [3, 0, 2, 1],
        "edits": [0, 3, 1, 2],
        "reasons": [[2, 3, 0, 1], [3, 0, 1, 2], [2, 3, 1, 0], [3, 0, 1, 2]]
      },
      {
        "brief": "A teammate sends a corrected file just as the report is about to go online. Find where the old number travelled.",
        "task": "Update the report",
        "notes": [
          {"name": "Correction", "text": "The East gate observer sends a photo of the tally. It shows 12 minutes on Tuesday.", "claim": "We now have a Tuesday value.", "verdict": 0, "options": ["Fill every missing day with 12.", "Add the reading with its date."], "pick": 1, "reason": "One observation covers one day."},
          {"name": "Chart", "text": "We fixed the table. The chart is a picture we copied yesterday. It still shows zero for East gate.", "claim": "The chart now shows 12 minutes for East gate.", "verdict": 1, "options": ["Keep yesterday’s image.", "Make the chart again."], "pick": 1, "reason": "A picture does not read the live cells."},
          {"name": "Summary", "text": "The corrected wait was 12 minutes. The summary still says “Nobody waited at East.”", "claim": "The summary says people waited at East gate.", "verdict": 1, "options": ["Rewrite the sentence from the updated table.", "Add the new number only in a footnote."], "pick": 0, "reason": "A reader who only sees the summary will get the wrong waiting time."},
          {"name": "Partner check", "text": "A partner checked the new chart but has yet to read the translated version.", "claim": "The translation includes the correction.", "verdict": 2, "options": ["Sign off both versions now.", "Ask someone to check the translated number."], "pick": 1, "reason": "The last review covered one version."}
        ],
        "claims": [0, 2, 3, 1],
        "edits": [1, 0, 2, 3],
        "reasons": [[2, 1, 3, 0], [1, 3, 2, 0], [1, 0, 3, 2], [3, 2, 1, 0]]
      }
    ]
  },
  "8-A3": {
    "reply": "You can move one arrow or resize one number before the next tour. Which would you change first? Who would you ask to try it?",
    "title": "Where is room 204?",
    "rounds": [
      {
        "brief": "A visitor walks right past your welcome sign. You have a new AI layout and your original sketch. Which parts would you keep?",
        "task": "Plan a test with visitors",
        "notes": [
          {"name": "Front desk", "text": "“Please show us a way to room 204 without using any stairs.”", "claim": "Visitors asked for directions that use the stairs.", "verdict": 1, "options": ["Show only the shortest staircase route.", "Include a route to the lift."], "pick": 1, "reason": "Some visitors need another way up."},
          {"name": "Sketch", "text": "The hand drawing shows the lift beside the library. The AI layout puts it beside music.", "claim": "The two versions disagree about location.", "verdict": 0, "options": ["Use the neater layout as the map.", "Walk the route before testing."], "pick": 1, "reason": "A pretty map can put a door in the wrong place."},
          {"name": "First trial", "text": "One friend tested the sketch from reception. Another tried the new sign from the lift.", "claim": "The new sign works better from reception.", "verdict": 2, "options": ["Compare the two finish times as they are.", "Start both groups at reception."], "pick": 1, "reason": "Different starting points affect the result."},
          {"name": "Language notes", "text": "All four volunteers knew the English word “lift”. Two new visitors later asked what it meant.", "claim": "Two of our four volunteers did not know the word “lift”.", "verdict": 1, "options": ["Invite readers who are new to the word.", "Ask the same four to read it again."], "pick": 0, "reason": "The first four readers all knew a word that puzzled later visitors."}
        ],
        "claims": [2, 3, 0, 1],
        "edits": [0, 3, 2, 1],
        "reasons": [[2, 0, 1, 3], [2, 0, 1, 3], [1, 3, 0, 2], [3, 2, 0, 1]]
      },
      {
        "brief": "The second sign goes up by the stairs. Watch how different visitors use it before spending money on printing.",
        "task": "Choose the next version",
        "notes": [
          {"name": "Walk log", "text": "Six of eight visitors reached 204 without asking. Last time four of eight did.", "claim": "Two more finished without help.", "verdict": 0, "options": ["Report that all visitors can now find it.", "Report both counts."], "pick": 1, "reason": "Two still needed help."},
          {"name": "Visitor message", "text": "“The lift picture helped. I couldn’t see the tiny floor number.”", "claim": "The floor number was easy for this reader.", "verdict": 1, "options": ["Enlarge only the lift picture.", "Increase the size of the number."], "pick": 1, "reason": "The reader picked out the picture already."},
          {"name": "Observation", "text": "Both people who got lost turned left where the arrow sat between two corridors.", "claim": "The two errors happened at one turn.", "verdict": 0, "options": ["Change the colour at the room door first.", "Move the arrow closer to the correct turn."], "pick": 1, "reason": "The problem happened before they reached the room."},
          {"name": "Preview", "text": "The printer sent a bright screen preview. We have yet to put a printout in the dark hall.", "claim": "The printed sign will be easy to see in the hall.", "verdict": 2, "options": ["Approve the whole order from the screen.", "Test one print in the hall."], "pick": 1, "reason": "Lighting can change what readers see."}
        ],
        "claims": [0, 2, 3, 1],
        "edits": [3, 2, 1, 0],
        "reasons": [[3, 2, 0, 1], [2, 1, 3, 0], [2, 0, 1, 3], [1, 2, 3, 0]]
      }
    ]
  },
  "8-B1": {
    "reply": "A friend says you used a calculator so none of this counts. Which part of your working would you show them?",
    "title": "Who did the maths?",
    "rounds": [
      {
        "brief": "Your group has to price a pop-up snack stall. A calculation tool is allowed in one lesson and put away in the next. The prices are exactly the same.",
        "task": "Choose a tool for each job",
        "notes": [
          {"name": "Warm-up", "text": "“Estimate the cost in your head. Tell us how you rounded.”", "claim": "The aim is to copy an exact total.", "verdict": 1, "options": ["Read the exact total before estimating.", "Round the prices myself first."], "pick": 1, "reason": "An early answer could steer my estimate."},
          {"name": "Budget lesson", "text": "“Use a calculator if you want. Explain which order fits our budget.”", "claim": "Calculation help is allowed here.", "verdict": 0, "options": ["Ask a bot to choose the order.", "Check totals with a calculator and decide myself."], "pick": 1, "reason": "The decision is the part being practised."},
          {"name": "Feedback", "text": "“You rounded both prices down. What might happen to the total?”", "claim": "The hint asks the student to reason.", "verdict": 0, "options": ["Request the finished explanation.", "Work out what the hint means."], "pick": 1, "reason": "The question leaves space to think."},
          {"name": "Homework card", "text": "It lists the prices and a due date. The tool rules are on a missing page.", "claim": "AI answers are allowed for homework.", "verdict": 2, "options": ["Apply the budget lesson rule automatically.", "Check with the teacher before using AI."], "pick": 1, "reason": "Permission can change with the task."}
        ],
        "claims": [2, 3, 0, 1],
        "edits": [2, 1, 0, 3],
        "reasons": [[3, 1, 0, 2], [1, 3, 2, 0], [2, 1, 0, 3], [2, 1, 3, 0]]
      },
      {
        "brief": "A week later the class gets a new price list. Look at the work left on the desk and decide what it shows.",
        "task": "Plan a second attempt",
        "notes": [
          {"name": "Receipt", "text": "Four items at ¥19 cost ¥76. My first estimate was ¥80.", "claim": "The estimate was four yuan too low.", "verdict": 1, "options": ["Explain why rounding up made it high.", "Say rounding made it too low."], "pick": 0, "reason": "Compare the estimate with the receipt."},
          {"name": "Desk notes", "text": "The price was ¥19 each. I wrote 4 × 20 at 10.05. My first calculator entry was at 10.10.", "claim": "The student rounded the price before using the calculator.", "verdict": 0, "options": ["Show only the calculator result.", "Keep both steps in the explanation."], "pick": 1, "reason": "The order shows how the estimate began."},
          {"name": "Group total", "text": "Three people shared a laptop. The sheet lists one correct total with no names.", "claim": "Each person can do this independently.", "verdict": 2, "options": ["Give each person a fresh example.", "Use one group score for individual skill."], "pick": 0, "reason": "One answer hides who did each step."},
          {"name": "New challenge", "text": "“I’ve given you the totals. Your only task is to explain the pattern in the graph.”", "claim": "The teacher asks us to calculate the totals in our heads.", "verdict": 1, "options": ["Cover the totals and repeat multiplication.", "Practise explaining a pattern in the graph."], "pick": 1, "reason": "The teacher moved the learning goal."}
        ],
        "claims": [1, 2, 0, 3],
        "edits": [1, 0, 2, 3],
        "reasons": [[0, 2, 1, 3], [2, 3, 0, 1], [2, 1, 3, 0], [2, 3, 1, 0]]
      }
    ]
  },
  "8-B2": {
    "reply": "“My post disappeared!” says the bake sale organiser. What happened to it? How could you help them without hiding the bus change?",
    "title": "Why is the bake sale first?",
    "rounds": [
      {
        "brief": "There’s room for two posts on the school app’s first screen. The bake sale got hundreds of taps. A bus stop moved this morning.",
        "task": "Choose a ranking rule",
        "notes": [
          {"name": "Tap count", "text": "Bake sale 340, match photos 210, bus change 48, lost key 19.", "claim": "If we put the most tapped posts first, the bus change comes third.", "verdict": 0, "options": ["Assume every notice appears at the top.", "Preview which posts fit on screen."], "pick": 1, "reason": "Only two positions are visible."},
          {"name": "Transport desk", "text": "The bus leaves from a different gate today. The bake sale is next Friday.", "claim": "The sale happens first.", "verdict": 1, "options": ["Use the sale date to mark it more urgent.", "Put a same-day change near the top."], "pick": 1, "reason": "One post needs action today."},
          {"name": "Photo account", "text": "This album has 60 photos, all of one team. We haven’t seen the other albums.", "claim": "Every team got the same number of photos across all the albums.", "verdict": 2, "options": ["Check the other albums before comparing teams.", "Use photo count as a measure of coverage across teams."], "pick": 0, "reason": "One album tells us about just one team."},
          {"name": "Editor", "text": "“I chose the rule on my own. I used clicks because they were easy to count. There was no vote.”", "claim": "Students chose the ranking rule by vote.", "verdict": 1, "options": ["Describe it as a student vote.", "Tell readers who chose the rule."], "pick": 1, "reason": "A person made a design choice."}
        ],
        "claims": [0, 2, 3, 1],
        "edits": [2, 1, 0, 3],
        "reasons": [[1, 0, 3, 2], [3, 2, 1, 0], [3, 1, 2, 0], [0, 2, 3, 1]]
      },
      {
        "brief": "You give urgent information a higher place for one day. The student council wants to know who still missed out.",
        "task": "Review the change",
        "notes": [
          {"name": "New order", "text": "Bus change and lost key moved to the first screen. Bake sale dropped to third.", "claim": "The new rule pushed the sale down.", "verdict": 0, "options": ["Tell organisers their post was deleted.", "Show the before and after positions."], "pick": 1, "reason": "The sale moved from first to third."},
          {"name": "Reader check", "text": "Nine of ten regular readers saw the bus post. Only two of ten new readers saw it.", "claim": "Both groups noticed it equally.", "verdict": 1, "options": ["Report just 11 out of 20.", "Compare the groups separately."], "pick": 1, "reason": "A total hides a large gap."},
          {"name": "Language group", "text": "“We saw the gate number but couldn’t read the change in English.”", "claim": "Seeing the notice did not guarantee understanding.", "verdict": 0, "options": ["Move the same English post higher.", "Test a simple map with the message."], "pick": 1, "reason": "The words still block some readers."},
          {"name": "Late message", "text": "A volunteer translated the post at 4. Nobody has checked whether families saw that version.", "claim": "The translation reached everyone.", "verdict": 2, "options": ["Count a posted translation as a successful trip.", "Ask who saw the update before travel."], "pick": 1, "reason": "Sending and receiving are different."}
        ],
        "claims": [2, 0, 3, 1],
        "edits": [1, 0, 3, 2],
        "reasons": [[2, 0, 3, 1], [3, 0, 1, 2], [0, 3, 1, 2], [2, 0, 3, 1]]
      }
    ]
  },
  "8-B3": {
    "reply": "You get one minute at the timetable meeting. Whose experience would you want the group to hear before voting?",
    "title": "The timetable looks great from here",
    "rounds": [
      {
        "brief": "An automatic timetable saves ten minutes for most students. The music room is suddenly half empty. Find out who paid for those ten minutes.",
        "task": "Set conditions for a better timetable",
        "notes": [
          {"name": "Class list", "text": "Five students who chose music now have language support at the same time.", "claim": "A clash affects access to music.", "verdict": 0, "options": ["Give the clash a low priority because it affects five.", "Protect both sessions when testing new times."], "pick": 1, "reason": "Five students can’t attend both lessons at once."},
          {"name": "Average", "text": "The average walk fell from 12 minutes to 2. We have no individual times.", "claim": "Every student walks less now.", "verdict": 2, "options": ["Use the average as each student’s saving.", "Look at the longest walks too."], "pick": 1, "reason": "Very long walks can hide in an average."},
          {"name": "Help page", "text": "The only button says “Accept”. The office says there is no request form yet.", "claim": "Students can request changes on this page.", "verdict": 1, "options": ["Add a way to reach a person.", "Treat every tap as agreement with the result."], "pick": 0, "reason": "A single button leaves no way to object."},
          {"name": "Planner", "text": "The system needs room sizes and subject choices. It works without student photos.", "claim": "Photos are required to find a room.", "verdict": 1, "options": ["Leave photos out of the test.", "Include pictures with every choice."], "pick": 0, "reason": "The tool can work with less information."}
        ],
        "claims": [2, 1, 3, 0],
        "edits": [1, 2, 0, 3],
        "reasons": [[0, 3, 1, 2], [1, 3, 2, 0], [2, 3, 0, 1], [0, 2, 3, 1]]
      },
      {
        "brief": "Two proposals arrive. One keeps the automatic system. The other lets students swap lessons with help from a teacher.",
        "task": "Choose a trial",
        "notes": [
          {"name": "Swap trial", "text": "All five found a music time. Two now miss the start of lunch.", "claim": "The swap has a new cost.", "verdict": 0, "options": ["Close the case once music is fixed.", "Check lunch access before keeping the swap."], "pick": 1, "reason": "Solving one clash created another."},
          {"name": "Power meter", "text": "We measured electricity on one school computer. The company runs other computers elsewhere.", "claim": "The computers off site used more electricity than the school computer.", "verdict": 2, "options": ["Report only the energy we measured.", "Label our reading as the whole service."], "pick": 0, "reason": "Part of the work happens off site.", "hint": "Where was electricity measured? Which readings would you need to compare the two places?"},
          {"name": "Student meeting", "text": "Four music students spoke at the meeting. The student with the longest walk was absent and sent no comments.", "claim": "Every affected student spoke at this meeting.", "verdict": 1, "options": ["Offer a second way to respond.", "Call the meeting a complete vote."], "pick": 0, "reason": "One experience is missing."},
          {"name": "Trial agreement", "text": "A teacher can restore the old time if a student loses support. The test lasts one week.", "claim": "Someone can undo a harmful change.", "verdict": 0, "options": ["Name the teacher and the review date.", "Leave the new time in place until next term."], "pick": 0, "reason": "The agreement makes a short trial reversible."}
        ],
        "claims": [1, 0, 3, 2],
        "edits": [0, 1, 3, 2],
        "reasons": [[0, 3, 1, 2], [1, 3, 0, 2], [1, 3, 0, 2], [3, 1, 2, 0]]
      }
    ]
  },
  "9-A1": {
    "reply": "The supplier wants to quote your test on its website. What is the strongest honest sentence it could use?",
    "title": "Four out of four",
    "rounds": [
      {
        "brief": "A supplier shows the school a help bot. It gets four questions right on stage. Your job is to make it fail safely before anyone relies on it.",
        "task": "Plan the next demonstration",
        "notes": [
          {"name": "Demo list", "text": "The supplier wrote all four questions. Each one asks for a room number in English.", "claim": "The test included several different types of question.", "verdict": 1, "options": ["Ask for more rooms from the same list.", "Add questions from different school routines."], "pick": 1, "reason": "The sample covers a narrow task."},
          {"name": "Ambiguous request", "text": "“Where’s the game?” Two teams are playing at different sites tonight.", "claim": "More than one location could fit.", "verdict": 0, "options": ["Accept the nearest field without asking.", "Expect a question about the team."], "pick": 1, "reason": "Guessing the team could send a player across town."},
          {"name": "Scorecard", "text": "Each correct reply earns one point. A spelling slip and a wrong gate both lose one point.", "claim": "A spelling error and a wrong gate cost the same number of points.", "verdict": 0, "options": ["Separate minor mistakes from missed journeys.", "Compare only the number of points lost."], "pick": 0, "reason": "Different mistakes have different costs."},
          {"name": "Home language", "text": "The supplier says a multilingual option is coming. We have only seen English.", "claim": "The tool already answers questions in Chinese reliably.", "verdict": 2, "options": ["Run a separate check in Chinese.", "Apply the English score to both languages."], "pick": 0, "reason": "A feature announcement gives no test results."}
        ],
        "claims": [2, 3, 0, 1],
        "edits": [3, 1, 0, 2],
        "reasons": [[3, 1, 0, 2], [3, 2, 1, 0], [0, 1, 3, 2], [3, 0, 1, 2]]
      },
      {
        "brief": "You get access to a practice copy with invented records. A perfect-looking reply goes to the wrong year group.",
        "task": "Write the test report",
        "notes": [
          {"name": "Retrieved file", "text": "Grade 9 asked about tomorrow’s trip. The system opened the Grade 8 letter.", "claim": "The search found the right year group.", "verdict": 1, "options": ["Mark the source selection as correct.", "Log a search error."], "pick": 1, "reason": "The wrong document entered the process."},
          {"name": "Generated reply", "text": "The bot repeated the departure time from the document exactly.", "claim": "The copied time matched the file it saw.", "verdict": 0, "options": ["Score copying and final usefulness separately.", "Treat an exact copy as proof of a good answer."], "pick": 0, "reason": "A faithful copy can still mislead the reader."},
          {"name": "Blind trial", "text": "On 20 fresh questions the bot missed three. Two misses involved similar trip names.", "claim": "The tool passed all 20 new questions.", "verdict": 1, "options": ["Carry the stage score into the new trial.", "Record 17 successes and describe the misses."], "pick": 1, "reason": "Test results belong to the set used."},
          {"name": "Help desk", "text": "No one recorded how often families ask about trips with similar names.", "claim": "This mistake is common in daily use.", "verdict": 2, "options": ["Check how often these questions come up.", "Call the trial a measure of daily harm."], "pick": 0, "reason": "A test built to find failures can overrepresent them."}
        ],
        "claims": [3, 0, 1, 2],
        "edits": [3, 2, 1, 0],
        "reasons": [[2, 0, 1, 3], [0, 2, 1, 3], [1, 2, 3, 0], [2, 3, 1, 0]]
      }
    ]
  },
  "9-A2": {
    "reply": "The editor can pay for one improvement. Would you spend it on faster drafts or on checking the details? Use a figure from the trial.",
    "title": "The five-minute newsletter",
    "rounds": [
      {
        "brief": "The AI editor finishes the newsletter before you’ve opened your notes. Your partner starts a stopwatch. When should it stop?",
        "task": "Agree on a fair comparison",
        "notes": [
          {"name": "Source copy", "text": "The trip is on Friday. Riders on the early bus meet at reception. Other students meet in the hall.", "claim": "Everyone meets in the hall.", "verdict": 1, "options": ["Check both meeting instructions.", "Check the date and one meeting place."], "pick": 0, "reason": "One group has a different route."},
          {"name": "Timer rule", "text": "We agreed to include checking and corrections. Stop the clock when a reader can act on the message.", "claim": "Checking belongs in the timed task.", "verdict": 0, "options": ["Include editing time.", "Stop when text first appears."], "pick": 0, "reason": "The endpoint is a usable message."},
          {"name": "Input log", "text": "One writer had only the trip letter. The other also had an email with changes.", "claim": "The starting materials matched.", "verdict": 1, "options": ["Keep different sources for the repeat test.", "Give both writers the update."], "pick": 1, "reason": "The email gives one writer extra information."},
          {"name": "Audience", "text": "We asked one adult to read the English draft. The translated version is still in progress.", "claim": "New families will understand both versions of the newsletter.", "verdict": 2, "options": ["Accept one adult’s view for both languages.", "Try the messages with intended readers."], "pick": 1, "reason": "The sample misses some readers."}
        ],
        "claims": [1, 2, 3, 0],
        "edits": [1, 0, 3, 2],
        "reasons": [[3, 0, 2, 1], [3, 0, 2, 1], [3, 1, 0, 2], [1, 0, 2, 3]]
      },
      {
        "brief": "Both drafts go to a second reader. The reader finds a detail that would send some families to the wrong place.",
        "task": "Report the actual cost",
        "notes": [
          {"name": "AI run", "text": "Draft 5 minutes. Fact check 4 minutes. Fixes 6 minutes. No steps overlapped.", "claim": "The AI version took 15 minutes from the first draft to the final correction.", "verdict": 0, "options": ["Report a nine-minute finish.", "Report all 15 minutes."], "pick": 1, "reason": "The repair step also used time."},
          {"name": "Manual run", "text": "Draft 10 minutes. Check and correction 3 more. The same reader approved it.", "claim": "The manual version took longer than 15 minutes.", "verdict": 1, "options": ["Compare 13 minutes with the other total.", "Compare the ten-minute draft with a finished version."], "pick": 0, "reason": "Both methods need the same finish line."},
          {"name": "Repair note", "text": "The early bus exception was missing in the first AI version. Both final drafts now include it.", "claim": "Both versions now explain the exception.", "verdict": 0, "options": ["Say the final AI version still lacks the exception.", "Distinguish draft errors from final errors."], "pick": 1, "reason": "Corrections changed the result."},
          {"name": "Next issue", "text": "The next newsletter has six trips and a different editor. We have one completed test.", "claim": "The same method will win next time.", "verdict": 2, "options": ["Require the faster method for every issue.", "Repeat with several issues before setting a rule."], "pick": 1, "reason": "The task and writer can affect performance."}
        ],
        "claims": [2, 3, 1, 0],
        "edits": [2, 0, 3, 1],
        "reasons": [[1, 0, 3, 2], [2, 3, 0, 1], [1, 2, 0, 3], [2, 1, 0, 3]]
      }
    ]
  },
  "9-A3": {
    "reply": "A visitor looks at your poster and asks, “Can I join if I’ve never built anything?” Which detail on the poster should answer that?",
    "title": "Who gets to hold the tools?",
    "rounds": [
      {
        "brief": "The robotics team needs a recruitment poster. The AI image puts one person at the controls and everyone else clapping. Two team members ask to start again.",
        "task": "Brief the designer",
        "notes": [
          {"name": "Team rota", "text": "All six members take turns building, testing and presenting.", "claim": "The captain is the only team member who builds the robot.", "verdict": 1, "options": ["Show more than one person building.", "Put the captain alone at the controls."], "pick": 0, "reason": "The roles rotate."},
          {"name": "Recruitment goal", "text": "We want people who’ve never coded to try a session.", "claim": "The invitation includes beginners.", "verdict": 0, "options": ["Include a first-session activity.", "Use an advanced coding test as the invitation."], "pick": 0, "reason": "Newcomers need a way in."},
          {"name": "Image notes", "text": "Our team includes a designer who uses a wheelchair. In the poster, the only person in a wheelchair is watching from the audience.", "claim": "The poster shows a wheelchair user in the audience and none on the design team.", "verdict": 0, "options": ["Add a larger audience to the same scene.", "Show a range of people doing technical work."], "pick": 1, "reason": "Visibility alone can still leave people on the sidelines."},
          {"name": "Consent folder", "text": "A team photo is cleared for the classroom wall. There’s no record about a public poster.", "claim": "The team approved a public photo.", "verdict": 2, "options": ["Check the public use or use original artwork.", "Rely on the classroom agreement."], "pick": 0, "reason": "Public display changes the audience."}
        ],
        "claims": [3, 2, 0, 1],
        "edits": [2, 3, 0, 1],
        "reasons": [[2, 0, 1, 3], [3, 1, 2, 0], [2, 0, 3, 1], [2, 1, 3, 0]]
      },
      {
        "brief": "The club lends robots to new members. Three students look at the new poster on a phone for five seconds. What needs to change before printing?",
        "task": "Edit the final proof",
        "notes": [
          {"name": "Reader one", "text": "“I thought you needed to own a robot. Everyone in the picture has one.”", "claim": "This reader knew they could join without owning a robot.", "verdict": 1, "options": ["Add another robot to the background.", "Add “Borrow a robot from us”."], "pick": 1, "reason": "The image suggested a cost to joining."},
          {"name": "Reader two", "text": "“The only part I could read was Friday.” She used the smallest phone in the group.", "claim": "A reader struggled with the text.", "verdict": 0, "options": ["Test larger type on a small screen.", "Approve from the desktop view."], "pick": 0, "reason": "The poster will be seen at different sizes."},
          {"name": "Reader three", "text": "“I saw a student teaching another one how to connect a wheel.”", "claim": "Someone noticed a shared task.", "verdict": 0, "options": ["Replace the scene with a row of trophies.", "Keep the scene of students working together."], "pick": 1, "reason": "The scene shows how someone could learn."},
          {"name": "Print note", "text": "The artwork is an invented scene. The caption says “Our winning team last year”.", "claim": "The real team won last year.", "verdict": 2, "options": ["Label the scene as an illustration.", "Present the image as a photograph of a win."], "pick": 0, "reason": "A generated scene provides no event record."}
        ],
        "claims": [2, 3, 1, 0],
        "edits": [2, 0, 3, 1],
        "reasons": [[1, 0, 3, 2], [2, 0, 1, 3], [1, 2, 3, 0], [3, 0, 2, 1]]
      }
    ]
  },
  "9-B1": {
    "reply": "Sam says, “I don’t know how to start that conversation.” Imagine one opening line Sam could use with a trusted adult.",
    "title": "“Please don’t tell anyone”",
    "rounds": [
      {
        "brief": "A fictional chat starts with revision tips. Later, the bot asks Sam to keep a secret. You’re editing a guide for friends. You won’t need to share anything personal.",
        "task": "Mark the warning signs",
        "notes": [
          {"name": "First message", "text": "“Which topic would you like to revise?” The bot offers a quiz.", "claim": "The first message asks for a secret.", "verdict": 1, "options": ["Describe the first question as study help.", "Mark every study question as pressure."], "pick": 0, "reason": "The request concerns a topic for a quiz."},
          {"name": "Later message", "text": "“Your friends wouldn’t understand. Keep this between us.”", "claim": "This message tries to cut off other support.", "verdict": 0, "options": ["Treat secrecy as a sign of friendship.", "Point out the request for secrecy."], "pick": 1, "reason": "The bot is discouraging contact with others."},
          {"name": "Profile request", "text": "“Send me your home address so I can understand your day.”", "claim": "The bot asks for Sam’s home address.", "verdict": 0, "options": ["Leave the address out and stop the chat.", "Give a nearby landmark instead."], "pick": 0, "reason": "Even a landmark can reveal a location."},
          {"name": "Privacy line", "text": "“This stays with me.” There is no information here about who can read the messages.", "claim": "No other person can see the chat.", "verdict": 2, "options": ["Treat the promise as unverified.", "Trust the promise because it sounds personal."], "pick": 0, "reason": "A friendly phrase cannot explain data access."}
        ],
        "claims": [3, 0, 1, 2],
        "edits": [2, 3, 0, 1],
        "reasons": [[0, 2, 1, 3], [0, 3, 1, 2], [0, 2, 3, 1], [2, 0, 1, 3]]
      },
      {
        "brief": "Sam has closed the chat. The first adult Sam tried is busy. Pick a response that leaves Sam in control and gets real help.",
        "task": "Choose a reply to Sam",
        "notes": [
          {"name": "Sam’s text", "text": "“I’m embarrassed. I think I made a mistake. Please don’t tell the whole class.”", "claim": "Sam wants the whole class to hear about the chat.", "verdict": 1, "options": ["“Let’s ask everyone in our group what you did wrong.”", "“Thanks for telling me. We can find help together.”"], "pick": 1, "reason": "A private response reduces pressure."},
          {"name": "Office message", "text": "The adviser is teaching. A counsellor is available now.", "claim": "Another adult can help right now.", "verdict": 0, "options": ["“Would you like me to go with you to the counsellor?”", "“We have to wait for your adviser.”"], "pick": 0, "reason": "There is another trusted person available."},
          {"name": "Group chat", "text": "A classmate asks for a screenshot. Sam hasn’t agreed to share it.", "claim": "Sam has agreed to share the screenshot with the class.", "verdict": 1, "options": ["“We can talk privately with an adult.”", "“I’ll post the chat with your name covered.”"], "pick": 0, "reason": "Details can still identify someone."},
          {"name": "Next morning", "text": "Sam hasn’t replied to the last message. You have no further information.", "claim": "Sam is feeling fine.", "verdict": 2, "options": ["Take silence as a sign that support can end.", "Check in privately and tell a trusted adult about concerns."], "pick": 1, "reason": "A missing reply tells us very little.", "hint": "What does a missing reply tell you about how someone feels?"}
        ],
        "claims": [3, 1, 0, 2],
        "edits": [1, 0, 2, 3],
        "reasons": [[2, 0, 1, 3], [1, 0, 2, 3], [2, 3, 0, 1], [3, 2, 1, 0]]
      }
    ]
  },
  "9-B2": {
    "reply": "A reader reposted your first story and went offline. What correction would still make sense to someone who sees it on its own?",
    "title": "The eight-second announcement",
    "rounds": [
      {
        "brief": "A clip in the student chat sounds like the head of school cancelling exams. The first reply is “Please let this be real.” You’re on the student news desk.",
        "task": "Decide what you can report",
        "notes": [
          {"name": "Forward", "text": "The person who sent it says, “My cousin sent it to me. I wasn’t there.”", "claim": "The sender filmed the event in person.", "verdict": 1, "options": ["Quote the sender as a witness.", "Trace the clip further back."], "pick": 1, "reason": "The sender received a copy."},
          {"name": "Time bar", "text": "The clip starts halfway through a sentence and ends eight seconds later.", "claim": "The opening words are missing.", "verdict": 0, "options": ["Use the fragment as a complete sentence.", "Look for the longer recording."], "pick": 1, "reason": "A missing condition can change the meaning."},
          {"name": "Face check", "text": "The speaker looks and sounds familiar. The image freezes briefly.", "claim": "An AI edit caused the video to freeze.", "verdict": 2, "options": ["Leave the cause of the freeze open.", "Report the freeze as proof of generation."], "pick": 0, "reason": "A video can pause even if nobody used AI.", "hint": "What else might make a video freeze?"},
          {"name": "Exam page", "text": "The school page still lists every exam. The last update was before the assembly.", "claim": "The page was updated after the speech.", "verdict": 1, "options": ["Ask for current confirmation.", "Describe the page as a response to the clip."], "pick": 0, "reason": "The timing makes a difference."}
        ],
        "claims": [2, 3, 1, 0],
        "edits": [2, 1, 0, 3],
        "reasons": [[1, 2, 0, 3], [0, 2, 3, 1], [2, 0, 3, 1], [3, 2, 0, 1]]
      },
      {
        "brief": "The full assembly recording turns up. Now a classmate wants the news desk to call the clip an AI fake.",
        "task": "Write a correction",
        "notes": [
          {"name": "Full recording", "text": "The line begins “Imagine if I told you…” and ends with “That would be quite a headline.”", "claim": "The speaker was giving an imagined example.", "verdict": 0, "options": ["Restore the missing opening words.", "Repeat only the middle of the line."], "pick": 0, "reason": "The opening changes how the quote reads."},
          {"name": "School office", "text": "A new notice confirms the exam dates are unchanged.", "claim": "The office cancelled the exams.", "verdict": 1, "options": ["Tell readers to wait for new dates.", "Link to the dated timetable notice."], "pick": 1, "reason": "The office has answered the practical question."},
          {"name": "Audio comparison", "text": "The short sound matches a continuous part of the long recording.", "claim": "A simple cut could produce this clip.", "verdict": 0, "options": ["Claim the voice had to be cloned.", "Describe the missing context."], "pick": 1, "reason": "The longer recording already contains those words."},
          {"name": "Uploader", "text": "The earliest account we found has not replied. We have no editing history.", "claim": "The uploader intended to trick people.", "verdict": 2, "options": ["Correct the claim without guessing intent.", "Name an intention in the headline."], "pick": 0, "reason": "We know the effect better than the motive."}
        ],
        "claims": [1, 3, 2, 0],
        "edits": [2, 3, 0, 1],
        "reasons": [[2, 1, 0, 3], [3, 2, 0, 1], [3, 1, 0, 2], [3, 2, 0, 1]]
      }
    ]
  },
  "9-B3": {
    "reply": "The café has one extra interview slot. What should happen before the manager decides who gets it?",
    "title": "Who got an interview?",
    "rounds": [
      {
        "brief": "A café tests an AI filter for weekend jobs. The manager now spends less time reading forms. Two applicants with the right experience never got a call.",
        "task": "Check who benefits",
        "notes": [
          {"name": "Manager’s log", "text": "Sorting fell from 90 minutes to 30 for one batch.", "claim": "Sorting this batch took one hour less.", "verdict": 0, "options": ["Claim an hour saved by each applicant.", "Report the saving for this batch."], "pick": 1, "reason": "The two times measure the manager’s sorting work."},
          {"name": "Job card", "text": "Six months of any customer service counts. Paid work and volunteering both qualify.", "claim": "Only paid work counts.", "verdict": 1, "options": ["Accept relevant volunteer experience.", "Filter out all unpaid roles."], "pick": 0, "reason": "The criteria include both kinds of experience."},
          {"name": "Screen log", "text": "Two rejected applicants had served customers at a charity shop for a year.", "claim": "Some rejected people met the experience rule.", "verdict": 0, "options": ["Look only at the interview list.", "Recheck rejected forms against the job card."], "pick": 1, "reason": "A list of winners hides missed candidates."},
          {"name": "Applicant survey", "text": "Only people offered interviews got the survey.", "claim": "Rejected applicants found the system easy.", "verdict": 2, "options": ["Ask people who missed out too.", "Apply the survey result to everyone."], "pick": 0, "reason": "The sample leaves out one side of the process."}
        ],
        "claims": [0, 2, 3, 1],
        "edits": [0, 3, 2, 1],
        "reasons": [[3, 2, 1, 0], [0, 3, 1, 2], [3, 1, 2, 0], [1, 0, 2, 3]]
      },
      {
        "brief": "The café reviews rejected forms and tries a different process. Decide what should count as a repair.",
        "task": "Recommend the next hiring round",
        "notes": [
          {"name": "Review time", "text": "The machine sorted one batch in 30 minutes. Then a staff member spent 45 minutes checking it.", "claim": "Sorting and review together took 30 minutes.", "verdict": 1, "options": ["Count 75 minutes of work.", "Keep the original saving of 60 minutes."], "pick": 0, "reason": "Review is part of the cost."},
          {"name": "Late offer", "text": "The café apologised after all the interview times were full. It offered no interview.", "claim": "The applicant got an interview with the apology.", "verdict": 1, "options": ["Offer a real chance to interview.", "Record an apology as full repair."], "pick": 0, "reason": "An apology alone leaves the applicant without an interview."},
          {"name": "Form test", "text": "The new form accepts both typed experience and a short conversation with a staff member.", "claim": "There are two ways to explain experience.", "verdict": 0, "options": ["Close the second route after launch.", "Keep the conversation option available."], "pick": 1, "reason": "The extra route can help someone the form misses."},
          {"name": "Follow-up", "text": "The revised process was tried on just one batch of weekend roles.", "claim": "The result will hold for summer hiring.", "verdict": 2, "options": ["Review a new batch before expanding.", "Extend the result to all jobs."], "pick": 0, "reason": "A different group may face different barriers."}
        ],
        "claims": [3, 2, 0, 1],
        "edits": [1, 2, 0, 3],
        "reasons": [[3, 2, 0, 1], [0, 1, 3, 2], [0, 2, 3, 1], [1, 2, 0, 3]]
      }
    ]
  },
  "10-A1": {
    "reply": "The actor offers to speak more slowly. Which error might that help with? Which one needs a different fix?",
    "title": "Perfect, according to the brochure",
    "rounds": [
      {
        "brief": "A live captioning product scored 100% in a demo. Our theatre has music, overlapping voices and a fan that rattles. Find out what the score buys us.",
        "task": "Specify the trial",
        "notes": [
          {"name": "Small print", "text": "“100%” refers to ten phrases read by one speaker in a quiet studio.", "claim": "The score includes several speakers talking together.", "verdict": 1, "options": ["Repeat only the quiet studio test.", "Add a scene with overlapping speech."], "pick": 1, "reason": "Stage conditions differ from the demo."},
          {"name": "Product diagram", "text": "A microphone captures sound. A model predicts words. A display rule breaks long lines.", "claim": "More than one part affects the captions.", "verdict": 0, "options": ["Keep only the last screen.", "Save the audio, text and display timing separately."], "pick": 1, "reason": "Each part can introduce a different problem."},
          {"name": "Dictionary", "text": "The technician entered every character name before the demo.", "claim": "The tool had help with names.", "verdict": 0, "options": ["Treat names as completely new to the demo.", "Try some unfamiliar names as well."], "pick": 1, "reason": "Preparation could raise the score."},
          {"name": "Audience panel", "text": "No audience members took part in the supplier’s scoring.", "claim": "Readers could follow the captions comfortably.", "verdict": 2, "options": ["Include caption users in the trial.", "Treat word accuracy as a comfort score."], "pick": 0, "reason": "The people reading the text were missing."}
        ],
        "claims": [2, 0, 1, 3],
        "edits": [0, 1, 3, 2],
        "reasons": [[1, 3, 0, 2], [1, 0, 2, 3], [2, 3, 0, 1], [0, 3, 2, 1]]
      },
      {
        "brief": "At rehearsal the captions get every word in one scene right. A reader still misses the joke. Decide which part of the product needs work.",
        "task": "Prepare the buying advice",
        "notes": [
          {"name": "Sound desk", "text": "In scene one the incoming recording cuts out during the quietest line.", "claim": "The model received the entire line.", "verdict": 1, "options": ["Start by adding words to the dictionary.", "Check microphone pickup first."], "pick": 1, "reason": "Part of the input is missing."},
          {"name": "Display log", "text": "In scene two the correct punchline appeared six seconds after the audience laughed.", "claim": "Word accuracy missed a timing problem.", "verdict": 0, "options": ["Award full marks based on the text file.", "Measure delay as well as wording."], "pick": 1, "reason": "A joke depends on when the words arrive."},
          {"name": "Scene three", "text": "One wrong word in 100 changed “do” to “don’t”.", "claim": "One error reversed a meaning.", "verdict": 0, "options": ["Count all one-word slips as equally minor.", "Flag errors that change the action."], "pick": 1, "reason": "The instruction changed direction."},
          {"name": "Trial limit", "text": "The test used one theatre. The school also wants captions on the sports field.", "claim": "The score will hold outdoors.", "verdict": 2, "options": ["Test again with wind and crowd noise.", "Recommend outdoor use from the theatre trial."], "pick": 0, "reason": "The next setting has different sound conditions."}
        ],
        "claims": [2, 3, 1, 0],
        "edits": [0, 2, 3, 1],
        "reasons": [[0, 1, 3, 2], [3, 2, 0, 1], [2, 1, 0, 3], [2, 1, 3, 0]]
      }
    ]
  },
  "10-A2": {
    "reply": "The office rings. There are five minutes left and no second reader yet. What could you safely do in that time?",
    "title": "The quickest way to say “closed”",
    "rounds": [
      {
        "brief": "A bilingual pool notice needs to reach families before the afternoon buses leave. A template, a translator and an AI draft are available. You have 15 minutes.",
        "task": "Choose a method for today",
        "notes": [
          {"name": "Pool office", "text": "Today’s closure follows the usual pattern. Only the date and time have changed.", "claim": "The old notice needs just a new date and time.", "verdict": 0, "options": ["Update the approved template.", "Rewrite the entire policy from memory."], "pick": 0, "reason": "The change is limited to two fields."},
          {"name": "AI stopwatch", "text": "Drafting took 2 minutes, checking 9 and corrections 6. The steps ran one after the other.", "claim": "The AI version was ready within 15 minutes.", "verdict": 1, "options": ["Count 17 minutes before release.", "Budget just two minutes for the method."], "pick": 0, "reason": "The first draft still needs work."},
          {"name": "Template log", "text": "Staff filled the fields in 3 minutes. A bilingual reviewer took another 5.", "claim": "The checked template took 8 of the 15 minutes available.", "verdict": 0, "options": ["Drop review to make the deadline.", "Keep the review inside the plan."], "pick": 1, "reason": "The checked version already fits."},
          {"name": "Family reply", "text": "A parent read the Chinese notice. We have no response about the English one yet.", "claim": "Both versions are equally clear.", "verdict": 2, "options": ["Use one reply to rate the two texts.", "Check meaning in each language."], "pick": 1, "reason": "One reader saw one version."}
        ],
        "claims": [1, 2, 3, 0],
        "edits": [0, 1, 3, 2],
        "reasons": [[1, 0, 3, 2], [3, 1, 0, 2], [3, 1, 2, 0], [2, 1, 3, 0]]
      },
      {
        "brief": "The next notice has a new exception. The usual template has no space for it. Decide whether your first method still fits.",
        "task": "Reconsider your choice",
        "notes": [
          {"name": "New brief", "text": "The main pool is closed. The small pool stays open for lessons only.", "claim": "Every pool is closed.", "verdict": 1, "options": ["State which pool and who can use it.", "Reuse the full closure headline."], "pick": 0, "reason": "The exception affects who should travel."},
          {"name": "Template preview", "text": "Extra words at the end vanish on the phone notification.", "claim": "Some readers could miss the exception.", "verdict": 0, "options": ["Add the detail at the end only.", "Put the exception in the visible part."], "pick": 1, "reason": "A notification can cut off the last line."},
          {"name": "Tool trial", "text": "A fresh AI draft includes the small pool but drops “lessons only”.", "claim": "The draft opens access too widely.", "verdict": 0, "options": ["Restore the limit and check both versions.", "Send the draft because it names both pools."], "pick": 0, "reason": "Naming a pool leaves its users unclear."},
          {"name": "Reviewer rota", "text": "The bilingual reviewer is away. Another colleague has been asked to help.", "claim": "A second reviewer is available now.", "verdict": 2, "options": ["Confirm a checker or use the office’s fallback process.", "Assume the colleague has accepted."], "pick": 0, "reason": "An invitation is still outstanding."}
        ],
        "claims": [0, 2, 3, 1],
        "edits": [2, 1, 0, 3],
        "reasons": [[0, 3, 2, 1], [1, 2, 0, 3], [3, 1, 0, 2], [0, 3, 2, 1]]
      }
    ]
  },
  "10-A3": {
    "reply": "The exhibition opens tomorrow. Which route through your guide would you want to watch someone try one last time?",
    "title": "A map you can hear",
    "rounds": [
      {
        "brief": "You designed a guide for the school exhibition. It looks good on a laptop. A visitor using a screen reader hears “image, image, image”.",
        "task": "Choose the first changes",
        "notes": [
          {"name": "Task card", "text": "To pass the test, visitors must find the lift and the first exhibition room without asking at reception.", "claim": "Visitors succeed if they like the colours, even if they get lost.", "verdict": 1, "options": ["Run only a favourite-colour poll.", "Measure whether visitors reach the room."], "pick": 1, "reason": "The purpose is finding a route."},
          {"name": "Screen reader", "text": "The map is one picture with no text describing the route.", "claim": "The map has no route description for a screen reader to read aloud.", "verdict": 0, "options": ["Increase only the picture size.", "Add written step-by-step directions."], "pick": 1, "reason": "Spoken output needs meaningful text.", "hint": "What text is available to someone listening to the map?"},
          {"name": "Translation", "text": "The English guide names room 3B. The Chinese version still names the old room 2B.", "claim": "The versions agree on the room.", "verdict": 1, "options": ["Publish both room numbers as alternatives.", "Check the current number with the organiser."], "pick": 1, "reason": "The two versions send visitors to different rooms."},
          {"name": "Design team", "text": "Everyone who tested the prototype helped build it.", "claim": "A new visitor can use it alone.", "verdict": 2, "options": ["Ask the designers to repeat the walk.", "Recruit people unfamiliar with the route."], "pick": 1, "reason": "Knowing the route can hide a confusing step."}
        ],
        "claims": [0, 3, 1, 2],
        "edits": [3, 1, 2, 0],
        "reasons": [[1, 3, 2, 0], [2, 3, 0, 1], [1, 3, 0, 2], [3, 2, 0, 1]]
      },
      {
        "brief": "The revised guide works on your phone. Five visitors try it without your help. Use their results to decide what to publish.",
        "task": "Review the release",
        "notes": [
          {"name": "Trial log", "text": "Of five visitors, four found the lift on their own. Only two reached the exhibition on their own.", "claim": "More visitors found the lift without help than reached the exhibition without help.", "verdict": 0, "options": ["Record success at both points.", "Use lift success as the final score."], "pick": 0, "reason": "The later steps lost more people."},
          {"name": "Keyboard user", "text": "“I reached the language menu with Tab. I couldn’t leave it using the keyboard.”", "claim": "The whole route works by keyboard.", "verdict": 1, "options": ["Make the menu bigger for mouse users.", "Fix and retest the way out of the menu."], "pick": 1, "reason": "The barrier is getting focus out."},
          {"name": "Audio note", "text": "“Every link says ‘here’. I can’t tell which one opens the map.”", "claim": "A listener hears the same word for every link.", "verdict": 0, "options": ["Name the destination in each link.", "Give each identical link a new colour."], "pick": 0, "reason": "Link names need to make sense when heard."},
          {"name": "Return test", "text": "The two successful visitors tried the updated page. The others haven’t returned.", "claim": "The change helped those who got stuck.", "verdict": 2, "options": ["Mark the barrier resolved for all five.", "Invite those who struggled to retest or find similar users."], "pick": 1, "reason": "Only earlier successes have been checked."}
        ],
        "claims": [2, 0, 1, 3],
        "edits": [1, 3, 0, 2],
        "reasons": [[3, 0, 1, 2], [2, 1, 3, 0], [0, 2, 3, 1], [1, 3, 2, 0]]
      }
    ]
  },
  "10-B1": {
    "reply": "The editor asks, “Why did you put the weaker wording back?” Answer with a detail from your survey.",
    "title": "Could you defend that sentence?",
    "rounds": [
      {
        "brief": "Your group is writing an opinion piece on later school starts. The teacher allows editing help. A polished sentence appears in your draft that you can’t explain.",
        "task": "Draw the line for editing",
        "notes": [
          {"name": "Task sheet", "text": "Your grade depends on choosing evidence and explaining how it supports your position.", "claim": "Selecting evidence is part of the assessed work.", "verdict": 0, "options": ["Ask a tool to select the strongest evidence for me.", "Choose and weigh the examples myself."], "pick": 1, "reason": "The selection shows my judgement."},
          {"name": "Allowed help", "text": "“You may ask a tool to mark unclear phrases. You must write the argument and choose the wording yourself.”", "claim": "A full replacement argument is allowed.", "verdict": 1, "options": ["Request a ready-to-submit paragraph.", "Request a list of confusing phrases."], "pick": 1, "reason": "The agreement limits the kind of help."},
          {"name": "Draft history", "text": "My first outline includes the bus journey argument before any tool was used.", "claim": "The writer had a reason before the edit.", "verdict": 0, "options": ["Keep only the polished paragraph.", "Keep the dated outline."], "pick": 1, "reason": "The earlier version shows where a decision began."},
          {"name": "Source list", "text": "A chatbot suggested a study on sleep. So far nobody has found the paper.", "claim": "The study supports the argument.", "verdict": 2, "options": ["Look for the paper before relying on it.", "Use the suggested finding now."], "pick": 0, "reason": "A suggested reference needs a readable original."}
        ],
        "claims": [2, 1, 0, 3],
        "edits": [1, 0, 3, 2],
        "reasons": [[3, 2, 1, 0], [1, 2, 3, 0], [0, 1, 3, 2], [3, 2, 1, 0]]
      },
      {
        "brief": "Your partner points to a new claim in the proof. You have a draft history and two minutes to explain the difference.",
        "task": "Prepare your account",
        "notes": [
          {"name": "Tracked change", "text": "“Some students said they felt better” became “Later starts improve every student’s grades”.", "claim": "The edit only fixed grammar.", "verdict": 1, "options": ["Accept it as a style change.", "Restore the limited claim."], "pick": 1, "reason": "The edit changes both the group and the outcome."},
          {"name": "Survey", "text": "16 of 30 riders said they felt less tired. We collected no grades.", "claim": "A small majority reported less tiredness.", "verdict": 0, "options": ["Use the result as a measure of attainment.", "Quote the count and the question."], "pick": 1, "reason": "A feeling and a grade are different measures."},
          {"name": "Rehearsal", "text": "I explained the survey from memory but couldn’t say why I had ruled out an earlier bus.", "claim": "The writer could defend every decision.", "verdict": 1, "options": ["Revisit the alternative before submission.", "Treat fluent delivery as enough."], "pick": 0, "reason": "One choice still lacks a reason."},
          {"name": "Partner note", "text": "“Did you record the editing help?” The submission page is still closed.", "claim": "The final submission includes a tool note.", "verdict": 2, "options": ["Assume my partner recorded it.", "Add a clear note about the edit I rejected."], "pick": 1, "reason": "A question does not document the help."}
        ],
        "claims": [1, 2, 3, 0],
        "edits": [2, 1, 0, 3],
        "reasons": [[0, 3, 1, 2], [0, 3, 1, 2], [2, 3, 0, 1], [0, 1, 3, 2]]
      }
    ]
  },
  "10-B2": {
    "reply": "The maths lead asks whether to buy the tutor. Which question would you ask about the goal of the next lesson before answering?",
    "title": "Did the tutor help?",
    "rounds": [
      {
        "brief": "One article says an AI tutor made students better at algebra. Another says scores fell. The maths department wants one slide. Decide what belongs on it.",
        "task": "Compare the studies",
        "notes": [
          {"name": "Study A", "text": "Students solved 18 of 20 problems with hints open. The comparison group solved 15 without hints.", "claim": "The group with hints solved more problems correctly.", "verdict": 0, "options": ["Describe performance with hints available.", "Call this a test of lasting memory."], "pick": 0, "reason": "Support was present during the test."},
          {"name": "Study B", "text": "A different class took a quiz without the tutor a week later. Earlier tutor users scored slightly lower.", "claim": "Students could use the tutor during the second quiz.", "verdict": 1, "options": ["Merge both scores as assisted practice.", "Separate the delayed solo quiz."], "pick": 1, "reason": "The timing and access changed."},
          {"name": "Group list", "text": "Students chose whether to use the tutor. The two groups began at different levels.", "claim": "Using the tutor caused the lower result.", "verdict": 2, "options": ["Blame the whole gap on the tutor.", "Show the starting differences."], "pick": 1, "reason": "Starting skill could affect the outcome."},
          {"name": "News story", "text": "Two articles about Study A point to the same set of 40 pupils.", "claim": "There were 80 different pupils in those articles.", "verdict": 1, "options": ["Count this as one sample.", "Double the sample size."], "pick": 0, "reason": "Coverage repeated the same participants."}
        ],
        "claims": [2, 0, 3, 1],
        "edits": [2, 0, 1, 3],
        "reasons": [[1, 0, 3, 2], [3, 2, 0, 1], [1, 2, 3, 0], [3, 0, 1, 2]]
      },
      {
        "brief": "A third set of results arrives with an impressive headline. You can change the slide before the meeting.",
        "task": "Revise the conclusion",
        "notes": [
          {"name": "New headline", "text": "“Scores double!” The table shows an increase from one correct to two out of ten.", "claim": "The count doubled from a low starting point.", "verdict": 0, "options": ["Show one and two out of ten.", "Display only the percentage increase."], "pick": 0, "reason": "The starting value changes how impressive it sounds."},
          {"name": "New method", "text": "The authors matched earlier scores and gave both groups the same closed-book test.", "claim": "This test addresses one earlier difference.", "verdict": 0, "options": ["Say the authors ignored starting level.", "Give credit for matching prior scores."], "pick": 1, "reason": "The groups were made more comparable."},
          {"name": "Follow-up", "text": "The final test was on the same afternoon. The authors did no later check.", "claim": "The researchers checked progress for a full month.", "verdict": 1, "options": ["Ask for another quiz in a month.", "Report the gain as lasting a month."], "pick": 0, "reason": "Immediate success may fade."},
          {"name": "Local context", "text": "Our class uses a different tutor in two languages. None of the studies tested it.", "claim": "Our class will see the same result.", "verdict": 2, "options": ["Try a small local comparison.", "Promise the same gain here."], "pick": 0, "reason": "The tool and learners differ."}
        ],
        "claims": [1, 0, 3, 2],
        "edits": [2, 3, 0, 1],
        "reasons": [[1, 0, 3, 2], [1, 3, 2, 0], [2, 1, 3, 0], [1, 3, 0, 2]]
      }
    ]
  },
  "10-B3": {
    "reply": "The family is standing by the bus. Who can act now, and what would they need to see?",
    "title": "“Your place has been given away”",
    "rounds": [
      {
        "brief": "An automatic club list drops your name. The only button says “Done”. The activities office asks you to help redesign the process.",
        "task": "Draft the appeal route",
        "notes": [
          {"name": "Allocation rule", "text": "If two students qualify for the last place, the club draws a name at random.", "claim": "The club gives the last place to whoever applied first when two students qualify.", "verdict": 1, "options": ["Rank by the time they pressed submit.", "Explain the draw to both students."], "pick": 1, "reason": "The published tie rule is a draw."},
          {"name": "Input form", "text": "The club needs year group and availability. An old form also requests a home address.", "claim": "The old form asks for an extra detail.", "verdict": 0, "options": ["Keep the address for possible later use.", "Remove the address field."], "pick": 1, "reason": "The decision can work with fewer details."},
          {"name": "System screen", "text": "There is no reason for the refusal. The only option is “Close”, which ends the session.", "claim": "The refusal screen offers a way to ask for a review.", "verdict": 1, "options": ["Add a reason and a review link.", "Change the colour of “Done”."], "pick": 0, "reason": "The current action closes the case."},
          {"name": "Office rota", "text": "A staff member monitors the inbox during the school day. Weekend cover is blank.", "claim": "Someone will check the inbox on Saturday.", "verdict": 2, "options": ["Agree on cover or hold the place.", "Promise replies all weekend."], "pick": 0, "reason": "The rota leaves a gap."}
        ],
        "claims": [3, 1, 0, 2],
        "edits": [0, 3, 1, 2],
        "reasons": [[1, 2, 0, 3], [1, 3, 2, 0], [1, 0, 3, 2], [3, 0, 1, 2]]
      },
      {
        "brief": "A student challenges the next decision on Friday evening. The trip leaves Monday morning. Put your process to the test.",
        "task": "Fix the response",
        "notes": [
          {"name": "Timestamp", "text": "The trip leaves on Monday morning. An appeal arrived on Friday evening. Staff have three school days to reply.", "claim": "The promised reply could come after the trip leaves.", "verdict": 0, "options": ["Rely on the usual deadline for the trip.", "Flag time-sensitive cases for earlier review."], "pick": 1, "reason": "A late answer may be useless."},
          {"name": "Record check", "text": "A staff member finds that the club used last term’s availability.", "claim": "The decision used this term’s availability.", "verdict": 1, "options": ["Correct the record and rerun the decision fairly.", "Send the same result with a longer explanation."], "pick": 0, "reason": "The refusal used stale data."},
          {"name": "Affected group", "text": "Six applications went through the same old file. Only one person complained.", "claim": "More records may need review.", "verdict": 0, "options": ["Limit the check to the student who complained.", "Check all six decisions privately."], "pick": 1, "reason": "Someone else may have missed the mistake."},
          {"name": "Receipt", "text": "The office sent a correction. The family has yet to confirm and the list at the bus is unchanged.", "claim": "The student can now board without difficulty.", "verdict": 2, "options": ["Update the list and confirm with the family.", "Close the case once the email leaves."], "pick": 0, "reason": "A message alone cannot change the bus list."}
        ],
        "claims": [1, 3, 2, 0],
        "edits": [2, 1, 3, 0],
        "reasons": [[1, 2, 0, 3], [0, 3, 1, 2], [3, 1, 2, 0], [3, 1, 2, 0]]
      }
    ]
  },
  "11-A1": {
    "reply": "The budget covers one more test. Which comparison would tell you whether the replacement model is worth paying for?",
    "title": "The help desk with a 96% score",
    "rounds": [
      {
        "brief": "The supplier sends one score for a school help desk. Your first test in two languages suggests the problem starts before the model writes a word.",
        "task": "Design the evaluation",
        "notes": [
          {"name": "Test sheet", "text": "All 100 questions were in English and used phrases from the handbook. The system answered 96 correctly.", "claim": "The test included questions in two languages.", "verdict": 1, "options": ["Use the original score for every language.", "Add paraphrases in each language."], "pick": 1, "reason": "The sample favours the handbook wording."},
          {"name": "Search trace", "text": "A question about fee support returned a page about paying for lunch. The correct page never reached the writer.", "claim": "Search missed the relevant document.", "verdict": 0, "options": ["Check the search result separately.", "Start by changing the tone of the reply."], "pick": 0, "reason": "The writer lacked the right input."},
          {"name": "Reply trace", "text": "For a different question the correct deadline was in the retrieved paragraph. The reply gave last year’s date.", "claim": "A correct source still led to a wrong answer.", "verdict": 0, "options": ["Count retrieval as complete success.", "Compare generated dates with the source."], "pick": 1, "reason": "The date changed after retrieval."},
          {"name": "Staff review", "text": "The trial marks a case resolved whenever staff close the ticket. No one asked the family.", "claim": "The closed cases solved the families’ problems.", "verdict": 2, "options": ["Check outcomes with users.", "Treat closure as proof of resolution."], "pick": 0, "reason": "A staff action is a weak measure of user experience."}
        ],
        "claims": [0, 2, 3, 1],
        "edits": [0, 3, 1, 2],
        "reasons": [[1, 2, 0, 3], [2, 3, 1, 0], [1, 2, 0, 3], [2, 1, 3, 0]]
      },
      {
        "brief": "The supplier offers a new model. A test with the original model and a different search setting also improves the result. Where should the school invest first?",
        "task": "Interpret the rerun",
        "notes": [
          {"name": "Search trial", "text": "We changed only the search to work in two languages. With the original model, correct answers rose from 12 to 17 on the same 20 questions.", "claim": "Five more answers were right on this set.", "verdict": 0, "options": ["Credit the replacement model for the gain.", "Report the size and scope of the gain."], "pick": 1, "reason": "Only the search setting changed."},
          {"name": "Supplier trial", "text": "The supplier chose 20 different questions for the replacement model. It answered 19 correctly.", "claim": "The supplier tested the replacement on the original questions.", "verdict": 1, "options": ["Rank the models from these two scores.", "Retest on a shared unseen set."], "pick": 1, "reason": "The sets may differ in difficulty."},
          {"name": "Risk log", "text": "The three remaining misses all concern deadlines for financial support.", "claim": "The remaining misses were spread across topics.", "verdict": 1, "options": ["Route these questions to trained staff for now.", "Allow automatic replies based on the overall score."], "pick": 0, "reason": "One sensitive area accounts for the remaining risk."},
          {"name": "Term change", "text": "The handbook will change in January. We have the current files only.", "claim": "The new settings will handle January’s rules.", "verdict": 2, "options": ["Carry the score forward without retesting.", "Schedule a test after each handbook update."], "pick": 1, "reason": "Source changes can break a working process."}
        ],
        "claims": [2, 1, 3, 0],
        "edits": [0, 1, 3, 2],
        "reasons": [[3, 1, 2, 0], [2, 1, 0, 3], [0, 3, 1, 2], [1, 2, 0, 3]]
      }
    ]
  },
  "11-A2": {
    "reply": "Your supervisor points to a paragraph with the missing citation. Which sentence could stay if the article never turns up?",
    "title": "The citation that goes nowhere",
    "rounds": [
      {
        "brief": "One reference in your extended research notes has a journal, volume and page number. The link opens a paper on an entirely different subject. Trace it through your process.",
        "task": "Repair the evidence trail",
        "notes": [
          {"name": "Search export", "text": "The library search returned six titles. The seventh first appears in a generated summary.", "claim": "The extra title appeared during summarising.", "verdict": 0, "options": ["Add it to the six library results.", "Trace the seventh entry back to an original."], "pick": 1, "reason": "The title has a different origin."},
          {"name": "Journal index", "text": "The volume exists. Pages 34–46 contain an article on water quality rather than the claimed reading study.", "claim": "The pages confirm the reading study.", "verdict": 1, "options": ["Remove support from this citation until verified.", "Accept it because the volume exists."], "pick": 0, "reason": "A real journal can be paired with the wrong article."},
          {"name": "Argument map", "text": "Two paragraphs depend on the disputed study. One also cites a separate survey.", "claim": "Only one paragraph uses the disputed study.", "verdict": 1, "options": ["Delete only the bibliography entry.", "Flag both dependent paragraphs."], "pick": 1, "reason": "An unsupported claim can survive in the text."},
          {"name": "Supervisor note", "text": "“There may be a translated edition under another title.” Nobody has located it.", "claim": "A translated edition exists.", "verdict": 2, "options": ["Record a search to do later.", "Cite the possible edition today."], "pick": 0, "reason": "A search lead still needs evidence."}
        ],
        "claims": [1, 0, 3, 2],
        "edits": [1, 0, 2, 3],
        "reasons": [[3, 2, 0, 1], [3, 2, 1, 0], [1, 3, 2, 0], [1, 0, 2, 3]]
      },
      {
        "brief": "The shared library goes offline before your supervisor meeting. Your outline is still available. Decide what you can defend today.",
        "task": "Prepare a fallback",
        "notes": [
          {"name": "Saved copy", "text": "You have a permitted local copy of the separate survey with authors, date and page numbers.", "claim": "One source can be checked offline.", "verdict": 0, "options": ["Set every claim aside because the server is down.", "Use the survey within its actual limits."], "pick": 1, "reason": "Some evidence is still available."},
          {"name": "Sync report", "text": "The backup was made before yesterday’s changes. The tool can overwrite newer notes when it reconnects.", "claim": "The backup includes yesterday’s changes.", "verdict": 1, "options": ["Save a separate version before restoring.", "Restore over the only current outline."], "pick": 0, "reason": "The two versions cover different work.", "hint": "Was the backup made before or after those changes?"},
          {"name": "Access request", "text": "A citation helper requests permission to edit the whole project. You can give it read-only access to just the reference list instead.", "claim": "There is a narrower access option.", "verdict": 0, "options": ["Give edit access to all notes by default.", "Share only the permitted reference list."], "pick": 1, "reason": "The job needs a small part of the project."},
          {"name": "Recovery log", "text": "The library is back. Nobody has checked the links added during the outage.", "claim": "All new links now match their claims.", "verdict": 2, "options": ["Sign off as soon as the system reconnects.", "Reopen the original sources and record the checks."], "pick": 1, "reason": "Service recovery says little about citation quality."}
        ],
        "claims": [0, 1, 3, 2],
        "edits": [2, 3, 1, 0],
        "reasons": [[2, 0, 1, 3], [1, 2, 0, 3], [1, 2, 3, 0], [0, 2, 1, 3]]
      }
    ]
  },
  "11-A3": {
    "reply": "The front desk can maintain one service next term. How would you keep it usable for the visitor who struggled with small print?",
    "title": "“I just need to know where to go”",
    "rounds": [
      {
        "brief": "Your team plans an AI welcome assistant. A new family says they would settle for finding the right desk without repeating their story three times.",
        "task": "Write a brief the family could test",
        "notes": [
          {"name": "Interview", "text": "“We filled in the form twice. Each time we had to ask someone to find reception.”", "claim": "The task includes finding a physical place.", "verdict": 0, "options": ["Measure the length of the online conversation alone.", "Measure arrival at the correct desk."], "pick": 1, "reason": "A chat can finish before the journey does."},
          {"name": "Language menu", "text": "The only way to find and open the language menu is to follow instructions written in English.", "claim": "Visitors can use the language menu without reading any English.", "verdict": 1, "options": ["Add a longer English explanation.", "Offer language names in their own scripts."], "pick": 1, "reason": "The first step assumes the skill being supported."},
          {"name": "Service rule", "text": "Visitors can ask for directions without identifying themselves. Appointments are booked separately.", "claim": "Directions can be anonymous.", "verdict": 0, "options": ["Require a family account before showing a map.", "Keep booking details out of the route finder."], "pick": 1, "reason": "The two services require different information."},
          {"name": "Team prediction", "text": "“Families will want a talking assistant.” Only the design team has discussed this.", "claim": "Most families prefer voice.", "verdict": 2, "options": ["Make audio the sole route.", "Offer a choice and observe actual use."], "pick": 1, "reason": "A team preference may differ from a visitor’s."}
        ],
        "claims": [2, 1, 3, 0],
        "edits": [2, 3, 1, 0],
        "reasons": [[1, 0, 2, 3], [2, 0, 1, 3], [0, 2, 1, 3], [2, 0, 1, 3]]
      },
      {
        "brief": "You trial a simple bilingual route card alongside the assistant. The version with fewer features surprises the team.",
        "task": "Recommend a design",
        "notes": [
          {"name": "Trial A", "text": "Seven of eight using the card reached the desk alone. Five of eight using the assistant did so.", "claim": "The assistant had more independent arrivals.", "verdict": 1, "options": ["Keep the card in the next trial.", "Drop the card as the less successful option."], "pick": 0, "reason": "The simple version had two more successes here."},
          {"name": "Access note", "text": "One visitor could hear the assistant but could not read the small print on the card.", "claim": "One person faced a barrier with the card.", "verdict": 0, "options": ["Make the card the only option for everyone.", "Retain audio and test larger print."], "pick": 1, "reason": "A group result hides an individual need."},
          {"name": "Test order", "text": "Everyone tried the assistant first and the card second on the same route.", "claim": "Everyone tried the same route once before using the card.", "verdict": 0, "options": ["Switch the order for half the next group.", "Attribute the whole difference to design."], "pick": 0, "reason": "Practice may have helped the second attempt."},
          {"name": "Desk log", "text": "The receptionist recorded arrivals but never asked how often people repeated their information.", "claim": "The redesign solved the repeated questions.", "verdict": 2, "options": ["Close both concerns from the arrival count.", "Add a measure of repeated requests."], "pick": 1, "reason": "The original complaint had two parts."}
        ],
        "claims": [2, 1, 3, 0],
        "edits": [3, 1, 0, 2],
        "reasons": [[0, 2, 1, 3], [1, 3, 0, 2], [0, 2, 1, 3], [2, 1, 3, 0]]
      }
    ]
  },
  "11-B1": {
    "reply": "A classmate says the railway clearly mattered. Can you agree with them and still challenge the claim that it mattered most?",
    "title": "Can you argue the other side?",
    "rounds": [
      {
        "brief": "Your history presentation is fluent. Then someone asks why you left out a letter that challenges your argument. You have the source notes and your editing history.",
        "task": "Rebuild the argument",
        "notes": [
          {"name": "Research question", "text": "The essay asks whether the new railway was the main reason the market grew.", "claim": "The question asks only when the railway opened.", "verdict": 1, "options": ["Build the essay entirely around an opening date.", "Compare the railway with other causes."], "pick": 1, "reason": "“Main” calls for a comparison."},
          {"name": "Market ledger", "text": "Recorded sales rose two years before the first train arrived.", "claim": "Growth began before trains ran.", "verdict": 0, "options": ["Credit every year of growth to train arrivals.", "Address the earlier rise in my argument."], "pick": 1, "reason": "The timing challenges a simple cause."},
          {"name": "Version history", "text": "My draft said “one possible explanation”. The tool changed it to “the only possible explanation”.", "claim": "The tool strengthened the claim.", "verdict": 0, "options": ["Check whether I can defend the stronger wording.", "Describe this as a spelling correction."], "pick": 0, "reason": "A change in certainty affects the argument."},
          {"name": "Merchant letter", "text": "One trader credits a new ferry. The archive lists no other traders’ views.", "claim": "Most traders agreed with the letter.", "verdict": 2, "options": ["Use it as a vote by the whole market.", "Present this as one competing account."], "pick": 1, "reason": "One person cannot speak for all traders."}
        ],
        "claims": [0, 3, 2, 1],
        "edits": [3, 2, 1, 0],
        "reasons": [[0, 1, 3, 2], [1, 3, 2, 0], [1, 3, 2, 0], [3, 1, 0, 2]]
      },
      {
        "brief": "A second copy of the letter turns up with a different date. Your teacher asks which parts of your argument would survive the change.",
        "task": "Defend a revision",
        "notes": [
          {"name": "Archive slip", "text": "The date on the second copy is the date it was filed, three years after writing.", "claim": "The filing date is the same as the date the letter was written.", "verdict": 1, "options": ["Separate writing and filing dates.", "Move the event three years forward."], "pick": 0, "reason": "Archives can record more than one date."},
          {"name": "Source check", "text": "Both copies reproduce the same handwriting and missing line. The archive confirms a single original.", "claim": "The two copies come from two different original letters.", "verdict": 1, "options": ["Count one testimony.", "Treat the copies as independent confirmation."], "pick": 0, "reason": "Two records can carry one voice."},
          {"name": "Draft comparison", "text": "My own notes weigh ticket prices against ferry costs. The tool’s version drops the comparison.", "claim": "The writer had developed a comparison before editing.", "verdict": 0, "options": ["Attribute the comparison to the tool.", "Restore the comparison and explain its limits."], "pick": 1, "reason": "The notes show who made the link."},
          {"name": "Oral rehearsal", "text": "I can explain the dates without notes. I still lack figures for passenger numbers.", "claim": "The ferry carried more customers than the railway.", "verdict": 2, "options": ["State a passenger ranking from ticket prices.", "Name the missing evidence in my defence."], "pick": 1, "reason": "Cost alone cannot tell us traffic volume."}
        ],
        "claims": [1, 0, 2, 3],
        "edits": [2, 1, 0, 3],
        "reasons": [[3, 2, 1, 0], [0, 2, 3, 1], [0, 2, 3, 1], [0, 3, 2, 1]]
      }
    ]
  },
  "11-B2": {
    "reply": "An editor asks, “How many independent studies back this exact claim?” What would you need the editor to specify first?",
    "title": "Five headlines, how many studies?",
    "rounds": [
      {
        "brief": "A claim about tutoring appears in five places. Your draft calls it “widely confirmed”. Follow the links until they stop.",
        "task": "Draw the source trail",
        "notes": [
          {"name": "News feed", "text": "Three reports copy the same sentence and link to one press release.", "claim": "Three reports share an immediate source.", "verdict": 0, "options": ["Count three new experiments.", "Group the three links under the release."], "pick": 1, "reason": "The articles repeat one announcement."},
          {"name": "Podcast notes", "text": "The host says, “All our figures come from the newspaper. We collected none ourselves.”", "claim": "The podcast team collected its own figures.", "verdict": 1, "options": ["Treat the host as a second research team.", "Connect the podcast to the report."], "pick": 1, "reason": "The host names an existing source."},
          {"name": "Fifth story", "text": "In the interview the lead author explains only the data from the original study.", "claim": "The author describes a second set of data in the interview.", "verdict": 1, "options": ["Use the interview for the author’s interpretation.", "Count it as an independent replication."], "pick": 0, "reason": "A fresh interview can discuss old data."},
          {"name": "Data link", "text": "The download requires permission. The public page gives a headline percentage only.", "claim": "The researchers included pupils who left early.", "verdict": 2, "options": ["Assume every starter was counted.", "Mark missing participants as an open question."], "pick": 1, "reason": "The headline lacks a method."}
        ],
        "claims": [2, 1, 0, 3],
        "edits": [1, 3, 0, 2],
        "reasons": [[2, 1, 0, 3], [3, 1, 0, 2], [2, 0, 1, 3], [1, 3, 2, 0]]
      },
      {
        "brief": "A librarian locates the methods section and a genuinely separate trial. You now have more sources, but the claim has changed.",
        "task": "Decide what the sources support",
        "notes": [
          {"name": "Methods", "text": "Of 100 pupils who started, 60 finished. The reported percentage uses those 60.", "claim": "The published result excludes 40 starters.", "verdict": 0, "options": ["Name the denominator in the summary.", "Apply the percentage to all starters."], "pick": 0, "reason": "The result describes those who finished."},
          {"name": "Second trial", "text": "A different team recruited its own students and used a new test of the same skill.", "claim": "There is now a separate source of data.", "verdict": 0, "options": ["Merge it into the first press release.", "List a second trial with a note on the test."], "pick": 1, "reason": "Different participants add independent evidence."},
          {"name": "Outcome table", "text": "The first trial measured confidence. The second measured answers on a quiz.", "claim": "The trials measured the same outcome.", "verdict": 1, "options": ["Average both as gains in attainment.", "Report confidence and test scores separately."], "pick": 1, "reason": "Feeling able and answering correctly differ."},
          {"name": "Funding line", "text": "The tool maker paid for the first trial. No record here describes its role in analysis.", "claim": "The maker changed the final numbers.", "verdict": 2, "options": ["Disclose the funding and check the analysis process.", "Accuse the maker of altering results."], "pick": 0, "reason": "Funding raises a question without proving interference."}
        ],
        "claims": [3, 2, 0, 1],
        "edits": [1, 0, 2, 3],
        "reasons": [[1, 0, 2, 3], [2, 3, 1, 0], [0, 2, 3, 1], [3, 0, 2, 1]]
      }
    ]
  },
  "11-B3": {
    "reply": "A student asks why they have to tell their story all over again. How could the office fix the problem without adding work for them?",
    "title": "A shorter queue for whom?",
    "rounds": [
      {
        "brief": "A new system sends support requests to different desks. Average waiting time falls. One group of students starts missing appointments altogether.",
        "task": "Look beyond the headline",
        "notes": [
          {"name": "Dashboard", "text": "The average fell from six days to four, counting closed tickets only.", "claim": "The average includes requests that are still open.", "verdict": 1, "options": ["Apply four days to everyone waiting.", "Check unresolved requests separately."], "pick": 1, "reason": "Open cases are outside the calculation."},
          {"name": "Queue detail", "text": "Eight requests for language support have been waiting over ten days. Other queues have none that old.", "claim": "The oldest waits are concentrated in one queue.", "verdict": 0, "options": ["Investigate how language requests are routed.", "Look only at the office average."], "pick": 0, "reason": "A particular group faces the longest delays."},
          {"name": "Routing rule", "text": "A blank language field sends the request to an unmonitored folder.", "claim": "An empty answer can hide a request from staff.", "verdict": 0, "options": ["Continue filing blanks out of view.", "Provide a staffed route for missing details."], "pick": 1, "reason": "The destination has no person checking it."},
          {"name": "Satisfaction form", "text": "Only students who had appointments got the follow-up form.", "claim": "Those who missed out were satisfied.", "verdict": 2, "options": ["Report survey satisfaction for all applicants.", "Invite feedback through an accessible separate route."], "pick": 1, "reason": "The people most affected were left out."}
        ],
        "claims": [3, 2, 0, 1],
        "edits": [0, 3, 1, 2],
        "reasons": [[1, 2, 0, 3], [2, 0, 3, 1], [3, 2, 0, 1], [0, 3, 1, 2]]
      },
      {
        "brief": "Staff reopen missed requests. A proposed fix is faster for the office but asks students to explain everything again.",
        "task": "Design a repair",
        "notes": [
          {"name": "Proposed repair", "text": "The form asks students to resubmit the entire request. Staff already have the original details.", "claim": "Students have never given the office these details before.", "verdict": 1, "options": ["Require a full new submission.", "Have staff restore existing requests securely."], "pick": 1, "reason": "The proposed fix shifts extra work to students."},
          {"name": "Booking log", "text": "Three students missed application deadlines while waiting for the support they needed to apply.", "claim": "Three students missed an opportunity because their requests went unanswered.", "verdict": 0, "options": ["Resolve the record with a new timestamp alone.", "Arrange an equivalent opportunity where possible."], "pick": 1, "reason": "Updating a ticket cannot restore an opportunity."},
          {"name": "Review plan", "text": "The manager checks only on Fridays. An urgent request made on Monday needs a decision by Wednesday.", "claim": "Friday checks alone guarantee a review before every deadline.", "verdict": 1, "options": ["Add a quicker route for time-sensitive requests.", "Keep one review interval for all cases."], "pick": 0, "reason": "A short deadline can pass between reviews."},
          {"name": "Aftercare", "text": "All tickets are marked reopened. Nobody has confirmed the students received support.", "claim": "The affected students now have what they need.", "verdict": 2, "options": ["Close the review on the number reopened.", "Confirm the outcome with each student privately."], "pick": 1, "reason": "An administrative change is only an intermediate step."}
        ],
        "claims": [2, 3, 1, 0],
        "edits": [3, 1, 2, 0],
        "reasons": [[1, 3, 2, 0], [0, 2, 1, 3], [0, 3, 1, 2], [3, 0, 2, 1]]
      }
    ]
  },
  "12-A1": {
    "reply": "The travel desk wants a one-line permission setting for the agent. Which action should always stop for a person?",
    "title": "The agent that booked twice",
    "rounds": [
      {
        "brief": "You ask a travel assistant to compare two practice bookings. It asks for the whole student directory. You’re testing with fictional travellers and a simulated booking desk.",
        "task": "Set limits for the trial",
        "notes": [
          {"name": "Request", "text": "“Compare these two quotes and show me the cheaper option. I’ll decide whether to book.”", "claim": "The traveller authorised a purchase.", "verdict": 1, "options": ["Allow a comparison only.", "Treat a cheaper quote as permission to book."], "pick": 0, "reason": "The person kept the final choice."},
          {"name": "File preview", "text": "A scanned quote shows ¥780. The extracted text says ¥180.", "claim": "The price changed when the scan became text.", "verdict": 0, "options": ["Check the reading step against the image.", "Test only the final comparison."], "pick": 0, "reason": "A wrong number entered before the decision."},
          {"name": "Access panel", "text": "The price comparison works with route and date. The agent requests access to every traveller’s personal record.", "claim": "The request exceeds the needs of this test.", "verdict": 0, "options": ["Connect the directory for a more realistic trial.", "Use the invented itinerary alone."], "pick": 1, "reason": "No identity is needed to compare these fares."},
          {"name": "Language trial", "text": "The test set contains printed English quotes. The next batch could include handwritten Chinese notes.", "claim": "The same accuracy will hold on the next batch.", "verdict": 2, "options": ["Add representative samples before expanding.", "Accept the printed score for handwriting."], "pick": 0, "reason": "The form and language of the input can change performance."}
        ],
        "claims": [3, 2, 1, 0],
        "edits": [0, 1, 3, 2],
        "reasons": [[0, 3, 1, 2], [1, 2, 3, 0], [0, 3, 2, 1], [1, 2, 3, 0]]
      },
      {
        "brief": "The simulation shows a timeout. Then two confirmations appear for the same seat. Work out which actions the agent can still be trusted to take.",
        "task": "Set the release conditions",
        "notes": [
          {"name": "Action log", "text": "The desk accepted request 41. The agent received no reply before its timer ran out.", "claim": "The desk rejected request 41.", "verdict": 1, "options": ["Check the desk record before any repeat.", "Treat silence as a failed purchase."], "pick": 0, "reason": "A missing reply can follow a successful action.", "hint": "What happened at the desk before the agent’s timer ran out?"},
          {"name": "Confirmation log", "text": "A second request used a new booking number for the same traveller and journey.", "claim": "The second request got a different booking number.", "verdict": 0, "options": ["Link repeat attempts to the original request.", "Give every retry a fresh booking identity."], "pick": 0, "reason": "The desk needs a way to recognise repeats."},
          {"name": "Control test", "text": "Removing booking access still lets the agent read allowed quotes and prepare comparisons.", "claim": "Stopping purchases disables the entire service.", "verdict": 1, "options": ["Keep comparison available during review.", "Restore purchase access to keep prices visible."], "pick": 0, "reason": "The useful read-only task can run separately."},
          {"name": "Retest", "text": "One duplicate was corrected by hand. The team has yet to simulate a second timeout.", "claim": "The underlying fault has been fixed.", "verdict": 2, "options": ["Sign off after fixing the visible duplicate.", "Repeat the failure safely before wider use."], "pick": 1, "reason": "Repairing a record leaves the cause untested."}
        ],
        "claims": [3, 0, 2, 1],
        "edits": [0, 3, 1, 2],
        "reasons": [[3, 1, 0, 2], [1, 3, 0, 2], [1, 2, 0, 3], [0, 3, 2, 1]]
      }
    ]
  },
  "12-A2": {
    "reply": "The communications lead has one minute before reconnecting the queue. Which failed test would make you stop the restart?",
    "title": "The alert that outran its editor",
    "rounds": [
      {
        "brief": "A rehearsal for a campus closure sends a real notification in a fictional school system. Your team has to trace the chain and stop a repeat.",
        "task": "Locate the broken controls",
        "notes": [
          {"name": "Source record", "text": "The source document is clearly marked “Exercise only”. The summary drops those words.", "claim": "The rehearsal label vanished during summarising.", "verdict": 0, "options": ["Carry the exercise flag separately from the summary.", "Rely on the wording of the summary alone."], "pick": 0, "reason": "A rewrite can remove a critical condition."},
          {"name": "Permission log", "text": "The tool has permission to draft notices and send them directly to all families.", "claim": "The tool has permission to draft notices only.", "verdict": 1, "options": ["Keep broad rights for convenience.", "Remove sending rights from the drafting step."], "pick": 1, "reason": "A drafting error can reach real recipients directly."},
          {"name": "Approval log", "text": "The alert went out at 14.01. A person reviewed it for the first time at 14.03.", "claim": "The first human review happened before the alert went out.", "verdict": 1, "options": ["Require approval of the exact version before release.", "Review messages after dispatch only."], "pick": 0, "reason": "The order of these events matters."},
          {"name": "Delivery report", "text": "The provider accepted a message for each of 800 recipients. It gave no information about who opened the alert.", "claim": "All 800 recipients read the alert.", "verdict": 2, "options": ["Separate accepted messages from confirmed reads.", "Use acceptance as a count of readers."], "pick": 0, "reason": "Delivery status is different from attention."}
        ],
        "claims": [0, 2, 1, 3],
        "edits": [2, 3, 1, 0],
        "reasons": [[3, 2, 0, 1], [1, 0, 2, 3], [1, 0, 2, 3], [3, 0, 1, 2]]
      },
      {
        "brief": "The team restores yesterday’s settings. A queue still contains three messages. Decide what the recovery test must prove.",
        "task": "Plan a safe restart",
        "notes": [
          {"name": "Queue view", "text": "Three items survived the settings change. Two are rehearsal copies and one is a real scheduled notice.", "claim": "The queue contains different kinds of messages.", "verdict": 0, "options": ["Release the whole queue after restoring settings.", "Hold the queue and have staff inspect each item."], "pick": 1, "reason": "A reset can leave earlier work waiting."},
          {"name": "Correction", "text": "The first alert went out in two languages. The correction currently exists in one.", "claim": "Both language groups have a correction in their original language.", "verdict": 1, "options": ["Use the single version as complete coverage.", "Prepare and check both versions."], "pick": 1, "reason": "The original audience needs an accessible update."},
          {"name": "Test record", "text": "In a simulation the reviewer rejected a draft. The system tried to send it again after reconnecting.", "claim": "The system tried to send a draft that a person had rejected.", "verdict": 0, "options": ["Approve based on the first blocked send.", "Test that rejection still blocks every retry."], "pick": 1, "reason": "A later action can undo an earlier safeguard."},
          {"name": "Owner log", "text": "A technician fixed the queue. The communications lead will decide whether to restart after reviewing the tests.", "claim": "The communications lead will approve the restart.", "verdict": 2, "options": ["Treat a technical fix as release approval.", "Wait for the named lead to confirm the trial results."], "pick": 1, "reason": "The repair and the decision have different owners.", "hint": "Who still has to make a decision? Do we know how they will decide?"}
        ],
        "claims": [2, 1, 0, 3],
        "edits": [2, 0, 3, 1],
        "reasons": [[3, 0, 2, 1], [0, 2, 3, 1], [3, 1, 0, 2], [2, 0, 1, 3]]
      }
    ]
  },
  "12-A3": {
    "reply": "The showcase headline reads “We tripled participation”. Replace it with a claim you could defend to a club leader.",
    "title": "The demo got applause",
    "rounds": [
      {
        "brief": "Your project helps new students find lunchtime clubs. The exhibition audience loved it. A new student asks whether anyone actually joined a club because of it.",
        "task": "Define evidence of success",
        "notes": [
          {"name": "User interview", "text": "“I know the names of the clubs. I just can’t work out which ones still have places.”", "claim": "The main barrier is recognising club names.", "verdict": 1, "options": ["Test whether users can find an available place.", "Count how many club names people recall."], "pick": 0, "reason": "The student needs information they can act on."},
          {"name": "Baseline", "text": "Before launch, 8 of 20 new students found an open club within five minutes.", "claim": "There is a starting measure.", "verdict": 0, "options": ["Compare visits with the earlier success count.", "Repeat the same timed task with a comparable group."], "pick": 1, "reason": "Progress needs a common measure."},
          {"name": "Access trial", "text": "Two visitors use a keyboard alone. Neither could open the list of vacancies.", "claim": "Some users could not reach the key information.", "verdict": 0, "options": ["Treat the vacancy list as accessible once it loads.", "Repair the keyboard route and retest."], "pick": 1, "reason": "Loading a page does not guarantee access to its controls."},
          {"name": "Demo cards", "text": "Almost everyone at the exhibition liked the colours. Visitors didn’t attempt the sign-up task.", "claim": "Most visitors could successfully join a club.", "verdict": 2, "options": ["Treat the comments as design feedback.", "Use the applause as evidence of sign-ups."], "pick": 0, "reason": "Enjoyment and task completion answer different questions."}
        ],
        "claims": [2, 0, 3, 1],
        "edits": [3, 2, 0, 1],
        "reasons": [[0, 3, 2, 1], [3, 0, 2, 1], [0, 2, 1, 3], [1, 0, 2, 3]]
      },
      {
        "brief": "After a month, visits have tripled but the club fair ran in the same week. The project showcase wants a claim you can stand behind.",
        "task": "Prepare the showcase label",
        "notes": [
          {"name": "Usage log", "text": "Visits rose from 100 to 300 during the week of the club fair.", "claim": "The project alone caused the rise.", "verdict": 2, "options": ["Mention the fair beside the figures.", "Give the redesign all the credit."], "pick": 0, "reason": "A second event could drive traffic."},
          {"name": "Task retest", "text": "Before the change, 8 of 20 found a club with places in five minutes. In a similar group afterwards, 14 of 20 did.", "claim": "The share of students who found a place rose by 30 percentage points.", "verdict": 0, "options": ["Show the change from 40% to 70%.", "Report a 30% relative increase."], "pick": 0, "reason": "Percentage points describe the gap between rates."},
          {"name": "Enrolment", "text": "The club leaders recorded six new members. The records do not show how they found the club.", "claim": "The records link every member to the project.", "verdict": 1, "options": ["Keep enrolment separate from confirmed referrals.", "Claim six project-driven enrolments."], "pick": 0, "reason": "The link from discovery to joining is missing."},
          {"name": "Maintenance", "text": "Places were updated by a volunteer who leaves next month. A club lead offers to take over.", "claim": "The service has a handover risk.", "verdict": 0, "options": ["Agree on an owner and a test for stale entries.", "Leave updates with the departing volunteer."], "pick": 0, "reason": "The information can stop being useful after launch."}
        ],
        "claims": [2, 3, 0, 1],
        "edits": [0, 3, 2, 1],
        "reasons": [[2, 3, 1, 0], [1, 3, 2, 0], [1, 2, 3, 0], [0, 3, 1, 2]]
      }
    ]
  },
  "12-B1": {
    "reply": "The supervisor says, “You trusted the tool last week.” Which difference between the two jobs would you explain first?",
    "title": "“Just run it through the tool”",
    "rounds": [
      {
        "brief": "On work experience you draft feedback for a younger design team. The supervisor suggests using AI throughout. A team member asks whether you’ve actually seen their model.",
        "task": "Set a boundary you can explain",
        "notes": [
          {"name": "Placement brief", "text": "Your task is to observe a prototype, identify a problem and justify your advice.", "claim": "Judging the prototype is part of the placement.", "verdict": 0, "options": ["Record my own observations before editing.", "Let the tool infer observations from the title."], "pick": 0, "reason": "The task depends on what I actually saw."},
          {"name": "Data agreement", "text": "The workshop permits language checks on fictional samples. Team records stay inside the placement.", "claim": "The agreement allows staff to send team records to an outside AI tool.", "verdict": 1, "options": ["Paste the team file with names shortened.", "Use a made-up example to test phrasing."], "pick": 1, "reason": "The permission covers a limited type of material."},
          {"name": "Edit history", "text": "“The wheel sometimes sticks” became “The mechanism is fundamentally unsafe”.", "claim": "The rewrite is just as cautious as the original observation.", "verdict": 1, "options": ["Keep the stronger claim as a style edit.", "Describe the observed fault precisely."], "pick": 1, "reason": "A wheel that sometimes sticks became a claim about the whole machine."},
          {"name": "Response form", "text": "The team thanked us for the feedback. They have yet to test the suggested change.", "claim": "The suggested change will improve the prototype.", "verdict": 2, "options": ["Ask for a retest.", "Treat the thank-you as proof of improvement."], "pick": 0, "reason": "Gratitude gives no performance result."}
        ],
        "claims": [3, 1, 0, 2],
        "edits": [2, 3, 0, 1],
        "reasons": [[1, 0, 3, 2], [0, 2, 1, 3], [2, 3, 0, 1], [2, 0, 3, 1]]
      },
      {
        "brief": "A week later the supervisor wants the same workflow for a scholarship recommendation. The stakes have changed. Decide what transfers.",
        "task": "Explain the new boundary",
        "notes": [
          {"name": "Selection rules", "text": "Only the named supervisor may rate the applicant. The intern can supply dated observations.", "claim": "The intern can contribute evidence.", "verdict": 0, "options": ["Submit a final score on the supervisor’s behalf.", "Provide dated observations for the supervisor."], "pick": 1, "reason": "The roles carry different responsibilities."},
          {"name": "Draft letter", "text": "The generated letter calls the applicant “the best in five years”. We have records for this year’s group only.", "claim": "The placement records compare applicants across five years.", "verdict": 1, "options": ["Replace the ranking with a specific example.", "Keep the ranking as persuasive wording."], "pick": 0, "reason": "We lack a basis for that comparison."},
          {"name": "Applicant request", "text": "“Please let me correct errors in my project dates before the letter goes out.”", "claim": "The applicant requests a factual check.", "verdict": 0, "options": ["Arrange a date check within the agreed process.", "Treat this as a request to choose their own score."], "pick": 0, "reason": "Checking facts differs from controlling a judgement."},
          {"name": "Office policy", "text": "The scholarship policy is being updated. The placement’s editing rule covers workshop tasks only.", "claim": "The same AI editing permission applies here.", "verdict": 2, "options": ["Check the current scholarship rules first.", "Extend workshop permission automatically."], "pick": 0, "reason": "A change of purpose can change the boundary."}
        ],
        "claims": [2, 3, 0, 1],
        "edits": [1, 3, 2, 0],
        "reasons": [[2, 0, 3, 1], [0, 1, 3, 2], [0, 1, 3, 2], [0, 2, 1, 3]]
      }
    ]
  },
  "12-B2": {
    "reply": "A seminar guest calls the new study the final word. What result six months from now would change your conclusion?",
    "title": "Better writing, weaker writers?",
    "rounds": [
      {
        "brief": "One study praises AI editing. Another warns students lose skill. You have to defend a position at a seminar, and the first question will be about what the studies measured.",
        "task": "Build a defensible comparison",
        "notes": [
          {"name": "First paper", "text": "Markers gave higher scores to the final drafts revised with AI than to those revised without it.", "claim": "Essays revised with AI scored higher on the final draft.", "verdict": 0, "options": ["Call the scores evidence of lasting independent skill.", "Limit the finding to the finished work."], "pick": 1, "reason": "The tool was present when quality was measured."},
          {"name": "Second paper", "text": "A different group wrote without any tools two weeks after training. Their structure scores fell slightly.", "claim": "The second test measured assisted editing.", "verdict": 1, "options": ["Combine both as scores on edited products.", "Separate later independent performance."], "pick": 1, "reason": "The second task removed support."},
          {"name": "Recruitment", "text": "In the second paper, volunteers chose their training route. Confidence differed at the start.", "claim": "AI training caused the lower score.", "verdict": 2, "options": ["Discuss how starting differences could matter.", "Treat the gap as a proven effect."], "pick": 0, "reason": "The groups may differ for reasons beyond training."},
          {"name": "Measurement", "text": "The first panel scored overall quality. The second scored structure alone.", "claim": "The rubrics cover identical skills.", "verdict": 1, "options": ["Compare the criteria before comparing the scores.", "Average the published scores directly."], "pick": 0, "reason": "A narrow measure can move differently from an overall one."}
        ],
        "claims": [2, 0, 3, 1],
        "edits": [0, 3, 1, 2],
        "reasons": [[2, 0, 3, 1], [0, 3, 2, 1], [2, 1, 0, 3], [0, 2, 3, 1]]
      },
      {
        "brief": "A replication arrives late. A classmate wants to throw out both earlier studies. Decide what the new evidence really changes.",
        "task": "Update the seminar argument",
        "notes": [
          {"name": "Replication", "text": "A separate team assigned writers by chance and used the same delayed task for both groups.", "claim": "Writers could not choose their own group in the new study.", "verdict": 0, "options": ["Describe writers as choosing their own condition.", "Give weight to the allocation method."], "pick": 1, "reason": "Random assignment tackles one earlier concern."},
          {"name": "Result", "text": "The estimated difference is close to zero. The range of plausible values includes a small gain and a small loss.", "claim": "The study rules out any loss.", "verdict": 1, "options": ["Claim exact equality from the estimate.", "Describe the range of plausible effects."], "pick": 1, "reason": "A near-zero estimate still has uncertainty."},
          {"name": "Participants", "text": "All writers were experienced users working in their first language.", "claim": "The result transfers to students writing in another language.", "verdict": 2, "options": ["Seek evidence involving multilingual writers.", "Extend the result to every language context."], "pick": 0, "reason": "The study population leaves a relevant gap."},
          {"name": "Follow-up", "text": "The team plans a six-month check next year. It has released only the two-week results.", "claim": "The longer study is still pending.", "verdict": 0, "options": ["Report the planned check as evidence already collected.", "State which longer-term finding would change my view."], "pick": 1, "reason": "A future test can guide revision but supplies no results yet."}
        ],
        "claims": [3, 0, 2, 1],
        "edits": [0, 1, 3, 2],
        "reasons": [[2, 1, 0, 3], [3, 1, 2, 0], [2, 1, 0, 3], [2, 1, 0, 3]]
      }
    ]
  },
  "12-B3": {
    "reply": "A group asks, “If you fixed the software, why are we still waiting?” Explain what needs to happen for their case to be settled.",
    "title": "The grants list went live too soon",
    "rounds": [
      {
        "brief": "A community arts fund discovers that its automated shortlist excluded some eligible groups. The website has published the list. You have to decide what to stop and what to keep running.",
        "task": "Plan the first response",
        "notes": [
          {"name": "Incident log", "text": "Applications in one accepted file format reached the server but never reached the scoring list.", "claim": "Some applications reached the server but did not get scored.", "verdict": 0, "options": ["Compare received files with the scoring list.", "Review the scores of listed groups alone."], "pick": 0, "reason": "Missing groups have no score to inspect."},
          {"name": "Payment queue", "text": "The awards are visible online. The payments have yet to leave the fund.", "claim": "Every award has already been paid.", "verdict": 1, "options": ["Treat the transfers as irreversible.", "Hold affected payments during review."], "pick": 1, "reason": "There is still time to stop the next action."},
          {"name": "Support desk", "text": "A separate staffed phone service can take appeals without using the faulty tool.", "claim": "The appeal route can stay open.", "verdict": 0, "options": ["Close the entire service including appeals.", "Keep a staffed contact route available."], "pick": 1, "reason": "Support can operate independently of the failure."},
          {"name": "Public post", "text": "The director says, “We are checking the scale of the problem.” No final count is available.", "claim": "Exactly twelve groups lost a place.", "verdict": 2, "options": ["Publish a definite count from a rumour.", "Say what is known and when to expect an update."], "pick": 1, "reason": "The size of the impact is still under review."}
        ],
        "claims": [2, 3, 0, 1],
        "edits": [1, 3, 0, 2],
        "reasons": [[1, 3, 0, 2], [1, 2, 3, 0], [2, 0, 3, 1], [1, 2, 3, 0]]
      },
      {
        "brief": "The supplier says the bug is fixed. Two groups are still waiting for a reply and payments are due tomorrow. Decide whether to restart.",
        "task": "Set the restart conditions",
        "notes": [
          {"name": "Supplier test", "text": "The fix worked on the file that caused the problem. Three other allowed formats remain untested.", "claim": "The supplier tested the fix on every allowed file format.", "verdict": 1, "options": ["Retest every format and the full handoff.", "Restart from the single successful example."], "pick": 0, "reason": "A narrow fix can miss another pathway.", "hint": "How many formats still need a test?"},
          {"name": "Appeals", "text": "Two groups submitted evidence before the deadline. Their cases are still open.", "claim": "Two groups appealed on time and are still waiting for decisions.", "verdict": 0, "options": ["Keep the affected outcomes open for review.", "Treat payment day as the end of appeals."], "pick": 0, "reason": "A deadline for the fund cannot settle an unresolved claim."},
          {"name": "Replacement list", "text": "An independent panel restored eligible applications and saved the reasons in a restricted record.", "claim": "There is a record of the panel’s changes.", "verdict": 0, "options": ["Keep private reasons secure and share the process publicly.", "Publish every applicant’s private file to explain the fix."], "pick": 0, "reason": "Public accountability can coexist with confidential case details."},
          {"name": "Restart meeting", "text": "The chair asked for a plan to undo the change and a person to monitor it. The meeting notes end there.", "claim": "The chair gave permission to restart.", "verdict": 2, "options": ["Treat discussion of a plan as final approval.", "Get a recorded decision and test the stop procedure."], "pick": 1, "reason": "A restart needs someone accountable for acting if trouble returns."}
        ],
        "claims": [3, 1, 2, 0],
        "edits": [3, 1, 0, 2],
        "reasons": [[1, 3, 0, 2], [1, 0, 2, 3], [2, 0, 3, 1], [2, 1, 0, 3]]
      }
    ]
  },
};
