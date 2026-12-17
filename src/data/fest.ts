// All content below is PLACEHOLDER copy for the ECENTRA 2K27 demo.
// Replace with official details when they are confirmed. No real dates are used anywhere.

export type World = "TECH" | "PLAY" | "LEARN";

export type FestEvent = {
  id: string;
  name: string;
  blurb: string;
  detail: string;
  category: string;
  format: string;
};

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/explore", label: "Explore" },
  { to: "/technical", label: "Technical" },
  { to: "/playground", label: "Playground" },
  { to: "/workshops", label: "Workshops" },
  { to: "/schedule", label: "Schedule" },
  { to: "/sponsors", label: "Sponsors" },
  { to: "/about", label: "About" },
] as const;

export const TECH_CATEGORIES = ["Coding", "Hardware", "Robotics", "AI", "Design", "Research"] as const;

export const TECH_EVENTS: FestEvent[] = [
  {
    id: "null-pointer",
    name: "Null Pointer",
    blurb: "An overnight build sprint. One prompt, one team, one working thing by sunrise.",
    detail:
      "Teams receive a problem statement at kickoff and ship a working prototype before the final demo round. Mentors rotate through the floor all night.",
    category: "Coding",
    format: "Team · Overnight",
  },
  {
    id: "circuit-breaker",
    name: "Circuit Breaker",
    blurb: "Find the fault before the fuse does. A live circuit debugging duel on the bench.",
    detail:
      "Pairs are handed a deliberately broken board, a multimeter and a ticking clock. Fastest clean fix advances.",
    category: "Hardware",
    format: "Pairs · Knockout",
  },
  {
    id: "line-follow",
    name: "Line / Follow",
    blurb: "Autonomous bots, one unforgiving track, zero remote controls allowed.",
    detail:
      "Build a line-following robot that survives sharp turns, broken lines and a surprise final segment revealed on the day.",
    category: "Robotics",
    format: "Team · Time trial",
  },
  {
    id: "prompt-wars",
    name: "Prompt Wars",
    blurb: "Out-think the model. Craft prompts that solve puzzles nobody has seen before.",
    detail:
      "Three rounds of escalating challenges, judged on accuracy, creativity and how few tokens you needed to get there.",
    category: "AI",
    format: "Solo · 3 rounds",
  },
  {
    id: "pixel-perfect",
    name: "Pixel Perfect",
    blurb: "A brief lands at the start. A complete interface leaves at the end.",
    detail:
      "A timed interface design challenge judged by practising designers on clarity, craft and originality.",
    category: "Design",
    format: "Solo · Timed",
  },
  {
    id: "code-relay",
    name: "Code Relay",
    blurb: "Four coders, one keyboard, no talking. Pass the baton without breaking the build.",
    detail:
      "Each teammate gets a fixed window at the keyboard before handing over. Only the code can communicate.",
    category: "Coding",
    format: "Team of 4 · Relay",
  },
  {
    id: "signal-noise",
    name: "Signal & Noise",
    blurb: "A fast, loud quiz on communication systems, waves and everything in between.",
    detail:
      "Buzzer rounds, oscilloscope riddles and a final where you decode a hidden transmission.",
    category: "Hardware",
    format: "Pairs · Quiz",
  },
  {
    id: "paper-trail",
    name: "Paper Trail",
    blurb: "Present the idea you cannot stop thinking about to people who will question it.",
    detail:
      "A technical paper presentation with short talks, sharp questions and written feedback from the panel.",
    category: "Research",
    format: "Solo or duo · Talk",
  },
];

export type Collection = {
  id: "playground" | "afterhours" | "fun-edition";
  title: string;
  issue: string;
  strap: string;
  intro: string;
  events: FestEvent[];
};

