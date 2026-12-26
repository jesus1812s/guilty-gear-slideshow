import { characters } from "./characters";
const profiles: Record<
  string,
  { hotTake: string; subtext: string; bio: string }
> = {
  aba: {
    hotTake: "Jealous homunculus",
    subtext: "A flame that consumes everything.",
    bio: "Raised alone in the Flask laboratory, A.B.A calls her key-shaped axe Paracelsus her husband. She sets out to find him a human body and investigate his changing appearance.",
  },
  "anji-mito": {
    hotTake: "Martial artist",
    subtext: "He slips past attacks with a dancer’s grace.",
    bio: "One of the few Japanese survivors, Anji follows his instincts. His teasing hides a sincere hatred of injustice.",
  },
  "asuka-r-sharp": {
    hotTake: "Master of magic",
    subtext: "A scholar who relies on careful preparation.",
    bio: "A brilliant scientist with little physical stamina, Asuka relies on magical assistants. He broadcasts from space in the hope of bringing peace to Earth.",
  },
  "axl-low": {
    hotTake: "Long-range specialist",
    subtext: "Chains keep his opponents at a distance.",
    bio: "This easygoing time traveler from the twentieth century cannot ignore a person in trouble. Even with the power to manipulate time, he refuses to take a life.",
  },
  baiken: {
    hotTake: "Unyielding samurai",
    subtext: "She turns an opponent’s strength against them.",
    bio: "After losing her loved ones in the Crusades, Baiken swore revenge on That Man. She carries hidden weapons in her prosthetic arm.",
  },
  bedman: {
    hotTake: "Faulty guardian",
    subtext: "The bed fights even as it falls apart.",
    bio: "Bedman’s final program keeps his machine moving after his death. It protects his sister Delilah as she adjusts to the world beyond her dreams.",
  },
  bridget: {
    hotTake: "Free spirit",
    subtext: "A yo-yo opens unexpected paths through the air.",
    bio: "Bridget became a successful bounty hunter to challenge a superstition about twins. With her family’s fears behind her, she continues traveling in search of a new goal.",
  },
  "chipp-zanuff": {
    hotTake: "Lightning ninja",
    subtext: "Relentless attacks at breathtaking speed.",
    bio: "The impulsive president of the Eastern Chipp Kingdom is learning diplomacy while holding on to his outspoken personality.",
  },
  dizzy: {
    hotTake: "Compassionate queen",
    subtext: "Radiant wings guide the way.",
    bio: "Born to a Gear and a human, Dizzy grew to trust people through their kindness. She now rules Vialattea alongside Ky and is learning what it means to be queen.",
  },
  "elphelt-valentine": {
    hotTake: "Rock vocalist",
    subtext: "Her momentum is contagious.",
    bio: "Created by the Universal Will, Elphelt loves nature and hates seeing people alone. After struggling to settle into castle life she found her calling singing with Speothos Venaticus.",
  },
  faust: {
    hotTake: "Underground doctor",
    subtext: "His next move is anyone’s guess.",
    bio: "A mysterious doctor whose traumatic past still haunts him, Faust alternates between strange observations and surprisingly wise advice.",
  },
  giovanna: {
    hotTake: "Special agent",
    subtext: "She closes the distance in an instant.",
    bio: "Giovanna protects the US president. Her blunt manner hides a soft spot for children and animals. Her wolf spirit Rei lends her extraordinary speed.",
  },
  "goldlewis-dickinson": {
    hotTake: "Secretary of Defense",
    subtext: "Overwhelming force in every swing.",
    bio: "An active service member and a trusted leader, Goldlewis brings years of combat experience to the defense of the White House.",
  },
  "happy-chaos": {
    hotTake: "Broken messiah",
    subtext: "A gun in hand and chaos in mind.",
    bio: "The Original discovered the Backyard and taught humanity magic. After absorbing half of I-No, he became just as likely to start a disaster as to stop one.",
  },
  "i-no": {
    hotTake: "Hard rock witch",
    subtext: "Her hovering dash keeps defenders guessing.",
    bio: "I-No approaches strangers like old friends. She manipulates people with ease, but the slightest irritation can bring out her violent temper.",
  },
  "jack-o": {
    hotTake: "Servant commander",
    subtext: "She directs a small army in battle.",
    bio: "Asuka created Jack-O’ to prevent Justice from returning. The incomplete awakening of Aria’s consciousness leaves her struggling to control her emotions.",
  },
  jam: {
    hotTake: "Iron-fisted chef",
    subtext: "Low flames, high kicks.",
    bio: "Jam studies people as closely as she studies food. After losing another restaurant, she travels with Usagi in search of clues.",
  },
  johnny: {
    hotTake: "Born gambler",
    subtext: "His sword cuts faster than the eye can follow.",
    bio: "The leader of the Jellyfish Pirates lives by a code of protecting the weak. He takes in war orphans and treats his crew as family.",
  },
  "ky-kiske": {
    hotTake: "Versatile knight",
    subtext: "A tool for every situation.",
    bio: "Ky’s sense of justice drives him to help others. Becoming king taught him to consider different perspectives, though he can still act on impulse.",
  },
  "leo-whitefang": {
    hotTake: "Twin blades",
    subtext: "He keeps up the pressure with his back turned.",
    bio: "Behind his wild appearance, the second king of Illyria is a cautious problem solver. He even keeps his own dictionary of people and events.",
  },
  lucy: {
    hotTake: "Mysterious netrunner",
    subtext: "An expert hacker armed with monowire.",
    bio: "Lucy keeps her past in Night City private. During a deep dive into the Net, something unexpected happened.",
  },
  may: {
    hotTake: "Unstoppable pirate",
    subtext: "She charges ahead with boundless energy.",
    bio: "May acts before she thinks. Her friends often get swept along, and her optimism keeps the crew moving when everyone is exhausted.",
  },
  "millia-rage": {
    hotTake: "Forbidden hair",
    subtext: "Blink and the fight is over.",
    bio: "Leaving the Guild and living among ordinary people helped Millia discover a wider range of emotions. She finds it easier to understand others than to show how she feels.",
  },
  nagoriyuki: {
    hotTake: "Vampire samurai",
    subtext: "His bloodthirsty blade lands devastating blows.",
    bio: "A towering swordsman, Nagoriyuki combines formidable martial training with the uncanny powers of a vampire.",
  },
  potemkin: {
    hotTake: "Walking fortress",
    subtext: "One grab can turn the round.",
    bio: "A soldier of Zepp, Potemkin loves nature and cannot stand to see others suffer. He takes pride in his duty but refuses to become a tool for hurting people.",
  },
  "ragna-the-bloodedge": {
    hotTake: "The Grim Reaper",
    subtext: "The Azure Grimoire powers his right arm.",
    bio: "An infamous rebel with a record bounty, Ragna chose to erase himself to break the cycle trapping his world. Instead he awoke somewhere unfamiliar.",
  },
  "ramlethal-valentine": {
    hotTake: "Midrange brigadier",
    subtext: "Two enormous swords control the battlefield.",
    bio: "Ramlethal declared war on humanity under orders from her mother. Meeting Sol and his friends helped her discover emotions and become an ally.",
  },
  "robo-ky": {
    hotTake: "Mechanical arsenal",
    subtext: "Powered by the Hercules Engine.",
    bio: "Modeled after Ky Kiske, Robo-Ky lost his body fighting Bedman. He worked in Venom’s bakery until he could afford a replacement chassis.",
  },
  "sin-kiske": {
    hotTake: "Growing troublemaker",
    subtext: "A long flag keeps his prey in reach.",
    bio: "Ky and Dizzy entrusted their fast-growing son to Sol. Survival lessons took priority over schoolwork, but Sin’s straightforward thinking often reveals surprising solutions.",
  },
  slayer: {
    hotTake: "Vampire gentleman",
    subtext: "His fists define dandyism.",
    bio: "A lover of haiku and honest combat, Slayer founded the Assassin’s Guild and retired after meeting Sharon. Human emotions still fascinate him.",
  },
  "sol-badguy": {
    hotTake: "Ruthless brawler",
    subtext: "Raw strength overwhelms his rivals.",
    bio: "Sol is a man of few words and a short temper. He lets his actions speak for him, and those closest to him accept his rough edges.",
  },
  testament: {
    hotTake: "Elegant reaper",
    subtext: "A crimson scythe sweeps across the stage.",
    bio: "Once human, Testament became a Gear and lost control of their actions. Protecting Dizzy helped them regain their humanity and find a quiet home.",
  },
  unika: {
    hotTake: "Thunderous newcomer",
    subtext: "A trick weapon brings the storm.",
    bio: "In a ruined future, Nerville raised Ky and Dizzy’s daughter to obey him. Meeting Sin and Bridget in the past forced her to question everything she believed.",
  },
  venom: {
    hotTake: "Billiard phantom",
    subtext: "A relentless pursuer in the dark.",
    bio: "After Robo-Ky saved his life, Venom opened a bakery. Now he bakes by day and takes on a mysterious second role by night.",
  },
  "zato-1": {
    hotTake: "Shadow technician",
    subtext: "Two attackers share a single life bar.",
    bio: "The former leader of an assassins’ organization returned from death unable to feel joy or anger. Only his feelings for Millia remain.",
  },
};
export const englishCharacters = characters.map((c) => {
  const copy = profiles[c.slug];
  return {
    ...c,
    ...copy,
    short: copy.hotTake + ". " + copy.subtext,
    why: `Watch how ${c.name} uses movement and range to put the ${c.archetype} archetype into practice.`,
  };
});
