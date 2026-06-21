export interface MemoryItem {
  id: string;
  src: string;
  title: string;
  date: string;
  category: 'adventure' | 'milestone' | 'everyday' | 'quiet-moment';
  caption: string;
  story: string;
}

export interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  description: string;
  imageSrc: string;
}

export interface LetterParagraph {
  text: string;
  isClosing?: boolean;
}

export const SITE_CONFIG = {
  title: "Papa's Doll",
  description: "A daughter's love letter to her father - a timeless digital memory tribute",
  quote: "Some daughters lose their fathers. I lost my kingdom.",
  openingQuote: "A daughter never stops needing her father.",
  spotlightTitle: "The Man Who Built My World",
  spotlightQuote: "He was my hero, my teacher, my friend, and my constant anchor in a changing world.",
};

export const FATHER_QUOTE = {
  lines: [
    "Jab tak Papa hote hain,",
    "betiyan sach mein rani ki tarah",
    "mehlo mein raj karti hain."
  ],
  translation: "As long as fathers exist, daughters truly live like queens in palaces."
};

export const FINAL_TRIBUTE = {
  quote: [
    "Papa,",
    "I still look for you",
    "in every success,",
    "every smile,",
    "every difficult day."
  ],
  closing: "Forever your little princess."
};

export const THINGS_PAPA_TAUGHT = [
  {
    title: "Hard Work",
    memory: "You showed me that dreams require sweat, not just wishes.",
  },
  {
    title: "Honesty",
    memory: "Your integrity was never negotiable, and neither is mine.",
  },
  {
    title: "Kindness",
    memory: "You treated everyone with respect, regardless of their station.",
  },
  {
    title: "Courage",
    memory: "You faced every challenge head-on, teaching me to never back down.",
  },
  {
    title: "Responsibility",
    memory: "Family comes first. Always. You lived this every day.",
  },
  {
    title: "Discipline",
    memory: "Your routine taught me that consistency creates excellence.",
  },
];

export const MESSAGES_TO_PAPA = [
  "Papa, I wish you could see how hard I am trying.",
  "Papa, every success still feels incomplete without you.",
  "Papa, I still search for you in my happiest moments.",
  "Papa, I hope I'm making you proud.",
  "Papa, I carry your lessons in everything I do.",
];

export const MEMORY_GALLERY: MemoryItem[] = [
  {
    id: "memory-01",
    src: "/assets/father/First_phone_photo.jpg",
    title: "Memory 01",
    date: "Date Placeholder",
    category: "everyday",
    caption: "Edit this memory",
    story: "Replace with your personal story."
  },
  {
    id: "memory-02",
    src: "/assets/father/portrait_together.png",
    title: "Memory 02",
    date: "Date Placeholder",
    category: "milestone",
    caption: "Edit this memory",
    story: "Replace with your personal story."
  },
  {
    id: "memory-03",
    src: "/assets/father/mountain_view.png",
    title: "Memory 03",
    date: "Date Placeholder",
    category: "adventure",
    caption: "Edit this memory",
    story: "Replace with your personal story."
  },
  {
    id: "memory-04",
    src: "/assets/father/train-selfie.png",
    title: "Memory 04",
    date: "Date Placeholder",
    category: "adventure",
    caption: "Edit this memory",
    story: "Replace with your personal story."
  },
  {
    id: "memory-05",
    src: "/assets/father/Temple_image.png",
    title: "Memory 05",
    date: "Date Placeholder",
    category: "quiet-moment",
    caption: "Edit this memory",
    story: "Replace with your personal story."
  },
  {
    id: "memory-06",
    src: "/assets/father/ghibli_image.png",
    title: "Memory 06",
    date: "Date Placeholder",
    category: "adventure",
    caption: "Edit this memory",
    story: "Replace with your personal story."
  },
  {
    id: "memory-07",
    src: "/assets/father/laptop.png",
    title: "Memory 07",
    date: "Date Placeholder",
    category: "everyday",
    caption: "Edit this memory",
    story: "Replace with your personal story."
  },
  {
    id: "memory-08",
    src: "/assets/father/Father-day-portrait.png",
    title: "Memory 08",
    date: "Date Placeholder",
    category: "milestone",
    caption: "Edit this memory",
    story: "Replace with your personal story."
  },
  {
    id: "memory-09",
    src: "/assets/father/portrait.png",
    title: "Memory 09",
    date: "Date Placeholder",
    category: "quiet-moment",
    caption: "Edit this memory",
    story: "Replace with your personal story."
  }
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: "timeline-01",
    year: "Year 01",
    title: "Timeline Event 01",
    description: "Replace this with your personal milestone description.",
    imageSrc: "/assets/father/First_phone_photo.jpg",
  },
  {
    id: "timeline-02",
    year: "Year 02",
    title: "Timeline Event 02",
    description: "Replace this with your personal milestone description.",
    imageSrc: "/assets/father/portrait_together.png",
  },
  {
    id: "timeline-03",
    year: "Year 03",
    title: "Timeline Event 03",
    description: "Replace this with your personal milestone description.",
    imageSrc: "/assets/father/mountain_view.png",
  },
  {
    id: "timeline-04",
    year: "Year 04",
    title: "Timeline Event 04",
    description: "Replace this with your personal milestone description.",
    imageSrc: "/assets/father/train-selfie.png",
  },
  {
    id: "timeline-05",
    year: "Year 05",
    title: "Timeline Event 05",
    description: "Replace this with your personal milestone description.",
    imageSrc: "/assets/father/Temple_image.png",
  },
  {
    id: "timeline-06",
    year: "Year 06",
    title: "Timeline Event 06",
    description: "Replace this with your personal milestone description.",
    imageSrc: "/assets/father/ghibli_image.png",
  },
  {
    id: "timeline-07",
    year: "Year 07",
    title: "Timeline Event 07",
    description: "Replace this with your personal milestone description.",
    imageSrc: "/assets/father/laptop.png",
  },
  {
    id: "timeline-08",
    year: "Year 08",
    title: "Timeline Event 08",
    description: "Replace this with your personal milestone description.",
    imageSrc: "/assets/father/Father-day-portrait.png",
  },
  {
    id: "timeline-09",
    year: "Year 09",
    title: "Timeline Event 09",
    description: "Replace this with your personal milestone description.",
    imageSrc: "/assets/father/portrait.png",
  }
];