export const COLLECTIONS: Collection[] = [
  {
    id: "playground",
    title: "ECENTRA PLAYGROUND",
    issue: "Issue 01",
    strap: "Recess, but louder.",
    intro:
      "A daytime collection of games built for people who never really left the schoolyard. Bring a team, bring a grudge.",
    events: [
      {
        id: "arcade-royale",
        name: "Arcade Royale",
        blurb: "Retro cabinets, bracket play, bragging rights that last a year.",
        detail: "A knockout tournament across classic arcade titles. Every round switches the game.",
        category: "Playground",
        format: "Solo · Bracket",
      },
      {
        id: "treasure-glitch",
        name: "Treasure Glitch",
        blurb: "A campus-wide hunt where every clue is slightly broken on purpose.",
        detail: "Decode corrupted clues hidden around campus and race to the final location.",
        category: "Playground",
        format: "Team · Hunt",
      },
      {
        id: "tug-of-wires",
        name: "Tug of Wires",
        blurb: "The classic rope battle, reimagined by people who own soldering irons.",
        detail: "Department versus department. Loud, muddy and entirely unserious.",
        category: "Playground",
        format: "Team · Open ground",
      },
      {
        id: "meme-olympics",
        name: "Meme Olympics",
        blurb: "Caption, remix, perform. Judged by the crowd, live, without mercy.",
        detail: "Three rounds of live meme-making with audience voting.",
        category: "Playground",
        format: "Duo · Stage",
      },
    ],
  },
  {
    id: "afterhours",
    title: "ECENTRA AFTERHOURS",
    issue: "Issue 02",
    strap: "The lights go off. The fest doesn't.",
    intro:
      "When the labs lock up, the basement opens. A late programme of sound, light and things that only make sense in the dark.",
    events: [
      {
        id: "low-frequency",
        name: "Low Frequency",
        blurb: "A bass-heavy night set. Bring earplugs and comfortable shoes.",
        detail: "A late-evening music night with student and guest selectors.",
        category: "Afterhours",
        format: "Open floor",
      },
      {
        id: "static-open-mic",
        name: "Static — Open Mic",
        blurb: "Poems, sets and confessions through a slightly distorted microphone.",
        detail: "Sign up at the door. Five minutes each. Anything goes.",
        category: "Afterhours",
        format: "Solo · 5 min",
      },
      {
        id: "glow-room",
        name: "Glow Room",
        blurb: "UV paint, blank walls and no instructions whatsoever.",
        detail: "A collaborative neon art jam that leaves one giant shared mural.",
        category: "Afterhours",
        format: "Drop-in",
      },
      {
        id: "midnight-cinema",
        name: "Midnight Cinema",
        blurb: "Short films from students, projected on the biggest wall we can find.",
        detail: "An outdoor screening of student shorts followed by an audience award.",
        category: "Afterhours",
        format: "Screening",
      },
    ],
  },
  {
    id: "fun-edition",
    title: "ECENTRA FUN EDITION",
    issue: "Issue 03",
    strap: "Zero stakes. Maximum volume.",
    intro:
      "A pop-up pile of silly, sticky, shouty things to do between serious things. No prep, no rules worth reading.",
    events: [
      {
        id: "sticker-bomb",
        name: "Sticker Bomb",
        blurb: "Design a sticker in twenty minutes. Best ones get printed and plastered.",
        detail: "A quick-fire sticker design face-off with a live print table.",
        category: "Fun Edition",
        format: "Solo · 20 min",
      },
      {
        id: "karaoke-chaos",
        name: "Karaoke Chaos",
        blurb: "You pick the song. The wheel picks the genre you have to sing it in.",
        detail: "Spin-the-wheel karaoke judged entirely on commitment.",
        category: "Fun Edition",
        format: "Solo or group",
      },
      {
        id: "fashion-glitch",
        name: "Fashion Glitch",
        blurb: "A runway made from e-waste, tape and questionable confidence.",
        detail: "Teams build a look from scrap components and walk it.",
        category: "Fun Edition",
        format: "Team · Runway",
      },
      {
        id: "snack-lab",
        name: "Snack Lab",
        blurb: "Engineer the best possible snack from the worst possible ingredients.",
        detail: "A no-flame cooking challenge with a mystery basket.",
        category: "Fun Edition",
        format: "Duo · 30 min",
      },
    ],
  },
];

export type Workshop = {
  id: string;
  topic: string;
  title: string;
  description: string;
  level: string;
  status: "Open" | "Waitlist" | "Opening soon";
};

