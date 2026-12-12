# Aynur Naghiyeva — Personal Portfolio

**Curious Mind. Endless Possibilities.**

A responsive personal portfolio for Aynur Naghiyeva, a first-year Mathematics student at ADA University. The site pairs a personal profile and three university team projects with an original, playable exploration game.

## Features

- Home page introduction, profile photograph, and direct links to About, Projects, and the game.
- About page with education, volunteering photographs, interests, skills, and languages.
- Three project write-ups with supplied photographs, Aynur's stated contribution percentages, and links to the corresponding YouTube videos:
  - Logic Gates — [video](https://youtu.be/KEZYs54b_m0)
  - Hour of Code — [video](https://youtu.be/SOfT-kquCZA)
  - LEGO MINDSTORMS Line-Following Robot — [video](https://youtu.be/UXjBU-nMJWE)
- A simple, single-map 2D coin-collection adventure. Start at the marked START point, walk over up to 10 visible gold coins, and reach the glowing FINISH gate.
- The HUD shows the live coin count. Reaching FINISH displays the collected total, an **Explore My Portfolio** link, and a **Play Again** button.
- Keyboard and mobile touch-pad movement; no quizzes, keys, puzzles, timed tasks, or mission requirements.
- Responsive layouts, accessible navigation, visible keyboard focus, and reduced-motion support.
- Static HTML, CSS, canvas, and vanilla JavaScript; no build process or framework.

## Project structure

```text
.
├── index.html
├── about.html
├── projects.html
├── README.md
├── PERSONAL_CONTENT_TEMPLATE.md
├── css/
│   ├── game.css
│   └── style.css
├── js/
│   ├── game.js
│   └── script.js
└── images/
    ├── profile/
    │   └── aynur-naghiyeva.jpeg
    ├── projects/
    │   ├── logic-gates.jpeg
    │   ├── hour-of-code.jpeg
    │   └── robotics-line-following.jpeg
    └── volunteering/
        ├── ada-volunteering-01.jpeg
        ├── ada-volunteering-02.jpeg
        ├── ada-volunteering-03.jpeg
        └── ada-volunteering-04.jpeg
```

## Run locally

No dependencies or build step are needed. From this folder, run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in a browser. Serving over HTTP is recommended for local previews and reliable relative asset loading.

## Game controls

- Move: `W`, `A`, `S`, `D` or the arrow keys.
- Touch devices: hold a direction on the on-screen pad.
- Collect a coin by walking over it; no interaction key is needed.
- Reach the clearly marked **FINISH** gate to win. You can finish with any number of coins.
- Use **Restart** at any time to return to START and reset the coin count for a fresh run.

The new Coin Trail run starts fresh each time. Earlier Lost Map portfolio-game data in browser storage is left untouched.

## Content and hosting

Project summaries and contribution percentages reflect information supplied by Aynur. The project photographs and volunteering images are supplied by her. No personal awards, qualifications, proficiency ratings, or specific project dates have been added.

The site uses relative asset paths and can be hosted as a static website on GitHub Pages. A public repository URL and deployment have not been configured.
