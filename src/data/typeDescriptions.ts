export type Accent = "sky" | "blush" | "lilac" | "periwinkle";

export interface TypeInfo {
  kaomoji: string;
  dogBreed: string;
  dogWhy: string;
  nickname: string;
  vibe: string;
  description: string;
  accent: Accent;
  image: string;
}

export const typeDescriptions: Record<string, TypeInfo> = {
  ISTJ: {
    kaomoji: "U ´• ᴥ •` U",
    dogBreed: "Rottweiler",
    dogWhy:
      "Rottweilers are steady, low-drama, and quietly devoted to their routines - much like you and your color-coded calendar.",
    nickname: "The Dependable Organizer",
    vibe: "has a spreadsheet for that",
    accent: "periwinkle",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Rottweiler.jpg?width=330",
    description:
      "You're the human equivalent of a well-labeled filing cabinet. You follow through, keep your word, and chaos quietly rearranges itself around you until it behaves.",
  },
  ISFJ: {
    kaomoji: "U ´ᴗ` U ♡",
    dogBreed: "Labrador Retriever",
    dogWhy:
      "Labradors go all in on loyalty from day one - that's you, quietly taking care of everyone until someone finally takes care of you.",
    nickname: "The Quiet Protector",
    vibe: "remembers your coffee order and your birthday",
    accent: "periwinkle",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Labrador_Retriever.jpg?width=330",
    description:
      "You clock what people need before they say it out loud. Underrated superpower: showing up, every single time, without making it a whole thing.",
  },
  INFJ: {
    kaomoji: "U ˘◡˘ U ✩",
    dogBreed: "Cavalier King Charles Spaniel",
    dogWhy: "Cavaliers bond fiercely with their person and read a room before they've even sat down. Sound familiar?",
    nickname: "The Insightful Idealist",
    vibe: "saw the plot twist coming three episodes ago",
    accent: "lilac",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Cavalier_King_Charles_Spaniel.jpg?width=330",
    description:
      "You're somehow both the dreamiest person in the room and the one who called it early. People bring you their real problems, not the small talk.",
  },
  INTJ: {
    kaomoji: "U ¬ᴥ¬ U",
    dogBreed: "Border Collie",
    dogWhy:
      "Border Collies are already three moves ahead, quietly running the whole flock's logistics before anyone else notices there's a plan.",
    nickname: "The Strategic Planner",
    vibe: "has a five-year plan for the five-year plan",
    accent: "sky",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Border_Collie.jpg?width=330",
    description:
      "You'd rather have a plan that's actually good than a vibe that's merely fine. Not cold - you just think feelings should show their work too.",
  },
  ISTP: {
    kaomoji: "U •ヘ• U",
    dogBreed: "Siberian Husky",
    dogWhy:
      "Huskies are self-sufficient escape artists who solve problems on their own terms - unbothered by weather or rules, quietly capable of anything.",
    nickname: "The Practical Problem-Solver",
    vibe: "fixed it before you finished explaining what broke",
    accent: "blush",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Siberian_Husky.jpg?width=330",
    description:
      "Give you a problem and thirty quiet minutes and it's solved - no drama, no narration. You'd rather do the thing than talk about the thing.",
  },
  ISFP: {
    kaomoji: "U ᵔᴥᵔ U ❀",
    dogBreed: "Basset Hound",
    dogWhy:
      "Bassets amble through life on their own schedule, following their nose wherever it leads - no explanation required, the same way you do.",
    nickname: "The Gentle Artist",
    vibe: "vibes first, explains later (if ever)",
    accent: "blush",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Basset_Hound.jpg?width=330",
    description:
      "You feel things at full volume but express them quietly - through a look, a playlist, a small kind gesture. Rules are more like suggestions.",
  },
  INFP: {
    kaomoji: "U ˘‿˘ U ⋆",
    dogBreed: "Shih Tzu",
    dogWhy:
      "Shih Tzus would rather curl up in your lap and think their private thoughts than deal with, well, any of this. Deeply relatable.",
    nickname: "The Thoughtful Dreamer",
    vibe: "running an entire inner universe, 24/7",
    accent: "lilac",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Shih_Tzu.jpg?width=330",
    description:
      "You've got a whole world going on in there, most of it involving meaning, justice, and at least one daydream currently in progress.",
  },
  INTP: {
    kaomoji: "U °ᴥ° U ?",
    dogBreed: "Poodle",
    dogWhy: "Poodles are sharper than anyone gives them credit for, quietly working out the trick before anyone's finished explaining it.",
    nickname: "The Curious Analyst",
    vibe: "\"wait, actually...\" is basically a love language",
    accent: "sky",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Poodle.jpg?width=330",
    description:
      "You collect ideas the way other people collect playlists. Precise, skeptical, and quietly delighted whenever a theory falls apart under questioning.",
  },
  ESTJ: {
    kaomoji: "U •̀ᴗ•́ U",
    dogBreed: "Doberman Pinscher",
    dogWhy: "Dobermans are no-nonsense, capable, and mildly judgmental of anyone without a plan. Iconic.",
    nickname: "The Decisive Manager",
    vibe: "made the group chat's decision before anyone finished typing",
    accent: "periwinkle",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Dobermann.jpg?width=330",
    description:
      "You saw the mess, made a plan, and were three steps into fixing it while everyone else was still discussing it. Efficiency is a personality trait.",
  },
  ESFJ: {
    kaomoji: "U ♡ᴗ♡ U",
    dogBreed: "Boxer",
    dogWhy: "Boxers greet every single person like the best part of their day - the ultimate warm, bouncy co-host.",
    nickname: "The Warm Host",
    vibe: "certified group-chat glue",
    accent: "periwinkle",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Boxer_(dog).jpg?width=330",
    description:
      "You remember birthdays, bring snacks nobody asked for, and somehow keep an entire friend group actually in touch with each other.",
  },
  ENFJ: {
    kaomoji: "U ✧ᴗ✧ U",
    dogBreed: "Golden Retriever",
    dogWhy: "Goldens are huge-hearted, endlessly encouraging, and somehow everyone's favorite - the unofficial mayor of the dog park, just like you.",
    nickname: "The Inspiring Mentor",
    vibe: "knew exactly what you needed to hear before you did",
    accent: "lilac",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Golde33443.jpg?width=330",
    description:
      "You walk into a room and somehow read the whole vibe instantly. Mildly suspicious. Extremely appreciated when it actually matters.",
  },
  ENTJ: {
    kaomoji: "U ó⩊ò U ⟡",
    dogBreed: "German Shepherd",
    dogWhy: "German Shepherds are bold, disciplined, and built to run things. Subtlety was never really the plan.",
    nickname: "The Bold Leader",
    vibe: "has main-character energy and the itinerary to prove it",
    accent: "sky",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/German_Shepherd.jpg?width=330",
    description:
      "You've got a plan, a backup plan, and very little patience for indecision - including your own. Ambition looks good on you.",
  },
  ESTP: {
    kaomoji: "U ≧ᴥ≦ U",
    dogBreed: "Vizsla",
    dogWhy: "Vizslas are velcro-glued to the action, allergic to sitting still - just like you mid-spontaneous-plan.",
    nickname: "The Energetic Doer",
    vibe: "said \"let's just go\" and somehow it worked out",
    accent: "blush",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Vizsla.jpg?width=330",
    description:
      "You're allergic to overthinking. See it, do it, laugh about it later - probably while already doing the next thing.",
  },
  ESFP: {
    kaomoji: "U ＊ᴗ＊ U ☆",
    dogBreed: "French Bulldog",
    dogWhy: "Frenchies are dramatic, charming little performers who thrive on an audience. You'd fit right in.",
    nickname: "The Spontaneous Entertainer",
    vibe: "is the party, not just at it",
    accent: "blush",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/2008-07-28_Dog_at_Frolick_Field.jpg/500px-2008-07-28_Dog_at_Frolick_Field.jpg",
    description:
      "You turn a boring errand into the best part of someone's day without even trying. Life's more fun with you in the room and you know it.",
  },
  ENFP: {
    kaomoji: "U ᗒᴥᗕ U ☆",
    dogBreed: "Beagle",
    dogWhy:
      "Beagles follow every new scent like it's the most important lead of their life - a fitting metaphor for your whole personality.",
    nickname: "The Enthusiastic Explorer",
    vibe: "three new obsessions since breakfast, all of them very serious",
    accent: "lilac",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Beagle.jpg?width=330",
    description:
      "New idea, new obsession, new best friend - all before lunch. Somehow it all makes complete sense inside your head.",
  },
  ENTP: {
    kaomoji: "U •ᗝ• U ?!",
    dogBreed: "Australian Shepherd",
    dogWhy: "Aussies will outsmart you, argue with the fence line, and win. Iconic energy.",
    nickname: "The Inventive Debater",
    vibe: "will argue a side they don't even believe, just to see what happens",
    accent: "sky",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Australian_Shepherd.jpg?width=330",
    description:
      "Debate isn't conflict to you, it's basically a sport. You're energized by a good \"actually, hear me out\" more than almost anything else.",
  },
};
