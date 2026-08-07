import type { Question } from "./types";

export const questions: Question[] = [
  // Extraversion (E) vs Introversion (I)
  {
    id: "ei-1",
    axis: "EI",
    optionA: { text: "You walk into a party full of strangers. Say less - you're working the whole room!", pole: "E" },
    optionB: { text: "You walk into a party full of strangers. You're glued to the one friend you actually know.", pole: "I" },
  },
  {
    id: "ei-2",
    axis: "EI",
    optionA: { text: "It's been a rough week. You recharge by dragging your friends out for chaos.", pole: "E" },
    optionB: { text: "It's been a rough week. You recharge by going dark and telling no one.", pole: "I" },
  },
  {
    id: "ei-3",
    axis: "EI",
    optionA: { text: "Group chat: \"big hangout tonight, last minute!\"\nYou: already putting shoes on!!", pole: "E" },
    optionB: { text: "Group chat: \"big hangout tonight, last minute!\"\nYou: instantly tired.", pole: "I" },
  },
  {
    id: "ei-4",
    axis: "EI",
    optionA: { text: "When working on a group project, you think out loud and talk it out with everyone.", pole: "E" },
    optionB: { text: "When working on a group project, you go quiet, think it through, then drop the take.", pole: "I" },
  },
  {
    id: "ei-5",
    axis: "EI",
    optionA: { text: "You say the thing the second it pops into your head.", pole: "E" },
    optionB: { text: "You rehearse the thing in your head before it's allowed out loud.", pole: "I" },
  },
  {
    id: "ei-6",
    axis: "EI",
    optionA: { text: "It's a free weekend and you've got zero plans - you're texting the whole group chat immediately!", pole: "E" },
    optionB: { text: "It's a free weekend and you've got zero plans - perfect, nobody talk to you.", pole: "I" },
  },
  {
    id: "ei-7",
    axis: "EI",
    optionA: { text: "Something big just happened in your life - you text the whole group chat before you've even processed it!", pole: "E" },
    optionB: { text: "Something big just happened in your life - you sit with it privately before telling anyone.", pole: "I" },
  },

  // Sensing (S) vs iNtuition (N)
  {
    id: "sn-1",
    axis: "SN",
    optionA: { text: "When learning something new, you want clear steps and examples to follow.", pole: "S" },
    optionB: { text: "When learning something new, you want the big idea first - details can wait.", pole: "N" },
  },
  {
    id: "sn-2",
    axis: "SN",
    optionA: { text: "You'd rather talk about what's actually happening, right now, real life.", pole: "S" },
    optionB: { text: "You'd rather talk about wild hypotheticals and what-ifs.", pole: "N" },
  },
  {
    id: "sn-3",
    axis: "SN",
    optionA: { text: "Your friend describes a bizarre dream - you want the play-by-play.", pole: "S" },
    optionB: { text: "Your friend describes a bizarre dream - you want to know what it means.", pole: "N" },
  },
  {
    id: "sn-4",
    axis: "SN",
    optionA: { text: "When solving a problem, you go with what's actually worked before.", pole: "S" },
    optionB: { text: "When solving a problem, you go with the hunch that feels right.", pole: "N" },
  },
  {
    id: "sn-5",
    axis: "SN",
    optionA: { text: "Your kind of book: grounded, real, could actually happen.", pole: "S" },
    optionB: { text: "Your kind of book: wild, symbolic, bends reality a little.", pole: "N" },
  },
  {
    id: "sn-6",
    axis: "SN",
    optionA: { text: "You get a new phone - you read through every setting before touching anything else.", pole: "S" },
    optionB: { text: "You get a new phone - you're already imagining ten ways to make it yours.", pole: "N" },
  },
  {
    id: "sn-7",
    axis: "SN",
    optionA: { text: "When watching a movie, you're locked into the plot details - what's literally happening.", pole: "S" },
    optionB: { text: "When watching a movie, you're locked into the symbolism - what it's really about.", pole: "N" },
  },

  // Thinking (T) vs Feeling (F)
  {
    id: "tf-1",
    axis: "TF",
    optionA: { text: "Your big decision: you run the logic and pick whatever wins on paper.", pole: "T" },
    optionB: { text: "Your big decision: you check your gut and who it'll affect.", pole: "F" },
  },
  {
    id: "tf-2",
    axis: "TF",
    optionA: { text: "Your friend's upset about a mistake - you jump straight to \"here's the fix!\"", pole: "T" },
    optionB: { text: "Your friend's upset about a mistake - you sit with them first, fixing can wait.", pole: "F" },
  },
  {
    id: "tf-3",
    axis: "TF",
    optionA: { text: "An argument wins you over if it's airtight, even if nobody likes it.", pole: "T" },
    optionB: { text: "An argument wins you over if it actually cares about the people involved.", pole: "F" },
  },
  {
    id: "tf-4",
    axis: "TF",
    optionA: { text: "When giving feedback, you just say what's wrong. No cushioning!", pole: "T" },
    optionB: { text: "When giving feedback, you wrap it up nice so it doesn't sting.", pole: "F" },
  },
  {
    id: "tf-5",
    axis: "TF",
    optionA: { text: "During a disagreement, being right matters more than keeping the peace.", pole: "T" },
    optionB: { text: "During a disagreement, keeping the peace matters more than being right.", pole: "F" },
  },
  {
    id: "tf-6",
    axis: "TF",
    optionA: { text: "Your idea of \"fair\": same rules, applied the same, every time.", pole: "T" },
    optionB: { text: "Your idea of \"fair\": whatever's kindest to the person in front of you.", pole: "F" },
  },
  {
    id: "tf-7",
    axis: "TF",
    optionA: { text: "Someone asks for your honest opinion?! You lead with what's objectively true.", pole: "T" },
    optionB: { text: "Someone asks for your honest opinion?! You lead with what they need to hear.", pole: "F" },
  },

  // Judging (J) vs Perceiving (P)
  {
    id: "jp-1",
    axis: "JP",
    optionA: { text: "Your dream weekend: mapped out, timed, basically an itinerary.", pole: "J" },
    optionB: { text: "Your dream weekend: no plan, vibes decide what happens next.", pole: "P" },
  },
  {
    id: "jp-2",
    axis: "JP",
    optionA: { text: "New project starts with a plan and a schedule, obviously.", pole: "J" },
    optionB: { text: "New project starts with just... starting, and figuring it out mid-air.", pole: "P" },
  },
  {
    id: "jp-3",
    axis: "JP",
    optionA: { text: "Your friend: \"trip leaves in 2 days, no itinerary!\"\nYou: mild internal panic.", pole: "J" },
    optionB: { text: "Your friend: \"trip leaves in 2 days, no itinerary!\"\nYou: already packing, thrilled!!", pole: "P" },
  },
  {
    id: "jp-4",
    axis: "JP",
    optionA: { text: "Your desk: everything labeled, everything has a home.", pole: "J" },
    optionB: { text: "Your desk: beautiful chaos that only you can navigate.", pole: "P" },
  },
  {
    id: "jp-5",
    axis: "JP",
    optionA: { text: "Deadlines make you want to finish early and relax.", pole: "J" },
    optionB: { text: "Deadlines don't feel real until they're basically on top of you.", pole: "P" },
  },
  {
    id: "jp-6",
    axis: "JP",
    optionA: { text: "You'd rather lock in a plan so you know exactly what's coming.", pole: "J" },
    optionB: { text: "You'd rather leave every door open in case something better shows up.", pole: "P" },
  },
  {
    id: "jp-7",
    axis: "JP",
    optionA: { text: "Your calendar: blocked out weeks in advance.", pole: "J" },
    optionB: { text: "Your calendar: a suggestion, at best?!", pole: "P" },
  },
];
