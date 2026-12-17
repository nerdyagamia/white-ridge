/* Third mountain: the Gazebo lessons, levels 31 to 45, checked against the official Gazebo Harmonic tutorials.
   Only the teaching part is here. The story is merged in by position, so keep the order. Same format as content.js. */
const GZ = "https://gazebosim.org/docs/harmonic/";
const LESSONS3 = [
{
  id: "gzstart", topic: "Starting Gazebo", doc: GZ + "getstarted/",
  learn: [
    ["A world in a file", "Gazebo opens a <b>world</b>: an <code>.sdf</code> file that says what exists and how it behaves. Several example worlds come with the installation, so you can start without writing one.", "gz sim shapes.sdf"],
    ["Two halves", "Gazebo is two programs working together. The <b>server</b> calculates the physics. The <b>GUI</b> is the window that shows it. You can start each one alone.", "gz sim -s shapes.sdf   # server only, no window\ngz sim -g              # window only"],
    ["It waits for you", "A world starts <b>paused</b>. Press play, or the space bar. With <code>-r</code> it runs from the first moment. Without a window there is no play button, so <code>-s</code> usually goes together with <code>-r</code>.", "gz sim -s -r shapes.sdf"],
    ["When something is wrong", "Gazebo is quiet by default. <code>-v 4</code> makes it print errors, warnings and everything in between. Read that before you guess.", "gz sim shapes.sdf -v 4"],
  ],
  diagram: { n: [["w","world.sdf",90,60,"data"],["s","server: physics",300,60,"node"],["g","GUI: window",510,60,"tool"]], e: [["w","s","loads"],["s","g","shows"]] },
  tasks: [
    { ask: "Which Gazebo versions are installed here?", ok: [/^gz sim --versions$/], ans: "gz sim --versions", out: "8.9.0", hint: "gz sim, then --versions. Harmonic is version 8" },
    { ask: "Open shapes.sdf with as many messages as possible, level 4.", ok: [/^gz sim (shapes\.sdf (-v|--verbose) 4|(-v|--verbose) 4 shapes\.sdf)$/], ans: "gz sim shapes.sdf -v 4", out: "[Dbg] [gz.cc:161] Subscribing to [/gazebo/starting_world].\n[Msg] Loading SDF world file[/usr/share/gz/gz-sim8/worlds/shapes.sdf].\n[Msg] Serving world controls on [/world/shapes/control]...", hint: "v is for verbose: -v 4" },
    { ask: "Run shapes.sdf with no window, and let it run from the first moment.", ok: [/^gz sim (?=.*-s\b)(?=.*-r\b)(?=.*shapes\.sdf).*$/], words: /^(gz|sim|-s|-r|shapes\.sdf)$/, ans: "gz sim -s -r shapes.sdf", out: "", hint: "Two letters: s for server only, r for run" },
    { ask: "The server is running. Open only the window.", ok: [/^gz sim -g$/], ans: "gz sim -g", out: "(the window finds the server and shows its world)", hint: "g for GUI" },
  ],
  quiz: [
    ["You open a world and nothing falls, although a box hangs in the air. Why?", ["Gravity has to be installed first", "The simulation is paused", "The box is too light"], 1, "Press play, or start with -r."],
    ["Which part of Gazebo calculates the physics?", ["The server", "The GUI"], 0, "The window only shows it."],
    ["You run gz sim -s world.sdf on a computer without a screen. The clock never moves. What is missing?", ["-g", "-v 4", "-r"], 2, "There is no play button, so tell it to run."],
  ],
},
{
  id: "gzgui", topic: "Finding your way in the window", doc: GZ + "gui/",
  learn: [
    ["Everything is an entity", "The ground, the sun, a box, one wheel of a robot: Gazebo calls each of them an <b>entity</b>. The <b>Entity Tree</b> on the right lists them all. Open one to see its links, visuals, collisions and joints."],
    ["Look inside", "Click an entity, and the <b>Component Inspector</b> shows its details: where it is, whether it is static, and more. First find the thing, then read the facts."],
    ["Plugins", "Almost every panel is a <b>plugin</b>. The three dots at the top right open the list: grid settings, views, plots. If you close a panel by accident, you get it back there."],
    ["Time is yours", "At the bottom: <b>play</b>, <b>step</b>, <b>reset</b>. Next to them is the <b>RTF</b>, the real time factor. 100% means that simulated time runs as fast as real time. 50% means your computer needs two seconds for one."],
  ],
  diagram: { n: [["s","scene",80,60,"node"],["t","Entity Tree",290,60,"tool"],["c","Component Inspector",490,60,"tool"]], e: [["s","t","select"],["t","c","details"]] },
  tasks: [
    { ask: "Two versions are installed. Open shapes.sdf with version 8 for certain.", ok: [/^gz sim (--force-version 8(\.\d+\.\d+)? shapes\.sdf|shapes\.sdf --force-version 8(\.\d+\.\d+)?)$/], ans: "gz sim --force-version 8 shapes.sdf", out: "", hint: "--force-version, then the number" },
    { ask: "Fill in the field note. What does Gazebo call every single thing in a world?", code: "ground plane, sun, box, wheel: each one is an ____", ok: [/^entity$/i], ans: "entity", hint: "The tree on the right is named after it" },
    { ask: "You have selected the box. Which panel shows its exact pose?", code: "open the Component ____", ok: [/^inspector$/i], ans: "Inspector", hint: "It inspects" },
    { ask: "The display says RTF 50%. How many real seconds does one simulated second take?", code: "1 simulated second = ____ real seconds", ok: [/^(2(\.0*)?|two)$/i], ans: "2", hint: "Half as fast, so twice as long" },
  ],
  quiz: [
    ["You closed the Entity Tree by accident. How do you get it back?", ["Reinstall Gazebo", "Open it again from the plugin list", "Delete the world file"], 1, "Three dots, top right."],
    ["The RTF drops from 100% to 20%. What does that tell you?", ["The computer cannot keep up with the simulation", "The robot's battery is empty", "Gravity is weaker now"], 0, "Simulated time runs slower than real time."],
    ["You inserted three shapes and did not save. What does Reset do to them?", ["Saves them", "Paints them", "Removes them"], 2, "Reset clears changes you have not saved."],
  ],
},
{
  id: "gzmodels", topic: "Moving things by hand", doc: GZ + "manipulating_models/",
  learn: [
    ["Three modes", "<b>Esc</b>: select. <b>T</b>: translate, which means move. <b>R</b>: rotate. In select mode nothing can be moved, which protects you from accidents."],
    ["Read the colours", "Red is <b>x</b>, green is <b>y</b>, blue is <b>z</b>. When rotating, red is roll, green is pitch, blue is yaw. It is the same order everywhere in robotics: x, y, z."],
    ["Exact, not roughly", "Hold <b>Ctrl</b> while you drag, and the model <b>snaps</b>: 1 metre when moving, 45 degrees when rotating. Hold <b>X</b>, <b>Y</b> or <b>Z</b> to stay on that axis."],
    ["Its own axes, or the world's", "After a rotation, a model's own axes point somewhere else. Hold <b>Shift</b> to use the axes of the <b>world</b> for a moment. To put models side by side, there is the <b>Align Tool</b> in the plugin list."],
  ],
  diagram: { n: [["e","Esc: select",90,60,"tool"],["t","T: move",300,60,"node"],["r","R: rotate",510,60,"node"]], e: [["e","t","press T"],["t","r","press R"]] },
  tasks: [
    { ask: "Which key switches to moving models?", code: "press ____, then drag an arrow", ok: [/^t$/i], ans: "T", hint: "T for translate" },
    { ask: "The box should move in steps of exactly 1 metre. Which key do you hold?", code: "hold ____ + drag", ok: [/^(ctrl|control|strg)$/i], ans: "Ctrl", hint: "The same key as for copying" },
    { ask: "The box is tilted, but you want to push it along the world's axes. Which key do you hold?", code: "hold ____ + drag", ok: [/^shift$/i], ans: "Shift", hint: "It also makes capital letters" },
    { ask: "Enough. Which key brings you back to safe select mode?", code: "press ____", ok: [/^(esc|escape)$/i], ans: "Esc", hint: "Top left on the keyboard" },
  ],
  quiz: [
    ["You drag a box and it will not move. The simulation is fine. What is the likely reason?", ["You are in select mode", "The box is too heavy", "The sun is missing"], 0, "Press T first."],
    ["Which axis is the blue arrow?", ["x", "y", "z"], 2, "Red, green, blue: x, y, z."],
    ["What is the normal snap step when rotating?", ["1 degree", "45 degrees", "90 degrees"], 1, "You can change it in the snap settings."],
  ],
},
{
  id: "gzfuel", topic: "Using models that others have made", doc: GZ + "fuel_insert/",
  learn: [
    ["Do not build every chair", "<b>Gazebo Fuel</b> is an online library with hundreds of free models: chairs, robots, whole buildings. The <b>Resource Spawner</b> plugin lets you search it and place models from the window."],
    ["Write it into the world", "To have a model there every time, use <code>&lt;include&gt;</code> in your world file. The <code>&lt;&gt;</code> button on a Fuel page copies the lines for you.", "<include>\n  <uri>https://fuel.gazebosim.org/1.0/OpenRobotics/models/Coke</uri>\n</include>"],
    ["Keep your own copy", "Download the model, and the world works without internet. Then you point to it with <code>model://</code>, and tell Gazebo which folder to search. It is the <b>parent</b> folder of the model.", "export GZ_SIM_RESOURCE_PATH=\"$HOME/world_tutorial\"\n\n<uri>model://Coke</uri>"],
    ["Two of the same", "Every model needs its own <b>name</b>. Give the second one another name and another <code>&lt;pose&gt;</code>, or the two will fight for one place.", "<include>\n  <name>Coke1</name>\n  <pose>0 0.1 0 0 0 0</pose>\n  <uri>model://Coke</uri>\n</include>"],
  ],
  diagram: { n: [["f","Fuel (online)",100,30,"data"],["l","local folder",100,94,"data"],["i","include",310,60,"tool"],["w","your world",510,60,"node"]], e: [["f","i","https://"],["l","i",""],["i","w",""]] },
  tasks: [
    { ask: "Put an existing model into your world. Name the tag.", code: "<____>\n  <uri>https://fuel.gazebosim.org/1.0/OpenRobotics/models/Coke</uri>\n</include>", ok: [/^include$/], ans: "include", hint: "Look at the last line" },
    { ask: "The model Coke is in ~/world_tutorial/Coke. Tell Gazebo where to look.", ok: [/^export GZ_SIM_RESOURCE_PATH=(~\/world_tutorial\/?|\$HOME\/world_tutorial\/?|"\$HOME\/world_tutorial\/?"|\/home\/sei\/world_tutorial\/?|"\/home\/sei\/world_tutorial\/?")$/], ans: "export GZ_SIM_RESOURCE_PATH=\"$HOME/world_tutorial\"", out: "", hint: "export GZ_SIM_RESOURCE_PATH=... with the parent folder, not the model's own" },
    { ask: "Now use your local copy instead of the internet.", code: "<uri>____Coke</uri>", ok: [/^model:\/\/$/], ans: "model://", hint: "Like https://, but with the word model" },
    { ask: "Put a second can 2 metres along x. Fill in the position and the rotation, six numbers.", code: "<name>Coke2</name>\n<pose>____</pose>", ok: [/^2(\.0*)?( 0(\.0*)?){5}$/], ans: "2 0 0 0 0 0", hint: "x y z roll pitch yaw" },
  ],
  quiz: [
    ["Gazebo cannot find model://Coke, which is in ~/models/Coke. What should GZ_SIM_RESOURCE_PATH be?", ["~/models/Coke", "~/models", "~/Coke"], 1, "The folder that contains the model's folder."],
    ["You include the same model twice. What must be different?", ["The name", "The uri", "The colour"], 0, "A name may exist only once on the same level."],
    ["What is the advantage of a downloaded model?", ["It weighs less in the simulation", "It also works without internet"], 1, "A Fuel address has to be reachable."],
  ],
},
{
  id: "sdfworld", topic: "Writing your own world", doc: GZ + "sdf_worlds/",
  learn: [
    ["The frame around everything", "A world file has one <code>&lt;world&gt;</code> inside <code>&lt;sdf&gt;</code>. Everything else goes in there.", "<?xml version=\"1.0\" ?>\n<sdf version=\"1.8\">\n  <world name=\"world_demo\">\n    ...\n  </world>\n</sdf>"],
    ["Physics in small steps", "Gazebo calculates the world step by step. <code>max_step_size</code> is the length of one step, in seconds. Smaller steps are more accurate, and need more computing power.", "<physics name=\"1ms\" type=\"ignored\">\n  <max_step_size>0.001</max_step_size>\n  <real_time_factor>1.0</real_time_factor>\n</physics>"],
    ["Systems do the work", "<b>Physics</b> moves things. <b>UserCommands</b> creates, moves and deletes them. <b>SceneBroadcaster</b> lets the window see them. Careful: as soon as you add one plugin to a world file yourself, the default ones are <b>not</b> loaded any more. List all that you need.", "<plugin\n  filename=\"gz-sim-physics-system\"\n  name=\"gz::sim::systems::Physics\">\n</plugin>"],
    ["Light and ground", "A <code>directional</code> light is a sun: the same direction everywhere. The ground is a normal model with <code>&lt;static&gt;true&lt;/static&gt;</code>, so it never falls.", "<light type=\"directional\" name=\"sun\">...</light>\n<model name=\"ground_plane\">\n  <static>true</static>\n  ...\n</model>"],
  ],
  diagram: { n: [["p","Physics",90,24,"node"],["u","UserCommands",90,96,"node"],["w","world",300,60,"data"],["b","SceneBroadcaster",490,60,"tool"]], e: [["p","w",""],["u","w",""],["w","b","scene"]] },
  tasks: [
    { ask: "Set the length of one physics step to one millisecond.", code: "<____>0.001</max_step_size>", ok: [/^max_step_size$/], ans: "max_step_size", hint: "The closing tag knows" },
    { ask: "Load the system that makes things fall.", code: "<plugin\n  filename=\"gz-sim-physics-system\"\n  name=\"gz::sim::systems::____\">\n</plugin>", ok: [/^Physics$/], ans: "Physics", hint: "With a capital letter" },
    { ask: "Make a sun. Which type of light?", code: "<light type=\"____\" name=\"sun\">", ok: [/^directional$/], ans: "directional", hint: "Not point, not spot. It has one direction" },
    { ask: "Nail the ground down.", code: "<model name=\"ground_plane\">\n  <____>true</static>", ok: [/^static$/], ans: "static", hint: "The opposite of moving" },
    { ask: "The world is running. Listen to its clock on /world/world_demo/stats.", ok: [/^gz topic (?=.*(-e|--echo)( |$))(?=.*(-t|--topic) \/world\/world_demo\/stats( |$)).*$/], words: /^(gz|topic|-e|--echo|-t|--topic|\/world\/world_demo\/stats)$/, ans: "gz topic -e -t /world/world_demo/stats", out: "sim_time {\n  sec: 4\n  nsec: 310000000\n}\nreal_time {\n  sec: 4\n  nsec: 352118377\n}\niterations: 4310\nreal_time_factor: 0.99861", hint: "gz topic -e -t <topic>. e for echo, t for topic" },
  ],
  quiz: [
    ["You add one sensor plugin to a world that had none. Suddenly nothing falls any more. Why?", ["The sensor is too heavy", "The default plugins are no longer loaded, and Physics is missing", "Sensors switch gravity off"], 1, "Once you list plugins, list all of them."],
    ["What happens if you make max_step_size smaller?", ["More accurate, but more work for the computer", "Faster and less accurate", "The models shrink"], 0, "More steps for the same second."],
    ["Which system is needed so that the window can show the world?", ["UserCommands", "Physics", "SceneBroadcaster"], 2, "It broadcasts the scene."],
  ],
},
{
  id: "gzrobot", topic: "Building a robot in SDF", doc: GZ + "building_robot/",
  learn: [
    ["One file for robot and world", "On White Ridge you described a body in URDF. Gazebo's own language is <b>SDF</b>. The idea is the same: a <code>&lt;model&gt;</code> made of links. One link is the <b>canonical link</b>: the model's own frame is attached to it.", "<model name='vehicle_blue' canonical_link='chassis'>"],
    ["Six numbers for a place", "A pose is always <code>x y z roll pitch yaw</code>. Metres first, then <b>radians</b>. With <code>relative_to</code> you say from where it is measured.", "<pose relative_to='__model__'>0.5 0 0.4 0 0 0</pose>"],
    ["Weight is more than mass", "The <b>inertia</b> says how hard it is to turn a body around each axis. For simple shapes there are formulas, so never invent the numbers. For even shapes the mixed values (<code>ixy, ixz, iyz</code>) are 0.", "<inertial>\n  <mass>1.14395</mass>\n  <inertia>\n    <ixx>0.095329</ixx>  <iyy>0.381317</iyy>  <izz>0.476646</izz>\n    <ixy>0</ixy>  <ixz>0</ixz>  <iyz>0</iyz>\n  </inertia>\n</inertial>"],
    ["Shapes", "A <code>&lt;box&gt;</code> has a <code>size</code>, a <code>&lt;cylinder&gt;</code> a <code>radius</code> and a <code>length</code>, a <code>&lt;sphere&gt;</code> only a <code>radius</code>. Write the shape in <code>visual</code> <b>and</b> in <code>collision</code>. One is for the eye, the other for the physics."],
  ],
  diagram: { n: [["m","model",80,60,"data"],["c","chassis",250,60,"node"],["l","left_wheel",470,26,"node"],["r","right_wheel",470,94,"node"]], e: [["m","c","canonical"],["c","l",""],["c","r",""]] },
  tasks: [
    { ask: "Lift the chassis 0.4 metres above the model's origin, and 0.5 forward.", code: "<link name='chassis'>\n  <pose relative_to='__model__'>____ 0 0 0</pose>", ok: [/^0?\.50* 0(\.0*)? 0?\.40*$/], ans: "0.5 0 0.4", hint: "Three numbers: x y z. Forward is x, up is z" },
    { ask: "A wheel is a cylinder lying on its side. Roll it by minus a quarter turn.", code: "<pose relative_to='chassis'>-0.5 0.6 0 ____ 0 0</pose>", ok: [/^-1\.57\d*$/], ans: "-1.5707", hint: "Radians: half of pi, with a minus sign" },
    { ask: "Give the wheel its shape.", code: "<geometry>\n  <cylinder>\n    <____>0.4</radius>\n    <length>0.2</length>\n  </cylinder>\n</geometry>", ok: [/^radius$/], ans: "radius", hint: "The closing tag knows" },
    { ask: "How hard is it to turn the body around its upright axis? Which value is that?", code: "<____>0.476646</izz>", ok: [/^izz$/], ans: "izz", hint: "Upright is z, written twice" },
    { ask: "Check building_robot.sdf for mistakes before you start it.", ok: [/^gz sdf (-k|--check) (\.\/)?building_robot\.sdf$/], ans: "gz sdf -k building_robot.sdf", out: "Valid.", hint: "gz sdf -k <file>   k as in check" },
  ],
  quiz: [
    ["You can see the wheel, but it sinks through the floor. What did you forget?", ["The collision", "The material", "The model's name"], 0, "The physics cannot see a visual."],
    ["In which order are the six numbers of a pose?", ["roll pitch yaw x y z", "x y z yaw pitch roll", "x y z roll pitch yaw"], 2, "First where, then which way."],
    ["Where do good inertia numbers for a box come from?", ["Any small number will do", "From the formula for a box, with its mass and size", "From its colour"], 1, "Invented numbers make robots shake."],
  ],
},
{
  id: "gzjoints", topic: "Joints and frames", doc: GZ + "building_robot/",
  learn: [
    ["What holds and what turns", "Without joints, a model falls into pieces. A <code>&lt;joint&gt;</code> ties exactly two links together, a <b>parent</b> and a <b>child</b>, and says how they may move.", "<joint name='left_wheel_joint' type='revolute'>\n  <pose relative_to='left_wheel'/>\n  <parent>chassis</parent>\n  <child>left_wheel</child>\n  ..."],
    ["Around which line", "The <b>axis</b> is three numbers. A wheel that rolls forward along x turns around <b>y</b>: <code>0 1 0</code>. With <code>expressed_in</code> you say whose y you mean.", "<axis>\n  <xyz expressed_in='__model__'>0 1 0</xyz>\n</axis>"],
    ["Limits", "A <code>revolute</code> joint has a <code>lower</code> and an <code>upper</code> limit, in radians. The tutorial gives the wheels endless limits, so they can turn for ever. A <code>ball</code> joint turns in all three directions, which suits a caster wheel."],
    ["Frames with a name", "You can put a named <b>frame</b> anywhere and measure from it. Move the frame, and everything that is <code>relative_to</code> it moves along.", "<frame name=\"caster_frame\" attached_to='chassis'>\n  <pose>0.8 0 -0.2 0 0 0</pose>\n</frame>\n\n<link name='caster'>\n  <pose relative_to='caster_frame'/>"],
  ],
  diagram: { n: [["w","left_wheel",80,60,"node"],["j","revolute",240,60,"tool"],["c","chassis",380,60,"node"],["b","ball: caster",520,60,"node"]], e: [["j","w","child"],["j","c","parent"],["c","b",""]] },
  tasks: [
    { ask: "The wheel hangs on the chassis. Name the chassis' role.", code: "<joint name='left_wheel_joint' type='revolute'>\n  <____>chassis</parent>\n  <child>left_wheel</child>", ok: [/^parent$/], ans: "parent", hint: "The opposite of child" },
    { ask: "The robot drives along x. Around which axis do the wheels turn? Three numbers.", code: "<xyz expressed_in='__model__'>____</xyz>", ok: [/^0(\.0*)? 1(\.0*)? 0(\.0*)?$/], ans: "0 1 0", hint: "x y z: put the 1 at y" },
    { ask: "The caster has to turn in every direction. Which joint type?", code: "<joint name='caster_wheel' type='____'>", ok: [/^ball$/], ans: "ball", hint: "Children play with it" },
    { ask: "Fix a new frame to the chassis.", code: "<frame name=\"caster_frame\" ____='chassis'>", ok: [/^attached_to$/], ans: "attached_to", hint: "attached_..." },
    { ask: "Place the caster exactly at that frame.", code: "<link name='caster'>\n  <pose ____='caster_frame'/>", ok: [/^relative_to$/], ans: "relative_to", hint: "relative_..." },
  ],
  quiz: [
    ["You press play, and the robot falls apart into loose wheels and a box. What is missing?", ["The joints", "The light", "The collisions"], 0, "Nothing ties the links together."],
    ["How many links does one joint connect?", ["As many as you like", "One", "Two"], 2, "One parent, one child."],
    ["What does an empty <pose relative_to='caster_frame'/> mean?", ["The link has no position", "The link sits exactly at that frame", "It is an error"], 1, "No numbers means no offset."],
  ],
},
{
  id: "gzdrive", topic: "Making it drive", doc: GZ + "moving_robot/",
  learn: [
    ["A plugin gives it life", "A <b>plugin</b> is a piece of code that is loaded into the simulation. <b>DiffDrive</b> is for robots with a left and a right wheel. It turns 'forward, and a little to the left' into two wheel speeds."],
    ["It has to know the body", "Write it inside your <code>&lt;model&gt;</code>. It needs the names of the wheel joints, the distance between the wheels and the size of a wheel. Wrong numbers here mean that the robot drives a different curve than you asked for.", "<plugin filename=\"gz-sim-diff-drive-system\"\n        name=\"gz::sim::systems::DiffDrive\">\n  <left_joint>left_wheel_joint</left_joint>\n  <right_joint>right_wheel_joint</right_joint>\n  <wheel_separation>1.2</wheel_separation>\n  <wheel_radius>0.4</wheel_radius>\n  <topic>cmd_vel</topic>\n</plugin>"],
    ["Gazebo has topics too", "They look like ROS topics, but they are a separate network with its own tool: <code>gz topic</code>. <code>-t</code> is the topic, <code>-m</code> the message type, <code>-p</code> what to publish.", "gz topic -t \"/cmd_vel\" -m gz.msgs.Twist -p \"linear: {x: 0.5}, angular: {z: 0.05}\""],
    ["It also reports back", "DiffDrive publishes the <b>odometry</b>: where the robot thinks it is, judging by its wheels. For our robot that is <code>/model/vehicle_blue/odometry</code>."],
  ],
  diagram: { n: [["t","/cmd_vel",80,60,"data"],["d","DiffDrive",270,60,"tool"],["l","left wheel",490,26,"node"],["r","right wheel",490,94,"node"]], e: [["t","d","Twist"],["d","l",""],["d","r",""]] },
  tasks: [
    { ask: "Load the system for two driven wheels.", code: "<plugin filename=\"gz-sim-diff-drive-system\"\n        name=\"gz::sim::systems::____\">", ok: [/^DiffDrive$/], ans: "DiffDrive", hint: "Two words in one, two capital letters" },
    { ask: "The wheels sit at y = 0.6 and y = -0.6. How far apart are they?", code: "<wheel_separation>____</wheel_separation>", ok: [/^1\.20*$/], ans: "1.2", hint: "From -0.6 to 0.6" },
    { ask: "Which topics does Gazebo have right now?", ok: [/^gz topic (-l|--list)$/], ans: "gz topic -l", out: "/clock\n/cmd_vel\n/gazebo/resource_paths\n/model/vehicle_blue/odometry\n/model/vehicle_blue/tf\n/stats\n/world/car_world/stats\n...", hint: "gz topic, with l for list" },
    { ask: "Drive forward with 0.5 on /cmd_vel, and turn with 0.05.", ok: [/^gz topic (?=.*-t ["']?\/cmd_vel["']?( |$))(?=.*-m ["']?gz\.msgs\.Twist["']?( |$))(?=.*-p (["'])linear: ?\{ ?x: ?0?\.5 ?\},? angular: ?\{ ?z: ?0?\.05 ?\}\3).*$/], shape: /^gz topic( -(t ["']?\/cmd_vel["']?|m ["']?gz\.msgs\.Twist["']?|p (["'])linear[^"']*\}\3)){3}$/, ans: "gz topic -t \"/cmd_vel\" -m gz.msgs.Twist -p \"linear: {x: 0.5}, angular: {z: 0.05}\"", out: "(the robot rolls off in a wide curve)", hint: "gz topic -t <topic> -m gz.msgs.Twist -p \"linear: {x: 0.5}, angular: {z: 0.05}\"" },
  ],
  quiz: [
    ["You send a Twist and the command gives no error, but the robot stands still. What do you check first?", ["Whether the simulation is playing", "Whether the robot is blue"], 0, "Paused worlds do not move."],
    ["ros2 topic list does not show Gazebo's /cmd_vel. Why?", ["Gazebo topics are invisible", "Gazebo and ROS have separate topics, and no bridge is running", "The name is too short"], 1, "Two networks. You need a bridge between them."],
    ["wheel_separation is set far too small. What will you notice?", ["The robot turns by the wrong amount", "The wheels fall off", "The world gets darker"], 0, "The plugin calculates with a body that is not yours."],
  ],
},
{
  id: "gzkeys", topic: "When this happens, do that", doc: GZ + "moving_robot/",
  learn: [
    ["Keys become messages", "The <b>Key Publisher</b> is a plugin of the window. It sends a number for every key you press, on the topic <code>/keyboard/keypress</code>. Add it from the plugin list.", "gz topic -e -t /keyboard/keypress"],
    ["A number for each key", "Left <code>16777234</code>, up <code>16777235</code>, right <code>16777236</code>, down <code>16777237</code>. You do not have to remember them: press the key and read."],
    ["If this, then that", "<b>TriggeredPublisher</b> waits for a message that matches, and then publishes another one. No program needed, only a few lines in the world file.", "<plugin filename=\"gz-sim-triggered-publisher-system\"\n        name=\"gz::sim::systems::TriggeredPublisher\">\n  <input type=\"gz.msgs.Int32\" topic=\"/keyboard/keypress\">\n    <match field=\"data\">16777235</match>\n  </input>\n  <output type=\"gz.msgs.Twist\" topic=\"/cmd_vel\">\n    linear: {x: 0.5}, angular: {z: 0.0}\n  </output>\n</plugin>"],
    ["One trigger per key", "Four arrows, four of these blocks. Each has one condition and one answer. A positive <code>z</code> turns left, a negative one turns right."],
  ],
  diagram: { n: [["k","Key Publisher",100,60,"tool"],["t","TriggeredPublisher",320,60,"node"],["c","/cmd_vel",520,60,"data"]], e: [["k","t","16777235"],["t","c","Twist"]] },
  tasks: [
    { ask: "Watch which number each key sends.", ok: [/^gz topic (?=.*(-e|--echo)( |$))(?=.*(-t|--topic) \/keyboard\/keypress( |$)).*$/], words: /^(gz|topic|-e|--echo|-t|--topic|\/keyboard\/keypress)$/, ans: "gz topic -e -t /keyboard/keypress", out: "data: 16777235\n\ndata: 16777234", hint: "Echo the topic /keyboard/keypress" },
    { ask: "React only to the up arrow. Name the condition's tag.", code: "<input type=\"gz.msgs.Int32\" topic=\"/keyboard/keypress\">\n  <____ field=\"data\">16777235</match>\n</input>", ok: [/^match$/], ans: "match", hint: "The closing tag knows" },
    { ask: "What should happen then? Name the tag for the answer.", code: "<____ type=\"gz.msgs.Twist\" topic=\"/cmd_vel\">\n  linear: {x: 0.5}, angular: {z: 0.0}\n</output>", ok: [/^output$/], ans: "output", hint: "First the input, then the..." },
    { ask: "The down arrow should drive backwards at 0.5.", code: "linear: {x: ____}, angular: {z: 0.0}", ok: [/^-0?\.50*$/], ans: "-0.5", hint: "The same speed with a minus sign" },
  ],
  quiz: [
    ["You press the arrow keys, but nothing arrives on /keyboard/keypress. What is the likely reason?", ["The Key Publisher plugin is not open", "The keyboard is too old"], 0, "Add it from the plugin list first."],
    ["What does TriggeredPublisher do?", ["It records every topic", "It publishes a message when another one matches", "It starts Gazebo faster"], 1, "If this arrives, send that."],
    ["angular z is -0.5. Which way does the robot turn?", ["Left", "It does not turn", "Right"], 2, "Positive is left, negative is right."],
  ],
},
{
  id: "gzsensors", topic: "Feeling the world: IMU and contact", doc: GZ + "sensors/",
  learn: [
    ["A sensor needs two parts", "First a <b>system</b> in the world that does the calculating. Then the <b>sensor</b> itself, on a link of the robot. If one half is missing, the topic stays silent.", "<!-- in the world -->\n<plugin filename=\"gz-sim-imu-system\"\n        name=\"gz::sim::systems::Imu\">\n</plugin>"],
    ["The IMU: balance", "An <b>IMU</b> feels which way it is turned, how fast it is turning, and how it is being accelerated. It is the inner ear of a robot. <code>update_rate</code> is how many times a second it reports.", "<sensor name=\"imu_sensor\" type=\"imu\">\n  <always_on>1</always_on>\n  <update_rate>1</update_rate>\n  <visualize>true</visualize>\n  <topic>imu</topic>\n</sensor>"],
    ["The contact sensor: touch", "It belongs to a <b>collision</b> of a link, named in the sensor. Here the wall has the sensor, not the robot.", "<sensor name='sensor_contact' type='contact'>\n  <contact>\n    <collision>collision</collision>\n  </contact>\n</sensor>"],
    ["Say it out loud", "The <b>TouchPlugin</b> on the wall publishes <code>data: true</code> on <code>/wall/touched</code> when the robot hits it. Together with a TriggeredPublisher, the robot stops by itself."],
  ],
  diagram: { n: [["r","robot",60,60,"node"],["w","wall: contact",210,60,"node"],["t","/wall/touched",380,60,"data"],["s","stop",530,60,"tool"]], e: [["r","w",""],["w","t",""],["t","s",""]] },
  tasks: [
    { ask: "The world needs the system for the IMU.", code: "<plugin filename=\"gz-sim-imu-system\"\n        name=\"gz::sim::systems::____\">", ok: [/^Imu$/], ans: "Imu", hint: "Only the first letter is a capital" },
    { ask: "Let the IMU report 100 times a second.", code: "<____>100</update_rate>", ok: [/^update_rate$/], ans: "update_rate", hint: "The closing tag knows" },
    { ask: "Listen to the IMU on /imu.", ok: [/^gz topic (?=.*(-e|--echo)( |$))(?=.*(-t|--topic) \/imu( |$)).*$/], words: /^(gz|topic|-e|--echo|-t|--topic|\/imu)$/, ans: "gz topic -e -t /imu", out: "entity_name: \"vehicle_blue::chassis::imu_sensor\"\norientation {\n  w: 1\n}\nangular_velocity {\n}\nlinear_acceleration {\n  z: 9.8\n}", hint: "gz topic -e -t ..." },
    { ask: "Give the wall a sense of touch.", code: "<sensor name='sensor_contact' type='____'>", ok: [/^contact$/], ans: "contact", hint: "Touching is being in..." },
    { ask: "When the wall has been touched, stop the robot. What message do we wait for?", code: "<input type=\"gz.msgs.Boolean\" topic=\"/wall/touched\">\n  <match>data: ____</match>\n</input>", ok: [/^true$/], ans: "true", hint: "Yes or no, in computer language" },
  ],
  quiz: [
    ["The robot stands still on flat ground. Why does its IMU show about 9.8 upwards?", ["The sensor is broken", "It feels the ground pushing back against gravity", "The robot is flying"], 1, "Standing still is also holding up against something."],
    ["You added an IMU to the robot, but /imu stays silent. The world is playing. What is missing?", ["The IMU system in the world", "A second IMU", "A light"], 0, "A sensor needs its system."],
    ["What is the weakness of stopping with a contact sensor?", ["It is too quiet", "It only works at night", "It notices the wall only after hitting it"], 2, "For that you need to see ahead."],
  ],
},
{
  id: "gzlidar", topic: "Seeing ahead: the lidar", doc: GZ + "sensors/",
  learn: [
    ["Many small distances", "A <b>lidar</b> sends out rays and measures how far each one gets. The answer is a list of distances, called <code>ranges</code>. It needs the <b>Sensors</b> system in the world, with a render engine.", "<plugin filename=\"gz-sim-sensors-system\"\n        name=\"gz::sim::systems::Sensors\">\n  <render_engine>ogre2</render_engine>\n</plugin>"],
    ["How wide, how far, how fine", "<code>samples</code> is the number of rays. <code>min_angle</code> and <code>max_angle</code> are how wide it looks, in radians. <code>range</code> is how near and how far.", "<sensor name='gpu_lidar' type='gpu_lidar'>\n  <topic>lidar</topic>\n  <update_rate>10</update_rate>\n  <ray>\n    <scan><horizontal>\n      <samples>640</samples>\n      <min_angle>-1.396263</min_angle>\n      <max_angle>1.396263</max_angle>\n    </horizontal></scan>\n    <range><min>0.08</min><max>10.0</max></range>\n  </ray>\n</sensor>"],
    ["Decide in a program", "The tutorial writes a small C++ node with Gazebo's own library. It reads every ray. If one is shorter than 1 metre, it turns. Otherwise it drives on.", "for (int i = 0; i < _msg.ranges_size(); i++)\n  if (_msg.ranges(i) < 1.0) { allMore = false; break; }"],
    ["Start both together", "<code>gz launch</code> runs several commands from one file. It is Gazebo's own little launch tool, not the ROS one.", "gz launch sensor_launch.gzlaunch"],
  ],
  diagram: { n: [["l","lidar",70,60,"node"],["t","/lidar",205,60,"data"],["n","lidar_node",355,60,"tool"],["c","/cmd_vel",515,60,"data"]], e: [["l","t",""],["t","n",""],["n","c","Twist"]] },
  tasks: [
    { ask: "Which sensor type measures distances on the graphics card?", code: "<sensor name='gpu_lidar' type='____'>", ok: [/^gpu_lidar$/], ans: "gpu_lidar", hint: "The name is the same as the type here" },
    { ask: "Use 640 rays.", code: "<horizontal>\n  <____>640</samples>\n</horizontal>", ok: [/^samples$/], ans: "samples", hint: "The closing tag knows" },
    { ask: "Look at the data on /lidar.", ok: [/^gz topic (?=.*(-e|--echo)( |$))(?=.*(-t|--topic) \/lidar( |$)).*$/], words: /^(gz|topic|-e|--echo|-t|--topic|\/lidar)$/, ans: "gz topic -e -t /lidar", out: "frame: \"vehicle_blue::chassis::gpu_lidar\"\nangle_min: -1.396263\nangle_max: 1.396263\nrange_min: 0.08\nrange_max: 10\ncount: 640\nranges: inf\nranges: 4.4218\nranges: 4.4196\n...", hint: "gz topic -e -t ..." },
    { ask: "Is something closer than 1 metre? Fill in the list of distances.", code: "if (_msg.____(i) < 1.0)\n{\n  allMore = false;\n  break;\n}", ok: [/^ranges$/], ans: "ranges", hint: "The distances are called..." },
    { ask: "Start the world and the node together with sensor_launch.gzlaunch.", ok: [/^gz launch (\.\/)?sensor_launch\.gzlaunch$/], ans: "gz launch sensor_launch.gzlaunch", out: "(press play: the robot drives up to the wall, turns left, and goes on)", hint: "gz launch <file>" },
  ],
  quiz: [
    ["A ray hits nothing within the maximum range. What do you get for it?", ["0", "Infinity (inf)", "The last wall it saw"], 1, "Nothing there, as far as it can see."],
    ["You want the lidar to see finer details. What do you raise?", ["samples", "update_rate", "range_max"], 0, "More rays in the same angle."],
    ["Why is a lidar better than a contact sensor for avoiding walls?", ["It is heavier", "It sees the wall before the robot touches it"], 1, "Distance gives you time."],
  ],
},
{
  id: "gzactors", topic: "People in the world: actors", doc: GZ + "actors/",
  learn: [
    ["They walk, whatever happens", "An <b>actor</b> is an animated figure that follows a script. No gravity, no collisions: it walks through walls and never falls. But cameras and GPU lidars can see it, so it is good for testing whether your robot notices people."],
    ["Skin and animation", "The <b>skin</b> is how it looks, the <b>animation</b> is how it moves its body. Both can come from the same file.", "<actor name=\"actor_walking\">\n  <skin><filename>.../walk.dae</filename></skin>\n  <animation name=\"walk\">\n    <filename>.../walk.dae</filename>\n    <interpolate_x>true</interpolate_x>\n  </animation>\n</actor>"],
    ["The path", "A <b>trajectory</b> is a list of <b>waypoints</b>: at this time, be at this pose. Gazebo fills in the movement between them. Its <code>type</code> must be the name of the animation.", "<trajectory id=\"0\" type=\"walk\" tension=\"0.6\">\n  <waypoint><time>0</time><pose>0 0 1.0 0 0 0</pose></waypoint>\n  <waypoint><time>2</time><pose>2.0 0 1.0 0 0 0</pose></waypoint>\n</trajectory>"],
    ["Again and again", "<code>&lt;loop&gt;true&lt;/loop&gt;</code> repeats the script. End where you started, or the figure jumps. <code>tension</code> goes from 0 to 1: at 1 it keeps strictly to the points, at 0 it swings wide around them."],
  ],
  diagram: { n: [["s","skin",80,26,"data"],["a","animation",80,94,"data"],["c","actor",290,60,"node"],["t","trajectory",500,60,"tool"]], e: [["s","c",""],["a","c",""],["t","c","waypoints"]] },
  tasks: [
    { ask: "Put an animated figure into the world.", code: "<____ name=\"actor_walking\">", ok: [/^actor$/], ans: "actor", hint: "Someone who plays a role" },
    { ask: "The animation is named 'walk'. Connect the path to it.", code: "<trajectory id=\"0\" ____=\"walk\" tension=\"0.6\">", ok: [/^type$/], ans: "type", hint: "What kind of movement? Four letters" },
    { ask: "At second 2 the figure should be somewhere. Name the tag for one such point.", code: "<____>\n  <time>2</time>\n  <pose>2.0 0 1.0 0 0 0</pose>\n</waypoint>", ok: [/^waypoint$/], ans: "waypoint", hint: "A point on the way" },
    { ask: "Repeat the walk for ever.", code: "<script>\n  <loop>____</loop>\n  <auto_start>true</auto_start>", ok: [/^(true|1)$/], ans: "true", hint: "true or false?" },
  ],
  quiz: [
    ["An actor walks straight through your wall. What is wrong?", ["Nothing. Actors do not collide with anything", "The wall is too thin", "The actor has no skin"], 0, "They follow the script, not the physics."],
    ["Can your robot's lidar notice an actor?", ["Never", "Yes, a GPU lidar can see its 3D shape"], 1, "That makes actors useful for tests."],
    ["The figure jumps back at the end of every round. How do you fix that?", ["Make the figure smaller", "Switch gravity off", "Let the last waypoint match the first"], 2, "End where you began."],
  ],
},
{
  id: "gzlaunch", topic: "Starting Gazebo from ROS 2", doc: GZ + "ros2_launch_gazebo/",
  learn: [
    ["One command for both", "The package <b>ros_gz_sim</b> has ready launch files. What you would write after <code>gz sim</code> goes into <code>gz_args</code>.", "ros2 launch ros_gz_sim gz_sim.launch.py gz_args:=empty.sdf"],
    ["Several words need quotes", "If <code>gz_args</code> has more than one word, put quotes around it. Otherwise the terminal cuts it apart.", "ros2 launch ros_gz_sim gz_sim.launch.py gz_args:=\"-r empty.sdf\""],
    ["Inside your own launch file", "Include it, as you did with other launch files on the Black Crown. <code>on_exit_shutdown</code> ends everything when Gazebo is closed. Set <code>GZ_SIM_RESOURCE_PATH</code> there too, so your models are found on every computer.", "IncludeLaunchDescription(\n    PythonLaunchDescriptionSource(gz_launch_path),\n    launch_arguments={\n        'gz_args': [PathJoinSubstitution([pkg, 'worlds/my_world.sdf'])],\n        'on_exit_shutdown': 'True',\n    }.items())"],
    ["Whose clock?", "Simulated time is not real time. Bridge <code>/clock</code> to ROS and set <code>use_sim_time</code> to true in your nodes. Otherwise they live in another time than the robot.", "/clock@rosgraph_msgs/msg/Clock[gz.msgs.Clock"],
  ],
  diagram: { n: [["l","my.launch.py",90,60,"tool"],["g","gz_sim.launch.py",310,26,"tool"],["b","/clock bridge",310,94,"node"],["n","your nodes",515,60,"node"]], e: [["l","g",""],["l","b",""],["b","n","time"]] },
  tasks: [
    { ask: "Start Gazebo with empty.sdf through ROS.", ok: [/^ros2 launch ros_gz_sim gz_sim\.launch\.py gz_args:=(["']?)empty\.sdf\1$/], ans: "ros2 launch ros_gz_sim gz_sim.launch.py gz_args:=empty.sdf", out: "[INFO] [launch]: Default logging verbosity is set to INFO\n[INFO] [gazebo-1]: process started with pid [8412]", hint: "ros2 launch ros_gz_sim gz_sim.launch.py gz_args:=..." },
    { ask: "The same, but running from the first moment, with -r.", ok: [/^ros2 launch ros_gz_sim gz_sim\.launch\.py (gz_args:=(["'])(-r empty\.sdf|empty\.sdf -r)\2|(["'])gz_args:=(-r empty\.sdf|empty\.sdf -r)\4)$/], ans: "ros2 launch ros_gz_sim gz_sim.launch.py gz_args:=\"-r empty.sdf\"", out: "[INFO] [launch]: Default logging verbosity is set to INFO\n[INFO] [gazebo-1]: process started with pid [8530]", hint: "Two words, so put quotes around them" },
    { ask: "No window this time: start only the server with empty.sdf.", ok: [/^ros2 launch ros_gz_sim gz_server\.launch\.py world_sdf_file:=(["']?)empty\.sdf\1$/], ans: "ros2 launch ros_gz_sim gz_server.launch.py world_sdf_file:=empty.sdf", out: "[INFO] [launch]: Default logging verbosity is set to INFO\n[INFO] [gzserver-1]: process started with pid [8604]", hint: "gz_server.launch.py, and its argument is world_sdf_file" },
    { ask: "When Gazebo is closed, everything should stop.", code: "launch_arguments={\n    'gz_args': world,\n    '____': 'True',\n}.items()", ok: [/^on_exit_shutdown$/], ans: "on_exit_shutdown", hint: "on_exit_..." },
    { ask: "Your node should follow the simulated clock.", code: "Node(package='my_robot', executable='driver',\n     parameters=[{'____': True}])", ok: [/^use_sim_time$/], ans: "use_sim_time", hint: "use_..._time" },
  ],
  quiz: [
    ["You write gz_args:=-r empty.sdf without quotes. What goes wrong?", ["Gazebo starts twice", "empty.sdf is no longer part of gz_args", "Nothing at all"], 1, "The terminal splits at the space."],
    ["tf2 complains that your data is from a completely different time. What did you probably forget?", ["use_sim_time", "A second laptop", "The play button of your music"], 0, "Simulated time starts near zero, real time does not."],
    ["Which direction does /clock go over the bridge?", ["From ROS to Gazebo", "Both ways", "From Gazebo to ROS"], 2, "Gazebo owns the time."],
  ],
},
{
  id: "gzspawn", topic: "Adding a robot to a running world", doc: GZ + "ros2_spawn_model/",
  learn: [
    ["Late, but welcome", "Models in the world file are there from the start. You can also add one to a world that is already running. This is called <b>spawning</b>."],
    ["From the terminal", "In Jazzy there is a launch file for it. Say which world, which file, what to call it, and where to put it.", "ros2 launch ros_gz_sim gz_spawn_model.launch.py \\\n  world:=empty file:=/home/sei/robot.sdf \\\n  entity_name:=my_robot x:=5.0 y:=5.0 z:=0.5"],
    ["A little above the ground", "Give it some height: <code>z:=0.5</code>. If a robot appears halfway inside the floor, the physics pushes it out with force, and it jumps or falls over."],
    ["From a topic", "If <b>robot_state_publisher</b> is running, the robot's description is already on <code>/robot_description</code>. Use <code>topic</code> instead of <code>file</code>, and ROS and Gazebo share one description."],
  ],
  diagram: { n: [["f","robot.sdf",90,26,"data"],["t","robot_description",100,94,"data"],["s","gz_spawn_model",320,60,"tool"],["w","running world",520,60,"node"]], e: [["f","s",""],["t","s",""],["s","w",""]] },
  tasks: [
    { ask: "Spawn /home/sei/robot.sdf into the world 'empty'. Call it my_robot and put it at z 0.5.", ok: [/^ros2 launch ros_gz_sim gz_spawn_model\.launch\.py (?=.*world:=empty( |$))(?=.*file:=\S*\/robot\.sdf( |$))(?=.*entity_name:=my_robot( |$))(?=.*z:=0?\.50*( |$)).*$/], words: /^(ros2|launch|ros_gz_sim|gz_spawn_model\.launch\.py|world:=empty|file:=(\/home\/sei|\$HOME)\/robot\.sdf|entity_name:=my_robot|[xy]:=0(\.0*)?|z:=0?\.50*)$/, ans: "ros2 launch ros_gz_sim gz_spawn_model.launch.py world:=empty file:=/home/sei/robot.sdf entity_name:=my_robot z:=0.5", out: "[INFO] [launch]: Default logging verbosity is set to INFO\n[INFO] [create-1]: process started with pid [9120]\n[create-1] [INFO] [ros_gz_sim]: Entity creation successful.", hint: "gz_spawn_model.launch.py world:=... file:=... entity_name:=... z:=..." },
    { ask: "In an XML launch file there is a tag for this. Name it.", code: "<launch>\n  <____\n    world=\"empty\"\n    file=\"$(var file)\"\n    entity_name=\"my_robot\"\n    z=\"0.5\">\n  </gz_spawn_model>\n</launch>", ok: [/^gz_spawn_model$/], ans: "gz_spawn_model", hint: "The closing tag knows" },
    { ask: "A second robot from the same file. What has to be different?", code: "world:=empty file:=/home/sei/robot.sdf ____:=my_robot_2 x:=2.0 z:=0.5", ok: [/^entity_name$/], ans: "entity_name", hint: "entity_..." },
    { ask: "Take the description from the topic that robot_state_publisher fills.", code: "world:=empty topic:=____ entity_name:=my_robot z:=0.5", ok: [/^\/?robot_description$/], ans: "robot_description", hint: "You met it on the Black Crown" },
  ],
  quiz: [
    ["Your robot leaps into the air the moment it is spawned. What is the likely reason?", ["It was placed partly inside the ground", "It is happy to be there", "The world has no sun"], 0, "Give it a little height."],
    ["When do you spawn a model instead of writing it into the world file?", ["When the world is already running", "When the model is blue", "Never"], 0, "Or when the same world is used for different robots."],
    ["You spawn a second robot with the same entity_name. What do you expect?", ["Both merge into one", "A problem, because names must be unique", "The first one gets faster"], 1, "One name, one entity."],
  ],
},
{
  id: "gzros", topic: "One robot in both worlds", doc: GZ + "ros2_integration/",
  learn: [
    ["A bridge with a plan", "You know the bridge with <code>@</code>, <code>[</code> and <code>]</code>. With many topics that becomes hard to read. Write them in a <b>YAML</b> file instead, one block for each topic.", "- ros_topic_name: \"scan\"\n  gz_topic_name: \"/scan\"\n  ros_type_name: \"sensor_msgs/msg/LaserScan\"\n  gz_type_name: \"gz.msgs.LaserScan\"\n  direction: GZ_TO_ROS"],
    ["Which way", "<code>GZ_TO_ROS</code> for what the robot <b>feels</b>: lidar, IMU, joints, clock. <code>ROS_TO_GZ</code> for what you <b>tell</b> it: speeds. <code>BIDIRECTIONAL</code> only if you really need both."],
    ["Start it", "The package <b>ros_gz_bridge</b> has a launch file that takes your plan.", "ros2 launch ros_gz_bridge ros_gz_bridge.launch.py \\\n  bridge_name:=ros_gz_bridge config_file:=bridge.yaml"],
    ["From wheels to RViz", "Gazebo sends the joint states over the bridge. <b>robot_state_publisher</b> turns them into frames on <code>/tf</code>. RViz draws them. Now the robot in RViz moves exactly like the one in Gazebo, because it <b>is</b> the same robot."],
  ],
  diagram: { n: [["g","Gazebo",70,60,"data"],["b","bridge",210,60,"tool"],["r","state publisher",370,60,"node"],["v","RViz",530,60,"tool"]], e: [["g","b",""],["b","r",""],["r","v","/tf"]] },
  tasks: [
    { ask: "The lidar data should come from Gazebo to ROS.", code: "- ros_topic_name: \"scan\"\n  gz_topic_name: \"/scan\"\n  ros_type_name: \"sensor_msgs/msg/LaserScan\"\n  gz_type_name: \"gz.msgs.LaserScan\"\n  direction: ____", ok: [/^["']?GZ_TO_ROS["']?$/], ans: "GZ_TO_ROS", hint: "From GZ to ROS, in capital letters" },
    { ask: "Speeds go the other way.", code: "- ros_topic_name: \"cmd_vel\"\n  gz_topic_name: \"/cmd_vel\"\n  ros_type_name: \"geometry_msgs/msg/Twist\"\n  gz_type_name: \"gz.msgs.Twist\"\n  direction: ____", ok: [/^["']?ROS_TO_GZ["']?$/], ans: "ROS_TO_GZ", hint: "Turn the last answer around" },
    { ask: "Start the bridge, named ros_gz_bridge, with the plan bridge.yaml.", ok: [/^ros2 launch ros_gz_bridge ros_gz_bridge\.launch\.py (?=.*bridge_name:=ros_gz_bridge( |$))(?=.*config_file:=\S*bridge\.yaml( |$)).*$/], shape: /^ros2 launch ros_gz_bridge ros_gz_bridge\.launch\.py (bridge_name:=ros_gz_bridge config_file:=(\.\/|\$HOME\/|\/home\/sei\/)?bridge\.yaml|config_file:=(\.\/|\$HOME\/|\/home\/sei\/)?bridge\.yaml bridge_name:=ros_gz_bridge)$/, ans: "ros2 launch ros_gz_bridge ros_gz_bridge.launch.py bridge_name:=ros_gz_bridge config_file:=bridge.yaml", out: "[INFO] [launch]: Default logging verbosity is set to INFO\n[INFO] [bridge_node-1]: process started with pid [9377]\n[bridge_node-1] [INFO] [ros_gz_bridge]: Creating GZ->ROS Bridge: [/scan (gz.msgs.LaserScan) -> scan (sensor_msgs/msg/LaserScan)] (Lazy 0)\n[bridge_node-1] [INFO] [ros_gz_bridge]: Creating ROS->GZ Bridge: [cmd_vel (geometry_msgs/msg/Twist) -> /cmd_vel (gz.msgs.Twist)] (Lazy 0)", hint: "ros2 launch ros_gz_bridge ros_gz_bridge.launch.py bridge_name:=... config_file:=..." },
    { ask: "The robot's joints reach ROS. Who turns them into frames?", code: "Node(\n    package='____',\n    executable='robot_state_publisher',\n    parameters=[{'use_sim_time': True}, {'robot_description': robot_desc}])", ok: [/^robot_state_publisher$/], ans: "robot_state_publisher", hint: "Package and program have the same name" },
    { ask: "The last one. From ROS, through the bridge, into Gazebo: send the robot forward, once, at 0.5 on /cmd_vel.", ok: [/^ros2 topic pub (?:(?:--once|-1)(?: -w \d+)? )?\/?cmd_vel geometry_msgs\/msg\/Twist (["'])\{ ?linear: \{ ?x: 0?\.5(, y: 0(\.0)?, z: 0(\.0)?)? ?\}(, angular: \{[^}]*\})? ?\}\1(?: (?:--once|-1))?$/], shape: / (--once|-1)( |$)/, ans: "ros2 topic pub --once /cmd_vel geometry_msgs/msg/Twist \"{linear: {x: 0.5}}\"", out: "publisher: beginning loop\npublishing #1: geometry_msgs.msg.Twist(linear=geometry_msgs.msg.Vector3(x=0.5, y=0.0, z=0.0), angular=geometry_msgs.msg.Vector3(x=0.0, y=0.0, z=0.0))\n\n(in Gazebo it moves, and in RViz it moves with it)", hint: "ros2 topic pub --once /cmd_vel geometry_msgs/msg/Twist \"{linear: {x: 0.5}}\"" },
  ],
  quiz: [
    ["The robot drives in Gazebo but stands still in RViz. Which link of the chain do you check first?", ["The colour of the robot", "Whether the joint states and /tf arrive in ROS", "The sun in the world file"], 1, "RViz can only draw what reaches it."],
    ["Which direction is right for /cmd_vel, if only ROS gives commands?", ["GZ_TO_ROS", "ROS_TO_GZ"], 1, "Commands go in, sensor data comes out."],
    ["Why use a YAML file for the bridge?", ["It keeps many topics readable in one place", "It is faster than light", "ROS allows nothing else"], 0, "The long form with @ still works for one or two."],
    ["One robot, one description, two programs that agree about it. What made that possible?", ["Two robots that look alike", "Luck", "A bridge between them, and one shared clock"], 2, "Neither had to become the other."],
  ],
},
];
