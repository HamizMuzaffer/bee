/**
 * Every word of the story lives here. Components only lay it out.
 *
 * Inline markup in any text field:
 *   [[...]]  a dashed "fill me in" blank (something only you know yet)
 *   *...*    italics
 *
 * Photos: drop files in /public/photos and set `src: "/photos/name.jpg"`.
 * Without `src`, a striped placeholder with the label is shown.
 */

export type Photo = { label: string; caption?: string; src?: string; voiceNote?: string };

export type Art =
  | { kind: "photo"; photo: Photo; tilt?: number; aspect?: string }
  | { kind: "papa"; memories: string[]; boxNote: string; chores: { title: string; subtitle: string; items: string[]; stamp: string; footer: string } }
  | { kind: "line"; photos: Photo[] }
  | { kind: "bud"; photo: Photo }
  | { kind: "today"; photo: Photo; label: { title: string; serving: string; rows: [string, string][]; footer: string } }
  | { kind: "dinner"; you: string; me: string; dessertNote: [string, string]; footer: string }
  | { kind: "finale"; letter: string; signOff: string };

/** Which stage of her flower sits on the vine for this chapter. */
export type Stage = "seed" | "sprout" | "people" | "stem" | "bud" | "bloom" | "pair" | "garden";

export type Chapter = {
  id: string;
  label: string;
  title: string;
  body: string[];
  aside?: string;
  stage: Stage;
  /** Sky colour this chapter fades into, from the previous chapter's. */
  sky: string;
  night?: boolean;
  art: Art;
  /** Handwritten slip that hands the story to the next chapter. */
  bridge?: string;
};

export const birthday = { month: 2, day: 9, year: 2027 };

export const cover = {
  greeting: "Happy birthday, my love. Before the chocolates, a story.",
  title: "The sweetest bloom",
  lede: "It’s about a girl who always, always got the biggest piece.",
  afterClock: "until the whole garden blooms. Scroll down: it starts before you can remember.",
  sky: "#FFE3D3",
  box: {
    intro: "One chocolate a day, Feb 1 to Feb 9. Each one opens a chapter.",
    idle: "No cheating. (I know you.)",
    peek: "Peek as if it’s Feb 9",
    back: "Back to today",
    allOpen: "All nine unwrapped. Tap the 9th.",
    unwrapped: "Unwrapped: ",
    jokes: [
      "Nice try. This one’s still in the oven.",
      "Locked. Have a real cookie instead.",
      "Patience, snack queen.",
      "Not yet. Go eat a donut.",
      "Papa would’ve let you. I won’t.",
    ],
    /** One per chocolate, Feb 1 to Feb 9. */
    unlocks: [
      "The seed",
      "Papa’s girl",
      "Your people",
      "Growing up",
      "The bud",
      "Full bloom",
      "Two families, one table",
      "Your story, the film",
      "The next chapter",
    ],
  },
};

