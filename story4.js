/* Fourth mountain: Despair Ridge. Levels 46 to 65, the robotic arm. The story is mori's.
   The lessons are in content4.js and are joined to these by position. The films are in film.js. */
const STORY4 = [
{
  alt: 140, camp: "The Attic", foe: "The Closed Box", art: "box", host: "mother", hostMood: "firm", gear: "Father's Notebook", film: { open: "leaving" },
  story: [
    ["me", "", "Home. Sei has come back for one night, and the night has become a week. In the attic, behind the winter blankets, there is a box with no name on it."],
    ["me", "", "A coil of old rope. A notebook. On the last page somebody has drawn a machine: a shoulder, an elbow, a hand. Under it, in his father's writing: <i>a hand that does not get tired.</i>"],
    ["sei", "lost", "He never said that he drew things."],
    ["mother", "firm", "Put that back, please."],
    ["me", "", "She closes the box. She does it gently, the way you close a door on somebody who is asleep."],
    ["foe", "", "Fifteen years, and nobody has opened me. Look how well that has worked."],
  ],
  choice: { q: "The notebook is still in Sei's hand.", opts: [
    ["Put it back. Some things are closed for a reason.", false, "He puts it back. At three in the morning he is sitting in the attic again, in his socks, and so is she, on the stairs. Neither of them says so."],
    ["'You hid him from me.'", false, "Her face changes as if he had broken something. 'I hid him from me,' she says. He wishes he had asked it as a question."],
    ["'I want to build this. Will you let me keep the drawing?'", true, "She looks at the page for a long time. 'He drew that at this table,' she says. 'You were under it.' She leaves the notebook in his hand."] ] },
  end: [["sei", "lonely", "Four empty folders. One for its body, one for its thinking, one for its world, one for the words it uses."], ["mother", "calm", "That is how he began, too. Everything in its own drawer. And then nothing in the house was ever where I left it."]],
  note: "I do not know what I am looking for. I have made a place to put it.",
},
{
  alt: 150, camp: "The Kitchen Table", foe: "The Facts", art: "telegram", host: "mother", hostMood: "hurt", gear: "The Old Telegram",
  story: [
    ["mother", "calm", "Despair Ridge. I saw the map in your jacket. I wash your jacket, Sei."],
    ["me", "", "She puts a telegram on the table. The paper has been folded so often that it is soft as cloth."],
    ["mother", "hurt", "Seven thousand three hundred metres. That is where he fell. Seven hundred and twelve below the top. You can read it. I do not need to."],
    ["sei", "lost", "I do not want to die there. I want to know why he was there."],
    ["mother", "firm", "I was married to him for eleven years, and I do not know that. What makes you think a mountain will tell you?"],
    ["foe", "", "Everything she says is true. Have you noticed?"],
  ],
  choice: { q: "She is waiting. She is not angry. That is the hard part.", opts: [
    ["'You are right to be afraid. It is dangerous, and I will not lie to you about it.'", true, "She breathes out. It is the first time anybody in this family has said it aloud. 'Then tell me how you will do it,' she says. 'Every step.' And she sits down."],
    ["'He was careless. I am not.'", false, "'He was the most careful man I have ever met,' she says. She says it very quietly, and Sei looks at the table."],
    ["'It is only a mountain, Mother.'", false, "'It has only one name in this house,' she says, 'and that is not it.'"] ] },
  end: [["mother", "calm", "One piece fixed. One piece that turns. You call that a robot?"], ["sei", "smile", "It is a base and a shoulder."], ["mother", "calm", "Hm. He carried you on his. The left one."]],
  note: "A joint is the place where two things stay together and can still move.",
},
{
  alt: 160, camp: "The Coat Cupboard", foe: "Her Fear", art: "boots", host: "mother", hostMood: "hurt", gear: "His Own Boots",
  story: [
    ["me", "", "In the morning his boots are gone. They are not by the door, and not under the bed."],
    ["me", "", "He finds his mother in front of the coat cupboard. She is sitting on the floor, with her back against it, like somebody holding a door shut against the wind."],
    ["mother", "hurt", "When you were nine, you stood at that window for three days. I could not move you. I will not stand there for you. I cannot."],
    ["sei", "lonely", "I remember the window. I remember that you stood behind me."],
    ["foe", "", "If you stay, she sleeps tonight. It is such a small thing to ask."],
  ],
  choice: { q: "The boots are behind her. She weighs almost nothing. That is not how this works.", opts: [
    ["Buy new boots. Say nothing.", false, "He is in the shop when he sees it clearly: he would be leaving exactly as his father left, with nothing said. He walks back home."],
    ["Sit down on the floor next to her.", true, "They sit there until the kettle has gone cold. 'It isn't the mountain that I am afraid of,' she says at last. 'It is the telephone.' Then she moves a little to the side."],
    ["'You cannot decide this for me.'", false, "'No,' she says. 'I can only hide your shoes.' It would be funny, if either of them could laugh."] ] },
  end: [["mother", "calm", "You made one, and then wrote it down so that you can make it again and again."], ["sei", "calm", "Link after link. Each one holds the next."], ["mother", "smile", "I know how that works. I can knit."]],
  note: "She is afraid. I am not, and I do not know why. Perhaps that should worry me.",
},
{
  alt: 170, camp: "The Last Dinner", foe: "The Empty Chair", art: "chair", host: "mother", gear: "The Scarf, Mended", film: { end: "scarf" },
  story: [
    ["me", "", "She cooks for three. She always has. For fifteen years neither of them has mentioned it."],
    ["mother", "calm", "He talked about it the way other people talk about the sea. His eyes went somewhere. I used to think: take me there, or come back."],
    ["sei", "lost", "I have it as well. I tell people, and they look at me politely. I do not know what it is called."],
    ["mother", "hurt", "I know that you have it. I have been looking at it over the soup since you were four."],
    ["foe", "", "There is a plate here that nobody will ever use. Sit down, boy. Stay. Be enough for her."],
  ],
  choice: { q: "Three plates. Two people. The soup is getting cold.", opts: [
    ["'I will stay, if you ask me to.'", false, "She thinks about it. He can see her think about it. 'No,' she says. 'I had one man in this house who was somewhere else.'"],
    ["Look at the chair, and say his name.", true, "It is a very ordinary name. It sits down at the table with them. His mother laughs, and then she cries, and then she asks whether anybody wants more soup."],
    ["Take the third plate away. It is time.", false, "He gets as far as the sink with it. It weighs more than it should. He brings it back and puts it exactly where it was."] ] },
  end: [["me", "", "Five in the morning. His boots are standing in front of the door. Somebody has waxed them."], ["sei", "lonely", "Mother? Are you awake?"], ["mother", "calm", "I have been awake for fifteen years. Come here. You never could tie that thing."]],
  note: "Things only fall properly when they have weight. I think that is true of people as well.",
},
{
  alt: 2400, camp: "The Foot of the Ridge", foe: "Nobody Understands", art: "backs", gear: "A Clear View", film: { open: "foot" },
  story: [
    ["me", "", "The last bus. The driver switches off the engine and looks up at the ridge, and then at Sei."],
    ["me", "", "'What's up there?' he asks. He really wants to know. Sei opens his mouth, and there is nothing in it."],
    ["sei", "lost", "Snow. ...Wind."],
    ["me", "", "The driver waits for the rest. Then he nods, as people nod, and drives back down to where everybody lives."],
    ["foe", "", "They are not cruel. They just do not see it. They never will. You could talk until you are old."],
    ["sei", "lonely", "It is the most beautiful thing that I have ever seen, and I am the only one standing here."],
  ],
  choice: { q: "The tail lights get small. The ridge gets large.", opts: [
    ["They are blind. I do not need them.", false, "It feels strong for about ten steps. Then it only feels like being alone, with a better posture."],
    ["Perhaps they are right, and there is nothing to see.", false, "He looks again, to be sure. The last light is on the ridge. He forgets to breathe. So that is not it."],
    ["I cannot explain it. I will look at it properly, then.", true, "He sits down on his pack and looks until it is dark. He does not understand it any better. But he has seen it, and it is still there."] ] },
  end: [["sei", "smile", "There. Now I can see it, and I can move each joint with one finger."], ["me", "", "The small arm on the screen bends at the elbow, and waves at nobody. Sei waves back, and looks round quickly."]],
  note: "If I could show them what I see, would they see it?",
},
{
  alt: 3100, camp: "The Icefall", foe: "The Icefall", art: "ice", gear: "An Early Start",
  story: [
    ["me", "", "A river, standing still. Blocks of ice as big as houses lean on one another. Every few minutes one of them changes its mind."],
    ["sei", "calm", "It moves a hand's width every day. It does not know that I am here."],
    ["foe", "", "I am not your enemy. I am only heavy."],
    ["me", "", "Before every step he pushes the ski pole into the snow. Solid. Solid. Solid. Then the pole goes in up to his hand, and there is nothing underneath."],
    ["sei", "lost", "(My heart is slow. It should be fast. Why do I feel at home here?)"],
  ],
  choice: { q: "The sun will reach the ice in an hour. After that, everything here starts to fall.", opts: [
    ["Run. Straight through.", false, "Three steps. Under the third one something says 'whump'. He stands still for a whole minute, and then he walks again, like a person."],
    ["Test each step. Keep moving. Do not stop to admire it.", true, "Forty minutes, four hundred steps, and every one of them asked for. Behind him a tower of ice lies down, slowly, with a noise like furniture."],
    ["Wait for the sun. It is warmer.", false, "The first drop of water falls on his sleeve. Then a second one. He understands what they are saying, and gets up."] ] },
  end: [["sei", "calm", "The arm is standing in a world now. It has ground under it, and a weight."], ["me", "", "He drops it in from a little too high, and it lands, and stays. He is ridiculously pleased."]],
  note: "The world does not hate me. It has physics.",
},
{
  alt: 3700, camp: "The White", foe: "The White", art: "white", gear: "A Second Track", film: { end: "footprints" },
  story: [
    ["me", "", "First the summit goes, then the ridge, then his own feet. No up, no down. White, with wind in it."],
    ["foe", "", "There is nobody here. I have looked."],
    ["sei", "lonely", "I know. I am used to that."],
    ["me", "", "He counts his steps, to have something to listen to. At two hundred he stops to breathe. The counting goes on for one more step."],
    ["sei", "lost", "...Two hundred and one?"],
  ],
  choice: { q: "Somebody's boots, in the snow, just behind him. Or the wind.", opts: [
    ["Shout: 'Who is there?'", false, "The white takes the words out of his mouth and keeps them. Whoever it is, is not somebody you shout at."],
    ["It is the cold. Do not be childish.", false, "Quite possibly. He walks on, very grown up, and notices that he is walking on the left, as if to leave room."],
    ["Say nothing. Walk on, a little slower.", true, "The steps behind him slow down as well. They are a bit longer than his own. He knows somebody who walked like that, with one boot turned slightly out."] ] },
  end: [["me", "", "When it clears, he looks back down the slope for a long time."], ["sei", "lost", "Two. There are two."]],
  note: "Every joint has a number that I send and a number that comes back. Today something came back.",
},
{
  alt: 4200, camp: "The Gully", foe: "Falling Stone", art: "stone", host: "father", gear: "A Voice That Says Left",
  story: [
    ["me", "", "A steep gully, polished like a slide. Things come down it. At first only sand."],
    ["foe", "", "I have been up there for ten thousand years. Today I feel like going."],
    ["me", "", "A click, very far above him. Then nothing, for too long."],
    ["father", "firm", "Left."],
    ["me", "", "It is not loud. It is the voice that used to say 'shoelace', and 'mind the step'."],
  ],
  choice: { q: "Something the size of a stove is coming down the gully. It will be here in two seconds.", opts: [
    ["Look up, to see what it is.", false, "He sees it. It is very large and turning over slowly. His feet are already moving left, all by themselves, as they did when he was six."],
    ["Left.", true, "He does not decide it. He is simply there, with his cheek against the rock, and the place where he was standing is full of noise. Then dust. Then quiet."],
    ["Ask who said that.", false, "'Left,' says the voice again, with endless patience, and there is a hand's width of time remaining. He uses it."] ] },
  end: [["sei", "lost", "First wait for the robot. Then the one who listens. Then the one who moves. If they start in the wrong order, nobody hears anybody."], ["me", "", "He says it aloud, as if there were somebody to explain it to. The wind turns round, like a person turning his head."]],
  note: "I heard it and I moved. I can ask why when I am old.",
},
{
  alt: 4700, camp: "The Long Slab", foe: "Am I Making You Up?", art: "ropes", host: "father", gear: "His Rhythm", film: { open: "beside" },
  story: [
    ["me", "", "He is there. He does not shine, and he does not float. He is climbing, a little to the right, in the yellow jacket with the patch that Mother sewed on."],
    ["father", "calm", "You are holding too tight. You'll be tired by noon."],
    ["sei", "lost", "Are you real?"],
    ["father", "smile", "You ask me that? You're the one doing all the work."],
    ["foe", "", "You are tired, the air is thin, and you are twenty-four years old and talking to a jacket."],
  ],
  choice: { q: "He may be memory. He may be thin air. He is climbing at exactly the right speed.", opts: [
    ["'Go away. You are not here.'", false, "He is alone at once. The rock is the same, the wind is the same, and he climbs badly. After ten metres he says: 'Sorry.' Nobody has gone very far."],
    ["Stop, and reach out to touch his sleeve.", false, "There is wind where the sleeve is. 'Both hands,' says his father mildly. He puts the hand back on the rock."],
    ["I do not need to know. I climb with him.", true, "Hand, foot, hand, foot. After a while there is only one rhythm, and it would be hard to say whose it is."] ] },
  end: [["sei", "smile", "Look. I send it four numbers, and it moves. One pose, and then the next one."], ["father", "smile", "Not so fast. Give it time to arrive."], ["me", "", "Two seconds per pose. It moves like somebody who is not afraid of anything."]],
  note: "Say where you want to be, and how long you will take. Then trust the joints.",
},
{
  alt: 5100, camp: "The Schoolroom", foe: "Being Small", art: "small", host: "father", gear: "The First Formula",
  story: [
    ["me", "", "A ledge out of the wind. There is fresh snow on it, smooth as a page."],
    ["father", "calm", "If you know how long your arm is, and how far it is bent, then you know where your hand is. Even in the dark."],
    ["me", "", "Once, on a kitchen floor, he laid two wooden spoons end to end, and bent them, and drew with chalk where the tip went. Sei was seven. The chalk is still there, under the fridge."],
    ["sei", "lonely", "I forgot that. How could I forget that?"],
    ["foe", "", "Because you were little, and he was the whole sky. Nobody will ever be that big again."],
  ],
  choice: { q: "His father is looking at the snow, and then at him. 'Go on. You do it.'", opts: [
    ["'You do it. You know how.'", false, "'I do,' says his father, and puts his hands in his pockets. He was always terribly good at that."],
    ["Draw two lines in the snow. Get it wrong. Draw them again.", true, "The second time, the tip lands where he said it would. 'There,' says his father. It is the same 'there' as on the kitchen floor. Sei has to look at the view for a moment."],
    ["'I am not seven any more.'", false, "'No,' says his father. 'At seven you would have started by now.'"] ] },
  end: [["sei", "smile", "Sine for out, cosine for up. Then add the next one, with both angles."], ["father", "smile", "I only ever had spoons."]],
  note: "If I know every bend on the way, I know where I have got to.",
},
{
  alt: 5500, camp: "The Balcony", foe: "The Question", art: "question", host: "father", gear: "No Answer",
  story: [
    ["me", "", "Evening. The whole range turns gold, and then rose, and then a blue that has no name. Neither of them says anything. It is the best conversation that Sei has had in years."],
    ["sei", "lost", "Father. Why do we love this?"],
    ["father", "calm", "..."],
    ["sei", "lonely", "I ask everybody. They say it is for the view, or to feel alive, or that I am running away. I nod. It is none of those. At home I feel as if I am speaking a language that nobody else has. And then I come up here, and it is quiet, and I understand every word."],
    ["foe", "", "He does not know either. Look at him. He left a child at a window, and he does not even know what for."],
  ],
  choice: { q: "His father is turning his cup round in his hands.", opts: [
    ["'So you do not know. Then it was for nothing.'", false, "'I didn't say nothing,' his father says. 'I said that I don't know.' He does not sound hurt. He sounds like somebody who has also asked."],
    ["Make up an answer for him.", false, "'For freedom,' says Sei. They both listen to it. It sounds like a poster. His father begins to laugh first."],
    ["Let the question sit down between them.", true, "It is quite good company, when you stop trying to make it leave. 'I looked for that answer all the way up,' says his father. 'And then there'd be a morning like this one, and I would forget that I had asked.'"] ] },
  end: [["me", "", "The arm turns at its base now. It is not a drawing on a page any more. It can point at anything in the room."], ["sei", "calm", "Did you ever tell Mother that you did not know?"], ["father", "hurt", "No. I should have. She would have liked that much better than the poster."]],
  note: "Why do I love this? I asked the only one who would know. He does not know either. I feel less alone, and I cannot explain that.",
},
{
  alt: 5900, camp: "The Loose Step", foe: "The Slip", art: "slip", host: "father", gear: "A Hand at His Back", film: { end: "stumble" },
  story: [
    ["me", "", "Nine hours. His legs have stopped telling him things."],
    ["father", "calm", "Where do you want your hand to be?"],
    ["sei", "lost", "There. On that hold."],
    ["father", "calm", "Then don't think about the hand. Turn towards it first. Then ask how far it is. The elbow will work itself out."],
    ["foe", "", "One loose stone. I do not need more than one."],
  ],
  choice: { q: "The next ledge is far. He is tired enough to be in a hurry.", opts: [
    ["Jump for it.", false, "His knees bend, and a voice says: 'Sei.' Only the name. It is enough. He straightens up again."],
    ["Turn towards it. Measure. Move one thing at a time.", true, "First the hips, then the shoulder, then the arm. It is nearer than it looked. Most things are, once you are facing them."],
    ["Stay here and be angry at the ledge.", false, "He is angry at it for five minutes. The ledge takes it very well."] ] },
  end: [["sei", "tears", "You caught me."], ["father", "calm", "You caught you. I was only standing there."], ["sei", "lonely", "That is what I mean."]],
  note: "Begin at the place you want to reach, and work backwards. The first answer is always: turn round and face it.",
},
{
  alt: 6300, camp: "The Long Night", foe: "Sleep", art: "sleep", host: "father", gear: "One Warm Cup", film: { open: "night" },
  story: [
    ["me", "", "The stove has gone out, and it is thirty below zero. There is one rule tonight, and it is a short one: stay awake."],
    ["foe", "", "Lie down. The snow is quite warm, when you get to know it."],
    ["father", "firm", "Sei. Three sides of a triangle. You know all three. What's the angle at the elbow?"],
    ["sei", "lost", "I am so tired."],
    ["father", "firm", "I know. What is the angle?"],
  ],
  choice: { q: "The snow looks soft. His father has not stopped asking.", opts: [
    ["Close my eyes for one minute only.", false, "'What did your mother put in the soup?' asks his father, loudly. 'Sei. What was in the soup?' '...Leeks,' says Sei, and opens his eyes."],
    ["Pretend to be awake.", false, "'You did that at school as well,' says his father. 'Your teacher showed me. Sit up. Move your toes. All ten, and report.'"],
    ["Sit up. Say the rule out loud, and work it out.", true, "'a squared plus b squared, minus two a b cosine of C.' His teeth are chattering so hard that it takes four tries. By then there is a grey line in the east."] ] },
  end: [["sei", "smile", "Two answers. Elbow up, and elbow down. Both of them reach."], ["father", "smile", "There's usually more than one way to bend."], ["me", "", "The sun comes over the edge of the world, and finds one man, one cup, and two places melted in the snow."]],
  note: "He did not carry me through the night. He asked me questions until it was over.",
},
{
  alt: 6500, camp: "The False Summit", foe: "Pride", art: "pride", host: "father", gear: "The Way Back Down",
  story: [
    ["me", "", "The beautiful way goes straight up. It is clean and steep, and it ends at a cornice: a wave of snow with nothing below it."],
    ["sei", "firm", "Four hours we have climbed this. I can see the top."],
    ["father", "calm", "That isn't the top."],
    ["foe", "", "Turn round? You? They will say that you did not dare. You will say it."],
    ["father", "hurt", "I was never any good at this part."],
  ],
  choice: { q: "Four hours up. Four hours to go back. The snow under his boots sounds hollow.", opts: [
    ["Go on. I am nearly there.", false, "One step. A crack runs through the snow ahead of him, very thin and very fast, like a pencil line. He takes the step back."],
    ["Wait for somebody else to decide.", false, "He looks at his father. His father looks at his own boots. 'I can't,' he says. 'I'd go on. That is why it has to be you.'"],
    ["Turn round. It is a wrong way, and I am not a wrong person.", true, "Behind them, half an hour later, the cornice falls without a sound. His father watches it for a long time. 'So that is how you do it,' he says."] ] },
  end: [["sei", "calm", "If a place is out of reach, it has to say so. Not try, and break."], ["father", "calm", "What does it say?"], ["sei", "calm", "None. It says None. And then you ask for something else."]],
  note: "A limit is not an insult. It is the number that keeps the arm whole.",
},
{
  alt: 6800, camp: "The Last Camp", foe: "What He Left", art: "tent", host: "father", gear: "A Letter, Unfinished", film: { open: "lastcamp" },
  story: [
    ["me", "", "One tent pole, bent by fifteen winters. A scrap of yellow cloth. A tin, rusted shut."],
    ["me", "", "In the tin there is a page. Not a will, and not a last word. A list, in pencil: <i>Fix the kitchen tap. Teach S. to swim. Say sorry about the wedding day, both times.</i>"],
    ["sei", "tears", "He was coming home."],
    ["father", "hurt", "Of course I was coming home. Did you think that I wasn't?"],
    ["foe", "", "You have thought it every night for fifteen years. Say it."],
  ],
  choice: { q: "The pencil is still in the tin. There is room at the bottom of the page.", opts: [
    ["'I thought you loved it more than us.'", true, "It is out. It hangs in the cold air as breath, and then it drifts off. 'No,' says his father. 'I loved it as well as you. I was bad at carrying both. That was my mistake, and never yours.'"],
    ["Put it back. It is not mine to read.", false, "He reads his own letter in it again: S. It is a little bit his."],
    ["'It is all right. I never minded.'", false, "'Sei,' says his father. And then nothing more, because it does not need more."] ] },
  end: [["sei", "calm", "I have written down what must be true. If I break something tomorrow, it tells me tonight."], ["father", "smile", "I never checked mine twice. Your mother used to say so."], ["me", "", "Sei writes at the bottom of the list: <i>S. can swim.</i> He folds it, and puts it in his own pocket."]],
  note: "Do not only hope that it holds. Ask it, with numbers, every time.",
},
{
  alt: 7000, camp: "The Glove", foe: "Empty Hands", art: "glove", host: "father", gear: "His Glove",
  story: [
    ["me", "", "It is lying in a crack, as if somebody had taken it off for a moment, to tie a knot. Leather, for the left hand. Sei puts it on."],
    ["sei", "lost", "It fits. When did that happen? His hands were enormous."],
    ["father", "smile", "I held your whole foot in that one. The day you were born. You were furious."],
    ["foe", "", "What did he hold at the end? Rope, and then air. What are you holding? You let go of everybody first. It is quicker."],
    ["sei", "lonely", "I do not know how hard you are supposed to hold on to people."],
  ],
  choice: { q: "His father holds up his own hand, and looks at it as if it were a good tool.", opts: [
    ["As hard as I can. Then nobody leaves.", false, "He makes a fist. 'Nothing in there now,' says his father. 'There's no room.'"],
    ["Not at all. Then it does not hurt.", false, "He opens the hand. The wind goes straight through it. 'Cold, like that, isn't it?' says his father."],
    ["Until I feel them hold me back.", true, "'That's it,' says his father. 'Close slowly. When it stops moving, there's somebody there.'"] ] },
  end: [["me", "", "On the screen two fingers close on a small box. They stop earlier than he told them to. He has never been so glad about an error."], ["sei", "smile", "It is holding something."], ["father", "calm", "Now teach it to let go. That's half of the job."]],
  note: "If my hand closes all the way, it is empty. If it stops early, there is something in it.",
},
{
  alt: 7300, camp: "The Cairn", foe: "The Place", art: "cairn", host: "father", hostMood: "calm", gear: "The Other End of the Rope", film: { end: "stops" },
  story: [
    ["me", "", "Seven thousand three hundred metres. There is nothing here. A slope, some rock, the sky. He had thought that there would be something."],
    ["father", "calm", "It was a Tuesday. The weather was lovely."],
    ["sei", "tears", "I was at the window."],
    ["father", "hurt", "I know. I was thinking about the window."],
    ["foe", "", "Here it stops. It has stopped here for fifteen years. Sit down, and it can stop for you as well."],
    ["father", "firm", "No. You are not staying here. Nobody is asking you to keep me company, Sei. I don't want it. I want you to have breakfast."],
  ],
  choice: { q: "The slope is quiet. The way goes on, and so must he.", opts: [
    ["'Come with me. It is only seven hundred metres.'", false, "His father tries. He really does, and it is terrible to watch. The snow does not take his step. 'I've only got as far as this,' he says."],
    ["Build a cairn, stone on stone, and say goodbye properly.", true, "Nine stones, one for each year that they had. His father chooses the last one, by looking at it. It is a round one. It fits."],
    ["Stay for a day. Only one.", false, "'I know about only one,' says his father. 'Stand up, please.' It is the voice for crossing roads. Sei stands up."] ] },
  end: [["sei", "tears", "What do I do without you?"], ["father", "smile", "What you've been doing. Who do you think was climbing?"], ["father", "calm", "Here is where you pick it up. Up there is where you set it down. That's a whole job. Go and do it."]],
  note: "One place to pick it up, and one place to put it down. And on the way, say how you are.",
},
{
  alt: 7550, camp: "The Empty Ledge", foe: "The Silence", art: "silence", gear: "The Next Step",
  story: [
    ["me", "", "One track in the snow. He has looked round eleven times."],
    ["sei", "lonely", "Father?"],
    ["me", "", "The wind is only wind. The rope goes down over the edge behind him, and nobody is holding it."],
    ["sei", "lost", "Why do I do this? If I reach it, he is not there. If I do not, he is not there either. Nobody sent me. Nobody will understand. So why are my feet still walking?"],
    ["foe", "", ". . ."],
    ["me", "", "That is all that it says. It is the worst of them all, because it does not even argue."],
  ],
  choice: { q: "Nobody answers. It is simply his turn.", opts: [
    ["Wait until somebody tells me what to do.", false, "He waits. Snow settles on his sleeves, very fair, the same amount on each. Nobody comes to change the state that he is in."],
    ["Shout the question until it answers.", false, "It comes back from the other side of the valley, a little smaller each time. 'Why. Why. Why.' It sounds like a child. He stops, gently."],
    ["I do not know why. I know what comes next.", true, "Boot. Axe. Breath. Boot. It is not an answer. But it is a direction, and it is his own."] ] },
  end: [["sei", "calm", "Move. Grip. Carry. Let go. At every moment it only has to know which one it is in."], ["me", "", "He looks to the right, to show somebody. Then he turns the screen a little that way all the same."]],
  note: "I do not have to understand the whole climb. I have to know which step this is.",
},
{
  alt: 7800, camp: "The Last Wall", foe: "The Wind", art: "wind", gear: "A Reason to Turn Back", film: { open: "lastwall" },
  story: [
    ["me", "", "The storm arrives as if it had been told the address."],
    ["foe", "", "STOP."],
    ["me", "", "It is in his hood, in his teeth, in the rope. It is in the voice of the teacher, the cousin, the bus driver. Every one of them is perfectly reasonable."],
    ["foe", "", "STOP. NOBODY NEEDS THIS. NOBODY ASKED YOU. WHAT IS IT EVEN FOR?"],
    ["sei", "lonely", "I do not know! I told you! I do not know what it is for!"],
    ["me", "", "He is shouting at the weather. He notices that he is laughing, and that his face is wet."],
  ],
  choice: { q: "Two hundred metres left. How do you go on, when everything says no?", opts: [
    ["Nothing can stop me now. Nothing.", false, "His own father was stopped by a Tuesday. He thinks about the window, and puts the rope through the next piece of iron, twice."],
    ["It is right. I give up who I am.", false, "He tries to imagine it: no mountains. It is like trying to imagine no left hand. The wind has to wait."],
    ["Measure what is left. Promise to turn back at four o'clock.", true, "'At four I go down, top or no top,' he says, and he means it. It is strange how much lighter the pack is, with a way out in it."] ] },
  end: [["sei", "calm", "It tells me how far it still is. If I say stop, it stops, and it says so honestly."], ["me", "", "Ten past two. The wind drops, for the length of one breath. Far above him there is an edge, and behind the edge there is only sky."]],
  note: "A hundred and forty metres. A hundred and twenty. I am allowed to stop. I am allowed to go on, too.",
},
{
  alt: 8012, camp: "Despair Ridge", foe: "Letting Go", art: "hand", gear: "Her Hand", film: { end: "finale" },
  story: [
    ["me", "", "In the last hollow below the top he takes out the machine with stiff fingers, and starts everything. One line. The world, the arm, the hands, the thinking."],
    ["me", "", "On a screen the size of a book, a small arm turns, bends, and reaches. It closes its hand on a little box, lifts it over, and sets it down. Then it waits, quite calm, for the next thing."],
    ["sei", "awe", "A hand that does not get tired. I built it, Father. It is finished."],
    ["me", "", "The wind turns the page of the notebook. There is nothing on the next one. That one is his."],
    ["foe", "", "Fifteen metres. Your fingers are like wood. You have done enough. Nobody would blame a hand for opening."],
    ["sei", "lonely", "(I still do not know why I love this. I wish that somebody were here.)"],
  ],
  choice: { q: "Fifteen metres of snow, as narrow as a roof.", opts: [
    ["Run the last bit. It is so near.", false, "One quick step, and the edge crumbles away beside his boot. He gets down on his knees, and becomes slow again."],
    ["Go for Father, and bring him down with me, in here.", true, "He puts the list into his inside pocket, next to his own name. He pulls up the scarf. Somebody has mended it, with a slightly different red. Then he goes."],
    ["Sit here. It is good enough.", false, "It really would be. He thinks about it honestly. Then he finds that he is standing. 'All right,' he says to his feet."] ] },
  end: [
    ["me", "", "The top of Despair Ridge is about as big as a kitchen table. The sun is coming up on all sides."],
    ["sei", "tears", "I thought that I was alone up here."],
    ["me", "", "He puts the list under the highest stone. <i>Fix the kitchen tap</i>, it says. He has copied that line out. That one he will do himself."],
    ["sei", "awe", "Father, look. ...You would have been unbearable about this view."],
    ["me", "", "Two thousand kilometres away, a woman who does not know what time it is here is sitting up in bed. She is holding her right hand in her left, and it is warm."],
    ["sei", "smile", "I still do not know why I love it. I only know who I want to tell."]],
  note: "He built a hand that does not get tired. Hers gets tired. It held on anyway.",
},
];
if (STORY4.length !== LESSONS4.length) console.error("story4.js and content4.js do not match");
LEVELS.push(...STORY4.map((s, i) => ({ ...s, ...LESSONS4[i] })));
