/**
 * Every fact the site states, in one place, so a change of price or plan is one edit.
 * Plain data only: no JSX, so pages and the API route can both import it.
 */
export const SITE_NAME = "Talepuff";
export const COMPANY = "Java Mantra Corp";
export const SUPPORT_EMAIL = "hello@talepuff.com";
export const APP_SCHEME = "talepuff://";

export const plan = {
  monthly: 6.99,
  yearly: 69.99,
  trialDays: 14,
  children: 4,
  cubes: 2,
  newStoriesPerChildPerNight: 3,
} as const;

/**
 * What the yearly plan comes to, worked out from the two prices above rather than typed,
 * so the page cannot promise a saving the prices do not give. (It once said "two months
 * free" beside prices that made it four.)
 */
export const yearlyPlan = {
  perMonth: (plan.yearly / 12).toFixed(2),
  saving: (plan.monthly * 12 - plan.yearly).toFixed(2),
} as const;

/**
 * THE FIVE VOICES. Since the plain owl (December 2026) they are voices, not people: a
 * voice has a sound and a kind of story it reads, and no person's name, no "I" and no
 * likes of its own. The names are the ones the service gives the app and the cube
 * (StoryCube config/personas.yaml, `plain_name`): change them there first. `likes` is
 * kept as the field's name for the cards; it holds the kind of story the voice reads.
 */
export const storytellers = [
  {
    name: "The Oak voice",
    voice: "Deep and slow",
    likes: "Woodland animals, patient heroes, stories that end by a fire",
  },
  {
    name: "The Willow voice",
    voice: "Soft and slow",
    likes: "Gardens, kitchens, moonlit places, lullaby endings",
  },
  {
    name: "The Harbour voice",
    voice: "Bold and cheerful",
    likes: "Ships, maps, islands, and a harbour at the end",
  },
  {
    name: "The Bell voice",
    voice: "Light and quick",
    likes: "Tiny heroes, talking teacups, giggles",
  },
  {
    name: "The Sunny voice",
    voice: "Clear and bright",
    likes: "Space, dinosaurs, how things work, then sleep",
  },
] as const;

export const steps = [
  {
    title: "Press the top",
    body: "The whole top of the cube is the button. A small chime says the cube is listening.",
  },
  {
    title: "Say what you'd like",
    body: "\"A story about a dragon who is scared of the dark.\" Eight seconds, in your child's own words.",
  },
  {
    title: "A story begins",
    body: "A story made just for that request, for your child's age, in a voice they chose. About two minutes long, and it winds down to a quiet ending.",
  },
  {
    title: "Press again to stop",
    body: "One touch stops the story. No menus, no screen, no volume wars.",
  },
] as const;

export const promises = [
  {
    title: "No screen, ever",
    body: "There is nothing to look at. The cube is a button, a light and a voice, which is exactly what bedtime needs.",
  },
  {
    title: "Made for your child",
    body: "Every story is written for that request and that age. A four-year-old and a nine-year-old asking for a dragon get different dragons.",
  },
  {
    title: "Checked before it is spoken",
    body: "Five layers of checks stand between a request and a story: on what was asked, on what was written, and on the rules every story keeps.",
  },
  {
    title: "The microphone is a button, not a bug",
    body: "It listens for eight seconds after a press and at no other time. Nothing is recorded in between, and the audio of a request is never kept.",
  },
  {
    title: "A library that belongs to your family",
    body: "Every story is saved. \"The one from last night\" is a press away, and you can read every title in the app.",
  },
  {
    title: "You are in charge",
    body: "The app lists every story your child has heard, lets you change the voice, and deletes everything the moment you say so. It never shows what your child said; ask in the app and we email that to you.",
  },
] as const;

export const faqs = [
  {
    q: "Does it need Wi-Fi?",
    a: "Yes, for every story. Stories are made and kept on Talepuff's servers, never on the cube, so the cube needs your home Wi-Fi to tell a new story or to replay an old one. Setup takes about two minutes in the app. If the internet is down, the cube cannot tell a story until it is back.",
  },
  {
    q: "Is it listening all the time?",
    a: "No. The microphone is switched on for eight seconds after the button is pressed and is off the rest of the time. There is no wake word.",
  },
  {
    q: "What ages is it for?",
    a: "Children from about two to twelve. You set each child's age in the app and every story is written for it.",
  },
  {
    q: "What if my child asks for something they shouldn't hear?",
    a: "The cube says that idea is not one for bedtime and asks for another. Every request and every story passes checks before a word is spoken, and every refusal is reviewed by a person.",
  },
  {
    q: "What if my child asks for Spider-Man, Elsa or Chhota Bheem?",
    a: "Those characters belong to their own storytellers, and Talepuff does not reproduce them. The cube says so in one sentence, then tells an original story in the same spirit: a hero who climbs walls, a queen whose magic makes snow, a strong village boy who protects his friends.",
  },
  {
    q: "What about Hanuman, Krishna or Noah?",
    a: "Figures of faith are never given made-up adventures. The cube tells one of that tradition's own well-known stories, faithfully, and says where it comes from. You can turn stories of faith off in the app if you would rather tell them yourself.",
  },
  {
    q: "Does it remember my child, or talk with them?",
    a: "No. It makes a story from what is asked that night and from the age you set, reads it, and says \u201cThe end.\u201d It does not chat, it is not a character with a name or feelings, and nothing about your child is carried from one night\u2019s story into the next. Stories already told stay in your family\u2019s library, to be played again.",
  },
  {
    q: "Can two children share one cube?",
    a: "Yes. Each child has a profile with their own age, voice and library. The cube asks which child is listening.",
  },
  {
    q: "What does the plan include?",
    a: `New stories every night, up to ${plan.newStoriesPerChildPerNight} per child, for up to ${plan.children} children and ${plan.cubes} cubes on one family plan. Replays are always free. The first ${plan.trialDays} days are on us, starting from the first story.`,
  },
  {
    q: "What happens if I stop paying?",
    a: "The cube keeps working. Every story it has already told stays, and playing one is free forever \u2014 your child presses the button and says \u201cagain\u201d, or names it: \u201cthe one about the dragon\u201d. Only new stories pause until there is a plan again, and the cube says so and offers a story it already has, by name, rather than going quiet.",
  },
  {
    q: "Can I delete everything?",
    a: "Yes. Remove a child in the app and every story, title and request for that child is erased. Close the account and the rest goes with it.",
  },
] as const;

export const nav = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/privacy", label: "For parents" },
  { href: "/support", label: "Support" },
] as const;

export const legalLinks = [
  { href: "/legal/terms", label: "Terms" },
  { href: "/legal/privacy-policy", label: "Privacy policy" },
  { href: "/legal/returns", label: "Returns" },
  { href: "/legal/delete-account", label: "Delete your account" },
] as const;
