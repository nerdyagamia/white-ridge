/* Third mountain: the Twin Spire. Levels 31 to 45, Gazebo. The lessons are in content3.js and are joined to these by position. */
const STORY3 = [
{
  alt: 2900, camp: "The Old Map", foe: "Regret", art: "map", host: "niko", gear: "Half a Map",
  story: [
    ["me", "", "A bus stop at the end of a valley. Somebody is asleep on the bench, with his boots on the timetable."],
    ["niko", "smile", "Seven years! You're seven years late, Sei. I nearly took the bus."],
    ["sei", "hurt", "...Niko?"],
    ["me", "", "In the last year of high school they drew a map of the Twin Spire on the back of a maths test. Two summits, two boys, one rope. Then they tore it in half, so that nobody could go alone."],
    ["niko", "calm", "I've still got mine. Have you got yours?"],
    ["me", "", "Sei has carried it over two mountains. He has never told anybody."],
  ],
  choice: { q: "Niko holds out his half of the map.", opts: [
    ["'It is too late. We are not those two any more.'", false, "Niko nods and folds the paper up, very small. The bus comes. Sei hears himself say: 'Wait.'"],
    ["'I should have come years ago.' And say it ten more times.", false, "By the fourth time, Niko is looking at the mountain instead of him. Regret is heavy, and it does not carry anything."],
    ["Take out my half, and lay it next to his.", true, "The edges do not fit perfectly any more. Both have worn down a little. But you can still see where the route goes."] ] },
  end: [["niko", "smile", "Look at that. We couldn't even draw."], ["sei", "smile", "That is not a mountain. That is a cat."], ["niko", "calm", "Tomorrow, then? Before one of us gets clever?"]],
  note: "I cannot start it seven years ago. I can press play now.",
},
{
  alt: 3300, camp: "Good Old Times", foe: "Pretending", art: "masks", host: "niko", gear: "Two Cups",
  story: [
    ["me", "", "The first evening. Niko tells the old stories, and tells them well. The teacher and the goat. The tent in the river."],
    ["niko", "smile", "And then you just left! Ha! One morning, gone. Classic Sei."],
    ["me", "", "He laughs a second too long. Sei laughs as well."],
    ["foe", "", "Good. Keep smiling. Everything is fine. Everything was always fine."],
    ["sei", "hurt", "(He is angry. He has been angry for seven years. Say something.)"],
  ],
  choice: { q: "The fire is warm. The smiles are getting tired.", opts: [
    ["Keep laughing. Why spoil a nice evening?", false, "It is a nice evening. It is also eleven o'clock, and neither of them can sleep, and each can hear that the other cannot."],
    ["'You sound angry, Niko. You are allowed to be.'", true, "The laugh stops. 'I waited at the station for two days,' says Niko, to the fire. It is the first true thing anybody has said tonight."],
    ["'Why are you pretending? You were never honest.'", false, "The mask does not come off. It only gets a lock. He tries again, with less of a hammer."] ] },
  end: [["niko", "hurt", "Two days. I had sandwiches for both of us."], ["sei", "hurt", "I left at night, because I knew that if you asked me to stay, I would."], ["niko", "calm", "...You could've said that. I'd have hated it. But you could have said it."]],
  note: "A nice surface is not the same as peace. Open the panel and look at what is underneath.",
},
{
  alt: 3700, camp: "The Race", foe: "Rivalry", art: "race", host: "niko", gear: "Shared Pace",
  story: [
    ["niko", "smile", "Two mountains, huh? Alone? I read about it. Everyone at work read about it."],
    ["me", "", "Niko climbs a little faster. So Sei does. So Niko does. Nobody has said the word 'race'."],
    ["foe", "", "He thinks he is as good as you. Show him."],
    ["niko", "firm", "What's the matter, legend? Out of breath?"],
    ["me", "", "Between them, the rope is dragging over a sharp edge. Neither of them is looking at it."],
  ],
  choice: { q: "The next ledge is twenty metres up, and only one can be first.", opts: [
    ["Win. Then be generous about it.", false, "He wins. He stands there alone, breathing like a dog, while the rope behind him gets a little thinner on its edge."],
    ["Let him win, and let him notice that I let him.", false, "Niko notices. It is worse than losing. 'Don't you dare be kind to me,' he says."],
    ["Stop. 'The rope is on an edge. I was busy beating you.'", true, "Niko looks down, and goes white. 'I was busy too,' he says. They move the rope. After that, they climb at the speed of the rope."] ] },
  end: [["niko", "calm", "For the record: I was ahead."], ["sei", "calm", "For the record: you were on the wrong route."], ["niko", "smile", "Ahead on the wrong route. Story of my life."]],
  note: "Two people on one rope cannot beat each other. They can only fall twice.",
},
{
  alt: 4100, camp: "Whose Dream", foe: "A Borrowed Dream", art: "map", host: "niko", hostMood: "hurt", gear: "Own Reason",
  story: [
    ["me", "", "A rest day. Niko is turning the map round and round, as if it might say something else from the other side."],
    ["niko", "hurt", "Can I ask you something stupid? Do you still want this? Or did we just... promise?"],
    ["sei", "calm", "Why do you ask?"],
    ["niko", "hurt", "I sell insurance, Sei. I'm good at it. I've got a dog. I haven't thought about this mountain for three years. Then I saw your picture in the paper, and I felt like I had stolen my own life."],
    ["foe", "", "A dream you copied from a seventeen-year-old. It does not even fit you any more."],
  ],
  choice: { q: "The question sits between them like a third person.", opts: [
    ["'Of course we want it. A promise is a promise.'", false, "It sounds strong. Niko says 'right', and puts the map away. That night he packs his bag, then unpacks it again."],
    ["'Then go home, if you have to ask.'", false, "Niko flinches. It was an honest question, and it got a door slammed on it. Sei picks the door up again."],
    ["'I do not know either. Let us each find a reason that is ours, or go home as friends.'", true, "They sit apart for an hour. Then Niko comes back. 'I want to find out whether I'm someone who finishes things,' he says. 'That one's mine.'"] ] },
  end: [["niko", "calm", "And yours?"], ["sei", "calm", "I have stood on two summits. I would like to know what it is like to turn round and see a friend there."], ["niko", "smile", "That's disgusting. I'm going to cry on my insurance forms."]],
  note: "I can borrow a model. I still have to know why I put it in my world.",
},
{
  alt: 4500, camp: "Ground Rules", foe: "Suspicion", art: "knot", host: "niko", gear: "Double Check",
  story: [
    ["me", "", "The first real wall. From here on, each of them holds the other's life in his hands, literally."],
    ["me", "", "Niko ties in. Sei looks at the knot. Then he looks at it again."],
    ["niko", "firm", "You've checked that three times."],
    ["sei", "calm", "I check everybody's knots."],
    ["niko", "firm", "You check everybody's once."],
    ["foe", "", "He left the quarry wall white as paper, that day. You never asked him why."],
  ],
  choice: { q: "Seven years lie between two ends of one rope.", opts: [
    ["Say nothing, and quietly tie a second rope of my own.", false, "Niko sees the second rope. He does not say a word. Now there are two ropes, and no trust on either of them."],
    ["'I am afraid to trust you. So let us make rules: both check, both say it aloud, every time.'", true, "'Knot?' 'Good.' 'Belay?' 'On.' It sounds silly for an hour. After that it sounds like a language."],
    ["'Fine. I trust you completely.'", false, "It is a lie, and the rope knows. His hands are so tense that he climbs like a chair."] ] },
  end: [["niko", "calm", "Knot?"], ["sei", "calm", "Good. Yours?"], ["niko", "calm", "Good. ...You know, I check yours three times as well. I just do it when you're not looking."]],
  note: "Trust is not a feeling I wait for. It starts with rules that are the same for both of us.",
},
{
  alt: 4900, camp: "The Weak One", foe: "Self-Doubt, His", art: "mirror", host: "niko", hostMood: "hurt", gear: "Fair Load",
  story: [
    ["me", "", "Niko slips. It is nothing, half a metre. But he stays hanging there for a long time, with his face against the rock."],
    ["niko", "hurt", "I'm slowing you down. Say it. You would be two camps higher without me."],
    ["sei", "calm", "Probably."],
    ["niko", "hurt", "I've got the wrong lungs. The wrong legs. I sit in an office, Sei. I'm the wrong person for my own dream."],
    ["foe", "", "I used to live in you. I like it here. There is more room."],
  ],
  choice: { q: "Sei knows this voice. He met it at his own Base Camp.", opts: [
    ["'Nonsense! You are great! You can do anything!'", false, "Niko smiles politely. Praise without weight just rolls off him, down the wall."],
    ["Take everything out of his pack and carry it myself.", false, "Now Niko has nothing to carry, and nothing to be needed for. He looks even smaller without the pack."],
    ["Lay both packs open, weigh it all, and share it by what each of us can really carry.", true, "Sei takes the rope. Niko takes the stove, the food and the radio, because he can cook, and he can talk. It is not equal. It is right."] ] },
  end: [["niko", "calm", "So I'm the kitchen."], ["sei", "calm", "You are the reason I have eaten something hot for five days. I used to chew frozen bread and call it discipline."], ["niko", "smile", "That explains your whole personality."]],
  note: "A body is built from the mass it really has. Do not lie about it, and it will stand.",
},
{
  alt: 5300, camp: "Joined", foe: "Blame", art: "blame", host: "niko", gear: "Honest Hinge",
  story: [
    ["me", "", "The tent pegs are gone. All of them. They are lying on a ledge three hours below."],
    ["niko", "firm", "You packed up the tent."],
    ["sei", "firm", "You said you had the pegs."],
    ["niko", "firm", "I said I'd SEEN the pegs!"],
    ["foe", "", "Find out whose fault it is. Nothing else matters. Not even the wind."],
    ["me", "", "The wind picks up one corner of the tent, with interest."],
  ],
  choice: { q: "It is getting dark, and they are both right.", opts: [
    ["Prove that it was his fault.", false, "He proves it. It takes twenty minutes, and it is a very good proof. The tent blows over during the conclusion."],
    ["Say it was all my fault, so that he stops.", false, "Niko stops. He also knows that it is not true. Something between them now bends where it should be stiff."],
    ["'Where did it go wrong between us? You said seen, I heard have.' Then build anchors out of ice screws.", true, "The fault was not in him, and not in Niko. It was in the joint between them. A joint can be repaired."] ] },
  end: [["niko", "calm", "New rule: whoever says it, carries it."], ["sei", "calm", "And whoever hears it says it back."], ["me", "", "The tent holds. It looks terrible."]],
  note: "When two parts come loose, look at the joint before you throw away a part.",
},
{
  alt: 5700, camp: "Full Speed", foe: "Recklessness", art: "race", host: "niko", gear: "Brake",
  story: [
    ["me", "", "Blue sky, hard snow, good legs. For the first time everything simply works."],
    ["niko", "smile", "WOOO! Why were we ever scared of this? Come on, let's skip the next camp! Let's skip two!"],
    ["sei", "smile", "We are fast today."],
    ["foe", "", "No ropes, then. Ropes are for slow people."],
    ["me", "", "Niko is already walking across the glacier, unroped, arms out like an aeroplane. The snow in front of him has a faint blue line in it."],
  ],
  choice: { q: "A blue line in the snow is a crevasse with a lid on it.", opts: [
    ["Run after him. Today nothing can go wrong.", false, "The snow gives a dull, hollow 'tock' under his third step. He stops with one foot in the air."],
    ["'NIKO. STOP. Stand still.' Then rope up, and go round.", true, "Niko freezes. He pushes his pole into the blue line. It goes in to the handle, and then there is nothing. He puts his arms down very slowly."],
    ["Scream at him for being an idiot.", false, "The only word Niko hears is 'idiot', and he walks on to show that he does not care. The word he needed was 'stop'."] ] },
  end: [["niko", "hurt", "I was so happy that I forgot I could die."], ["sei", "calm", "Be happy. Just be happy on a rope."]],
  note: "Going is a command. So is stopping. I have to be able to send both.",
},
{
  alt: 6100, camp: "Let Me Lead", foe: "Control", art: "hands", host: "niko", gear: "The Sharp End",
  story: [
    ["me", "", "For nine days Sei has decided everything. When they wake. What they eat. Where each foot goes."],
    ["niko", "firm", "Left foot, Niko. Not there, Niko. Drink, Niko. I'm not your robot, you know."],
    ["sei", "calm", "I have done this before. You have not."],
    ["niko", "hurt", "I know. And I'll never have done it, if you don't let me."],
    ["foe", "", "If you let go of one thing, everything will fall. It always has."],
  ],
  choice: { q: "The next pitch is hard, but not deadly. Niko holds out his hand for the lead rope.", opts: [
    ["'Maybe later.' It is safer if I do it.", false, "Niko lowers his hand. He follows every order for the rest of the day, perfectly, like a machine. It is horrible."],
    ["Give it to him, and shout instructions all the way up.", false, "'Left! Higher! No, left!' Halfway up, Niko simply stops and waits until it is quiet."],
    ["Hand over the rope. 'I will watch the rope, not your feet. Call if you want me.'", true, "It takes him twice as long. He uses a hold that Sei would never have found. At the top he does not shout. He just stands there, about ten centimetres taller."] ] },
  end: [["niko", "smile", "Did you see the thing with the left hand?"], ["sei", "calm", "I did. I was biting my glove."], ["niko", "smile", "Best day of my life. Don't tell the dog."]],
  note: "I do not have to press every key myself. I can agree on a signal, and let him act.",
},
{
  alt: 6500, camp: "The Numb Hand", foe: "The Lie", art: "masks", host: "niko", hostMood: "hurt", gear: "The Truth, Late",
  story: [
    ["me", "", "Niko drops his cup. Then his spoon. He laughs both times."],
    ["sei", "calm", "Show me your hand."],
    ["niko", "smile", "It's fine! Just cold."],
    ["me", "", "Sei takes off the glove. Two fingers are white and hard, like candles."],
    ["niko", "hurt", "Since Tuesday. I thought, if I tell him, he'll turn round, and it'll be my fault. Again."],
    ["sei", "calm", "Again?"],
    ["niko", "hurt", "The quarry. Our last summer. The rope didn't slip, Sei. I let go. I got scared, and I let go. The scar on your face is from me."],
  ],
  choice: { q: "Seven years. And the rope did not slip.", opts: [
    ["'I forgive you.' Quickly, so that it is over.", false, "Niko shakes his head. 'You haven't even been angry yet,' he says. He is right. It was only a lid."],
    ["Pack up, and leave him here with his candles.", false, "He gets as far as one strap. A friend with a dead hand and a true sentence. He puts the pack down again."],
    ["Warm the hand against my own stomach. 'I am furious. Do not move. Keep talking.'", true, "It takes forty minutes, and it hurts both of them. Niko tells all of it. When the feeling comes back into his fingers he cries, and neither of them says which thing it is about."] ] },
  end: [["sei", "hurt", "Why tell me now?"], ["niko", "hurt", "Because you're holding my rope. You ought to know who's on it."], ["sei", "calm", "...I have known who is on it since we were seventeen. I did not know about the quarry. Give me a day."]],
  note: "A sensor that only reports good news is broken.",
},
{
  alt: 6900, camp: "The Dark Passage", foe: "Fear", art: "cave", host: "niko", gear: "One Beam",
  story: [
    ["me", "", "The route goes through the mountain here: four hundred metres of ice cave. The lamp shows three metres of it."],
    ["niko", "hurt", "I can't see the walls. I can't see the floor. Can you see the floor?"],
    ["sei", "hurt", "No."],
    ["foe", "", "There might be anything in here. Think about all of it. Take your time."],
    ["me", "", "They have not talked about the quarry since yesterday. It is in here too."],
  ],
  choice: { q: "Two people, one lamp, no light at the other end.", opts: [
    ["Switch the lamp off, so that we cannot see how bad it is.", false, "It does not get less bad. It gets exactly as bad, and now it is also dark."],
    ["Measure. Throw a pebble, listen, take a step. And again.", true, "Tock: wall. Tock: wall. Nothing: do not go there. The unknown gets smaller by one pebble at a time. Halfway through, they are both counting aloud."],
    ["Run through before I can think.", false, "Four steps, and a wall that he meets with his forehead. The cave does not seem to care how brave he is."] ] },
  end: [["niko", "calm", "Sei? About the quarry."], ["sei", "calm", "I was angry the whole way through here. And I listened for your steps the whole way through here."], ["niko", "hurt", "And?"], ["sei", "calm", "Both can be true. Come on. There is light."]],
  note: "Fear is what is left over where I have not measured yet.",
},
{
  alt: 7300, camp: "The White Chair", foe: "The Urge to Give Up", art: "giveup", host: "nikodark", hostMood: "hurt", gear: "One More Step",
  story: [
    ["me", "", "Thirteen days. Niko sits down in the snow. It looks comfortable. That is the worst thing about it."],
    ["nikodark", "calm", "I'm just going to sit for a bit. You go on."],
    ["sei", "hurt", "No."],
    ["nikodark", "calm", "It isn't sad, Sei. It's quiet. I've never been so quiet."],
    ["me", "", "And Sei notices that his own knees have bent. The snow is soft. Nobody would blame them."],
    ["foe", "", "There. Both of you. You have done enough. Close your eyes."],
  ],
  choice: { q: "The snow has the shape of a chair.", opts: [
    ["Sit down next to him, only for a minute.", false, "He sits. One minute is very warm. Then he sees that Niko's eyelashes have frozen together, and gets up as if he had been burned."],
    ["'Think of the summit! Think of the dream!'", false, "'What summit?' says Niko, quite friendly. That word is much too far away to pull anybody out of a chair."],
    ["'Not the summit. Stand up. Then ten steps. Then soup.'", true, "One. Two. At seven, Niko swears. Swearing is good. At ten there is soup. After the soup there are ten more."] ] },
  end: [["nikodark", "hurt", "I really wanted to stay there."], ["sei", "calm", "I know. So did I."], ["nikodark", "calm", "Is it always like that?"], ["sei", "calm", "No. But when it is, it lies. It says 'for ever', and it means 'before soup'."]],
  note: "When the whole way is too long, I only follow the path to the next point.",
  care: "If giving up ever feels like more than being tired, or the quiet starts to sound good, please tell someone today: a friend, family, a doctor or a local crisis line. You do not have to find the right words first.",
},
{
  alt: 7600, camp: "The Knife", foe: "Letting Go", art: "storm", host: "nikodark", hostMood: "firm", gear: "The Uncut Rope",
  story: [
    ["me", "", "The ledge breaks. There is no sound at first. Then the rope goes tight, and Sei is lying on the edge with the whole weight of Niko on his belt."],
    ["me", "", "His ice axe holds. It is also moving, a centimetre at a time."],
    ["foe", "", "He let go of you once. You have a knife. One of you can live."],
    ["nikodark", "calm", "Sei? I can hear your axe slipping. I've got my knife out. It's all right. I'm going to do it, so you don't have to."],
    ["sei", "firm", "NIKO. PUT IT AWAY."],
    ["nikodark", "hurt", "This time I'm letting go for you. Don't you see? Then we're even."],
  ],
  choice: { q: "Two knives, one rope, perhaps two minutes.", opts: [
    ["Cut it. He would understand.", false, "His hand finds the knife by itself. He looks at the hand as if it belonged to somebody else. Then he throws the knife as far away as he can."],
    ["Let him cut it. It is his decision.", false, "'It's not,' he hears himself shout. 'You are not paying a debt down there! You are my friend, and you are heavy! That is all you are!'"],
    ["'I do not want to be even! I want you up here. Swing left. There is a crack. On three.'", true, "One. Two. Below him, something small and shiny falls into the dark: a knife. Three. The rope swings, and gets light. 'GOT IT!' screams Niko. 'GOT IT, GOT IT, GOT IT!'"] ] },
  end: [["me", "", "They lie on the ledge for a long time, side by side, like two fish."], ["nikodark", "hurt", "You didn't cut it."], ["sei", "hurt", "You did not let go."], ["nikodark", "smile", "I wanted to. Both times."], ["sei", "calm", "But one time you stayed. That is the one I was there for."]],
  note: "We were never going to be even. We were going to be two people who started together, and arrived together.",
},
{
  alt: 7800, camp: "Carried", foe: "Shame", art: "weight", host: "nikodark", gear: "An Arm",
  story: [
    ["me", "", "Now it is Sei who cannot walk. The fall has torn something in his knee. He has not said so. He is simply getting slower, and greyer."],
    ["nikodark", "firm", "You're limping."],
    ["sei", "firm", "I am fine."],
    ["nikodark", "firm", "Oh, 'just cold', is it? Do you know who taught me that line? ME."],
    ["foe", "", "You are the one who carries. If you are carried, what are you?"],
  ],
  choice: { q: "Niko has put his shoulder under Sei's arm, and is not asking.", opts: [
    ["Shake him off. I saved four people on the Black Crown, I can walk.", false, "'Five,' says Niko, and waits. Sei takes two steps. Then he is sitting. 'Five,' he agrees."],
    ["Let him help, and apologise at every step.", false, "'Sorry.' 'Sorry.' 'If you say that again,' says Niko, 'I'm going to drop you on purpose.'"],
    ["Lean. With my whole weight. 'Thank you.'", true, "It is the strangest feeling on three mountains: the ground is far away, and nothing falls. 'See?' says Niko. 'You're heavy as well. That is all you are.'"] ] },
  end: [["sei", "smile", "Is this what it is like? Every time I did this for somebody?"], ["nikodark", "smile", "Awful, isn't it?"], ["sei", "smile", "Awful."]],
  note: "I can be put into somebody else's world, too. It does not make me smaller.",
},
{
  alt: 8050, camp: "The Twin Spire", foe: "The Other Summit", art: "twins", host: "nikodark", gear: "One Whole Map",
  story: [
    ["me", "", "Two summits, a stone's throw apart, and between them a ridge of snow as thin as a page. On the old map there is a small figure on each one."],
    ["nikodark", "calm", "We each get one. That was the plan. You right, me left. We were going to wave."],
    ["sei", "calm", "We were seventeen."],
    ["foe", "", "The right one is four metres higher. Somebody will have been higher than the other. For ever."],
    ["nikodark", "hurt", "If we split up, there's no rope on the ridge. If we stay together, we'll only get one before the weather turns."],
  ],
  choice: { q: "Two dreams, one rope, one hour of good weather.", opts: [
    ["'Take the right one, Niko. You have earned it. I will wait here.'", false, "'So that you can be noble about it for thirty years?' says Niko. 'No chance.'"],
    ["Split up. Each gets his summit, as we promised.", false, "He takes one step out on the ridge alone, and the rope between them comes tight. They both look at it. Neither of them unties it."],
    ["'I do not care which one. Pick one, and we will stand on it together.'", true, "Niko thinks about it very seriously. Then he flips the map. It comes down on the side with the maths test. 'Left,' he says. 'It's the one that looks like a cat.'"] ] },
  end: [
    ["me", "", "The left summit of the Twin Spire is four metres lower than the right one. There is room for exactly two people, if they like each other."],
    ["nikodark", "smile", "There it is, over there. The higher one."],
    ["sei", "smile", "Looks empty."],
    ["me", "", "They take out the two halves of the map. Niko has brought tape. He has been carrying it since the bus stop."],
    ["nikodark", "smile", "So. What do we do now?"],
    ["sei", "smile", "Now we go down and meet the dog."]],
  note: "I used to think the dream was the mountain. It was the second pair of footprints.",
},
];
if (STORY3.length !== LESSONS3.length) console.error("story3.js and content3.js do not match");
LEVELS.push(...STORY3.map((s, i) => ({ ...s, ...LESSONS3[i] })));