export const chapters: Chapter[] = [
  {
    id: "seed",
    label: "Chapter one · the seed",
    title: "The morning you arrived",
    body: [
      "On the 9th of February, the sky turned pink a little earlier than usual. You arrived. Mum held you first. Two boys were told they had a little sister now, and that this was a serious responsibility.",
      "And Papa planted something right beside you: a small gold flower. Then he quietly decided you would get the biggest piece of everything. Forever.",
    ],
    aside: "↑ see the gold flower? Keep an eye on it. It never leaves your side.",
    stage: "seed",
    sky: "#FFD6CF",
    art: { kind: "photo", tilt: 3, photo: { label: "Your baby photo, in Papa’s arms", caption: "day one. already the favourite." } },
    bridge: "That evening, Papa came home with a box of sweets…",
  },
  {
    id: "papa",
    label: "Chapter two · Papa’s girl",
    title: "You picked first. You picked biggest.",
    body: [
      "It didn’t matter what was in the box. When Papa came home, there was one rule in that house, and everyone knew it.",
      "He never let you lift a finger, either. Some girls are raised. You were *pampered*, professionally.",
      "“[[something Papa used to call you]]”",
    ],
    stage: "sprout",
    sky: "#FFE9D9",
    art: {
      kind: "papa",
      boxNote: "always yours ↓",
      memories: [
        "Tap the box: every tap is a different memory of him.",
        "A memory of Papa goes here. (Ask Mum: she’ll have the best ones.)",
        "The sweet he always brought home goes here.",
        "The time he said no to a chore on your behalf goes here.",
        "Something he used to say to you goes here.",
      ],
      chores: {
        title: "Official chore chart",
        subtitle: "Ages 0 to 18. Supervisor: Papa.",
        items: ["Washing dishes", "Making the bed", "Carrying groceries"],
        stamp: "Papa said no",
        footer: "Chores completed: 0. Regrets: also 0.",
      },
    },
    bridge: "He also gave two boys a very serious job…",
  },
  {
    id: "people",
    label: "Chapter three · your people",
    title: "The roots and the security team",
    body: [
      "Two big brothers, on permanent guard duty. Sunglasses on. Arms crossed. Every boy in a ten-mile radius: a suspect.",
      "And Mum, the roots under everything, quietly holding the whole garden up. She still is.",
    ],
    aside: "Fun fact: the brothers also got sweets from Papa’s box. Just… never the biggest one.",
    stage: "people",
    sky: "#FFF1E4",
    art: {
      kind: "line",
      photos: [
        { label: "Mum", caption: "the roots", voiceNote: "her note" },
        { label: "Brother #1", caption: "security, senior", voiceNote: "his note" },
        { label: "Brother #2", caption: "security, also senior", voiceNote: "his note" },
      ],
    },
    bridge: "With that much protection, you were free to grow. And oh, did you grow…",
  },
  {
    id: "growing",
    label: "Chapter four · growing up",
    title: "The phases (evidence attached)",
    body: ["School. Best friends. Questionable fashion. A lunchbox that somehow always had the biggest cookie in it. (We all know who packed it.)"],
    aside: "Warning: embarrassing photos ahead. Viewer discretion advised.",
    stage: "stem",
    sky: "#FFF6EC",
    art: {
      kind: "line",
      photos: [
        { label: "School photo", caption: "Exhibit A: that haircut" },
        { label: "With school friends", caption: "Exhibit B: the gang" },
        { label: "A phase you’d deny", caption: "Exhibit C: no comment" },
      ],
    },
    bridge: "Then the bud started to swell…",
  },
  {
    id: "bud",
    label: "Chapter five · the bud",
    title: "Almost open",
    body: [
      "At university you found your people and your voice. Late nights, too much tea, one donut per exam (minimum).",
      "Look at the gold flower here. It’s leaning in. Somebody was very, very proud of you.",
    ],
    stage: "bud",
    sky: "#FFE7CC",
    art: { kind: "bud", photo: { label: "University or graduation photo", caption: "the bud, about to bloom" } },
    bridge: "And then, one day, you bloomed…",
  },
  {
    id: "bloom",
    label: "Chapter six · full bloom",
    title: "You, today",
    body: [
      "Now you walk into [[your workplace]] like you own it. Sharp, graceful, funny without trying. And somehow you always know, to the minute, when it’s 4 pm snack time.",
    ],
    aside: "Tea first. Do not speak to her before the tea.",
    stage: "bloom",
    sky: "#FFD2A6",
    art: {
      kind: "today",
      photo: { label: "A photo of you being you", caption: "this is the face of a woman who wants a donut" },
      label: {
        title: "Nutrition facts",
        serving: "Serving size: one of you. Servings: just one, and she’s taken.",
        rows: [
          ["Chocolate", "40%"],
          ["Sarcasm", "25%"],
          ["Snacks", "20%"],
          ["Pure sunshine", "15%"],
        ],
        footer: "Contains: excessive cuteness. Highly addictive.",
      },
    },
    bridge: "Meanwhile, two families were quietly making plans…",
  },
  {
    id: "dinner",
    label: "Chapter seven · two families, one table",
    title: "How we met",
    body: [
      "**First,** my family knocked on your door. Neither of us had any idea what was coming.",
      "**Then** your family knocked on ours. Tea was served. Opinions were formed. Brothers were… assessing.",
      "**Then** someone said the magic word: dinner. And for the first time, there you were, across the table.",
    ],
    aside: "What I said: “Nice to meet you.” What I thought: [[the truth goes here]]",
    stage: "pair",
    sky: "#EDB0A6",
    art: { kind: "dinner", you: "you", me: "me", dessertNote: ["biggest piece", "→ to her. obviously."], footer: "I was already in training." },
    bridge: "And that brings us to tonight…",
  },
  {
    id: "next",
    label: "The next chapter · opens on Feb 9",
    title: "I’ll always save you the biggest piece",
    body: [
      "Look at the garden now. Your flower, in full bloom. Papa’s gold flower on one side, exactly where he planted it. And mine on the other.",
      "He gave you the biggest piece of everything. I’m taking over that job now. (And the chores? Still not yours.)",
    ],
    stage: "garden",
    sky: "#3A2630",
    night: true,
    art: { kind: "finale", letter: "My dearest, [[your letter to her goes here, in your own words]]", signOff: "— yours, always" },
  },
];

export const ending = {
  film: { title: "Your story, the film", note: "90 to 120 seconds, made from your photos", src: undefined as string | undefined },
  last: "to be written together…",
};
