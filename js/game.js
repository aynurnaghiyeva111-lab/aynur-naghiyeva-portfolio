"use strict";

(() => {
  const WORLD = { width: 2400, height: 1500 };
  const PLAYER_START = { x: 1050, y: 720 };
  const PORTAL = { x: 2180, y: 760 };
  const PORTFOLIO_MAP = { width: 1950, height: 1300 };
  const PORTFOLIO_START = { x: 320, y: 700 };
  const RETURN_GATE = { x: 190, y: 700 };
  const ATLAS_STORY = "Follow the woodland trail, collect golden coins, and reach the glowing FINISH gate.";
  const PORTFOLIO_DESTINATIONS = [
    { id: "math", name: "HOME", x: 590, y: 700, kind: "home" },
    { id: "chess", name: "ABOUT ME", x: 970, y: 390, kind: "about" },
    { id: "hobbies", name: "MY PROJECTS", x: 1450, y: 700, kind: "projects" },
    { id: "university", name: "VOLUNTEERING", x: 1010, y: 1050, kind: "skills" },
    { id: "languages", name: "FINAL CHAPTER", x: 1640, y: 350, kind: "contact" }
  ];
  const LEVEL_DATA = {
    math: {
      title: "Home",
      description: "Aynur Naghiyeva is a first-year Mathematics student at ADA University, curious about mathematics, physics, technology, and learning.",
      story: "The Atlas opens with Aynur's introduction. Find the house key and bring the first page to light.",
      mission: "Find the hidden key, collect three coins, and return to the house.",
      steps: [
        "Find the hidden key and press E when its marker appears.",
        "Walk over three gold coins to collect them.",
        "Return to the house and press E to open Home."
      ]
    },
    chess: {
      title: "About Me",
      description: "Aynur studies Mathematics at ADA University and enjoys analytical thinking, problem-solving, chess, and learning.",
      story: "Follow the causeway to the next page of the Atlas: Aynur's education, interests, skills, and languages.",
      mission: "Cross three bridges when they glow green, collect three coins, and reach the university gate.",
      steps: [
        "Reach each bridge in order and press E when it glows green.",
        "Walk over three gold coins along the causeway.",
        "Reach the About Me gate and press E."
      ]
    },
    hobbies: {
      title: "My Projects",
      description: "Aynur's university team projects explore digital logic, introductory coding, and robotics.",
      story: "Power the workshop to uncover Aynur's real university projects and her contributions to each team.",
      mission: "Find three energy cells, activate the relays in order, collect three coins, and open the project archive.",
      steps: [
        "Find three energy cells and press E near each one.",
        "Activate Relay 1, Relay 2, then Relay 3 with E.",
        "Collect three gold coins and return to the project archive."
      ]
    },
    university: {
      title: "Volunteering",
      description: "Aynur takes part in volunteer activities at ADA University.",
      story: "The Atlas reaches campus. Help visitors to reveal Aynur's volunteering photographs and activities.",
      mission: "Help three campus visitors, collect three coins, and return to the gathering point.",
      steps: [
        "Find each visitor and press E to help.",
        "Walk over three gold coins in the campus garden.",
        "Return to the gathering point and press E."
      ]
    },
    languages: {
      title: "My Journey",
      description: "Aynur's portfolio brings together her studies, interests, projects, and volunteering experience.",
      story: "Bring the five chapters together. The final page links back to Aynur's complete portfolio.",
      mission: "Find two route fragments, collect three coins, and cross the final gate twice when it glows green.",
      steps: [
        "Find both route fragments and press E near each one.",
        "Walk over three gold coins around the starfall gate.",
        "Press E twice at the final gate, only while its ring glows green."
      ]
    }
  };
  const STAGE_ZONES = {
    math: { x: 270, y: 600, width: 540, height: 470, start: { x: 345, y: 735 }, tint: "rgba(211, 183, 127, 0.13)", label: "THE OLD HOMESTEAD" },
    chess: { x: 700, y: 185, width: 560, height: 420, start: { x: 745, y: 465 }, tint: "rgba(105, 142, 190, 0.16)", label: "THE TIDAL CAUSEWAY" },
    hobbies: { x: 1170, y: 450, width: 650, height: 540, start: { x: 1235, y: 735 }, tint: "rgba(155, 112, 194, 0.16)", label: "THE CIRCUIT WORKSHOP" },
    university: { x: 690, y: 800, width: 700, height: 500, start: { x: 900, y: 1110 }, tint: "rgba(185, 157, 91, 0.14)", label: "THE CAMPUS GARDEN" },
    languages: { x: 1370, y: 260, width: 670, height: 470, start: { x: 1515, y: 560 }, tint: "rgba(119, 111, 190, 0.18)", label: "THE STARFALL GATE" }
  };
  const COIN_XP = 5;
  const COINS_PER_LEVEL = 3;
  const COIN_LAYOUT = [
    { id: "trail-coin-1", x: 930, y: 713 },
    { id: "trail-coin-2", x: 800, y: 705 },
    { id: "trail-coin-3", x: 640, y: 610 },
    { id: "trail-coin-4", x: 705, y: 695 },
    { id: "trail-coin-5", x: 900, y: 695 },
    { id: "trail-coin-6", x: 1090, y: 820 },
    { id: "trail-coin-7", x: 1270, y: 680 },
    { id: "trail-coin-8", x: 1700, y: 490 },
    { id: "trail-coin-9", x: 1930, y: 620 },
    { id: "trail-coin-10", x: 2110, y: 720 }
  ];
  const PROGRESS_STORAGE_KEY = "aynur-naghiyeva-explore-world-v1";
  const PORTFOLIO_PATHS = [
    [RETURN_GATE, PORTFOLIO_START, PORTFOLIO_DESTINATIONS[0], PORTFOLIO_DESTINATIONS[1]],
    [PORTFOLIO_DESTINATIONS[0], { x: 1010, y: 700 }, PORTFOLIO_DESTINATIONS[2]],
    [PORTFOLIO_DESTINATIONS[1], { x: 1260, y: 420 }, PORTFOLIO_DESTINATIONS[4]],
    [PORTFOLIO_DESTINATIONS[1], { x: 1000, y: 730 }, PORTFOLIO_DESTINATIONS[3]],
    [PORTFOLIO_DESTINATIONS[2], { x: 1290, y: 1000 }, PORTFOLIO_DESTINATIONS[3]]
  ];
  const FRAGMENTS = [
    { id: 1, x: 500, y: 420 },
    { id: 2, x: 920, y: 980 },
    { id: 3, x: 1540, y: 400 }
  ];
  const ROUTE = [
    PLAYER_START,
    FRAGMENTS[0],
    FRAGMENTS[1],
    FRAGMENTS[2],
    PORTAL
  ];
  const PLAYER_RADIUS = 11;
  const MOVE_SPEED = 190;
  const MISSION_INTERACTION_RADIUS = 58;
  const FRAGMENT_INTERACTION_RADIUS = 66;
  const PORTAL_INTERACTION_RADIUS = 92;
  const PORTFOLIO_INTERACTION_RADIUS = 88;
  const DIRECTION_KEYS = {
    ArrowUp: "up",
    KeyW: "up",
    ArrowDown: "down",
    KeyS: "down",
    ArrowLeft: "left",
    KeyA: "left",
    ArrowRight: "right",
    KeyD: "right"
  };

  const shell = document.querySelector("#game-shell");
  const canvas = document.querySelector("#world-canvas");
  const context = canvas.getContext("2d", { alpha: false });
  const minimap = document.querySelector("#minimap");
  const minimapContext = minimap.getContext("2d");
  const startScreen = document.querySelector("#start-screen");
  const startButton = document.querySelector("#start-button");
  const gameHud = document.querySelector("#game-hud");
  const fragmentCount = document.querySelector("#fragment-count");
  const progressFill = document.querySelector("#progress-fill");
  const missionStatus = document.querySelector(".mission-status:not(.portfolio-status)");
  const portfolioStatus = document.querySelector("#portfolio-status");
  const portfolioMissionLabel = portfolioStatus.querySelector(".mission-label");
  const objectiveCopy = document.querySelector("#objective-copy");
  const portfolioObjectiveCopy = document.querySelector("#portfolio-objective-copy");
  const coinCount = document.querySelector("#coin-count");
  const coinCounter = document.querySelector(".coin-counter");
  const xpCounter = document.querySelector("#xp-counter");
  const levelProgress = document.querySelector("#level-progress");
  const levelProgressFill = document.querySelector("#level-progress-fill");
  const badgeStatus = document.querySelector("#badge-status");
  const hudWorldName = document.querySelector("#hud-world-name");
  const hudWorldSubtitle = document.querySelector("#hud-world-subtitle");
  const mapCaption = document.querySelector("#map-caption");
  const mapLegendThird = document.querySelector("#map-legend-third");
  const atlasStoryCopy = document.querySelector("#atlas-story");
  const mapCanvas = document.querySelector("#minimap");
  const prompt = document.querySelector("#interaction-prompt");
  const promptKey = document.querySelector("#prompt-key");
  const promptCopy = document.querySelector("#prompt-copy");
  const toast = document.querySelector("#mission-toast");
  const toastCopy = document.querySelector("#toast-copy");
  const announcer = document.querySelector("#game-announcer");
  const pauseButton = document.querySelector("#pause-button");
  const soundButton = document.querySelector("#sound-button");
  const pauseScreen = document.querySelector("#pause-screen");
  const resumeButton = document.querySelector("#resume-button");
  const pauseDescription = document.querySelector("#pause-description");
  const restartButton = document.querySelector("#restart-button");
  const gameRestartButton = document.querySelector("#game-restart-button");
  const winRestartButton = document.querySelector("#win-restart-button");
  const winScreen = document.querySelector("#win-screen");
  const winSummary = document.querySelector("#win-summary");
  const returnWorldButton = document.querySelector("#return-world-button");
  const worldTransition = document.querySelector("#world-transition");
  const transitionKicker = document.querySelector("#transition-kicker");
  const transitionTitle = document.querySelector("#transition-title");
  const portfolioPanel = document.querySelector("#portfolio-panel");
  const journalCard = document.querySelector("#journal-card");
  const destinationKicker = document.querySelector("#destination-kicker");
  const destinationTitle = document.querySelector("#destination-title");
  const journalContent = document.querySelector("#journal-card .journal-content");
  const destinationContent = document.querySelector("#destination-content");
  const closeDestinationButton = document.querySelector("#close-destination");
  const journalReturnButton = document.querySelector("#journal-return");
  const touchInteract = document.querySelector("#touch-interact");
  const coordinateLabel = document.querySelector("#world-coordinates");

  const worldArt = document.createElement("canvas");
  worldArt.width = WORLD.width;
  worldArt.height = WORLD.height;
  const artContext = worldArt.getContext("2d");
  const portfolioArt = document.createElement("canvas");
  portfolioArt.width = PORTFOLIO_MAP.width;
  portfolioArt.height = PORTFOLIO_MAP.height;
  const portfolioArtContext = portfolioArt.getContext("2d");
  const random = makeRandom(1101);
  const trees = makeTrees();
  const rocks = [
    { x: 302, y: 715, size: 24 },
    { x: 685, y: 220, size: 29 },
    { x: 780, y: 1190, size: 27 },
    { x: 1270, y: 265, size: 25 },
    { x: 1750, y: 1000, size: 32 },
    { x: 1985, y: 290, size: 24 },
    { x: 2290, y: 1090, size: 30 }
  ];
  const ruins = [
    { x: 720, y: 240, width: 165, height: 78 },
    { x: 1750, y: 1110, width: 180, height: 82 },
    { x: 240, y: 1110, width: 120, height: 72 }
  ];
  const portalBounds = [
    { x: PORTAL.x - 58, y: PORTAL.y - 82, width: 116, height: 16 },
    { x: PORTAL.x + 42, y: PORTAL.y - 82, width: 16, height: 164 },
    { x: PORTAL.x - 58, y: PORTAL.y + 66, width: 116, height: 16 }
  ];
  const obstacles = [
    ...trees.map((tree) => ({
      x: tree.x - 9,
      y: tree.y - 7,
      width: 18,
      height: 18
    })),
    ...rocks.map((rock) => ({
      x: rock.x - rock.size * 0.38,
      y: rock.y - rock.size * 0.22,
      width: rock.size * 0.76,
      height: rock.size * 0.5
    })),
    ...ruins.flatMap((ruin) => [
      { x: ruin.x, y: ruin.y, width: ruin.width, height: 18 },
      { x: ruin.x, y: ruin.y, width: 18, height: ruin.height },
      { x: ruin.x + ruin.width - 18, y: ruin.y, width: 18, height: ruin.height }
    ]),
    ...portalBounds
  ];
  const PORTFOLIO_MISSIONS = {
    math: {
      kind: "key",
      items: [{ id: "house-key", label: "HIDDEN KEY", x: 430, y: 930 }]
    },
    chess: {
      kind: "timed-route",
      checkpoints: [
        { id: "bridge-1", label: "STEP 1", x: 785, y: 395, phase: 0.4 },
        { id: "bridge-2", label: "STEP 2", x: 865, y: 275, phase: 2.2 },
        { id: "bridge-3", label: "STEP 3", x: 1110, y: 390, phase: 4.1 }
      ]
    },
    hobbies: {
      kind: "power-relays",
      items: [
        { id: "energy-1", label: "CELL 1", x: 1280, y: 555 },
        { id: "energy-2", label: "CELL 2", x: 1635, y: 565 },
        { id: "energy-3", label: "CELL 3", x: 1285, y: 855 }
      ],
      relays: [
        { id: "relay-1", label: "RELAY 1", x: 1340, y: 665 },
        { id: "relay-2", label: "RELAY 2", x: 1560, y: 665 },
        { id: "relay-3", label: "RELAY 3", x: 1450, y: 875 }
      ]
    },
    university: {
      kind: "help",
      helpers: [
        { id: "visitor-1", label: "GIVE DIRECTIONS", x: 825, y: 1035, detail: "A visitor needs directions." },
        { id: "visitor-2", label: "SHARE MATERIALS", x: 1120, y: 915, detail: "A volunteer needs event materials." },
        { id: "visitor-3", label: "WELCOME A GUEST", x: 1200, y: 1165, detail: "A guest is looking for the gathering." }
      ]
    },
    languages: {
      kind: "final",
      items: [
        { id: "route-1", label: "ROUTE FRAGMENT", x: 1480, y: 495 },
        { id: "route-2", label: "ROUTE FRAGMENT", x: 1805, y: 455 }
      ],
      gate: { id: "final-gate", label: "FINAL LIGHT GATE", x: 1640, y: 350, phase: 1.3 },
      crossings: 2
    }
  };
  const portfolioRandom = makeRandom(1102);
  const portfolioTrees = makePortfolioTrees();
  const portfolioRocks = [
    { x: 420, y: 370, size: 22 },
    { x: 830, y: 945, size: 27 },
    { x: 1240, y: 290, size: 23 },
    { x: 1760, y: 890, size: 30 },
    { x: 1710, y: 1120, size: 25 },
    { x: 360, y: 1030, size: 26 }
  ];
  const portfolioObstacles = [
    ...portfolioTrees.map((tree) => ({
      x: tree.x - 9,
      y: tree.y - 7,
      width: 18,
      height: 18
    })),
    ...portfolioRocks.map((rock) => ({
      x: rock.x - rock.size * 0.38,
      y: rock.y - rock.size * 0.22,
      width: rock.size * 0.76,
      height: rock.size * 0.5
    })),
    ...PORTFOLIO_DESTINATIONS.map((destination) => ({
      x: destination.x - 42,
      y: destination.y - 25,
      width: 84,
      height: 50
    }))
  ];
  positionMissionMarkers();
  const coins = COIN_LAYOUT.map((coin) => ({ ...coin, collected: false, collectTime: 0 }));
  const collectedCoinIds = new Set();

  const fragments = FRAGMENTS.map((fragment) => ({
    ...fragment,
    collected: false,
    collectTime: 0
  }));
  const keysDown = new Set();
  const touchPointers = new Map();
  const particles = [];
  const discoveredDestinations = new Set();
  const levelProgressState = Object.fromEntries(
    PORTFOLIO_DESTINATIONS.map((destination) => [
      destination.id,
      { explored: false, completed: false, step: 0, collected: [] }
    ])
  );
  const camera = { x: 0, y: 0 };
  const player = {
    x: PLAYER_START.x,
    y: PLAYER_START.y,
    facing: "down",
    moving: false,
    step: 0
  };

  atlasStoryCopy.textContent = ATLAS_STORY;

  let phase = "title";
  let activeWorld = "lost-map";
  let activeStageId = "math";
  let phaseBeforePause = "playing";
  let pendingWorld = null;
  let transitionTimer = 0;
  let panelReturnFocus = null;
  let viewWidth = 0;
  let viewHeight = 0;
  let pixelRatio = 1;
  let elapsed = 0;
  let lastFrame = 0;
  let toastTimer = 0;
  let audioContext = null;
  let soundOn = false;
  let storageWarning = "";
  let completionPending = false;
  let missionContactId = "";
  let missionContactActive = false;

  drawWorldArt();
  drawPortfolioWorldArt();
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);
  window.addEventListener("blur", clearInput);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      clearInput();
      if (isExploring()) pauseGame();
    }
  });

  startButton.addEventListener("click", startGame);
  pauseButton.addEventListener("click", togglePause);
  resumeButton.addEventListener("click", resumeGame);
  restartButton.addEventListener("click", resetGame);
  gameRestartButton.addEventListener("click", restartRun);
  winRestartButton.addEventListener("click", restartRun);
  returnWorldButton.addEventListener("click", () => transitionTo("lost-map"));
  soundButton.addEventListener("click", toggleSound);
  closeDestinationButton.addEventListener("click", closeDestinationPanel);
  journalReturnButton.addEventListener("click", closeDestinationPanel);
  portfolioPanel.addEventListener("click", (event) => {
    if (event.target === portfolioPanel) closeDestinationPanel();
  });
  touchInteract.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    interact();
  });

  document.querySelectorAll("[data-direction]").forEach((button) => {
    button.addEventListener("pointerdown", (event) => {
      if (!isExploring()) return;
      event.preventDefault();
      const direction = button.dataset.direction;
      touchPointers.set(event.pointerId, direction);
      button.setPointerCapture(event.pointerId);
      updateInputFromPointers();
    });

    const releasePointer = (event) => {
      if (!touchPointers.has(event.pointerId)) return;
      touchPointers.delete(event.pointerId);
      updateInputFromPointers();
    };

    button.addEventListener("pointerup", releasePointer);
    button.addEventListener("pointercancel", releasePointer);
    button.addEventListener("lostpointercapture", releasePointer);
  });

  document.addEventListener("keydown", (event) => {
    if (event.code === "Escape") {
      return;
    }
    if (phase === "panel" && event.code === "Tab") {
      const focusable = [...portfolioPanel.querySelectorAll('a[href], button:not([disabled]), input:not([disabled])')];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
      return;
    }

    if (!isExploring()) return;
    const direction = DIRECTION_KEYS[event.code];
    if (direction) {
      event.preventDefault();
      keysDown.add(direction);
    } else if (event.code === "KeyE" && !event.repeat) {
      event.preventDefault();
      interact();
    }
  });

  document.addEventListener("keyup", (event) => {
    const direction = DIRECTION_KEYS[event.code];
    if (direction) keysDown.delete(direction);
  });

  requestAnimationFrame(frame);

  function makeRandom(seed) {
    let value = seed >>> 0;
    return () => {
      value = (value * 1664525 + 1013904223) >>> 0;
      return value / 4294967296;
    };
  }

  function positionMissionMarkers() {
    const markers = Object.values(PORTFOLIO_MISSIONS).flatMap((mission) => [
      ...(mission.items || []),
      ...(mission.checkpoints || []),
      ...(mission.relays || []),
      ...(mission.helpers || [])
    ]);
    const placed = [];
    markers.forEach((marker) => {
      let position = { x: marker.x, y: marker.y };
      const isClear = (point) =>
        point.x > 40 &&
        point.x < PORTFOLIO_MAP.width - 40 &&
        point.y > 100 &&
        point.y < PORTFOLIO_MAP.height - 40 &&
        !portfolioObstacles.some((obstacle) =>
          circleIntersectsRect(point.x, point.y, PLAYER_RADIUS + 12, obstacle)
        ) &&
        !placed.some((other) => Math.hypot(point.x - other.x, point.y - other.y) < 44);

      if (!isClear(position)) {
        let found = false;
        for (let radius = 22; radius <= 242 && !found; radius += 22) {
          for (let index = 0; index < 16; index += 1) {
            const angle = (Math.PI * 2 * index) / 16;
            const candidate = {
              x: marker.x + Math.cos(angle) * radius,
              y: marker.y + Math.sin(angle) * radius
            };
            if (isClear(candidate)) {
              position = candidate;
              found = true;
              break;
            }
          }
        }
      }

      marker.x = position.x;
      marker.y = position.y;
      placed.push(position);
    });
  }

  function positionCoins() {
    const missionMarkers = Object.values(PORTFOLIO_MISSIONS).flatMap((mission) => [
      ...(mission.items || []),
      ...(mission.checkpoints || []),
      ...(mission.relays || []),
      ...(mission.helpers || [])
    ]);
    const placed = [];
    coins.forEach((coin) => {
      const zone = STAGE_ZONES[coin.levelId];
      const isClear = (point) =>
        point.x > zone.x + 24 &&
        point.x < zone.x + zone.width - 24 &&
        point.y > zone.y + 24 &&
        point.y < zone.y + zone.height - 24 &&
        !portfolioObstacles.some((obstacle) =>
          circleIntersectsRect(point.x, point.y, 20, obstacle)
        ) &&
        !missionMarkers.some((marker) =>
          Math.hypot(point.x - marker.x, point.y - marker.y) < 48
        ) &&
        !placed.some((other) => Math.hypot(point.x - other.x, point.y - other.y) < 48);

      let position = { x: coin.x, y: coin.y };
      if (!isClear(position)) {
        let found = false;
        for (let radius = 24; radius <= 168 && !found; radius += 24) {
          for (let index = 0; index < 16; index += 1) {
            const angle = (Math.PI * 2 * index) / 16;
            const candidate = {
              x: coin.x + Math.cos(angle) * radius,
              y: coin.y + Math.sin(angle) * radius
            };
            if (isClear(candidate)) {
              position = candidate;
              found = true;
              break;
            }
          }
        }
      }

      coin.x = position.x;
      coin.y = position.y;
      placed.push(position);
    });
  }

  function distanceToSegment(point, start, end) {
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const lengthSquared = dx * dx + dy * dy;
    const t = lengthSquared === 0
      ? 0
      : Math.max(0, Math.min(1, ((point.x - start.x) * dx + (point.y - start.y) * dy) / lengthSquared));
    const x = start.x + t * dx;
    const y = start.y + t * dy;
    return Math.hypot(point.x - x, point.y - y);
  }

  function distanceToRoute(point) {
    let shortest = Infinity;
    for (let index = 0; index < ROUTE.length - 1; index += 1) {
      shortest = Math.min(shortest, distanceToSegment(point, ROUTE[index], ROUTE[index + 1]));
    }
    return shortest;
  }

  function makeTrees() {
    const result = [];
    let attempts = 0;
    while (result.length < 96 && attempts < 1600) {
      attempts += 1;
      const tree = {
        x: 65 + random() * (WORLD.width - 130),
        y: 315 + random() * (WORLD.height - 380),
        size: 20 + random() * 18,
        tint: Math.floor(random() * 4)
      };
      const nearImportantPlace = [...FRAGMENTS, PLAYER_START, PORTAL]
        .some((place) => Math.hypot(tree.x - place.x, tree.y - place.y) < 94);
      const crowded = result.some((other) =>
        Math.hypot(tree.x - other.x, tree.y - other.y) < 58
      );
      if (distanceToRoute(tree) < 150 || nearImportantPlace || crowded) continue;
      result.push(tree);
    }
    return result;
  }

  function makePortfolioTrees() {
    const result = [];
    const segments = PORTFOLIO_PATHS.flatMap((path) =>
      path.slice(1).map((point, index) => [path[index], point])
    );
    const importantPlaces = [
      PORTFOLIO_START,
      RETURN_GATE,
      ...PORTFOLIO_DESTINATIONS,
      ...Object.values(STAGE_ZONES).map((zone) => zone.start)
    ];
    let attempts = 0;
    while (result.length < 82 && attempts < 1500) {
      attempts += 1;
      const tree = {
        x: 65 + portfolioRandom() * (PORTFOLIO_MAP.width - 130),
        y: 120 + portfolioRandom() * (PORTFOLIO_MAP.height - 210),
        size: 20 + portfolioRandom() * 18,
        tint: Math.floor(portfolioRandom() * 4)
      };
      const nearPath = segments.some(([start, end]) =>
        distanceToSegment(tree, start, end) < 112
      );
      const nearDestination = importantPlaces.some((place) =>
        Math.hypot(tree.x - place.x, tree.y - place.y) < 110
      );
      const crowded = result.some((other) =>
        Math.hypot(tree.x - other.x, tree.y - other.y) < 62
      );
      if (nearPath || nearDestination || crowded) continue;
      result.push(tree);
    }
    return result;
  }

  function resizeCanvas() {
    const bounds = canvas.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    viewWidth = bounds.width;
    viewHeight = bounds.height;
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(viewWidth * pixelRatio);
    canvas.height = Math.round(viewHeight * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    drawMinimap();
  }

  function startGame() {
    if (phase !== "title") return;
    restartRun();
  }

  function restartRun() {
    window.clearTimeout(toastTimer);
    clearInput();
    toast.hidden = true;
    winScreen.hidden = true;
    pauseScreen.hidden = true;
    portfolioPanel.hidden = true;
    worldTransition.hidden = true;
    coins.forEach((coin) => {
      coin.collected = false;
      coin.collectTime = 0;
    });
    collectedCoinIds.clear();
    particles.length = 0;
    activeWorld = "lost-map";
    phase = "playing";
    shell.dataset.state = phase;
    startScreen.hidden = true;
    gameHud.hidden = false;
    player.x = PLAYER_START.x;
    player.y = PLAYER_START.y;
    player.facing = "down";
    player.moving = false;
    player.step = 0;
    elapsed = 0;
    coinCount.textContent = `0 / ${coins.length}`;
    objectiveCopy.textContent = "Collect golden coins and follow the trail to FINISH.";
    updatePrompt();
    announce("Coin Trail started. Collect gold coins and reach FINISH.");
    gameRestartButton.focus();
  }

  function pauseGame() {
    if (!isExploring()) return;
    phaseBeforePause = phase;
    phase = "paused";
    shell.dataset.state = phase;
    clearInput();
    prompt.hidden = true;
    pauseScreen.hidden = false;
    pauseDescription.textContent = activeWorld === "portfolio"
      ? "Your discoveries will wait."
      : "The map will wait.";
    resumeButton.focus();
  }

  function resumeGame() {
    if (phase !== "paused") return;
    phase = phaseBeforePause;
    shell.dataset.state = phase;
    pauseScreen.hidden = true;
    updatePrompt();
    pauseButton.focus();
  }

  function togglePause() {
    if (isExploring()) pauseGame();
    else if (phase === "paused") resumeGame();
  }

  function resetGame() {
    clearInput();
    restartRun();
  }

  function loadSavedProgress() {
    try {
      const saved = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
      if (!saved) {
        updateLevelHud();
        return;
      }

      const parsed = JSON.parse(saved);
      const ids = PORTFOLIO_DESTINATIONS.map((destination) => destination.id);
      const versionOneValid = parsed &&
        parsed.version === 1 &&
        parsed.levels &&
        ids.every((id) =>
          parsed.levels[id] &&
          typeof parsed.levels[id].explored === "boolean" &&
          typeof parsed.levels[id].quizComplete === "boolean"
        );
      const versionTwoValid = parsed &&
        parsed.version === 2 &&
        parsed.levels &&
        ids.every((id) => {
          const level = parsed.levels[id];
          return level &&
            typeof level.explored === "boolean" &&
            typeof level.completed === "boolean" &&
            Number.isInteger(level.step) &&
            level.step >= 0 &&
            Array.isArray(level.collected) &&
            level.collected.every((item) => typeof item === "string");
        });
      const versionThreeValid = parsed &&
        parsed.version === 3 &&
        Number.isInteger(parsed.totalXP) &&
        parsed.totalXP >= 0 &&
        Array.isArray(parsed.coins) &&
        parsed.coins.every((id) => typeof id === "string" && COIN_LAYOUT.some((coin) => coin.id === id)) &&
        parsed.levels &&
        ids.every((id) => {
          const level = parsed.levels[id];
          return level &&
            typeof level.explored === "boolean" &&
            typeof level.completed === "boolean" &&
            Number.isInteger(level.step) &&
            level.step >= 0 &&
            Array.isArray(level.collected) &&
            level.collected.every((item) => typeof item === "string");
        });
      if (!versionOneValid && !versionTwoValid && !versionThreeValid) {
        storageWarning = "Saved progress is invalid; this visit starts with fresh progress.";
        updateLevelHud();
        return;
      }

      if (versionThreeValid) {
        parsed.coins.forEach((id) => collectedCoinIds.add(id));
        coins.forEach((coin) => {
          coin.collected = collectedCoinIds.has(coin.id);
        });
      }

      ids.forEach((id) => {
        const savedLevel = parsed.levels[id];
        levelProgressState[id].explored = savedLevel.explored;
        if (versionOneValid) {
          levelProgressState[id].completed = savedLevel.quizComplete;
          levelProgressState[id].step = 0;
          levelProgressState[id].collected = [];
        } else {
          levelProgressState[id].completed = savedLevel.completed;
          levelProgressState[id].step = savedLevel.step;
          levelProgressState[id].collected = [...savedLevel.collected];
        }
        if (savedLevel.explored) discoveredDestinations.add(id);
      });
      updateLevelHud();
      if (versionOneValid || versionTwoValid) saveProgress();
    } catch (error) {
      storageWarning = "Saved progress could not be read; this visit starts with fresh progress.";
      updateLevelHud();
    }
  }

  function saveProgress() {
    const levels = {};
    PORTFOLIO_DESTINATIONS.forEach(({ id }) => {
      levels[id] = {
        explored: levelProgressState[id].explored,
        completed: levelProgressState[id].completed,
        step: levelProgressState[id].step,
        collected: [...levelProgressState[id].collected]
      };
    });

    try {
      window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify({
        version: 3,
        totalXP: calculateTotalXP(),
        coins: [...collectedCoinIds],
        levels
      }));
      storageWarning = "";
      return true;
    } catch (error) {
      storageWarning = "Progress could not be saved in this browser.";
      return false;
    }
  }

  function resetLevelProgress() {
    PORTFOLIO_DESTINATIONS.forEach(({ id }) => {
      levelProgressState[id].explored = false;
      levelProgressState[id].completed = false;
      levelProgressState[id].step = 0;
      levelProgressState[id].collected = [];
    });
    try {
      window.localStorage.removeItem(PROGRESS_STORAGE_KEY);
      storageWarning = "";
    } catch (error) {
      storageWarning = "Saved progress could not be cleared in this browser.";
    }
    updateLevelHud();
  }

  function updateLevelHud() {
    const completed = PORTFOLIO_DESTINATIONS.filter(({ id }) => levelProgressState[id].completed).length;
    const explored = PORTFOLIO_DESTINATIONS.filter(({ id }) => levelProgressState[id].explored).length;
    const xp = calculateTotalXP();
    xpCounter.textContent = `${xp} XP`;
    levelProgress.textContent = `${completed} / 5 LEVELS`;
    levelProgressFill.style.width = `${(completed / PORTFOLIO_DESTINATIONS.length) * 100}%`;
    coinCount.textContent = `${collectedCoinIds.size} / ${coins.length}`;
    badgeStatus.hidden = completed !== PORTFOLIO_DESTINATIONS.length;
    const activeLevel = PORTFOLIO_DESTINATIONS.find(({ id }) => !levelProgressState[id].completed);
    portfolioMissionLabel.textContent = activeLevel
      ? `LEVEL ${String(PORTFOLIO_DESTINATIONS.indexOf(activeLevel) + 1).padStart(2, "0")} · ${activeLevel.name}`
      : "ALL LEVELS COMPLETE";
    portfolioObjectiveCopy.textContent = activeLevel
      ? describeActiveObjective(activeLevel.id)
      : "All five chapters are open. Choose a destination to revisit.";
    objectiveCopy.textContent = activeLevel
      ? describeActiveObjective(activeLevel.id)
      : describeLostMapObjective();
  }

  function calculateTotalXP() {
    const explored = PORTFOLIO_DESTINATIONS.filter(({ id }) => levelProgressState[id].explored).length;
    const completed = PORTFOLIO_DESTINATIONS.filter(({ id }) => levelProgressState[id].completed).length;
    return (explored * 20) + (completed * 10) + (collectedCoinIds.size * COIN_XP);
  }

  function getActiveDestination() {
    if (
      completionPending &&
      phase === "panel" &&
      activeStageId
    ) {
      return PORTFOLIO_DESTINATIONS.find(({ id }) => id === activeStageId) ||
        PORTFOLIO_DESTINATIONS[PORTFOLIO_DESTINATIONS.length - 1];
    }
    if (activeStageId && !levelProgressState[activeStageId].completed) {
      return PORTFOLIO_DESTINATIONS.find(({ id }) => id === activeStageId) ||
        PORTFOLIO_DESTINATIONS[0];
    }
    return PORTFOLIO_DESTINATIONS.find(({ id }) => !levelProgressState[id].completed) ||
      PORTFOLIO_DESTINATIONS[PORTFOLIO_DESTINATIONS.length - 1];
  }

  function getStageZone(levelId) {
    return STAGE_ZONES[levelId] || STAGE_ZONES.languages;
  }

  function getStageCoinCount(levelId) {
    return coins.filter((coin) => coin.levelId === levelId && coin.collected).length;
  }

  function describeActiveObjective(levelId) {
    const mission = PORTFOLIO_MISSIONS[levelId];
    const progress = levelProgressState[levelId];
    const coinsFound = getStageCoinCount(levelId);
    const coinProgress = `Coins ${coinsFound}/${COINS_PER_LEVEL}`;
    if (mission.kind === "key") {
      const keyFound = progress.collected.includes(mission.items[0].id);
      if (!keyFound) return `NEXT: Find the key · press E nearby · ${coinProgress}`;
      if (coinsFound < COINS_PER_LEVEL) return `NEXT: Collect ${COINS_PER_LEVEL - coinsFound} more gold coin(s) · ${coinProgress}`;
      return "NEXT: Return to HOME and press E";
    }
    if (mission.kind === "timed-route") {
      if (progress.step < mission.checkpoints.length) {
        return `NEXT: Bridge ${progress.step + 1}/${mission.checkpoints.length} · press E when green · ${coinProgress}`;
      }
      if (coinsFound < COINS_PER_LEVEL) return `NEXT: Collect ${COINS_PER_LEVEL - coinsFound} more gold coin(s) · ${coinProgress}`;
      return "NEXT: Reach the ABOUT ME gate and press E";
    }
    if (mission.kind === "power-relays") {
      const cells = mission.items.filter((item) => progress.collected.includes(item.id)).length;
      if (cells < mission.items.length) {
        const cell = getNearestUncollected(mission.items, progress);
        return `NEXT: Find ${cell.label} · press E nearby · ${coinProgress}`;
      }
      if (progress.step < mission.relays.length) {
        return `NEXT: Activate RELAY ${progress.step + 1}/${mission.relays.length} · press E · ${coinProgress}`;
      }
      if (coinsFound < COINS_PER_LEVEL) return `NEXT: Collect ${COINS_PER_LEVEL - coinsFound} more gold coin(s) · ${coinProgress}`;
      return "NEXT: Open the PROJECTS archive · press E";
    }
    if (mission.kind === "help") {
      const helped = mission.helpers.filter((item) => progress.collected.includes(item.id)).length;
      if (helped < mission.helpers.length) {
        const visitor = getNearestUncollected(mission.helpers, progress);
        return `NEXT: ${visitor.label} · press E · visitors ${helped}/${mission.helpers.length} · ${coinProgress}`;
      }
      if (coinsFound < COINS_PER_LEVEL) return `NEXT: Collect ${COINS_PER_LEVEL - coinsFound} more gold coin(s) · ${coinProgress}`;
      return "NEXT: Return to the gathering point and press E";
    }
    const fragments = mission.items.filter((item) => progress.collected.includes(item.id)).length;
    if (fragments < mission.items.length) {
      const fragment = getNearestUncollected(mission.items, progress);
      return `NEXT: Find route fragment ${fragments + 1}/${mission.items.length} · press E · ${coinProgress}`;
    }
    if (coinsFound < COINS_PER_LEVEL) return `NEXT: Collect ${COINS_PER_LEVEL - coinsFound} more gold coin(s) · ${coinProgress}`;
    if (progress.step < mission.crossings) {
      return `NEXT: Final gate ${progress.step + 1}/${mission.crossings} · press E when green`;
    }
    return "NEXT: Complete the journey at the final gate";
  }

  function describeLostMapObjective() {
    const fragments = collectedCount();
    return fragments < 3
      ? `NEXT: Find any gold map fragment · ${fragments}/3 · press E nearby`
      : "NEXT: Enter the green portal · press E";
  }

  function isLevelUnlocked(levelId) {
    const levelIndex = PORTFOLIO_DESTINATIONS.findIndex(({ id }) => id === levelId);
    return levelIndex === 0 || levelProgressState[PORTFOLIO_DESTINATIONS[levelIndex - 1].id].completed;
  }

  function isExploring() {
    return phase === "playing";
  }

  function syncWorldInterface() {
    const inPortfolio = activeWorld === "portfolio";
    missionStatus.hidden = inPortfolio;
    portfolioStatus.hidden = !inPortfolio;
    returnWorldButton.hidden = !inPortfolio;
    hudWorldName.textContent = inPortfolio ? "MY JOURNEY" : "THE LOST MAP";
    hudWorldSubtitle.textContent = inPortfolio
      ? "FIVE LEVELS · ONE WORLD"
      : "THE ATLAS OF BECOMING";
    mapCaption.textContent = inPortfolio ? "THE JOURNEY" : "THE BORDERLANDS";
    mapLegendThird.textContent = inPortfolio ? "COIN" : "FRAGMENT";
    coinCounter.hidden = !inPortfolio;
    mapCanvas.setAttribute(
      "aria-label",
      inPortfolio
        ? "Map showing your position, next objective, and remaining gold coins"
        : "Map showing your position, the next map fragment, and the portal"
    );
    canvas.setAttribute(
      "aria-label",
      inPortfolio
        ? "An explorer's woodland home with five destinations in the World of My Journey."
        : "A hand-drawn forest clearing with an explorer, three map fragments, and a sealed portal."
    );
    updateLevelHud();
    if (!inPortfolio) {
      objectiveCopy.textContent = describeLostMapObjective();
    }
    drawMinimap();
  }

  function transitionTo(world) {
    if (phase === "transition") return;
    window.clearTimeout(toastTimer);
    toast.hidden = true;
    clearInput();
    prompt.hidden = true;
    pendingWorld = world;
    phase = "transition";
    shell.dataset.state = phase;
    transitionKicker.textContent = world === "portfolio"
      ? "THE LOST MAP REMEMBERS"
      : "THE JOURNEY CONTINUES";
    transitionTitle.textContent = world === "portfolio"
      ? "THE WORLD OF MY JOURNEY"
      : "THE LOST MAP";
    worldTransition.hidden = false;
    playChime(world === "portfolio" ? [392, 523, 659] : [659, 523, 392]);
    window.clearTimeout(transitionTimer);
    transitionTimer = window.setTimeout(finishTransition, 920);
  }

  function finishTransition() {
    if (phase !== "transition" || !pendingWorld) return;
    activeWorld = pendingWorld;
    pendingWorld = null;
    const activeDestination = getActiveDestination();
    activeStageId = activeDestination.id;
    const zone = getStageZone(activeDestination.id);
    player.x = activeWorld === "portfolio" ? zone.start.x : PORTAL.x - 78;
    player.y = activeWorld === "portfolio" ? zone.start.y : PORTAL.y;
    player.facing = activeWorld === "portfolio" ? "down" : "left";
    player.moving = false;
    phase = activeWorld === "portfolio" ? "portfolio" : "playing";
    shell.dataset.state = phase;
    worldTransition.hidden = true;
    syncWorldInterface();
    if (activeWorld === "portfolio") {
      const progress = levelProgressState[activeDestination.id];
      const firstVisit = !progress.explored;
      if (firstVisit) {
        progress.explored = true;
        discoveredDestinations.add(activeDestination.id);
        saveProgress();
        updateLevelHud();
      }
      openDestinationPanel(
        activeDestination,
        progress.completed ? "completion" : firstVisit ? "intro" : "resume"
      );
    }
    updateCamera(1);
    updatePrompt();
    announce(
      activeWorld === "portfolio"
        ? `Level ${PORTFOLIO_DESTINATIONS.indexOf(activeDestination) + 1} begins: ${LEVEL_DATA[activeDestination.id].mission}`
        : "Returned to the Lost Map. The portal to your journey is open."
    );
  }

  function toggleSound() {
    soundOn = !soundOn;
    soundButton.setAttribute("aria-pressed", String(soundOn));
    soundButton.setAttribute("aria-label", soundOn ? "Turn sound off" : "Turn sound on");
    soundButton.querySelector(".control-tooltip").textContent = soundOn ? "SOUND ON" : "SOUND OFF";
    if (soundOn && !audioContext) {
      const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
      if (AudioContextConstructor) audioContext = new AudioContextConstructor();
    }
    if (soundOn) playChime([440, 554]);
  }

  function playChime(notes) {
    if (!soundOn || !audioContext) return;
    const now = audioContext.currentTime;
    notes.forEach((frequency, index) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      const start = now + index * 0.09;
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(frequency, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.12, start + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.32);
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start(start);
      oscillator.stop(start + 0.34);
    });
  }

  function announce(message) {
    announcer.textContent = "";
    window.setTimeout(() => {
      announcer.textContent = message;
    }, 20);
  }

  function showToast(message) {
    window.clearTimeout(toastTimer);
    toastCopy.textContent = message;
    toast.hidden = false;
    toastTimer = window.setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  function clearInput() {
    keysDown.clear();
    touchPointers.clear();
  }

  function updateInputFromPointers() {
    keysDown.clear();
    touchPointers.forEach((direction) => keysDown.add(direction));
  }

  function interact() {
    return;
  }

  function interactWithPortfolio() {
    const activeDestination = PORTFOLIO_DESTINATIONS.find(({ id }) => !levelProgressState[id].completed);
    const target = activeDestination && getCurrentMissionTarget(activeDestination.id);
    const targetRadius = target && (target.type === "destination" || target.type === "final-gate")
      ? PORTFOLIO_INTERACTION_RADIUS
      : MISSION_INTERACTION_RADIUS;
    if (target && Math.hypot(player.x - target.x, player.y - target.y) < targetRadius) {
      if (target.type === "coin") {
        showToast(`Walk over the gold coin to collect it and earn ${COIN_XP} XP.`);
        return;
      }
      if (target.type === "destination") {
        const progress = levelProgressState[activeDestination.id];
        if (!progress.explored) {
          progress.explored = true;
          discoveredDestinations.add(activeDestination.id);
          createDiscoveryBurst(activeDestination);
          updateLevelHud();
          const progressSaved = saveProgress();
          showToast(progressSaved ? `${LEVEL_DATA[activeDestination.id].title} discovered · +20 XP` : "Level discovered · progress could not be saved.");
          playChime([587, 740, 880]);
          openDestinationPanel(activeDestination, "briefing");
        } else if (canCompleteMission(activeDestination.id)) {
          completeLevel(activeDestination);
        } else {
          const missingCoins = COINS_PER_LEVEL - getStageCoinCount(activeDestination.id);
          showToast(missingCoins > 0
            ? `Find ${missingCoins} more coin${missingCoins === 1 ? "" : "s"} to unlock this chapter.`
            : "Complete the mission objective before opening this chapter.");
        }
      } else {
        performMissionInteraction(activeDestination, target);
      }
      return;
    }

    const nearbyDestination = PORTFOLIO_DESTINATIONS.find((place) =>
      Math.hypot(player.x - place.x, player.y - place.y) < PORTFOLIO_INTERACTION_RADIUS
    );
    if (nearbyDestination) {
      if (!isLevelUnlocked(nearbyDestination.id)) {
        const index = PORTFOLIO_DESTINATIONS.findIndex(({ id }) => id === nearbyDestination.id);
        showToast(`Complete the ${LEVEL_DATA[PORTFOLIO_DESTINATIONS[index - 1].id].title} mission first.`);
      } else if (levelProgressState[nearbyDestination.id].completed) {
        openDestinationPanel(nearbyDestination, "completion");
      } else if (activeDestination && nearbyDestination.id === activeDestination.id) {
        openDestinationPanel(nearbyDestination, "briefing");
      }
      return;
    }

    if (Math.hypot(player.x - RETURN_GATE.x, player.y - RETURN_GATE.y) < PORTFOLIO_INTERACTION_RADIUS) {
      transitionTo("lost-map");
    }
  }

  function getCurrentMissionTarget(levelId) {
    const mission = PORTFOLIO_MISSIONS[levelId];
    const progress = levelProgressState[levelId];
    const destination = PORTFOLIO_DESTINATIONS.find(({ id }) => id === levelId);
    if (!progress.explored) {
      return { ...destination, type: "destination", prompt: `BEGIN ${LEVEL_DATA[levelId].title.toUpperCase()} MISSION` };
    }

    if (mission.kind === "key") {
      return progress.collected.includes(mission.items[0].id)
        ? getLevelGoalTarget(levelId, "UNLOCK THE HOUSE")
        : { ...mission.items[0], type: "item", prompt: "SEARCH FOR THE HIDDEN KEY" };
    }

    if (mission.kind === "timed-route") {
      const checkpoint = mission.checkpoints[progress.step];
      return checkpoint
        ? { ...checkpoint, type: "timed", prompt: isTimingWindowOpen(checkpoint.phase) ? "CROSS THE GOLD SIGNAL" : "WAIT FOR THE GOLD SIGNAL" }
        : getLevelGoalTarget(levelId, "REACH THE UNIVERSITY GATE");
    }

    if (mission.kind === "power-relays") {
      const missingCell = getNearestUncollected(mission.items, progress);
      if (missingCell) return { ...missingCell, type: "item", prompt: "RECOVER ENERGY CELL" };
      const relay = mission.relays[progress.step];
      return relay
        ? { ...relay, type: "relay", prompt: `ACTIVATE ${relay.label}` }
        : getLevelGoalTarget(levelId, "OPEN THE PROJECT ARCHIVE");
    }

    if (mission.kind === "help") {
      const helper = getNearestUncollected(mission.helpers, progress);
      return helper
        ? { ...helper, type: "helper", prompt: helper.label }
        : getLevelGoalTarget(levelId, "RETURN TO THE GATHERING POINT");
    }

    const missingFragment = getNearestUncollected(mission.items, progress);
    if (missingFragment) return { ...missingFragment, type: "item", prompt: "FIND A ROUTE FRAGMENT" };
    if (!hasRequiredCoins(levelId)) return getNearestCoinTarget(levelId);
    if (progress.step < mission.crossings) {
      return {
        ...mission.gate,
        type: "final-gate",
        prompt: isTimingWindowOpen(mission.gate.phase + progress.step * 2.1)
          ? `CROSS FINAL GATE · ${progress.step + 1}/${mission.crossings}`
          : "WAIT FOR FINAL GATE SIGNAL",
        phase: mission.gate.phase + progress.step * 2.1
      };
    }
    return { ...destination, type: "destination", prompt: "COMPLETE THE JOURNEY" };
  }

  function getLevelGoalTarget(levelId, prompt) {
    if (!hasRequiredCoins(levelId)) return getNearestCoinTarget(levelId);
    const destination = PORTFOLIO_DESTINATIONS.find(({ id }) => id === levelId);
    return { ...destination, type: "destination", prompt };
  }

  function getNearestCoinTarget(levelId) {
    const coin = getNearestUncollected(
      coins.filter((item) => item.levelId === levelId),
      { collected: [...collectedCoinIds] }
    );
    return coin ? { ...coin, type: "coin", prompt: `WALK OVER GOLD COIN · ${getStageCoinCount(levelId)}/${COINS_PER_LEVEL}` } : null;
  }

  function getNearestUncollected(items, progress) {
    return items
      .filter((item) => !progress.collected.includes(item.id))
      .sort((left, right) =>
        Math.hypot(player.x - left.x, player.y - left.y) -
        Math.hypot(player.x - right.x, player.y - right.y)
      )[0];
  }

  function isTimingWindowOpen(phaseOffset) {
    return Math.sin(elapsed * 1.65 + phaseOffset) > 0.62;
  }

  function performMissionInteraction(destination, target) {
    const levelId = destination.id;
    const mission = PORTFOLIO_MISSIONS[levelId];
    const progress = levelProgressState[levelId];

    if (target.type === "timed" || target.type === "final-gate") {
      if (!isTimingWindowOpen(target.phase)) {
        showToast("The platform is shifting. Wait for the gold signal before crossing.");
        return;
      }
      progress.step += 1;
      updateLevelHud();
      if (target.type === "final-gate" && progress.step >= mission.crossings) {
        completeLevel(destination);
        return;
      }
      saveProgress();
      const total = target.type === "timed" ? mission.checkpoints.length : mission.crossings;
      const next = target.type === "timed" ? "Next stepping stone is active." : "One gate segment aligned. Watch for the next signal.";
      showToast(`Safe crossing ${progress.step} / ${total}. ${next}`);
      playChime([587, 740]);
      return;
    }

    if (target.type === "relay") {
      progress.step += 1;
      updateLevelHud();
      saveProgress();
      showToast(progress.step === mission.relays.length
        ? "All relays are powered. Return to the project archive."
        : `Relay ${progress.step} powered. Follow the next numbered relay.`);
      playChime([523, 659, 784]);
      return;
    }

    if (target.type === "item" || target.type === "helper") {
      progress.collected.push(target.id);
      updateLevelHud();
      saveProgress();
      if (target.type === "helper") {
        showToast(`Mission complete: ${target.detail}`);
        playChime([523, 659]);
      } else if (levelId === "math") {
        showToast("Hidden key found. Take it back to the house.");
        playChime([659, 784, 988]);
      } else if (levelId === "hobbies") {
        const cells = mission.items.filter((item) => progress.collected.includes(item.id)).length;
        showToast(cells === mission.items.length
          ? "Three energy cells recovered. Activate the relays in order."
          : `Energy cell recovered · ${cells} / ${mission.items.length}`);
        playChime([659, 784]);
      } else if (levelId === "languages") {
        const pieces = mission.items.filter((item) => progress.collected.includes(item.id)).length;
        showToast(`Route fragment recovered · ${pieces} / ${mission.items.length}`);
        playChime([659, 784]);
      } else {
        showToast("Mission object recovered.");
        playChime([659, 784]);
      }
      updatePrompt();
      return;
    }

    if (target.type === "destination" && canCompleteMission(levelId)) {
      completeLevel(destination);
      return;
    }

    openDestinationPanel(destination, "briefing");
  }

  function canCompleteMission(levelId) {
    const mission = PORTFOLIO_MISSIONS[levelId];
    const progress = levelProgressState[levelId];
    if (!hasRequiredCoins(levelId)) return false;
    if (mission.kind === "key") return progress.collected.includes(mission.items[0].id);
    if (mission.kind === "timed-route") return progress.step >= mission.checkpoints.length;
    if (mission.kind === "power-relays") {
      return mission.items.every((item) => progress.collected.includes(item.id)) &&
        progress.step >= mission.relays.length;
    }
    if (mission.kind === "help") return mission.helpers.every((item) => progress.collected.includes(item.id));
    return mission.items.every((item) => progress.collected.includes(item.id)) &&
      progress.step >= mission.crossings;
  }

  function hasRequiredCoins(levelId) {
    return getStageCoinCount(levelId) >= COINS_PER_LEVEL;
  }

  function completeLevel(destination) {
    const progress = levelProgressState[destination.id];
    if (progress.completed || !canCompleteMission(destination.id)) return;
    progress.completed = true;
    completionPending = true;
    updateLevelHud();
    const saved = saveProgress();
    discoveredDestinations.add(destination.id);
    createDiscoveryBurst(destination);
    const nextLevel = PORTFOLIO_DESTINATIONS.find(({ id }) => !levelProgressState[id].completed);
    const completionMessage = nextLevel
      ? `${LEVEL_DATA[destination.id].title} complete · +10 XP · ${LEVEL_DATA[nextLevel.id].title} unlocked.`
      : "Journey complete · +10 XP · World Explorer badge unlocked.";
    showToast(saved ? completionMessage : `${completionMessage} Progress could not be saved.`);
    announce(completionMessage);
    playChime([659, 784, 988, 1175]);
    openDestinationPanel(destination, "completion");
  }

  function createDiscoveryBurst(destination) {
    for (let index = 0; index < 28; index += 1) {
      const angle = (Math.PI * 2 * index) / 28;
      const speed = 28 + random() * 74;
      particles.push({
        x: destination.x,
        y: destination.y - 20,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 18,
        life: 0.7 + random() * 0.45,
        age: 0,
        size: 2 + random() * 3
      });
    }
  }

  function openDestinationPanel(destination, view = "briefing") {
    panelReturnFocus = document.activeElement;
    renderDestinationContent(destination, view);
    portfolioPanel.hidden = false;
    phase = "panel";
    shell.dataset.state = phase;
    prompt.hidden = true;
    clearInput();
    closeDestinationButton.focus();
  }

  function closeDestinationPanel() {
    if (phase !== "panel") return;
    portfolioPanel.hidden = true;
    if (completionPending) {
      completionPending = false;
      panelReturnFocus = null;
      beginNextLevel();
      return;
    } else {
      phase = activeWorld === "portfolio" ? "portfolio" : "playing";
      shell.dataset.state = phase;
      updatePrompt();
    }
    if (panelReturnFocus instanceof HTMLElement && panelReturnFocus.isConnected && panelReturnFocus.getClientRects().length) {
      panelReturnFocus.focus();
    } else {
      pauseButton.focus();
    }
    panelReturnFocus = null;
  }

  function beginNextLevel() {
    const destination = PORTFOLIO_DESTINATIONS.find(({ id }) => !levelProgressState[id].completed);
    if (destination) {
      activeStageId = destination.id;
      const zone = getStageZone(destination.id);
      player.x = zone.start.x;
      player.y = zone.start.y;
      player.facing = "down";
      const progress = levelProgressState[destination.id];
      if (!progress.explored) {
        progress.explored = true;
        discoveredDestinations.add(destination.id);
        createDiscoveryBurst(destination);
        saveProgress();
      }
      phase = "portfolio";
      shell.dataset.state = phase;
      syncWorldInterface();
      updateCamera(1);
      const index = PORTFOLIO_DESTINATIONS.indexOf(destination) + 1;
      announce(`Level ${index} unlocked. ${LEVEL_DATA[destination.id].mission}`);
      openDestinationPanel(destination, "intro");
    } else {
      activeStageId = PORTFOLIO_DESTINATIONS[PORTFOLIO_DESTINATIONS.length - 1].id;
      phase = "portfolio";
      shell.dataset.state = phase;
      syncWorldInterface();
      updatePrompt();
    }
    drawMinimap();
  }

  function renderDestinationContent(destination, view) {
    const level = LEVEL_DATA[destination.id];
    const levelIndex = PORTFOLIO_DESTINATIONS.findIndex(({ id }) => id === destination.id);
    const progress = levelProgressState[destination.id];
    journalCard.dataset.layout = destination.id;
    destinationContent.replaceChildren();
    journalContent.scrollTop = 0;
    journalReturnButton.firstChild.textContent = view === "completion"
      ? "CONTINUE ADVENTURE "
      : view === "intro"
        ? `BEGIN LEVEL ${String(levelIndex + 1).padStart(2, "0")} `
        : view === "resume"
          ? `RESUME LEVEL ${String(levelIndex + 1).padStart(2, "0")} `
          : "BACK TO EXPLORATION ";

    if (view === "completion") {
      renderCompletionContent(destination, levelIndex);
      return;
    }

    destinationTitle.textContent = level.title.toUpperCase();
    destinationKicker.textContent = `LEVEL ${String(levelIndex + 1).padStart(2, "0")} · MISSION BRIEF`;
    const pageLink = createJournalNode("a", "journal-level-link", getPortfolioLinkLabel(destination.id));
    pageLink.href = getPortfolioLinkHref(destination.id);
    const steps = createJournalNode("ol", "mission-brief-steps");
    level.steps.forEach((step) => {
      steps.append(createJournalNode("li", "mission-brief-step", step));
    });

    destinationContent.append(
      createJournalNode("p", "journal-lead", level.description),
      createJournalNode("p", "mission-brief-label", "WHY THIS CHAPTER"),
      createJournalNode("p", "mission-brief-copy", level.story),
      createJournalNode("p", "mission-brief-label", "MISSION OBJECTIVE"),
      createJournalNode("p", "mission-brief-copy", level.mission),
      createJournalNode("p", "mission-brief-label", "WHAT TO DO"),
      steps,
      createJournalNode("p", "mission-progress-copy", describeMissionProgress(destination.id)),
      createJournalNode("p", "mission-controls-copy", "Move with WASD or the arrow keys. On touch screens, hold a direction button. Press E (or ACT) at marked objects; walk over gold coins."),
      createJournalNode("p", "level-reward", `REWARDS · +${COIN_XP} XP per coin · +10 XP for the mission${view === "intro" ? " · +20 XP first visit" : ""}`),
      pageLink
    );
  }

  function describeMissionProgress(levelId) {
    const mission = PORTFOLIO_MISSIONS[levelId];
    const progress = levelProgressState[levelId];
    const coinProgress = `Coins: ${getStageCoinCount(levelId)} / ${COINS_PER_LEVEL} · +${COIN_XP} XP each.`;
    if (mission.kind === "key") {
      return `${progress.collected.includes(mission.items[0].id) ? "Key found · return to the house." : "Search the grove for the hidden key."} ${coinProgress}`;
    }
    if (mission.kind === "timed-route") return `Safe crossings: ${progress.step} / ${mission.checkpoints.length}. ${coinProgress}`;
    if (mission.kind === "power-relays") {
      const cells = mission.items.filter((item) => progress.collected.includes(item.id)).length;
      return `Energy cells: ${cells} / ${mission.items.length} · relays: ${progress.step} / ${mission.relays.length}. ${coinProgress}`;
    }
    if (mission.kind === "help") {
      const helped = mission.helpers.filter((item) => progress.collected.includes(item.id)).length;
      return `Campus requests completed: ${helped} / ${mission.helpers.length}. ${coinProgress}`;
    }
    const fragmentsFound = mission.items.filter((item) => progress.collected.includes(item.id)).length;
    return `Route fragments: ${fragmentsFound} / ${mission.items.length} · gate crossings: ${progress.step} / ${mission.crossings}. ${coinProgress}`;
  }

  function getPortfolioLinkHref(levelId) {
    if (levelId === "math") return "index.html";
    if (levelId === "chess") return "about.html#education";
    if (levelId === "hobbies") return "projects.html";
    if (levelId === "university") return "about.html#volunteering";
    return "index.html";
  }

  function getPortfolioLinkLabel(levelId) {
    if (levelId === "math") return "VISIT THE HOME PAGE ↗";
    if (levelId === "chess") return "READ ABOUT ME ↗";
    if (levelId === "hobbies") return "VIEW MY PROJECTS ↗";
    if (levelId === "university") return "VIEW VOLUNTEERING ↗";
    return "RETURN TO THE PORTFOLIO ↗";
  }

  function renderCompletionContent(destination, levelIndex) {
    const finalLevel = destination.id === "languages";
    destinationTitle.textContent = finalLevel ? "JOURNEY COMPLETE" : LEVEL_DATA[destination.id].title.toUpperCase();
    destinationKicker.textContent = finalLevel
      ? "ALL FIVE LEVELS COMPLETE · WORLD EXPLORER"
      : `LEVEL ${String(levelIndex + 1).padStart(2, "0")} COMPLETE · +10 XP`;
    destinationContent.append(
      createJournalNode("p", "journal-lead", finalLevel
        ? "You have uncovered every chapter of Aynur's portfolio. The journey is yours to revisit."
        : "Mission complete. Here is the next part of Aynur's portfolio.")
    );

    if (destination.id === "math") {
      const feature = createJournalNode("div", "completion-home");
      const image = document.createElement("img");
      image.src = "images/profile/aynur-naghiyeva.jpeg";
      image.alt = "Portrait of Aynur Naghiyeva";
      image.loading = "lazy";
      const copy = createJournalNode("div", "completion-home-copy");
      copy.append(
        createJournalNode("p", "journal-field-label", "FIRST-YEAR MATHEMATICS · ADA UNIVERSITY"),
        createJournalNode("h3", "", "Aynur Naghiyeva"),
        createJournalNode("p", "", "Curious Mind. Endless Possibilities."),
        createJournalNode("p", "", "I’m interested in mathematics, physics, technology, and learning how ideas become practical solutions.")
      );
      feature.append(image, copy);
      destinationContent.append(feature, createPortfolioLink("about.html", "MEET AYNUR ↗"));
      return;
    }

    if (destination.id === "chess") {
      const fields = createJournalNode("div", "journal-field-grid completion-about-grid");
      appendJournalField(fields, "EDUCATION", "ADA University · Bachelor's Degree in Mathematics");
      appendJournalField(fields, "ACADEMIC ACHIEVEMENT", "Admitted in 2025 with 647.7 points on the DİM university entrance examination.");
      appendJournalField(fields, "INTERESTS", "Mathematics, physics, technology, books, films, music, chess, and time with friends.");
      appendJournalField(fields, "SKILLS", "Logical thinking, problem-solving, teamwork, communication, organization, and programming concepts.");
      appendJournalField(fields, "LANGUAGES", "Azerbaijani · English · Turkish");
      destinationContent.append(fields, createPortfolioLink("about.html", "READ THE ABOUT PAGE ↗"));
      return;
    }

    if (destination.id === "hobbies") {
      const projects = [
        {
          title: "Logic Gates",
          image: "images/projects/logic-gates.jpeg",
          alt: "Aynur with classmates at a university project activity",
          description: "Our team implemented AND, OR, and NOT gates. Aynur built the OR gate circuit and contributed to implementation and demonstration.",
          contribution: "Aynur's contribution: 25%",
          video: "https://youtu.be/KEZYs54b_m0"
        },
        {
          title: "Hour of Code",
          image: "images/projects/hour-of-code.jpeg",
          alt: "Aynur with Grade 7 students after a coding learning activity",
          description: "A team coding activity for 10 Grade 7 students at Fuzuli District No. 7 General Secondary School in Sumgait, introducing basic programming with Microsoft MakeCode. Aynur contacted the school, helped organize and teach, and guided students.",
          contribution: "Aynur's contribution: 27%",
          video: "https://youtu.be/SOfT-kquCZA"
        },
        {
          title: "LEGO MINDSTORMS Robotics",
          image: "images/projects/robotics-line-following.jpeg",
          alt: "LEGO MINDSTORMS robot positioned on a line-following course",
          description: "A team line-following robot using reflected-light readings, sensor calibration, motor speed adjustment, and PD control. Aynur participated in writing the program, explaining how it works, and its technical implementation.",
          contribution: "Aynur's contribution: 25%",
          video: "https://youtu.be/UXjBU-nMJWE"
        }
      ];
      const grid = createJournalNode("div", "completion-project-grid");
      projects.forEach((project, index) => {
        const card = createJournalNode("article", "completion-project");
        const image = document.createElement("img");
        image.src = project.image;
        image.alt = project.alt;
        image.loading = "lazy";
        const title = createJournalNode("h3", "", project.title);
        const description = createJournalNode("p", "", project.description);
        const contribution = createJournalNode("p", "completion-contribution", project.contribution);
        const video = createPortfolioLink(project.video, "WATCH VIDEO ↗");
        video.target = "_blank";
        video.rel = "noopener noreferrer";
        card.append(image, createJournalNode("span", "project-index", `PROJECT 0${index + 1}`), title, description, contribution, video);
        grid.append(card);
      });
      destinationContent.append(grid, createPortfolioLink("projects.html", "OPEN PROJECTS PAGE ↗"));
      return;
    }

    if (destination.id === "university") {
      destinationContent.append(createJournalNode("p", "completion-volunteering-copy", "Aynur takes part in volunteer activities at ADA University. These photographs show moments with fellow students at university activities."));
      const gallery = createJournalNode("div", "completion-volunteer-grid");
      [
        ["images/volunteering/ada-volunteering-01.jpeg", "Aynur and fellow students at an ADA University event indoors"],
        ["images/volunteering/ada-volunteering-02.jpeg", "Aynur and fellow students gathered outside on campus"],
        ["images/volunteering/ada-volunteering-03.jpeg", "Aynur and a small student group at an educational activity"],
        ["images/volunteering/ada-volunteering-04.jpeg", "A large group of students outside a university building"]
      ].forEach(([src, alt]) => {
        const image = document.createElement("img");
        image.src = src;
        image.alt = alt;
        image.loading = "lazy";
        gallery.append(image);
      });
      destinationContent.append(gallery, createPortfolioLink("about.html#volunteering", "VIEW VOLUNTEERING ↗"));
      return;
    }

    destinationContent.append(
      createJournalNode("p", "completion-badge", "✦ WORLD EXPLORER · 5 / 5 LEVELS"),
      createJournalNode("p", "completion-volunteering-copy", "You can revisit completed destinations, or continue exploring Aynur's portfolio beyond the game.")
    );
    const links = createJournalNode("div", "journal-page-links");
    links.append(
      createPortfolioLink("index.html", "HOME"),
      createPortfolioLink("about.html", "ABOUT ME"),
      createPortfolioLink("projects.html", "MY PROJECTS"),
      createPortfolioLink("about.html#volunteering", "VOLUNTEERING")
    );
    destinationContent.append(links);
  }

  function appendJournalField(parent, label, value) {
    const field = createJournalNode("div", "journal-field");
    field.append(
      createJournalNode("span", "journal-field-label", label),
      createJournalNode("p", "journal-field-value", value)
    );
    parent.append(field);
  }

  function createPortfolioLink(href, label) {
    const link = createJournalNode("a", "completion-page-link", label);
    link.href = href;
    return link;
  }

  function createJournalNode(tag, className, text = "") {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function collectFragment(fragment) {
    if (fragment.collected) return;
    fragment.collected = true;
    fragment.collectTime = elapsed;
    for (let index = 0; index < 22; index += 1) {
      const angle = (Math.PI * 2 * index) / 22;
      const speed = 35 + random() * 95;
      particles.push({
        x: fragment.x,
        y: fragment.y - 20,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 24,
        life: 0.55 + random() * 0.55,
        age: 0,
        size: 2 + random() * 3
      });
    }
    updateProgress();
    const total = collectedCount();
    const message = total === 3
      ? "The final fragment returns. The portal is open."
      : `Map fragment recovered · ${total} of 3`;
    showToast(message);
    announce(message);
    playChime(total === 3 ? [392, 494, 587, 784] : [587, 784]);
    fragmentCount.classList.remove("count-pop");
    void fragmentCount.offsetWidth;
    fragmentCount.classList.add("count-pop");
  }

  function updateProgress() {
    const total = collectedCount();
    fragmentCount.textContent = String(total);
    progressFill.style.width = `${(total / 3) * 100}%`;
    objectiveCopy.textContent = describeLostMapObjective();
    drawMinimap();
  }

  function collectedCount() {
    return fragments.filter((fragment) => fragment.collected).length;
  }

  function enterPortal() {
    if (!fragments.every((fragment) => fragment.collected)) return;
    transitionTo("portfolio");
  }

  function updatePrompt() {
    prompt.hidden = true;
  }

  function frame(timestamp) {
    const delta = lastFrame === 0 ? 0 : Math.min((timestamp - lastFrame) / 1000, 0.05);
    lastFrame = timestamp;
    if (isExploring()) elapsed += delta;
    if (isExploring()) updateGame(delta);
    render(delta);
    requestAnimationFrame(frame);
  }

  function updateGame(delta) {
    const horizontal = Number(keysDown.has("right")) - Number(keysDown.has("left"));
    const vertical = Number(keysDown.has("down")) - Number(keysDown.has("up"));
    const magnitude = Math.hypot(horizontal, vertical);
    player.moving = false;

    if (magnitude > 0) {
      const previousX = player.x;
      const previousY = player.y;
      const stepX = (horizontal / magnitude) * MOVE_SPEED * delta;
      const stepY = (vertical / magnitude) * MOVE_SPEED * delta;
      moveAxis(stepX, "x");
      moveAxis(stepY, "y");
      player.moving = player.x !== previousX || player.y !== previousY;
      if (player.moving) player.step += delta * 11;
      if (Math.abs(horizontal) > Math.abs(vertical)) {
        player.facing = horizontal > 0 ? "right" : "left";
      } else if (vertical !== 0) {
        player.facing = vertical > 0 ? "down" : "up";
      }
    }

    collectNearbyCoins();
    updateParticles(delta);
    updatePrompt();
    coordinateLabel.textContent = "COIN TRAIL";
    if (Math.hypot(player.x - PORTAL.x, player.y - PORTAL.y) < 72) showWinScreen();
  }

  function collectNearbyCoins() {
    const nearby = coins.filter((coin) =>
      !coin.collected &&
      Math.hypot(player.x - coin.x, player.y - coin.y) <= PLAYER_RADIUS + 13
    );
    nearby.forEach((coin) => {
      coin.collected = true;
      coin.collectTime = elapsed;
      collectedCoinIds.add(coin.id);
      for (let index = 0; index < 14; index += 1) {
        const angle = (Math.PI * 2 * index) / 14;
        const speed = 26 + random() * 65;
        particles.push({
          x: coin.x,
          y: coin.y - 6,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 18,
          life: 0.45 + random() * 0.35,
          age: 0,
          size: 2 + random() * 2
        });
      }
      coinCount.textContent = `${collectedCoinIds.size} / ${coins.length}`;
      showToast(`Gold coin collected · ${collectedCoinIds.size} / ${coins.length}`);
      announce(`Gold coin collected. ${collectedCoinIds.size} of ${coins.length}.`);
      playChime([784, 988]);
      coinCounter.classList.remove("is-popping");
      void coinCounter.offsetWidth;
      coinCounter.classList.add("is-popping");
    });
  }

  function collectNearbyMissionItem() {
    const destination = getActiveDestination();
    if (!levelProgressState[destination.id].explored) return;
    const target = getCurrentMissionTarget(destination.id);
    if (
      target.type === "item" &&
      Math.hypot(player.x - target.x, player.y - target.y) <= PLAYER_RADIUS + 13
    ) {
      performMissionInteraction(destination, target);
    }
  }

  function moveAxis(amount, axis) {
    if (!amount) return;
    const steps = Math.ceil(Math.abs(amount) / 4);
    const increment = amount / steps;
    for (let index = 0; index < steps; index += 1) {
      const next = axis === "x" ? player.x + increment : player.y + increment;
      const candidate = { x: axis === "x" ? next : player.x, y: axis === "y" ? next : player.y };
      if (!canOccupy(candidate.x, candidate.y)) return;
      if (axis === "x") player.x = next;
      else player.y = next;
    }
  }

  function canOccupy(x, y) {
    if (
      x < PLAYER_RADIUS ||
      x > WORLD.width - PLAYER_RADIUS ||
      y < PLAYER_RADIUS ||
      y > WORLD.height - PLAYER_RADIUS
    ) return false;
    return true;
  }

  function showWinScreen() {
    if (phase !== "playing") return;
    window.clearTimeout(toastTimer);
    toast.hidden = true;
    phase = "won";
    shell.dataset.state = phase;
    clearInput();
    winSummary.textContent = `You collected ${collectedCoinIds.size} of ${coins.length} golden coins.`;
    winScreen.hidden = false;
    announce(`You reached FINISH with ${collectedCoinIds.size} of ${coins.length} golden coins.`);
    winRestartButton.focus();
  }

  function circleIntersectsRect(x, y, radius, rect) {
    const closestX = Math.max(rect.x, Math.min(x, rect.x + rect.width));
    const closestY = Math.max(rect.y, Math.min(y, rect.y + rect.height));
    const dx = x - closestX;
    const dy = y - closestY;
    return dx * dx + dy * dy < radius * radius;
  }

  function updateCamera(delta) {
    const bounds = activeWorld === "portfolio" ? PORTFOLIO_MAP : WORLD;
    const zoom = getWorldZoom();
    const worldViewWidth = viewWidth / zoom;
    const worldViewHeight = viewHeight / zoom;
    let targetX;
    let targetY;
    if (activeWorld === "portfolio") {
      const zone = getStageZone(getActiveDestination().id);
      targetX = player.x - worldViewWidth * 0.5;
      targetY = player.y - worldViewHeight * 0.5;
      targetX = zone.width <= worldViewWidth
        ? zone.x - (worldViewWidth - zone.width) / 2
        : Math.max(zone.x, Math.min(zone.x + zone.width - worldViewWidth, targetX));
      targetY = zone.height <= worldViewHeight
        ? zone.y - (worldViewHeight - zone.height) / 2
        : Math.max(zone.y, Math.min(zone.y + zone.height - worldViewHeight, targetY));
    } else if (phase === "title") {
      targetX = player.x - viewWidth * 0.78;
      targetY = player.y - viewHeight * 0.74;
    } else {
      targetX = player.x - viewWidth * 0.5;
      targetY = player.y - viewHeight * 0.53;
    }
    targetX = Math.max(0, Math.min(bounds.width - worldViewWidth, targetX));
    targetY = Math.max(0, Math.min(bounds.height - worldViewHeight, targetY));
    const smoothing = phase === "title" ? 1 : 1 - Math.exp(-delta * 5.5);
    camera.x += (targetX - camera.x) * smoothing;
    camera.y += (targetY - camera.y) * smoothing;
  }

  function getWorldZoom() {
    return activeWorld === "portfolio" ? 1.65 : 1;
  }

  function updateParticles(delta) {
    for (let index = particles.length - 1; index >= 0; index -= 1) {
      const particle = particles[index];
      particle.age += delta;
      particle.x += particle.vx * delta;
      particle.y += particle.vy * delta;
      particle.vy += 70 * delta;
      if (particle.age >= particle.life) particles.splice(index, 1);
    }
  }

  function render(delta) {
    if (!viewWidth || !viewHeight) return;
    updateCamera(delta);
    const zoom = getWorldZoom();
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    context.clearRect(0, 0, viewWidth, viewHeight);
    context.fillStyle = "#304b36";
    context.fillRect(0, 0, viewWidth, viewHeight);
    const currentWorldArt = activeWorld === "portfolio" ? portfolioArt : worldArt;
    context.drawImage(currentWorldArt, camera.x, camera.y, viewWidth / zoom, viewHeight / zoom, 0, 0, viewWidth, viewHeight);
    drawAmbientLight(context);

    context.save();
    context.scale(zoom, zoom);
    context.translate(-camera.x, -camera.y);
    if (activeWorld === "portfolio") {
      drawPortfolioSignals(context, elapsed);
      coins.forEach((coin) => {
        if (!coin.collected) drawCoin(context, coin, elapsed);
      });
    } else {
      drawPortal(context, elapsed);
      coins.forEach((coin) => {
        if (!coin.collected) drawCoin(context, coin, elapsed);
      });
    }
    drawPlayer(context, player, elapsed);
    const foregroundTrees = activeWorld === "portfolio" ? portfolioTrees : trees;
    foregroundTrees.forEach((tree) => {
      if (
        tree.y > player.y &&
        tree.x > camera.x - tree.size &&
        tree.x < camera.x + viewWidth + tree.size &&
        tree.y < camera.y + viewHeight + tree.size
      ) drawTree(context, tree);
    });
    drawParticles(context);
    context.restore();
    drawMinimap();
  }

  function drawAmbientLight(ctx) {
    ctx.save();
    const sun = ctx.createRadialGradient(
      viewWidth * 0.72,
      viewHeight * 0.08,
      0,
      viewWidth * 0.72,
      viewHeight * 0.08,
      Math.max(viewWidth, viewHeight) * 0.8
    );
    sun.addColorStop(0, "rgba(228, 198, 139, 0.17)");
    sun.addColorStop(0.42, "rgba(174, 181, 126, 0.055)");
    sun.addColorStop(1, "rgba(22, 38, 31, 0.19)");
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, viewWidth, viewHeight);

    const zoom = getWorldZoom();
    const lightX = (player.x - camera.x) * zoom;
    const lightY = (player.y - camera.y - 20) * zoom;
    const lanternRadius = 132 * zoom;
    const lantern = ctx.createRadialGradient(lightX, lightY, 0, lightX, lightY, lanternRadius);
    lantern.addColorStop(0, "rgba(241, 209, 137, 0.12)");
    lantern.addColorStop(1, "rgba(241, 209, 137, 0)");
    ctx.fillStyle = lantern;
    ctx.fillRect(lightX - lanternRadius, lightY - lanternRadius, lanternRadius * 2, lanternRadius * 2);
    ctx.restore();
  }

  function drawWorldArt() {
    const ctx = artContext;
    ctx.fillStyle = "#304b36";
    ctx.fillRect(0, 0, WORLD.width, WORLD.height);

    drawGroundTexture(ctx);
    drawMountainRange(ctx, 85, 330, "#233a31", 0.92);
    drawMountainRange(ctx, 190, 250, "#35513b", 0.86);
    drawRiver(ctx);
    drawTrail(ctx);
    drawMeadowMarks(ctx);
    ruins.forEach((ruin) => drawRuin(ctx, ruin));
    rocks.forEach((rock) => drawRock(ctx, rock));
    trees.forEach((tree) => drawTree(ctx, tree));
    drawLandmarks(ctx);
  }

  function drawPortfolioWorldArt() {
    const ctx = portfolioArtContext;
    const ground = ctx.createLinearGradient(0, 0, 0, PORTFOLIO_MAP.height);
    ground.addColorStop(0, "#354c3c");
    ground.addColorStop(0.42, "#536b48");
    ground.addColorStop(1, "#314b38");
    ctx.fillStyle = ground;
    ctx.fillRect(0, 0, PORTFOLIO_MAP.width, PORTFOLIO_MAP.height);

    ctx.fillStyle = "rgba(181, 178, 126, 0.1)";
    ctx.beginPath();
    ctx.ellipse(970, 710, 790, 560, -0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(26, 47, 37, 0.34)";
    ctx.beginPath();
    ctx.moveTo(0, 265);
    ctx.lineTo(220, 118);
    ctx.lineTo(450, 253);
    ctx.lineTo(690, 90);
    ctx.lineTo(965, 244);
    ctx.lineTo(1190, 112);
    ctx.lineTo(1470, 260);
    ctx.lineTo(1710, 105);
    ctx.lineTo(PORTFOLIO_MAP.width, 237);
    ctx.lineTo(PORTFOLIO_MAP.width, 0);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(176, 184, 145, 0.13)";
    ctx.beginPath();
    ctx.moveTo(190, 135);
    ctx.lineTo(220, 118);
    ctx.lineTo(262, 160);
    ctx.lineTo(229, 151);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(660, 112);
    ctx.lineTo(690, 90);
    ctx.lineTo(738, 143);
    ctx.lineTo(701, 130);
    ctx.closePath();
    ctx.fill();
    drawStageBiomes(ctx);
    drawPortfolioWater(ctx);
    drawPortfolioPaths(ctx);

    for (let index = 0; index < 1050; index += 1) {
      const x = portfolioRandom() * PORTFOLIO_MAP.width;
      const y = 280 + portfolioRandom() * (PORTFOLIO_MAP.height - 310);
      const size = 5 + portfolioRandom() * 22;
      ctx.fillStyle = portfolioRandom() > 0.5
        ? "rgba(197, 194, 139, 0.085)"
        : "rgba(24, 45, 34, 0.11)";
      ctx.fillRect(x, y, size, size * 0.35);
    }

    portfolioRocks.forEach((rock) => drawRock(ctx, rock));
    portfolioTrees.forEach((tree) => drawTree(ctx, tree));
    drawReturnGatewayArt(ctx);
    PORTFOLIO_DESTINATIONS.forEach((destination) => drawDestinationLandmark(ctx, destination));
  }

  function drawStageBiomes(ctx) {
    PORTFOLIO_DESTINATIONS.forEach(({ id }) => {
      const zone = STAGE_ZONES[id];
      ctx.save();
      ctx.fillStyle = zone.tint;
      ctx.fillRect(zone.x, zone.y, zone.width, zone.height);
      ctx.strokeStyle = "rgba(238, 225, 190, 0.2)";
      ctx.lineWidth = 2;
      ctx.setLineDash([12, 12]);
      ctx.strokeRect(zone.x + 8, zone.y + 8, zone.width - 16, zone.height - 16);
      ctx.setLineDash([]);
      ctx.fillStyle = "rgba(10, 15, 13, 0.46)";
      ctx.fillRect(zone.x + 20, zone.y + 18, zone.width - 40, 30);
      ctx.font = "700 12px Segoe UI, sans-serif";
      ctx.textAlign = "left";
      ctx.fillStyle = "rgba(245, 231, 197, 0.84)";
      ctx.fillText(zone.label, zone.x + 32, zone.y + 38);
      ctx.restore();
    });

    const bridgePoints = PORTFOLIO_MISSIONS.chess.checkpoints;
    bridgePoints.forEach((point, index) => {
      ctx.save();
      ctx.fillStyle = "rgba(26, 47, 57, 0.56)";
      ctx.beginPath();
      ctx.ellipse(point.x, point.y + 12, 45, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#8c8060";
      ctx.fillRect(point.x - 34, point.y - 7, 68, 20);
      ctx.fillStyle = "#c1aa75";
      for (let plank = -2; plank <= 2; plank += 1) {
        ctx.fillRect(point.x + plank * 12 - 1, point.y - 5, 2, 16);
      }
      ctx.strokeStyle = "rgba(227, 208, 155, 0.75)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(point.x - 31, point.y - 9);
      ctx.lineTo(point.x + 31, point.y - 9);
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = "rgba(239, 230, 203, 0.52)";
      ctx.font = "700 10px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`BRIDGE ${index + 1}`, point.x, point.y + 34);
    });

    const relays = PORTFOLIO_MISSIONS.hobbies.relays;
    ctx.save();
    ctx.strokeStyle = "rgba(191, 157, 241, 0.42)";
    ctx.lineWidth = 5;
    ctx.setLineDash([8, 8]);
    ctx.beginPath();
    ctx.moveTo(relays[0].x, relays[0].y);
    ctx.lineTo(relays[1].x, relays[1].y);
    ctx.lineTo(relays[2].x, relays[2].y);
    ctx.stroke();
    ctx.restore();
  }

  function drawPortfolioWater(ctx) {
    ctx.save();
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(1510, 80);
    ctx.bezierCurveTo(1390, 240, 1585, 335, 1480, 490);
    ctx.bezierCurveTo(1410, 595, 1540, 700, 1480, 790);
    ctx.strokeStyle = "rgba(22, 46, 45, 0.5)";
    ctx.lineWidth = 40;
    ctx.stroke();
    ctx.strokeStyle = "rgba(114, 151, 132, 0.35)";
    ctx.lineWidth = 29;
    ctx.stroke();
    ctx.setLineDash([12, 24]);
    ctx.strokeStyle = "rgba(196, 203, 164, 0.18)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }

  function drawPortfolioPaths(ctx) {
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    PORTFOLIO_PATHS.forEach((path) => {
      ctx.beginPath();
      ctx.moveTo(path[0].x, path[0].y);
      path.slice(1).forEach((point) => ctx.lineTo(point.x, point.y));
      ctx.strokeStyle = "rgba(23, 35, 27, 0.38)";
      ctx.lineWidth = 82;
      ctx.stroke();
      ctx.strokeStyle = "#75694a";
      ctx.lineWidth = 64;
      ctx.stroke();
      ctx.strokeStyle = "rgba(195, 173, 120, 0.38)";
      ctx.lineWidth = 2;
      ctx.setLineDash([3, 19]);
      ctx.stroke();
      ctx.setLineDash([]);
    });
    ctx.restore();
  }

  function drawReturnGatewayArt(ctx) {
    ctx.save();
    ctx.translate(RETURN_GATE.x, RETURN_GATE.y);
    ctx.fillStyle = "rgba(13, 23, 18, 0.4)";
    ctx.beginPath();
    ctx.ellipse(0, 18, 58, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#666752";
    ctx.fillRect(-39, -2, 14, 54);
    ctx.fillRect(25, -2, 14, 54);
    ctx.fillRect(-46, -8, 29, 12);
    ctx.fillRect(17, -8, 29, 12);
    ctx.fillStyle = "#9c9876";
    ctx.fillRect(-35, 3, 6, 40);
    ctx.fillRect(29, 3, 6, 40);
    ctx.fillStyle = "#304b3d";
    ctx.fillRect(-23, 4, 46, 45);
    ctx.strokeStyle = "rgba(209, 195, 145, 0.72)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(0, 2, 24, 31, 0, Math.PI, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "rgba(189, 215, 173, 0.43)";
    ctx.beginPath();
    ctx.ellipse(0, 16, 16, 25, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#e5d39a";
    ctx.fillRect(-4, 57, 8, 3);
    ctx.fillRect(-2, 62, 4, 2);
    ctx.restore();
  }

  function drawDestinationLandmark(ctx, destination) {
    const { x, y } = destination;
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = "rgba(14, 23, 17, 0.4)";
    ctx.beginPath();
    ctx.ellipse(0, 24, 68, 20, 0, 0, Math.PI * 2);
    ctx.fill();

    if (destination.kind === "home") {
      ctx.fillStyle = "#595640";
      ctx.fillRect(-48, -9, 96, 19);
      ctx.fillStyle = "#a3946b";
      ctx.fillRect(-40, -48, 80, 46);
      ctx.fillStyle = "#6b4e39";
      ctx.beginPath();
      ctx.moveTo(-52, -45);
      ctx.lineTo(0, -82);
      ctx.lineTo(54, -45);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#403b2c";
      ctx.fillRect(-13, -32, 26, 32);
      ctx.fillStyle = "#f0d99f";
      ctx.fillRect(-34, -35, 14, 13);
      ctx.fillRect(20, -35, 14, 13);
      ctx.fillStyle = "rgba(246, 213, 143, 0.3)";
      ctx.fillRect(-39, -40, 24, 22);
      ctx.fillRect(15, -40, 24, 22);
      ctx.fillStyle = "#735c3a";
      ctx.fillRect(28, -73, 9, 25);
    } else if (destination.kind === "about") {
      ctx.fillStyle = "#6a6952";
      ctx.fillRect(-43, -8, 86, 15);
      ctx.fillStyle = "#9a9070";
      ctx.fillRect(-31, -72, 62, 67);
      ctx.fillStyle = "#4a4b3b";
      ctx.beginPath();
      ctx.moveTo(-18, -4);
      ctx.lineTo(-18, -36);
      ctx.quadraticCurveTo(0, -58, 18, -36);
      ctx.lineTo(18, -4);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#69654d";
      ctx.beginPath();
      ctx.moveTo(-42, -69);
      ctx.lineTo(0, -92);
      ctx.lineTo(42, -69);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#e2cf98";
      ctx.beginPath();
      ctx.arc(0, -52, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(-1, -64, 2, 24);
      ctx.fillRect(-10, -52, 20, 2);
    } else if (destination.kind === "projects") {
      ctx.fillStyle = "#655743";
      ctx.fillRect(-54, -8, 108, 16);
      ctx.fillStyle = "#876c4d";
      ctx.fillRect(-43, -52, 86, 47);
      ctx.fillStyle = "#514832";
      ctx.beginPath();
      ctx.moveTo(-52, -51);
      ctx.lineTo(-29, -70);
      ctx.lineTo(-4, -51);
      ctx.lineTo(20, -68);
      ctx.lineTo(50, -49);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#e0c58a";
      ctx.fillRect(-33, -39, 20, 25);
      ctx.fillRect(13, -38, 21, 24);
      ctx.fillStyle = "#3e4638";
      ctx.fillRect(-29, -35, 12, 18);
      ctx.fillRect(17, -34, 13, 17);
      ctx.fillStyle = "#c7a86d";
      ctx.fillRect(-5, -12, 10, 4);
      ctx.beginPath();
      ctx.arc(0, -30, 8, 0, Math.PI * 2);
      ctx.strokeStyle = "#d3b77f";
      ctx.lineWidth = 3;
      ctx.stroke();
    } else if (destination.kind === "skills") {
      ctx.fillStyle = "#604d37";
      ctx.fillRect(-8, -49, 16, 56);
      ctx.fillRect(-27, -16, 13, 19);
      ctx.fillRect(14, -24, 13, 27);
      ctx.fillStyle = "#294838";
      ctx.beginPath();
      ctx.arc(0, -66, 42, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#3e6047";
      ctx.beginPath();
      ctx.arc(-17, -72, 25, 0, Math.PI * 2);
      ctx.arc(18, -78, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(224, 206, 145, 0.7)";
      [[0, -87], [-27, -60], [25, -55], [0, -40]].forEach(([nodeX, nodeY]) => {
        ctx.beginPath();
        ctx.arc(nodeX, nodeY, 3, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.fillStyle = "#8c8060";
      ctx.fillRect(-48, 3, 96, 8);
    } else {
      ctx.fillStyle = "#65634d";
      ctx.fillRect(-39, -5, 78, 15);
      ctx.fillStyle = "#929073";
      ctx.beginPath();
      ctx.moveTo(-28, -2);
      ctx.lineTo(-18, -72);
      ctx.lineTo(18, -72);
      ctx.lineTo(28, -2);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#555342";
      ctx.fillRect(-24, -77, 48, 10);
      ctx.fillStyle = "#e9d69e";
      ctx.fillRect(-12, -60, 24, 17);
      ctx.fillStyle = "rgba(242, 216, 153, 0.42)";
      ctx.beginPath();
      ctx.arc(0, -51, 35, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#816946";
      ctx.fillRect(-4, -36, 8, 34);
      ctx.fillStyle = "#d5b87d";
      ctx.fillRect(-25, -25, 50, 3);
    }

    ctx.restore();
    drawDestinationLabel(ctx, destination);
  }

  function drawDestinationLabel(ctx, destination) {
    ctx.save();
    ctx.textAlign = "center";
    ctx.font = "600 14px Segoe UI, sans-serif";
    ctx.fillStyle = "rgba(239, 230, 203, 0.74)";
    ctx.shadowColor = "rgba(13, 20, 16, 0.8)";
    ctx.shadowBlur = 7;
    ctx.fillText(destination.name, destination.x, destination.y + 51);
    ctx.restore();
  }

  function drawPortfolioSignals(ctx, time) {
    PORTFOLIO_DESTINATIONS.forEach((destination) => {
      const discovered = discoveredDestinations.has(destination.id);
      const unlocked = isLevelUnlocked(destination.id);
      const pulse = 0.5 + Math.sin(time * 2 + destination.x) * 0.5;
      ctx.save();
      const glow = ctx.createRadialGradient(
        destination.x,
        destination.y - 16,
        2,
        destination.x,
        destination.y - 16,
        discovered ? 82 : unlocked ? 58 : 40
      );
      glow.addColorStop(0, `rgba(${discovered ? "215, 189, 133" : unlocked ? "165, 138, 245" : "120, 120, 140"}, ${discovered ? 0.12 + pulse * 0.08 : unlocked ? 0.08 : 0.035})`);
      glow.addColorStop(1, "rgba(222, 196, 132, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(destination.x - 86, destination.y - 104, 172, 176);
      ctx.strokeStyle = discovered
        ? `rgba(234, 213, 161, ${0.38 + pulse * 0.3})`
        : unlocked
          ? "rgba(193, 173, 255, 0.46)"
          : "rgba(145, 145, 160, 0.2)";
      ctx.lineWidth = discovered ? 1.5 : 1;
      ctx.setLineDash(discovered ? [] : [3, 8]);
      ctx.beginPath();
      ctx.ellipse(
        destination.x,
        destination.y + 17,
        discovered ? 60 + pulse * 3 : 55,
        discovered ? 17 + pulse : 15,
        0,
        0,
        Math.PI * 2
      );
      ctx.stroke();
      ctx.restore();
    });

    drawMissionSignals(ctx, time);

    const returnPulse = 0.5 + Math.sin(time * 2.4) * 0.5;
    ctx.save();
    ctx.strokeStyle = `rgba(191, 224, 185, ${0.3 + returnPulse * 0.28})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(RETURN_GATE.x, RETURN_GATE.y + 17, 52, 15, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  function drawMissionSignals(ctx, time) {
    const destination = PORTFOLIO_DESTINATIONS.find(({ id }) => !levelProgressState[id].completed);
    if (!destination || !levelProgressState[destination.id].explored) return;
    const mission = PORTFOLIO_MISSIONS[destination.id];
    const progress = levelProgressState[destination.id];
    const nextTarget = getCurrentMissionTarget(destination.id);
    if (nextTarget && nextTarget.type === "coin") {
      drawMissionMarker(ctx, { ...nextTarget, label: "GOLD COIN" }, time, "coin", false, true);
      return;
    }

    if (mission.kind === "key") {
      const key = mission.items[0];
      if (!progress.collected.includes(key.id)) drawMissionMarker(ctx, key, time, "item", false, true);
      return;
    }

    if (mission.kind === "timed-route") {
      mission.checkpoints.forEach((checkpoint, index) => {
        drawMissionMarker(ctx, checkpoint, time, "timed", index < progress.step, index === progress.step);
      });
      return;
    }

    if (mission.kind === "power-relays") {
      mission.items.forEach((item) => {
        const found = progress.collected.includes(item.id);
        if (!found) drawMissionMarker(ctx, item, time, "item", false, nextTarget.id === item.id);
      });
      const cellsReady = mission.items.every((item) => progress.collected.includes(item.id));
      if (cellsReady) {
        mission.relays.forEach((relay, index) => {
          drawMissionMarker(ctx, relay, time, "relay", index < progress.step, index === progress.step);
        });
      }
      return;
    }

    if (mission.kind === "help") {
      mission.helpers.forEach((helper) => {
        const helped = progress.collected.includes(helper.id);
        if (!helped) drawMissionMarker(ctx, helper, time, "helper", false, nextTarget.id === helper.id);
      });
      return;
    }

    mission.items.forEach((item) => {
      if (!progress.collected.includes(item.id)) drawMissionMarker(ctx, item, time, "item", false, nextTarget.id === item.id);
    });
    if (mission.items.every((item) => progress.collected.includes(item.id)) && progress.step < mission.crossings) {
      drawMissionMarker(
        ctx,
        { ...mission.gate, phase: mission.gate.phase + progress.step * 2.1 },
        time,
        "final-gate",
        false,
        true
      );
    }
  }

  function drawMissionMarker(ctx, target, time, type, complete, active) {
    const pulse = 0.5 + Math.sin(time * 3.2 + target.x * 0.02) * 0.5;
    const safe = (type === "timed" || type === "final-gate") && isTimingWindowOpen(target.phase);
    ctx.save();
    ctx.translate(target.x, target.y);

    if (type === "helper") {
      ctx.fillStyle = "rgba(8, 13, 11, 0.46)";
      ctx.beginPath();
      ctx.ellipse(0, 7, 17, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = complete ? "#a5b99d" : "#cdb77d";
      ctx.beginPath();
      ctx.arc(0, -13, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(-6, -7, 12, 19);
      ctx.strokeStyle = complete ? "#a5b99d" : "#cdb77d";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-2, 10);
      ctx.lineTo(-5, 17);
      ctx.moveTo(2, 10);
      ctx.lineTo(5, 17);
      ctx.stroke();
    } else {
      ctx.fillStyle = type === "coin"
        ? "rgba(243, 207, 105, 0.18)"
        : type === "timed" || type === "final-gate"
        ? (safe ? "rgba(194, 215, 150, 0.2)" : "rgba(159, 111, 89, 0.18)")
        : "rgba(193, 173, 255, 0.16)";
      ctx.beginPath();
      ctx.ellipse(0, 8, type === "item" ? 16 : type === "coin" ? 20 : 27, type === "item" ? 8 : type === "coin" ? 9 : 11, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = complete
        ? "rgba(180, 208, 155, 0.72)"
        : type === "coin"
          ? `rgba(255, 224, 128, ${0.62 + pulse * 0.35})`
          : type === "timed" || type === "final-gate"
          ? (safe ? `rgba(218, 234, 176, ${0.6 + pulse * 0.35})` : "rgba(222, 164, 129, 0.56)")
          : `rgba(202, 186, 255, ${0.54 + pulse * 0.35})`;
      ctx.lineWidth = active ? 2 : 1;
      ctx.beginPath();
      ctx.ellipse(0, 8, type === "item" ? 16 : type === "coin" ? 20 : 27, type === "item" ? 8 : type === "coin" ? 9 : 11, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = complete ? "#b9d1a5" : type === "coin" ? "#f3cf69" : type === "item" ? "#d9c6ff" : safe ? "#d8e6ad" : "#d0a589";
      ctx.beginPath();
      ctx.arc(0, -8, type === "item" ? 5 : type === "coin" ? 6 : 4, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.textAlign = "center";
    ctx.font = "700 9px Segoe UI, sans-serif";
    ctx.fillStyle = complete ? "rgba(209, 224, 192, 0.8)" : "rgba(241, 235, 218, 0.88)";
    ctx.shadowColor = "rgba(8, 13, 11, 0.9)";
    ctx.shadowBlur = 5;
    if (active) {
      ctx.fillStyle = "#f3cf69";
      ctx.fillText("NEXT", 0, -37);
    }
    ctx.fillText(target.label, 0, 31);
    ctx.restore();
  }

  function drawMountainRange(ctx, baseY, height, color, opacity) {
    const peaks = [];
    for (let x = -40; x <= WORLD.width + 80; x += 210) {
      peaks.push({
        x: x + 95,
        y: baseY - random() * height * 0.48,
        right: x + 210
      });
    }

    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, baseY + 120);
    peaks.forEach((peak) => {
      ctx.lineTo(peak.x, peak.y);
      ctx.lineTo(peak.right, baseY + 100);
    });
    ctx.lineTo(WORLD.width, 470);
    ctx.lineTo(0, 470);
    ctx.closePath();
    ctx.fill();

    peaks.forEach((peak) => {
      if (peak.y > 55) return;
      ctx.fillStyle = "rgba(201, 202, 177, 0.17)";
      ctx.beginPath();
      ctx.moveTo(peak.x, peak.y);
      ctx.lineTo(peak.x + 37, peak.y + 57);
      ctx.lineTo(peak.x + 19, peak.y + 49);
      ctx.lineTo(peak.x + 3, peak.y + 69);
      ctx.closePath();
      ctx.fill();
    });
    ctx.restore();
  }

  function drawRiver(ctx) {
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(-20, 330);
    ctx.bezierCurveTo(300, 240, 460, 420, 760, 345);
    ctx.bezierCurveTo(1050, 270, 1140, 165, 1430, 228);
    ctx.bezierCurveTo(1690, 285, 1820, 220, 2020, 140);
    ctx.bezierCurveTo(2160, 85, 2290, 108, 2430, 155);
    ctx.strokeStyle = "rgba(20, 44, 44, 0.7)";
    ctx.lineWidth = 54;
    ctx.stroke();
    ctx.strokeStyle = "rgba(82, 124, 112, 0.48)";
    ctx.lineWidth = 42;
    ctx.stroke();
    ctx.strokeStyle = "rgba(165, 181, 149, 0.16)";
    ctx.lineWidth = 2;
    ctx.setLineDash([22, 38]);
    ctx.stroke();
    ctx.restore();
  }

  function drawGroundTexture(ctx) {
    const palette = ["#58704a", "#60774c", "#405c43", "#6a784d", "#486547"];
    for (let index = 0; index < 1800; index += 1) {
      const x = random() * WORLD.width;
      const y = 360 + random() * (WORLD.height - 360);
      const size = 8 + random() * 34;
      ctx.globalAlpha = 0.07 + random() * 0.11;
      ctx.fillStyle = palette[Math.floor(random() * palette.length)];
      ctx.fillRect(x, y, size, size * (0.25 + random() * 0.55));
    }
    ctx.globalAlpha = 1;

    for (let index = 0; index < 720; index += 1) {
      const x = random() * WORLD.width;
      const y = 365 + random() * (WORLD.height - 370);
      ctx.fillStyle = random() > 0.5
        ? "rgba(194, 191, 131, 0.34)"
        : "rgba(186, 152, 108, 0.3)";
      ctx.fillRect(x, y, 2 + random() * 2, 2 + random() * 2);
    }
  }

  function drawTrail(ctx) {
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    traceRoute(ctx);
    ctx.strokeStyle = "rgba(32, 39, 29, 0.38)";
    ctx.lineWidth = 100;
    ctx.stroke();
    traceRoute(ctx);
    ctx.strokeStyle = "#75694a";
    ctx.lineWidth = 78;
    ctx.stroke();
    traceRoute(ctx);
    ctx.strokeStyle = "rgba(180, 155, 104, 0.38)";
    ctx.lineWidth = 2;
    ctx.setLineDash([3, 17]);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = 0.2;
    ctx.strokeStyle = "#bea978";
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 12]);
    ctx.beginPath();
    ctx.moveTo(160, 1280);
    ctx.bezierCurveTo(410, 1280, 475, 1390, 700, 1370);
    ctx.bezierCurveTo(985, 1345, 1070, 1240, 1340, 1295);
    ctx.stroke();
    ctx.restore();
  }

  function traceRoute(ctx) {
    ctx.beginPath();
    ctx.moveTo(ROUTE[0].x, ROUTE[0].y);
    for (let index = 1; index < ROUTE.length - 1; index += 1) {
      const point = ROUTE[index];
      const next = ROUTE[index + 1];
      const middleX = (point.x + next.x) / 2;
      const middleY = (point.y + next.y) / 2;
      ctx.lineTo(middleX, middleY);
      ctx.quadraticCurveTo(point.x, point.y, middleX, middleY);
    }
    ctx.lineTo(ROUTE[ROUTE.length - 1].x, ROUTE[ROUTE.length - 1].y);
  }

  function drawMeadowMarks(ctx) {
    for (let index = 0; index < 90; index += 1) {
      const x = random() * WORLD.width;
      const y = 400 + random() * (WORLD.height - 430);
      if (distanceToRoute({ x, y }) < 82) continue;
      ctx.fillStyle = index % 3 === 0 ? "rgba(220, 193, 128, 0.48)" : "rgba(191, 207, 151, 0.4)";
      ctx.beginPath();
      ctx.arc(x, y, 2 + random() * 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(35, 57, 36, 0.4)";
      ctx.fillRect(x - 1, y + 3, 2, 7);
    }
  }

  function drawTree(ctx, tree) {
    const { x, y, size, tint } = tree;
    const greens = ["#1e382b", "#294433", "#304a35", "#263b2d"];
    const canopy = greens[tint];
    ctx.save();
    ctx.globalAlpha = 0.42;
    ctx.fillStyle = "#15221b";
    ctx.beginPath();
    ctx.ellipse(x + 8, y + 11, size * 0.9, size * 0.42, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#514a32";
    ctx.fillRect(x - 4, y - 1, 8, 24);
    ctx.fillStyle = "#735c3a";
    ctx.fillRect(x - 1, y + 4, 3, 15);

    ctx.fillStyle = canopy;
    ctx.beginPath();
    ctx.moveTo(x, y - size * 1.7);
    ctx.lineTo(x + size * 0.85, y - size * 0.78);
    ctx.lineTo(x + size * 0.69, y - size * 0.55);
    ctx.lineTo(x + size * 1.02, y - size * 0.12);
    ctx.lineTo(x + size * 0.64, y + size * 0.08);
    ctx.lineTo(x - size * 0.77, y + size * 0.08);
    ctx.lineTo(x - size, y - size * 0.27);
    ctx.lineTo(x - size * 0.64, y - size * 0.55);
    ctx.lineTo(x - size * 0.86, y - size * 0.86);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(130, 151, 99, 0.32)";
    ctx.beginPath();
    ctx.moveTo(x, y - size * 1.48);
    ctx.lineTo(x + size * 0.42, y - size * 0.7);
    ctx.lineTo(x + size * 0.18, y - size * 0.26);
    ctx.lineTo(x - size * 0.16, y - size * 0.56);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(11, 24, 17, 0.36)";
    ctx.fillRect(x - size * 0.7, y - size * 0.14, size * 1.4, 4);
    ctx.restore();
  }

  function drawRock(ctx, rock) {
    ctx.save();
    ctx.fillStyle = "rgba(17, 28, 21, 0.35)";
    ctx.beginPath();
    ctx.ellipse(rock.x + 4, rock.y + 8, rock.size * 0.8, rock.size * 0.33, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#66705a";
    ctx.beginPath();
    ctx.moveTo(rock.x - rock.size, rock.y + 4);
    ctx.lineTo(rock.x - rock.size * 0.68, rock.y - rock.size * 0.55);
    ctx.lineTo(rock.x - rock.size * 0.1, rock.y - rock.size * 0.83);
    ctx.lineTo(rock.x + rock.size * 0.67, rock.y - rock.size * 0.52);
    ctx.lineTo(rock.x + rock.size, rock.y + 4);
    ctx.lineTo(rock.x + rock.size * 0.58, rock.y + rock.size * 0.42);
    ctx.lineTo(rock.x - rock.size * 0.56, rock.y + rock.size * 0.42);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(209, 195, 145, 0.25)";
    ctx.beginPath();
    ctx.moveTo(rock.x - rock.size * 0.55, rock.y - rock.size * 0.48);
    ctx.lineTo(rock.x - rock.size * 0.1, rock.y - rock.size * 0.77);
    ctx.lineTo(rock.x + rock.size * 0.22, rock.y - rock.size * 0.51);
    ctx.lineTo(rock.x - rock.size * 0.02, rock.y - rock.size * 0.2);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(36, 47, 37, 0.48)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(rock.x - rock.size * 0.1, rock.y - rock.size * 0.2);
    ctx.lineTo(rock.x + rock.size * 0.04, rock.y + rock.size * 0.05);
    ctx.lineTo(rock.x - rock.size * 0.12, rock.y + rock.size * 0.25);
    ctx.moveTo(rock.x + rock.size * 0.37, rock.y - rock.size * 0.28);
    ctx.lineTo(rock.x + rock.size * 0.18, rock.y - rock.size * 0.08);
    ctx.stroke();
    ctx.fillStyle = "rgba(124, 145, 91, 0.7)";
    ctx.fillRect(rock.x - rock.size * 0.55, rock.y + rock.size * 0.22, rock.size * 0.3, 3);
    ctx.restore();
  }

  function drawRuin(ctx, ruin) {
    ctx.save();
    ctx.fillStyle = "rgba(14, 24, 18, 0.36)";
    ctx.fillRect(ruin.x + 10, ruin.y + 13, ruin.width, ruin.height);
    ctx.fillStyle = "#626451";
    ctx.fillRect(ruin.x, ruin.y, ruin.width, 16);
    ctx.fillRect(ruin.x, ruin.y, 16, ruin.height);
    ctx.fillRect(ruin.x + ruin.width - 16, ruin.y, 16, ruin.height);
    ctx.fillStyle = "#888269";
    ctx.fillRect(ruin.x + 5, ruin.y + 3, ruin.width - 10, 4);
    ctx.fillRect(ruin.x + 2, ruin.y + 23, 10, 13);
    ctx.fillRect(ruin.x + ruin.width - 12, ruin.y + 39, 10, 12);
    ctx.fillStyle = "rgba(196, 184, 142, 0.28)";
    ctx.fillRect(ruin.x + 21, ruin.y + 18, 32, 3);
    ctx.fillRect(ruin.x + 74, ruin.y + 18, 26, 3);
    ctx.fillRect(ruin.x + 24, ruin.y + 43, 42, 3);
    ctx.fillStyle = "rgba(32, 42, 32, 0.38)";
    ctx.fillRect(ruin.x + 24, ruin.y + 49, ruin.width - 48, 2);
    ctx.fillRect(ruin.x + 21, ruin.y + 58, 2, 8);
    ctx.fillRect(ruin.x + ruin.width - 26, ruin.y + 54, 2, 11);
    ctx.fillStyle = "rgba(135, 147, 92, 0.58)";
    ctx.fillRect(ruin.x + 25, ruin.y + 4, 27, 3);
    ctx.fillRect(ruin.x + ruin.width - 39, ruin.y + 5, 18, 3);
    ctx.fillStyle = "rgba(203, 192, 154, 0.18)";
    ctx.fillRect(ruin.x + 17, ruin.y + 25, 2, 11);
    ctx.fillRect(ruin.x + ruin.width - 19, ruin.y + 29, 2, 13);
    ctx.restore();
  }

  function drawLandmarks(ctx) {
    const stones = [
      [PLAYER_START.x - 44, PLAYER_START.y + 42],
      [FRAGMENTS[0].x + 42, FRAGMENTS[0].y + 53],
      [FRAGMENTS[1].x - 48, FRAGMENTS[1].y + 47],
      [FRAGMENTS[2].x + 44, FRAGMENTS[2].y + 46]
    ];
    stones.forEach(([x, y], index) => {
      ctx.fillStyle = index === 0 ? "rgba(211, 183, 127, 0.55)" : "rgba(207, 196, 153, 0.29)";
      ctx.fillRect(x, y, 18, 3);
      ctx.fillRect(x + 3, y + 4, 12, 2);
    });

    for (let index = 0; index < 14; index += 1) {
      const x = 155 + index * 157;
      const y = 170 + (index % 3) * 32;
      ctx.fillStyle = "rgba(220, 198, 145, 0.3)";
      ctx.fillRect(x, y, 2, 2);
      ctx.fillRect(x - 2, y + 2, 6, 1);
    }

    ctx.save();
    ctx.textAlign = "center";
    ctx.font = "700 18px Segoe UI, sans-serif";
    ctx.fillStyle = "#fff0b2";
    ctx.shadowColor = "rgba(12, 19, 14, 0.9)";
    ctx.shadowBlur = 8;
    ctx.fillText("START", PLAYER_START.x, PLAYER_START.y - 62);
    ctx.restore();
  }

  function drawPortal(ctx, time) {
    const unlocked = true;
    const pulse = 0.5 + Math.sin(time * 2.2) * 0.5;
    ctx.save();
    ctx.translate(PORTAL.x, PORTAL.y);

    drawPortalEnclosure(ctx);
    ctx.fillStyle = "rgba(15, 23, 18, 0.45)";
    ctx.beginPath();
    ctx.ellipse(0, 18, 60, 19, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#726c56";
    ctx.fillRect(-45, -1, 16, 62);
    ctx.fillRect(29, -1, 16, 62);
    ctx.fillRect(-53, -8, 32, 14);
    ctx.fillRect(21, -8, 32, 14);
    ctx.fillStyle = "#a49a77";
    ctx.fillRect(-41, 2, 7, 45);
    ctx.fillRect(35, 2, 7, 45);
    ctx.fillStyle = "#4a4b3b";
    ctx.fillRect(-29, 4, 58, 52);

    ctx.beginPath();
    ctx.ellipse(0, -3, 33, 42, 0, Math.PI, Math.PI * 2);
    ctx.lineWidth = 8;
    ctx.strokeStyle = unlocked
      ? `rgba(186, 217, 171, ${0.5 + pulse * 0.35})`
      : `rgba(196, 161, 98, ${0.2 + pulse * 0.16})`;
    ctx.stroke();

    if (unlocked) {
      const glow = ctx.createRadialGradient(0, 5, 2, 0, 5, 45 + pulse * 7);
      glow.addColorStop(0, `rgba(192, 230, 186, ${0.38 + pulse * 0.18})`);
      glow.addColorStop(0.52, `rgba(98, 173, 139, ${0.24 + pulse * 0.12})`);
      glow.addColorStop(1, "rgba(98, 173, 139, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(-52, -47, 104, 108);
      ctx.fillStyle = `rgba(192, 226, 177, ${0.45 + pulse * 0.32})`;
      ctx.beginPath();
      ctx.ellipse(0, 5, 22 + pulse * 4, 33 + pulse * 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = `rgba(231, 235, 185, ${0.42 + pulse * 0.4})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(0, 5, 27 + pulse * 5, 38 + pulse * 4, 0, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.fillStyle = `rgba(129, 110, 75, ${0.25 + pulse * 0.12})`;
      ctx.fillRect(-24, -23, 48, 47);
      ctx.strokeStyle = "#d1b878";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-7, -7);
      ctx.lineTo(-7, -14);
      ctx.quadraticCurveTo(0, -25, 7, -14);
      ctx.lineTo(7, -7);
      ctx.stroke();
      ctx.fillStyle = "#d1b878";
      ctx.fillRect(-11, -9, 22, 19);
      ctx.fillStyle = "#404438";
      ctx.beginPath();
      ctx.arc(0, -3, 2.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(-1.3, -2, 2.6, 6);
      ctx.fillStyle = `rgba(230, 205, 143, ${0.18 + pulse * 0.12})`;
      ctx.fillRect(-30, 18, 60, 2);
    }

    drawStonePiles(ctx, -54, 57);
    drawStonePiles(ctx, 54, 57);
    ctx.fillStyle = "#fff0b2";
    ctx.textAlign = "center";
    ctx.font = "700 18px Segoe UI, sans-serif";
    ctx.shadowColor = "rgba(12, 19, 14, 0.9)";
    ctx.shadowBlur = 8;
    ctx.fillText("FINISH", 0, -101);
    ctx.restore();
  }

  function drawPortalEnclosure(ctx) {
    ctx.fillStyle = "#4d503f";
    ctx.fillRect(-58, -82, 116, 16);
    ctx.fillRect(42, -82, 16, 164);
    ctx.fillRect(-58, 66, 116, 16);
    ctx.fillStyle = "rgba(15, 24, 18, 0.45)";
    ctx.fillRect(-58, -66, 6, 8);
    ctx.fillRect(48, -66, 10, 8);
    ctx.fillRect(-58, 72, 10, 8);
    ctx.fillRect(48, 72, 10, 8);
    ctx.fillStyle = "rgba(170, 161, 125, 0.45)";
    ctx.fillRect(-53, -78, 35, 3);
    ctx.fillRect(45, -78, 9, 3);
    ctx.fillRect(-53, 70, 27, 3);
    ctx.fillRect(45, 70, 9, 3);
    ctx.fillStyle = "rgba(126, 145, 92, 0.55)";
    ctx.fillRect(-20, -69, 16, 3);
    ctx.fillRect(-50, 78, 18, 3);
    ctx.fillStyle = "rgba(32, 41, 31, 0.48)";
    ctx.fillRect(44, -42, 3, 83);
    ctx.fillRect(51, 15, 2, 34);
  }

  function drawStonePiles(ctx, x, y) {
    ctx.fillStyle = "#585846";
    ctx.fillRect(x - 13, y - 10, 25, 12);
    ctx.fillRect(x - 19, y, 39, 11);
    ctx.fillStyle = "#89836a";
    ctx.fillRect(x - 10, y - 8, 12, 3);
    ctx.fillRect(x - 15, y + 2, 16, 3);
  }

  function drawCoin(ctx, coin, time) {
    const bob = Math.sin(time * 3.2 + coin.x * 0.01) * 3;
    const pulse = 0.5 + Math.sin(time * 4 + coin.y * 0.02) * 0.5;
    ctx.save();
    ctx.translate(coin.x, coin.y + bob);
    ctx.fillStyle = `rgba(255, 215, 91, ${0.1 + pulse * 0.1})`;
    ctx.beginPath();
    ctx.ellipse(0, 3, 21 + pulse * 3, 19 + pulse * 3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#5b4824";
    ctx.beginPath();
    ctx.ellipse(0, 9, 12, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#aa7a27";
    ctx.beginPath();
    ctx.ellipse(0, 0, 10, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f4ce62";
    ctx.beginPath();
    ctx.ellipse(-1, -2, 7, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#fff0a8";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(1, -8);
    ctx.lineTo(-2, -2);
    ctx.lineTo(2, 1);
    ctx.lineTo(-1, 6);
    ctx.stroke();
    ctx.restore();
  }

  function drawFragment(ctx, fragment, time) {
    if (fragment.collected) {
      const progress = Math.min((time - fragment.collectTime) / 0.62, 1);
      if (progress >= 1) return;
      ctx.save();
      ctx.globalAlpha = 1 - progress;
      ctx.translate(fragment.x, fragment.y - 24 - progress * 45);
      ctx.rotate(progress * Math.PI * 1.4);
      ctx.strokeStyle = "rgba(255, 232, 170, 0.75)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 12 + progress * 34, 0, Math.PI * 2);
      ctx.stroke();
      drawFragmentShape(ctx, 1 - progress * 0.5);
      ctx.restore();
      return;
    }

    const bob = Math.sin(time * 2.7 + fragment.id) * 4;
    const glowSize = 34 + Math.sin(time * 3 + fragment.id) * 5;
    ctx.save();
    ctx.translate(fragment.x, fragment.y + bob);

    const halo = ctx.createRadialGradient(0, -10, 1, 0, -10, glowSize);
    halo.addColorStop(0, "rgba(245, 220, 148, 0.34)");
    halo.addColorStop(0.38, "rgba(230, 190, 105, 0.16)");
    halo.addColorStop(1, "rgba(230, 190, 105, 0)");
    ctx.fillStyle = halo;
    ctx.fillRect(-glowSize, -glowSize - 12, glowSize * 2, glowSize * 2);

    ctx.fillStyle = "rgba(19, 27, 20, 0.42)";
    ctx.beginPath();
    ctx.ellipse(0, 7, 15, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#686346";
    ctx.fillRect(-13, 1, 26, 7);
    ctx.fillStyle = "#a49769";
    ctx.fillRect(-10, -2, 20, 4);
    drawFragmentShape(ctx, 1);

    ctx.save();
    ctx.rotate(time * 0.45 + fragment.id);
    ctx.strokeStyle = "rgba(240, 217, 159, 0.44)";
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 7]);
    ctx.beginPath();
    ctx.ellipse(0, -11, 24, 9, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    ctx.restore();
  }

  function drawFragmentShape(ctx, scale) {
    ctx.save();
    ctx.scale(scale, scale);
    ctx.shadowColor = "rgba(255, 215, 132, 0.65)";
    ctx.shadowBlur = 17;
    ctx.fillStyle = "#f4d995";
    ctx.beginPath();
    ctx.moveTo(0, -31);
    ctx.lineTo(12, -12);
    ctx.lineTo(8, 2);
    ctx.lineTo(-2, 7);
    ctx.lineTo(-12, -9);
    ctx.closePath();
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#fff1bd";
    ctx.beginPath();
    ctx.moveTo(0, -27);
    ctx.lineTo(3, -10);
    ctx.lineTo(-1, -5);
    ctx.lineTo(-6, -10);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#c69b58";
    ctx.fillRect(4, -10, 4, 9);
    ctx.restore();
  }

  function drawPlayer(ctx, character, time) {
    const gait = Math.sin(character.step);
    const bob = character.moving ? Math.abs(gait) * 2.5 : Math.sin(time * 2.4) * 0.7;
    const stride = character.moving ? gait * 3.6 : 0;
    const x = character.x;
    const y = character.y + bob;
    const lookingSideways = character.facing === "left" || character.facing === "right";
    const facingLeft = character.facing === "left";
    ctx.save();
    ctx.translate(x, y);

    ctx.fillStyle = "rgba(12, 20, 15, 0.48)";
    ctx.beginPath();
    ctx.ellipse(0, 8, 15, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#2c3025";
    ctx.fillRect(-8 + stride, 1, 6, 8);
    ctx.fillRect(3 - stride, 1, 6, 8);
    ctx.fillStyle = "#9c7951";
    ctx.fillRect(-9 + stride, 7, 8, 4);
    ctx.fillRect(2 - stride, 7, 8, 4);

    ctx.fillStyle = "#75563d";
    ctx.fillRect(-13, -14, 6, 15);
    ctx.fillStyle = "#9c7951";
    ctx.fillRect(-13, -12, 6, 3);
    const armSwing = character.moving ? Math.sin(character.step + Math.PI) * 2.5 : 0;
    ctx.fillStyle = "#3e5845";
    ctx.fillRect(-13, -10 + armSwing, 4, 9);
    ctx.fillRect(9, -10 - armSwing, 4, 9);
    ctx.fillStyle = "#d5aa80";
    ctx.fillRect(-13, -3 + armSwing, 4, 3);
    ctx.fillRect(9, -3 - armSwing, 4, 3);
    ctx.fillStyle = "#75563d";
    ctx.fillRect(-10, -15, 20, 19);
    ctx.fillStyle = "#a8814b";
    ctx.fillRect(facingLeft ? 6 : -11, -13, 7, 15);
    ctx.fillStyle = "#3e5845";
    ctx.beginPath();
    ctx.moveTo(-10, -13);
    ctx.lineTo(10, -13);
    ctx.lineTo(8, 3);
    ctx.lineTo(2, 0);
    ctx.lineTo(0, 6);
    ctx.lineTo(-4, 0);
    ctx.lineTo(-9, 3);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(190, 166, 112, 0.55)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.lineTo(-4, 0);
    ctx.stroke();
    ctx.fillStyle = "#c8a05f";
    ctx.fillRect(-3, -2, 6, 4);
    ctx.fillStyle = "#e7d29a";
    ctx.fillRect(-1, -1, 2, 2);

    ctx.fillStyle = "#c9a36a";
    ctx.fillRect(-9, -11, 18, 3);
    ctx.fillStyle = "#dbbf7c";
    ctx.fillRect(-2, -11, 4, 3);

    ctx.fillStyle = "#d5aa80";
    ctx.fillRect(-8, -27, 16, 15);
    ctx.fillStyle = "rgba(255, 223, 177, 0.45)";
    ctx.fillRect(-7, -25, 4, 4);
    ctx.fillStyle = "#473b2c";
    ctx.fillRect(-8, -29, 16, 6);
    ctx.fillRect(-10, -26, 4, 9);
    ctx.fillRect(6, -26, 4, 9);
    ctx.fillStyle = "#34483b";
    ctx.beginPath();
    ctx.moveTo(-12, -24);
    ctx.lineTo(-8, -34);
    ctx.lineTo(0, -39);
    ctx.lineTo(8, -34);
    ctx.lineTo(12, -24);
    ctx.lineTo(7, -27);
    ctx.lineTo(0, -30);
    ctx.lineTo(-7, -27);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#b89a65";
    ctx.fillRect(-8, -29, 16, 2);

    if (!lookingSideways || !facingLeft) {
      ctx.fillStyle = "#222a23";
      ctx.fillRect(2, -21, 2, 2);
    }
    if (!lookingSideways || facingLeft) {
      ctx.fillStyle = "#222a23";
      ctx.fillRect(-4, -21, 2, 2);
    }

    ctx.fillStyle = "#d7ba78";
    if (character.facing === "up") {
      ctx.fillRect(-3, -25, 6, 3);
    } else if (character.facing === "left") {
      ctx.fillRect(-11, -22, 4, 3);
    } else if (character.facing === "right") {
      ctx.fillRect(7, -22, 4, 3);
    } else {
      ctx.fillRect(-3, -15, 6, 2);
    }

    ctx.fillStyle = "#e7d29a";
    ctx.fillRect(-11, -10, 3, 5);
    ctx.restore();
  }

  function drawParticles(ctx) {
    particles.forEach((particle) => {
      const opacity = 1 - particle.age / particle.life;
      ctx.globalAlpha = opacity;
      ctx.fillStyle = "#f5dfa4";
      ctx.fillRect(particle.x, particle.y, particle.size, particle.size);
    });
    ctx.globalAlpha = 1;
  }

  function drawMinimap() {
    if (!minimapContext) return;
    const ctx = minimapContext;
    const map = activeWorld === "portfolio" ? PORTFOLIO_MAP : WORLD;
    const scaleX = minimap.width / map.width;
    const scaleY = minimap.height / map.height;
    ctx.clearRect(0, 0, minimap.width, minimap.height);
    ctx.fillStyle = activeWorld === "portfolio" ? "#294437" : "#24382c";
    ctx.fillRect(0, 0, minimap.width, minimap.height);
    ctx.strokeStyle = "rgba(211, 183, 127, 0.65)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    if (activeWorld === "portfolio") {
      PORTFOLIO_PATHS.forEach((path) => {
        path.forEach((point, index) => {
          const x = point.x * scaleX;
          const y = point.y * scaleY;
          if (index === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
      });
      ctx.stroke();
      PORTFOLIO_DESTINATIONS.forEach((destination) => {
        const discovered = discoveredDestinations.has(destination.id);
        const unlocked = isLevelUnlocked(destination.id);
        ctx.fillStyle = discovered ? "#ead7a4" : unlocked ? "#c1adff" : "#77768a";
        ctx.beginPath();
        ctx.arc(destination.x * scaleX, destination.y * scaleY, discovered ? 3.2 : 2.5, 0, Math.PI * 2);
        ctx.fill();
      });
      coins.forEach((coin) => {
        if (coin.collected) return;
        ctx.fillStyle = "#f3cf69";
        ctx.beginPath();
        ctx.arc(coin.x * scaleX, coin.y * scaleY, 2.1, 0, Math.PI * 2);
        ctx.fill();
      });
      const activeDestination = PORTFOLIO_DESTINATIONS.find(({ id }) => !levelProgressState[id].completed);
      if (activeDestination) {
        let target = getCurrentMissionTarget(activeDestination.id);
        if (target.type === "destination" && !hasRequiredCoins(activeDestination.id)) {
          target = getNearestUncollected(
            coins.filter((coin) => coin.levelId === activeDestination.id),
            { collected: coins.filter((coin) => coin.collected).map((coin) => coin.id) }
          );
        }
        if (target) drawMinimapObjective(ctx, target, scaleX, scaleY);
      }
      ctx.fillStyle = "#c5e1b5";
      ctx.beginPath();
      ctx.arc(RETURN_GATE.x * scaleX, RETURN_GATE.y * scaleY, 3.2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ROUTE.forEach((point, index) => {
        const x = point.x * scaleX;
        const y = point.y * scaleY;
        if (index === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      coins.forEach((coin) => {
        if (coin.collected) return;
        ctx.fillStyle = "#f3cf69";
        ctx.beginPath();
        ctx.arc(coin.x * scaleX, coin.y * scaleY, 2.8, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.fillStyle = "#c5e1b5";
      ctx.beginPath();
      ctx.arc(PLAYER_START.x * scaleX, PLAYER_START.y * scaleY, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#c5e1b5";
      ctx.fillRect(PORTAL.x * scaleX - 2, PORTAL.y * scaleY - 2, 5, 5);
      const nextCoin = coins.find((coin) => !coin.collected);
      drawMinimapObjective(
        ctx,
        nextCoin || PORTAL,
        scaleX,
        scaleY,
        !nextCoin
      );
    }

    ctx.fillStyle = "#f4eee0";
    ctx.beginPath();
    ctx.arc(player.x * scaleX, player.y * scaleY, 3, 0, Math.PI * 2);
    ctx.fill();

    if (viewWidth && viewHeight) {
      ctx.strokeStyle = "rgba(239, 230, 203, 0.28)";
      ctx.lineWidth = 1;
      ctx.strokeRect(
        camera.x * scaleX,
        camera.y * scaleY,
        Math.min((viewWidth / getWorldZoom()) * scaleX, minimap.width - camera.x * scaleX),
        Math.min((viewHeight / getWorldZoom()) * scaleY, minimap.height - camera.y * scaleY)
      );
    }
  }

  function drawMinimapObjective(ctx, target, scaleX, scaleY, portal = false) {
    const x = target.x * scaleX;
    const y = target.y * scaleY;
    ctx.save();
    ctx.strokeStyle = portal ? "#c5e1b5" : "#fff0a8";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(x, y, 5.2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = portal ? "#c5e1b5" : "#f3cf69";
    ctx.beginPath();
    ctx.moveTo(x, y - 3.2);
    ctx.lineTo(x + 3.2, y);
    ctx.lineTo(x, y + 3.2);
    ctx.lineTo(x - 3.2, y);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
})();
