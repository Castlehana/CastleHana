/* ────────────────────────────────────────────────────────────
   Project content. Edit here — index.html renders from this.

   PROJECTS  → cards in the "Projects" grid
   GAMES     → thumbnails in the scrolling gallery

   art / cover : CSS class defined in index.html (.art-* / .g1–.g6)
                 — used only while `images` is empty
   dir         : image folder for this project
   link        : optional {label, url} shown as a button in the popup
   video       : optional clip inside `dir`. Takes over the card cover and the
                 popup hero (autoplay, muted, looped). `poster` is its still frame.
   images      : file names inside `dir`. First one becomes the card cover,
                 the rest show as thumbnails in the popup. Leave [] to keep
                 the generated CSS art.
   summary     : short text on the card
   detail      : full text shown in the popup
   ──────────────────────────────────────────────────────────── */

const PROJECTS = [
  {
    art: 'art-gs',
    dir: 'img/projects/gs-editor/',
    media: [
      { video: 'factory-flythrough.mp4', poster: 'factory-flythrough-poster.jpg' },
      { video: 'object-separation.mp4', poster: 'object-separation-poster.jpg' },
      { video: 'marker-dashboard.mp4', poster: 'marker-dashboard-poster.jpg' },
      { video: 'physics-collision.mp4', poster: 'physics-collision-poster.jpg' },
      { video: 'walk-mode.mp4', poster: 'walk-mode-poster.jpg' },
      { video: 'camera-path.mp4', poster: 'camera-path-poster.jpg' },
      { video: 'gs-editor.mp4', poster: 'gs-editor-poster.jpg' },
      { video: 'gs-editor-3.mp4', poster: 'gs-editor-3-poster.jpg' },
      { video: 'point-selection.mp4', poster: 'point-selection-poster.jpg' },
      { video: 'gs-editor-2.mp4', poster: 'gs-editor-2-poster.jpg' },
      { img: 'diagram-1-object-separation.jpg', fit: true },
      { img: 'diagram-2-equipment-link.jpg', fit: true },
      { img: 'diagram-3-simulation.jpg', fit: true },
      { img: '1-cad-in-3dgs.jpg' },
    ],
    links: [
      { label: 'Live demo', url: 'https://sfacstudio-viewer.vercel.app/' },
      { label: 'GitHub', url: 'https://github.com/sfacspace/sfacstudio-viewer' },
      { label: 'News', url: 'https://www.venturesquare.net/1129344/' },
    ],
    title: '3DGS-Based Web Digital Twin Platform',
    role: 'R&D Researcher, Computer Vision · SFACSPACE · 2026',
    summary: 'Contributed to an open-source web platform that places CAD and mesh models in 3D Gaussian Splatting spaces, with 3D/4DGS editing, live equipment status, and simulation.',
    detail:
      'This web platform places meshes and CAD models inside a 3D Gaussian Splatting (3DGS) ' +
      'space and shows equipment status in the same view. I joined as a contributor to the ' +
      'open-source project on GitHub and worked on 3D/4DGS editing, equipment data linked to ' +
      'objects, and status updates over WebSocket. Editing, monitoring, collision, walking, and ' +
      'camera playback all run in one web environment.\n\n' +
      'Data: CAD files (STEP, IGES), large 3DGS PLY files, and per-frame 4DGS data can be ' +
      'placed and edited in the same scene. CAD is converted to meshes with OpenCascade WASM, ' +
      '3DGS is reordered in Morton order, and 4DGS plays by switching frames. Resources are ' +
      'managed per load session, so splats, assets, and workers that are no longer needed are ' +
      'released when a file is replaced.\n\n' +
      'Object separation: To reuse part of a scanned space as its own object, I implemented ' +
      'splat selection, deletion, and separation. 2D regions are selected from splat centers ' +
      'projected on the screen, and 3D boxes are handled in object-local coordinates. Deletions ' +
      'are recorded for undo, and a selected area can be exported as PLY and placed again as a ' +
      'new object.\n\n' +
      'Equipment link: Markers attached to objects connect equipment information with a saved ' +
      'camera viewpoint. The server updates the temperature, vibration, and other values of ' +
      'simulated equipment every second and judges their state against thresholds. The 3D ' +
      'markers and the dashboard change together over WebSocket, and selecting a marker moves ' +
      'the camera to that equipment.\n\n' +
      'Simulation: 3DGS has no surface for collision checks, so a separate mesh and bounding ' +
      'boxes (AABB) are aligned with the space. The hidden mesh handles physics collisions, and ' +
      'the AABBs stop a walking character at obstacles. Camera keyframes are joined with Bezier ' +
      'curves to play an animation along a chosen path.',
    tags: ['Gaussian Splatting', 'Digital Twin', 'CAD Integration', 'Scene Editing', 'WebSocket'],
  },
  {
    art: 'art-lidar',
    dir: 'img/projects/lidar-fusion/',
    media: [
      { video: 'fusion-3dgs.mp4', poster: 'fusion-3dgs-poster.jpg' },
      { video: 'cubemap-split.mp4', poster: 'cubemap-split-poster.jpg', fit: true },
      { video: 'checkerboard-check.mp4', poster: 'checkerboard-check-poster.jpg', fit: true },
      { video: 'time-sync.mp4', poster: 'time-sync-poster.jpg', fit: true },
      { video: 'rigcam-tools.mp4', poster: 'rigcam-tools-poster.jpg' },
      { img: 'diagram-1-pipeline.jpg', fit: true },
      { img: 'diagram-2-why-lidar.jpg', fit: true },
      { img: 'diagram-3-cubemap.jpg', fit: true },
      { img: 'diagram-4-calibration.jpg', fit: true },
      { img: 'diagram-5-time-sync.jpg', fit: true },
      { img: '1-slam-trajectory.jpg' },
      { img: '7-extrinsic-overlay.jpg' },
    ],
    title: '360° Camera and LiDAR Data Fusion Pipeline',
    role: 'R&D Researcher, Computer Vision · SFACSPACE · 2026',
    summary: 'Developed a pipeline that turns separately recorded 360° video, LiDAR, and IMU data into SLAM input through cubemap conversion, calibration, and time synchronization.',
    detail:
      'This pipeline turns 360° video, LiDAR, and IMU data that were recorded separately into ' +
      'SLAM input. Image-based reconstruction struggles where texture is weak, such as white ' +
      'walls and floors. LiDAR measures depth directly, so it can supply the position and shape ' +
      'of surfaces that images alone cannot recover. To use both, I built the preprocessing ' +
      'that aligns their time base and coordinate systems.\n\n' +
      'Step 1, cubemap conversion: Equirectangular 360° video is converted into cubemap images ' +
      'that follow the pinhole camera model. Up to six faces are extracted, and the direction ' +
      'and intrinsics of each face are saved as metadata and COLMAP camera files. The original ' +
      'frame number is recorded as well, so the capture time of each image can be computed ' +
      'later.\n\n' +
      'Step 2, calibration: A checkerboard verifies the theoretical pinhole values through ' +
      'intrinsic deviation, reprojection error (0.99 px), and distortion coefficients. For the ' +
      'extrinsics, matched points give an initial LiDAR-to-camera transform, which NID ' +
      'registration then refines. Both results go into the SLAM settings.\n\n' +
      'Step 3, time synchronization: A PC clock filmed in the video is tied to a reference ' +
      'frame, and the capture time of each image is computed from its frame number and FPS. ' +
      'Each LiDAR scan is matched with the nearest image in time. The original LiDAR and IMU ' +
      'messages are kept, and the images are added to form one ROS bag for SLAM systems such as ' +
      'FAST-LIVO2 and Gaussian-LIC.\n\n' +
      'The checkerboard and time-sync clips are demos on synthetic data.',
    tags: ['Sensor Fusion', 'Calibration', 'Time Sync', 'SLAM', '3D Reconstruction'],
  },
  {
    art: 'art-tcn',
    dir: 'img/projects/tcn-sports/',
    video: 'swing-recognition.mp4',
    poster: 'swing-recognition-poster.jpg',
    link: { label: 'Demo video', url: 'https://youtu.be/-o-8sM5wLj8' },
    title: 'Real-Time Immersive Sports Game Based on TCN',
    role: 'Team Leader / AI Developer · Senior Capstone Project · 2025',
    summary: 'A badminton simulator that reads your swing from a single webcam. Led the AI pipeline end to end - labeling, training, real-time inference.',
    detail:
      'The goal: swing a real racket and have the game recognise the stroke in real time, from ' +
      'one webcam and no GPU. We tried an IMU sensor on the racket first and abandoned it to ' +
      'noise and latency. As team leader of a five-person team I designed the architecture and ' +
      'built the recognition pipeline end to end.\n\n' +
      'From MediaPipe pose landmarks I kept the six joints that carry a swing and turned them ' +
      'into a 16-dimensional feature - positions, velocities, accelerations, angles - normalised ' +
      'against the torso so body size and distance stop mattering, then segmented the stream ' +
      'into fixed clips centred on the wrist-speed peak. A Temporal Convolutional Network of ' +
      'dilated convolutions classifies each clip into five strokes plus idle.\n\n' +
      'I also built the labelling tool and a 2,000-swing dataset from 40 videos, split at the ' +
      'video level so no clip from a recording could appear in both training and testing - ' +
      '0.980 macro F1 on held-out recordings, meaning it was near-perfect on people and sessions ' +
      'it had never seen. I exported the model to ONNX to run inside Unity on CPU and stream ' +
      'over UDP. It was the project\'s core AI output and won the Grand Prize at the 2025 Winter ' +
      'Capstone Design Competition.',
    tags: ['Pose Estimation', 'Action Recognition', 'Time-Series', 'Real-Time Inference', 'Dataset Design'],
  },
];

