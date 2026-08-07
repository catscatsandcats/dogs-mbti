// None of this is scientific. It's just fun.
//
// Each type gets two "best" matches and two "worst" matches:
//  - best #1  : the classic complementary-type pairing (flips E/I, T/F, J/P - keeps S/N)
//  - best #2  : your "type twin" - same core wiring, opposite social battery (flips only E/I)
//  - worst #1 : your complete opposite (flips all four letters)
//  - worst #2 : "so similar yet so different" - identical except Thinking vs Feeling (flips only T/F)

const best1: Record<string, string> = {
  ISTJ: "ESFP",
  ESFP: "ISTJ",
  ISFJ: "ESTP",
  ESTP: "ISFJ",
  INFJ: "ENTP",
  ENTP: "INFJ",
  INTJ: "ENFP",
  ENFP: "INTJ",
  ISTP: "ESFJ",
  ESFJ: "ISTP",
  ISFP: "ESTJ",
  ESTJ: "ISFP",
  INFP: "ENFJ",
  ENFJ: "INFP",
  INTP: "ENTJ",
  ENTJ: "INTP",
};

const worst1: Record<string, string> = {
  ISTJ: "ENFP",
  ENFP: "ISTJ",
  ISFJ: "ENTP",
  ENTP: "ISFJ",
  INFJ: "ESTP",
  ESTP: "INFJ",
  INTJ: "ESFP",
  ESFP: "INTJ",
  ISTP: "ENFJ",
  ENFJ: "ISTP",
  ISFP: "ENTJ",
  ENTJ: "ISFP",
  INFP: "ESTJ",
  ESTJ: "INFP",
  INTP: "ESFJ",
  ESFJ: "INTP",
};

function flipLetter(type: string, index: number, options: [string, string]): string {
  const [a, b] = options;
  const chars = type.split("");
  chars[index] = chars[index] === a ? b : a;
  return chars.join("");
}

function best2Of(type: string): string {
  return flipLetter(type, 0, ["I", "E"]);
}

function worst2Of(type: string): string {
  return flipLetter(type, 2, ["T", "F"]);
}

const best1Blurbs: Record<string, string> = {
  "ESFP-ISTJ": "The wildcard and the planner. One brings the itinerary, the other burns it - somehow it still works.",
  "ESTP-ISFJ": "Chaos meets comfort. They bring the plot twist, you bring the soft landing.",
  "ENTP-INFJ":
    "One sees ten futures, the other sees the one that matters. Expect 2am conversations that solve nothing and everything.",
  "ENFP-INTJ": "Spontaneous meets strategic. They light the fire, you build it a chimney.",
  "ESFJ-ISTP": "One keeps the group together, the other quietly fixes everything in the background. Underrated duo.",
  "ESTJ-ISFP": "Structure meets soul. They make the plan, you make it actually feel like something.",
  "ENFJ-INFP": "Two hearts, one loud, one quiet. They say the thing, you feel the thing.",
  "ENTJ-INTP": "One has the master plan, the other has the theory that makes it actually work.",
};

const worst1Blurbs: Record<string, string> = {
  "ENFP-ISTJ": "You want to chase every idea at once, they want a five-step plan first. Beautiful chaos, guaranteed friction.",
  "ENTP-ISFJ": "They love debating for sport, you just wanted a nice quiet dinner. Handle with care.",
  "ESTP-INFJ": "They leap first and never look back, you're still processing the deeper meaning of last Tuesday.",
  "ESFP-INTJ": "They want to wing the whole weekend, you already built a spreadsheet for it in your head.",
  "ENFJ-ISTP": "They want to talk about feelings for three hours, you want to fix the sink and go back to silence.",
  "ENTJ-ISFP": "They've already got the five-year plan for you, and you just wanted to make something quietly today.",
  "ESTJ-INFP": "They run the meeting like a drill sergeant, you're over here just trying to protect the vibe.",
  "ESFJ-INTP": "They're planning the group's whole social calendar, you forgot the group chat existed three weeks ago.",
};

const best2Blurbs: Record<string, string> = {
  "ESTJ-ISTJ": "Same standards, same to-do list energy - one of you just recharges by talking about it out loud.",
  "ESFJ-ISFJ": "Both quietly (or loudly) taking care of everyone. Between the two of you, nobody's ever hungry or forgotten.",
  "ENFJ-INFJ": "Same emotional radar, different volume. One reads the room silently, the other narrates what they see.",
  "ENTJ-INTJ": "Same five-year plan, different meeting style - one emails it, the other calls a meeting about it.",
  "ESTP-ISTP": "Same hands-on instincts, different audience size. One fixes it quietly, the other fixes it while everyone watches.",
  "ESFP-ISFP": "Same soft heart, different stage presence. One makes the art, the other performs it.",
  "ENFP-INFP": "Same daydream, louder narration. Expect a lot of \"wait, hear me out\" energy between these two.",
  "ENTP-INTP": "Same love of a good theory, different decibel level. One mutters it to themselves, the other debates the room.",
};

const worst2Blurbs: Record<string, string> = {
  "ISFJ-ISTJ": "Both quietly organized, both convinced they're right about the 'correct' way to load a dishwasher.",
  "INFJ-INTJ": "Two people with A Whole Plan who will never, ever agree on what the plan should feel like.",
  "ISFP-ISTP": "Both allergic to talking about feelings. Great at hanging out in silence, terrible at resolving anything.",
  "INFP-INTP": "One analyzes the feeling, one just feels it - neither says it out loud. Slow-motion miscommunication.",
  "ESFJ-ESTJ": "Both love running the group's plans. There can only be one director of this group chat.",
  "ENFJ-ENTJ": "Both natural leaders, both certain they know what's best for everyone else. Buckle up.",
  "ESFP-ESTP": "Both the main character. Great party, terrible at letting the other one finish a story.",
  "ENFP-ENTP": "Both chasing seventeen ideas at once - a beautiful, directionless whirlwind.",
};

function blurbKey(a: string, b: string) {
  return [a, b].sort().join("-");
}

export interface Match {
  type: string;
  blurb: string;
}

export interface Compatibility {
  best: [Match, Match];
  worst: [Match, Match];
}

export function getCompatibility(type: string): Compatibility {
  const b1 = best1[type];
  const b2 = best2Of(type);
  const w1 = worst1[type];
  const w2 = worst2Of(type);

  return {
    best: [
      { type: b1, blurb: best1Blurbs[blurbKey(type, b1)] },
      { type: b2, blurb: best2Blurbs[blurbKey(type, b2)] },
    ],
    worst: [
      { type: w1, blurb: worst1Blurbs[blurbKey(type, w1)] },
      { type: w2, blurb: worst2Blurbs[blurbKey(type, w2)] },
    ],
  };
}
