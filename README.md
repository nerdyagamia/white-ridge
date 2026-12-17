# White Ridge

**Play it in your browser: https://nerdyagamia.github.io/white-ridge/**

Learn ROS 2 (Jazzy) and Gazebo (Harmonic) by climbing four mountains, and build a robot arm on the last one.

- **White Ridge**, camps 1 to 15: the beginner tutorials, from `source setup.bash` to a robot in Gazebo. Sei climbs alone, past loneliness, bad grades, bad company, lust, burnout and himself.
- **The Black Crown**, camps 16 to 30: the intermediate tutorials, from rosdep to RViz. He climbs with people who want money, fame and things, and has to decide what they are worth to him.
- **The Twin Spire**, camps 31 to 45: Gazebo, from the first world to a robot driven from ROS 2. He climbs with Niko, an old friend, and everything that was never said.
- **Despair Ridge**, camps 46 to 65: one project, a robot arm with its simulation, from an empty folder to pick and place. The tutorials help at first, then the logic is yours to write. Sei climbs the mountain where his father died.

It runs offline in a browser and needs no ROS installation: the terminal in the game is a simulation.

Start it with `./white-ridge.sh`, or open `index.html`.

`./white-ridge.sh test` opens the test app: jump to any part of any level, nothing is locked or saved.

| File | What is in it |
|---|---|
| `content.js`, `content2.js` | Story, lessons, practice tasks and questions for the first two mountains |
| `story3.js`, `content3.js` | The same for the third: story in one, Gazebo lessons in the other |
| `story4.js`, `content4.js` | The same for the fourth: the story, and the arm project |
| `pylite.js`, `arm.js` | The workbench: a small Python that runs in the browser, tests, and the moving arm |
| `film.js` | The films |
| `cast.js` | The other characters |
| `art.js`, `art3.js`, `art4.js` | Sei, the struggles, the diagrams, the third and fourth mountains |
| `sky.js`, `life.js` | Sky, snow and wind; and what makes people breathe, blink, talk and climb |
| `game.js` | The game: maps, scenes, terminal, saved progress |
| `style.css` | Look |

Progress is saved in the browser. "Start over" is at the bottom of the journal.

The characters, places and story are original. ROS is a trademark of Open Robotics; this is an unofficial learning project.

## Author and copyright

Created by **Mahmoud Agamia**. More projects: https://github.com/nerdyagamia

© 2026 Mahmoud Agamia. All rights reserved. You may play it, read it and link to it. You may not copy, publish or change it without written permission. See [LICENSE](LICENSE).