export const LETTER_PARAGRAPHS: LetterParagraph[] = [
  {
    text: `You are the one who gave me my identity. You taught me who I am, what I like, and what I dislike. You were never strict with me; instead, you were my best friend — the one person I could tell everything to, from the cost of a tiny toffee to a travel ticket. I never knew what it felt like to cry when I needed you. Every time you called me, your voice would start with, "Kya ho raha hai beti?" and I would always playfully answer, "Kya jo ho hoga papa..."`,
  },
  {
    text: `When we lived together, just the two of us, you never let me feel a single void. You played the role of both my father and my mother perfectly. Every single morning, you would wake up early to make my breakfast before heading out to work tirelessly all day just for me. Even after an exhausting day, you would come back home without a single complaint and cook for me all over again. Whenever you went to the market, your first instinct was always to call me and ask, "What do you want to eat?"`,
  },
  {
    text: `Aap meri choti si choti chizo ka dhyaan rkhte the. Even when I carelessly left my things wherever I studied, you would quietly come by and pick them up for me. Literally, when I was with you, the thought of "I can't afford this" never even crossed my mind. Papa hai na, sab dilwa denge. I didn't even have to insist or throw a tantrum; I just had to mention a wish once, and it was mine.`,
  },
  {
    text: `I remember how you waited outside for hours and hours in the heat just while I gave my JEE exam. The moment I walked out, you were right there, asking with so much care, "Kaisa gaya?"`,
  },
  {
    text: `You knew me better than I knew myself. You always knew exactly what I needed before I even realized it. You were my biggest supporter. From cooking my meals to washing my clothes, you did everything for me. You could read my entire mood just from the tone of my voice. When you worried I wasn't getting the food I liked, you told me, "Tumhe wo chicken khane nahi milta hai, mai tumhe har Sunday 200 bhej dunga, bas uske liye kha lena."`,
  },
  {
    text: `If I asked for something just once, you would tell me to buy it instantly, and then follow up a dozen times asking, "Khrida ya nahi?" And if I coughed even once, you'd worry, reminding me, "Beta medicine le lena," calling me three times a day just to ask, "Kya kar raha beta, khana khaya?"`,
  },
  {
    text: `Just one month ago, I lost you. But Papa, you are still the person who knows my soul best. You gave me a lifetime of unconditional love, warmth, and security in the time we had. Thank you for being my father, my mother, my best friend, and my ultimate protector. I love you the most, Papa. Always and forever.`,
    isClosing: true,
  },
];