export const WORKSHOPS: Workshop[] = [
  {
    id: "pcb",
    topic: "PCB Design",
    title: "From Schematic to Board",
    description: "Lay out, route and review a small two-layer board, then learn how to send it to fabrication.",
    level: "Beginner",
    status: "Open",
  },
  {
    id: "vision",
    topic: "Computer Vision",
    title: "Machines That See",
    description: "Train a tiny image model and run it live on a camera feed by the end of the session.",
    level: "Intermediate",
    status: "Waitlist",
  },
  {
    id: "creative-code",
    topic: "Creative Coding",
    title: "Type in Motion",
    description: "Generative posters and animated typography built from a few lines of code.",
    level: "Beginner",
    status: "Open",
  },
  {
    id: "sdr",
    topic: "Software-Defined Radio",
    title: "Listening to the Air",
    description: "Capture, visualise and decode real signals with a pocket-sized receiver.",
    level: "Intermediate",
    status: "Opening soon",
  },
  {
    id: "embedded",
    topic: "Embedded Systems",
    title: "Firmware Without Fear",
    description: "Blink it, debug it, ship it. A calm introduction to microcontrollers.",
    level: "Beginner",
    status: "Open",
  },
  {
    id: "web",
    topic: "Web Craft",
    title: "Interfaces With Feeling",
    description: "Motion, type and layout decisions that make a site feel designed rather than assembled.",
    level: "All levels",
    status: "Opening soon",
  },
];

export const SPONSOR_TIERS = [
  { tier: "Title Partner", slots: 1 },
  { tier: "Powered By", slots: 2 },
  { tier: "Associate Partners", slots: 4 },
  { tier: "Community & Media", slots: 4 },
] as const;

export type Slot = { time: string; title: string; world: World; place: string };

export const SCHEDULE: { day: string; label: string; slots: Slot[] }[] = [
  {
    day: "01",
    label: "Ignition",
    slots: [
      { time: "09:30", title: "Opening Sequence", world: "PLAY", place: "Main Stage" },
      { time: "11:00", title: "Null Pointer — Kickoff", world: "TECH", place: "Lab Block" },
      { time: "12:00", title: "From Schematic to Board", world: "LEARN", place: "Studio A" },
      { time: "14:30", title: "Circuit Breaker", world: "TECH", place: "Hardware Bench" },
      { time: "16:00", title: "Arcade Royale", world: "PLAY", place: "Playground" },
      { time: "20:00", title: "Static — Open Mic", world: "PLAY", place: "Basement" },
    ],
  },
  {
    day: "02",
    label: "Overdrive",
    slots: [
      { time: "09:00", title: "Null Pointer — Demos", world: "TECH", place: "Lab Block" },
      { time: "10:30", title: "Machines That See", world: "LEARN", place: "Studio B" },
      { time: "12:30", title: "Line / Follow", world: "TECH", place: "Arena" },
      { time: "15:00", title: "Treasure Glitch", world: "PLAY", place: "Whole Campus" },
      { time: "17:00", title: "Type in Motion", world: "LEARN", place: "Studio A" },
      { time: "21:00", title: "Low Frequency", world: "PLAY", place: "Basement" },
    ],
  },
  {
    day: "03",
    label: "Afterglow",
    slots: [
      { time: "10:00", title: "Paper Trail", world: "TECH", place: "Seminar Hall" },
      { time: "11:30", title: "Prompt Wars — Final", world: "TECH", place: "Lab Block" },
      { time: "13:00", title: "Listening to the Air", world: "LEARN", place: "Studio B" },
      { time: "15:30", title: "Fashion Glitch", world: "PLAY", place: "Main Stage" },
      { time: "18:00", title: "Closing & Awards", world: "PLAY", place: "Main Stage" },
      { time: "22:00", title: "Midnight Cinema", world: "PLAY", place: "North Wall" },
    ],
  },
];

export const MAG_STORIES = [
  {
    no: "01",
    kicker: "Essay",
    title: "The Screen Is a Door",
    dek: "What happens to engineering when it steps out of the monitor and into the room.",
  },
  {
    no: "02",
    kicker: "Field notes",
    title: "Notes From the Solder Bench",
    dek: "Burnt fingers, borrowed tools and the quiet joy of a board that finally boots.",
  },
  {
    no: "03",
    kicker: "Opinion",
    title: "Why We Still Play",
    dek: "A defence of pointless games as the most serious part of any fest.",
  },
  {
    no: "04",
    kicker: "Photo essay",
    title: "Signal / Noise",
    dek: "Twelve frames from the hours when the campus is supposed to be asleep.",
  },
];
