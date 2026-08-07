/**
 * Trait pills, strengths, weaknesses and dog stats for each type.
 *
 * Kept separate from typeDescriptions so that file stays focused on the
 * headline identity (breed, nickname, kaomoji, image).
 */

export const statLabels = ["floofiness", "zoomies", "naptime", "clinginess", "chattiness"] as const;

export type StatName = (typeof statLabels)[number];

/** Every stat is rated 1-5. */
export type Stats = Record<StatName, number>;

export interface TypeTraits {
  /** Short punchy phrases shown as pills. */
  traits: string[];
  strengths: string[];
  weaknesses: string[];
  stats: Stats;
}

export const typeTraits: Record<string, TypeTraits> = {
  ISTJ: {
    traits: ["*color-codes everything*", '"I already handled it"', "Reads the whole manual"],
    strengths: [
      "Never missed a deadline in their life",
      "The one everyone actually relies on",
      "Says what they mean, means what they say",
    ],
    weaknesses: [
      "Treats surprises as personal attacks",
      "Quietly resents doing it all alone",
      '"We\'ve always done it this way"',
    ],
    stats: { floofiness: 4, zoomies: 1, naptime: 5, clinginess: 2, chattiness: 1 },
  },
  ISFJ: {
    traits: ['"Did you eat yet?"', "*remembers everything about you*", "Will not be asking for help"],
    strengths: [
      "Notices what you need before you do",
      "Shows up every single time",
      "Makes any room feel safe",
    ],
    weaknesses: [
      "Taken for granted, constantly",
      "Says yes when they mean no",
      "Keeps their own needs classified",
    ],
    stats: { floofiness: 5, zoomies: 2, naptime: 4, clinginess: 5, chattiness: 2 },
  },
  INFJ: {
    traits: ["Saw it coming", "*three close friends, that's the list*", '"It\'s complicated"'],
    strengths: [
      "Reads people like large print",
      "Loyal to a frankly alarming degree",
      "Turns feelings into meaning",
    ],
    weaknesses: [
      "Overthinks one text for six hours",
      "Door-slams and never looks back",
      "Expects mind-reading in return",
    ],
    stats: { floofiness: 3, zoomies: 2, naptime: 4, clinginess: 3, chattiness: 1 },
  },
  INTJ: {
    traits: ["Already three moves ahead", "*silently judging the process*", "Efficiency is non-negotiable"],
    strengths: [
      "Sees the whole board at once",
      "Immune to peer pressure",
      "Follows through on the long game",
    ],
    weaknesses: [
      "Allergic to small talk",
      "Assumes everyone else is slower",
      "Rewrites the plan instead of resting",
    ],
    stats: { floofiness: 3, zoomies: 1, naptime: 4, clinginess: 2, chattiness: 2 },
  },
  ISTP: {
    traits: ["Already took it apart", '"Let me see it"', "*fixes it without comment*"],
    strengths: [
      "Fixes what everyone else calls broken",
      "Unbothered in a crisis",
      "Learns by doing, immediately",
    ],
    weaknesses: [
      "Vanishes without warning",
      "Feelings? Later. Maybe.",
      "Bored by anything routine",
    ],
    stats: { floofiness: 5, zoomies: 4, naptime: 3, clinginess: 1, chattiness: 2 },
  },
  ISFP: {
    traits: ["Vibes first, explains never", "*making something right now*", '"It just felt right"'],
    strengths: [
      "Finds beauty everywhere they look",
      "Kind without needing credit",
      "Lives by their own compass",
    ],
    weaknesses: [
      "Conflict makes them evaporate",
      "Plans are a suggestion at best",
      "Takes criticism straight to the heart",
    ],
    stats: { floofiness: 5, zoomies: 2, naptime: 4, clinginess: 3, chattiness: 2 },
  },
  INFP: {
    traits: ["*entire universe, internal*", '"But what does it MEAN"', "Romanticizes the grocery store"],
    strengths: [
      "Imagination with no ceiling",
      "Fiercely loyal to their values",
      "Makes people feel truly seen",
    ],
    weaknesses: [
      "Deadlines are theoretical",
      "Idealizes, then gets disappointed",
      "Lives in the daydream, not the day",
    ],
    stats: { floofiness: 5, zoomies: 1, naptime: 5, clinginess: 3, chattiness: 1 },
  },
  INTP: {
    traits: ['"Wait, actually..."', "*seventeen tabs, one answer*", "Will question the premise"],
    strengths: [
      "Finds the flaw nobody else spotted",
      "Genuinely open to being wrong",
      "Ideas for days",
    ],
    weaknesses: [
      "Starts everything, finishes little",
      "Corrects you at the worst moment",
      "Analysis paralysis, chronic",
    ],
    stats: { floofiness: 1, zoomies: 4, naptime: 2, clinginess: 2, chattiness: 3 },
  },
  ESTJ: {
    traits: ["Decision already made", '"Here\'s the plan"', "*running the group chat*"],
    strengths: [
      "Turns chaos into a checklist",
      "Says the hard thing out loud",
      "Gets it done, on time, every time",
    ],
    weaknesses: [
      "Bulldozes the quieter opinion",
      'Impatient with "let me think"',
      "Rules first, feelings second",
    ],
    stats: { floofiness: 3, zoomies: 3, naptime: 3, clinginess: 2, chattiness: 3 },
  },
  ESFJ: {
    traits: ['"I made extra, take some"', "*knows everyone's business, kindly*", "Hosting is a love language"],
    strengths: [
      "Makes everyone feel included",
      "Remembers every single birthday",
      "Holds the whole friend group together",
    ],
    weaknesses: [
      "Needs the approval, badly",
      "Takes distance personally",
      "A little over-involved in your business",
    ],
    stats: { floofiness: 2, zoomies: 3, naptime: 3, clinginess: 5, chattiness: 4 },
  },
  ENFJ: {
    traits: ["Knew what you needed to hear", '"You\'ve got this"', "*giving a pep talk right now*"],
    strengths: [
      "Brings out the best in people",
      "Reads a room instantly",
      "Makes you believe you can",
    ],
    weaknesses: [
      "Fixes everyone except themselves",
      "Absorbs other people's stress",
      "Idealizes people, then aches",
    ],
    stats: { floofiness: 5, zoomies: 3, naptime: 3, clinginess: 4, chattiness: 4 },
  },
  ENTJ: {
    traits: ["Main-character energy", '"I\'ll handle it"', "*already delegated it*"],
    strengths: [
      "Turns vision into logistics",
      "Fearless about the hard calls",
      "Raises the bar for everyone",
    ],
    weaknesses: [
      "Steamrolls without noticing",
      "Impatience is the whole personality",
      "Rest feels like losing",
    ],
    stats: { floofiness: 2, zoomies: 5, naptime: 2, clinginess: 2, chattiness: 4 },
  },
  ESTP: {
    traits: ['"Let\'s just go"', "*already in the car*", "Plans are for later"],
    strengths: [
      "Thrives when it all goes sideways",
      "Reads the moment perfectly",
      "Actually does the thing",
    ],
    weaknesses: [
      "Leaps first, reads later",
      "Bored within eleven minutes",
      "Consequences are future-them's problem",
    ],
    stats: { floofiness: 3, zoomies: 5, naptime: 2, clinginess: 3, chattiness: 3 },
  },
  ESFP: {
    traits: ["Is the party", '"One more song"', "*making it a whole thing*"],
    strengths: [
      "Turns any night into a story",
      "Generous with joy",
      "Fully, unembarrassedly themselves",
    ],
    weaknesses: [
      "Allergic to being alone",
      "Spends it before it lands",
      "Avoids the serious conversation",
    ],
    stats: { floofiness: 1, zoomies: 4, naptime: 3, clinginess: 5, chattiness: 4 },
  },
  ENFP: {
    traits: ["Three new obsessions today", '"Okay but hear me out"', "*already researching it*"],
    strengths: [
      "Enthusiasm that's genuinely contagious",
      "Connects ideas nobody else would",
      "Makes strangers into friends instantly",
    ],
    weaknesses: [
      "Follow-through is optional",
      "Starts strong, drifts by Thursday",
      "Feelings arrive all at once",
    ],
    stats: { floofiness: 5, zoomies: 5, naptime: 2, clinginess: 4, chattiness: 4 },
  },
  ENTP: {
    traits: ['"Devil\'s advocate, quickly"', "*arguing a side they don't hold*", "The premise is the problem"],
    strengths: [
      "Thinks circles around a problem",
      "Never afraid of a hard question",
      "Reframes what everyone assumed",
    ],
    weaknesses: [
      "Argues past the point of useful",
      "Bored by the boring ninety percent",
      "Winning over resolving",
    ],
    stats: { floofiness: 1, zoomies: 4, naptime: 2, clinginess: 3, chattiness: 5 },
  },
};
