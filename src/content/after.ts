import type { Chapter } from "@/content/story";

/**
 * Everything that must stay hidden until her birthday. Only AfterBirthday.tsx
 * imports this, via a dynamic import that runs after the date check, so it is
 * never in the client bundle or the prerendered HTML.
 */

export const finale: Chapter = {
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
};

export const ending = {
  film: { title: "Your story, the film", note: "90 to 120 seconds, made from your photos", src: undefined as string | undefined },
  last: "to be written together…",
};