const PUBLICATIONS = [
  {
    dir: 'img/projects/speaking-of-presence/',
    media: [
      { img: '1-cover.jpg' },
      { img: '2-system-overview.jpg', fit: true },
      { img: '3-worked-example.jpg', fit: true },
      { img: '4-viewer.jpg', fit: true },
      { img: '5-setup.jpg', fit: true },
      { img: '6-group-comparison.jpg', fit: true },
      { img: 'diagram-1-before-after.jpg', fit: true },
      { img: 'diagram-2-pipeline.jpg', fit: true },
      { img: 'diagram-3-game-order.jpg', fit: true },
      { img: 'diagram-4-agreement.jpg', fit: true },
      { img: 'diagram-5-item-coverage.jpg', fit: true },
      { img: 'diagram-6-single-llm.jpg', fit: true },
      { img: 'diagram-7-think-aloud.jpg', fit: true },
    ],
    venue: 'CHI 2027',
    fullTitle: 'Speaking of Presence: Evidence-Gated LLM Analysis of Think-Aloud Reflects Within-Person Presence Differences Across VR Games',
    authors: 'Jae Hoon Kim, Hanseob Kim, <b>Seongwon Ahn</b>, Seonseung Lee, Eunjung Cho, Gerard Jounghyun Kim',
    where: 'ACM CHI Conference on Human Factors in Computing Systems · Paper (Accepted)',
    title: 'Speaking of Presence',
    role: 'ACM CHI 2027 · Paper (Accepted)',
    detail:
      'A presence questionnaire (IPQ) filled in after play does not show which moments shaped ' +
      'the score. We collected think-aloud speech during VR play and used LLMs to find evidence ' +
      'and derive a score for each IPQ item. Scores can be viewed together with the speech and ' +
      'gameplay video, which helps interpret the questionnaire results.\n\n' +
      'Traceable scoring: A local classifier and keywords first sort utterances into IPQ ' +
      'categories without scoring them. The next stages draft evidence for each item, add what ' +
      'is missing, and flag doubtful evidence instead of deleting it. Items are then rated from ' +
      '0 to 6, and only items with evidence count toward the session score. Every step is ' +
      'logged, so a score can be traced back to the words behind it.\n\n' +
      'Differences between games: Participants played Half-Life: Alyx, Subside, and The Lab. ' +
      'Speech-based and questionnaire scores agreed on which of two games felt more present in ' +
      '76% of pairs (35 of 46), and on the highest-rated game for 71% of participants (10 of ' +
      '14).\n\n' +
      'Agreement and limits: Absolute agreement was low (CCC = .34). Speech-based totals were ' +
      '0.23 points lower on average, with 95% limits of agreement from -1.61 to +1.15, so the ' +
      'method complements the questionnaire and does not replace it. A session had evidence for ' +
      '68% of the 14 items on average. INV1 and INV3, which ask about attention to the real ' +
      'world, had none in at least 90% of sessions and were left unscored.\n\n' +
      'Comparison with a single LLM: Single LLMs came closer to the questionnaire scores (CCC ' +
      '.55-.61 against .386 on the validation sessions), but they scored all 672 item slots, ' +
      'even those without evidence. Our pipeline scored the 458 slots that had evidence. When ' +
      'the same sessions were scored twice, 77% of its evidence appeared both times, against ' +
      '34-61% for single LLMs.\n\n' +
      'Effect of thinking aloud: The think-aloud group (16) reported IPQ totals 0.44 points ' +
      'higher than the silent group (16), but none of the seven measures differed significantly ' +
      'after correction. The groups were small, so this does not show that thinking aloud has ' +
      'no effect.\n\n' +
      'My part was running the single-LLM comparison, making figures that explain the system ' +
      'and the results, and helping revise the paper in response to reviews.',
    tags: ['Virtual Reality', 'Presence', 'Think-Aloud', 'LLM Analysis', 'User Study'],
  },
];

const GAMES = [
  {
    cover: 'g1',
    dir: 'img/games/attis/',
    thumb: '1-title.jpg',                     // 갤러리 커버
    media: [                                  // 첫 항목: 썸네일 사진을 누르면 트레일러 재생
      { video: 'attis-trailer.mp4', poster: '1-title.jpg' },
      { img: '3-stage.jpg' }, { img: '4-world-tree.jpg' },
      { img: '5-purify.jpg' }, { img: '6-tree-lit.jpg' }, { img: '7-cave.jpg' },
    ],
    title: 'ATTIS',
    meta: 'Unity · Team Leader / PM · Game Design',
    year: '2024-2026',
    badge: '2024-26',
    link: { label: 'Play on itch.io', url: 'https://potatoteam.itch.io/attis' },
    detail:
      'A defence game where you never attack and never control the character you protect. ' +
      'Aetheris moves toward your light; you guide him, spark him to react, and shield him while ' +
      'he revives the dying. Save ten to clear a stage - and if he falls, a creature you already ' +
      'saved is sacrificed to bring him back.\n\n' +
      'I was team leader and lead designer of a seven-person team, responsible for the story, the ' +
      'emotional direction, and the system balance. I made the assistive cursor control the core ' +
      'verb - harder to build than direct control, but it is what makes the player a guardian ' +
      'rather than a pilot - directed the camera as a mood tool storyboarded in Figma, and drove ' +
      'the character\'s art direction with the artists. When two members left early, I rebuilt ' +
      'the team on fixed deadlines, weekly reviews, and one-on-ones.',
  },
  {
    cover: 'g2',
    dir: 'img/games/ddang/',
    thumb: '1-title.jpg',
    media: [
      { video: 'detector.mp4', poster: '1-title.jpg' },
      { img: '3-farmer-view.jpg' }, { img: '4-item-ui.jpg' }, { img: '5-victory.jpg' },
    ],
    title: 'DDANG! DDANG! DDANG!',
    meta: 'Unreal Engine · Team Leader / PM · Game Design · Systems',
    year: '2025',
    detail:
      'Whack-a-mole where the mole plays too. Two players share one keyboard and a split screen ' +
      '- farmer versus mole - and neither can see the other\'s half, so the information gap is ' +
      'the whole game.\n\n' +
      'As team leader I owned the game design, the system design, and the UI. I built the ' +
      'split-screen local multiplayer on Unreal so the asymmetry comes from the camera rather ' +
      'than from rules, and designed every item against two axes - disrupt the opponent, or ' +
      'adjust risk - balancing them by cooldown rather than power to hold a steady tempo while ' +
      'still allowing sudden reversals. The whole design targets local play: short, loud rounds ' +
      'where you read the person beside you.',
  },
  {
    cover: 'g3',
    dir: 'img/games/grow-my-farm/',
    title: 'Grow My Farm',
    meta: 'Web · Game Design · PM · UI',
    year: '2025',
    link: { label: 'Play', url: 'https://farminglog.farmsystem.kr/game' },
    detail:
      'A slow, decorative farming sim built into a software club\'s website - plant once a day, ' +
      'harvest, and make a quarter-view plot your own. Paced to reward a two-minute visit, not a ' +
      'session.\n\n' +
      'I joined after the project had broken - its planner was new to specs and the PM had left ' +
      '- and took it over as lead designer, PM, and UI designer. Before any feature I rebuilt the ' +
      'scaffolding: a Notion workspace, written dev conventions, separate art and dev specs, ' +
      'Figma UI flows, weekly sprints. I produced the UI assets myself, and when the game ' +
      'shipped with no tutorial and nobody played, I designed a visual detail page that showed ' +
      'the whole loop in one scroll - lifting play among members from 12% to 65%.',
  },
  {
    cover: 'g4',
    dir: 'img/games/cats-meow/',
    thumb: '1-thumb.jpg',                      // 갤러리 커버
    media: [                                   // 첫 항목: 썸네일 사진을 누르면 주방 영상 재생
      { video: '1-kitchen.mp4', poster: '1-thumb.jpg' },
      { img:   'kitchen-cabinet.jpg' },
      { video: '2-office.mp4',  poster: '2-office-poster.jpg' },
      { img:   'office-desk.jpg' },
      { img:   'office-human.jpg' },
    ],
    link: { label: 'Play', url: 'https://castlehana.itch.io/catsmeow' },
    title: "Cat's Meow",
    meta: 'Unity · Team Leader / PM · Game Design · Art · Dev',
    year: '2024',
    detail:
      'You are the cat, stealing a treat across the house while the human cleans up after your ' +
      'mess. Knock something over, slip through the gap it creates, and reach the box before the ' +
      'timer runs out. The cat is the strategist; the human is the obstacle.\n\n' +
      'As team leader I was my three-person team\'s only designer, artist, and third developer ' +
      'alongside two programmers - I designed the game, drew its art, and wrote gameplay code. I ' +
      'made the mess mechanic the strategic core: knocking things over is instinctive, but doing ' +
      'it too often teaches the human your pattern, turning a joke into a risk budget. I designed ' +
      'three stages that escalate through material, from quiet cushions to breakable dishes to a ' +
      'room with nowhere to hide. It placed first in both peer and professor evaluation.',
  },
  {
    cover: 'g5',
    dir: 'img/games/voidlight/',
    clips: [                                 // 기존 이미지 뒤에 붙는 영상 시각자료
      { video: '1-bedroom.mp4',     poster: '1-bedroom-poster.jpg' },
      { video: '2-exploration.mp4', poster: '2-exploration-poster.jpg' },
      { video: '3-firefighter.mp4', poster: '3-firefighter-poster.jpg' },
    ],
    title: 'Voidlight',
    meta: 'Unity · Scenario & Game Design · 48h Jam',
    year: '2024',
    detail:
      'A man wakes in the dark without his name. Voidlight is an interactive story about ' +
      'recovering three fragments of an identity across the rooms of a life - built in 48 hours ' +
      'for a game jam.\n\n' +
      'I was the scenario and game designer, owning the story and structure. My goal was to make ' +
      'the player feel a memory rather than read one: nothing is exposition - each fragment is ' +
      'recovered by handling objects, and lighting, colour, and sound brighten with what is ' +
      'remembered, so progress reads without a single UI element. I scripted the emotional beats ' +
      'and cutscene timing, documented the flow so developers could build it inside a jam, and ' +
      'mediated between developers and artists to keep the emotional intent intact. Drawn from ' +
      'the real death of a firefighter on duty, it was praised as short but lasting.',
  },
  {
    cover: 'g6',
    dir: 'img/games/flux/',
    thumb: '1-title.jpg',
    media: [
      { video: 'flux-play.mp4', poster: '1-title.jpg' },
      { img: '2-stage.jpg' }, { img: '3-boss.jpg' },
      { img: '4-tutorial.jpg' }, { img: '5-system-flow.jpg' },
    ],
    title: 'FluX',
    meta: 'Unity · Team Leader / PM · Game Design · Art',
    year: '2024',
    link: { label: 'Play', url: 'https://mandlemandle.com/project/flux/game' },
    detail:
      'An arcade game that changes how you control it every ten seconds - runner, then mouse, ' +
      'then shooter - so it never settles into muscle memory. Fuel doubles as health, and ' +
      'bullets caught while dodging are what you fire at the boss.\n\n' +
      'My first competition and first team project. As team leader I owned the game design and, ' +
      'with no artist on the team, produced all of its art myself - UI and UX in Figma, ' +
      'characters and backgrounds in Illustrator, on a minimal geometric system. It was where I ' +
      'learned what a spec is for: my first one left developers guessing, so I redrew the systems ' +
      'as algorithm flowcharts and broke every feature down to something readable straight into ' +
      'code. FluX placed 1st in the judging round and 3rd in user score.',
  },
];