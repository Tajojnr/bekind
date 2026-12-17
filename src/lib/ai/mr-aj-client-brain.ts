export type AjEmotion = "welcome" | "neutral" | "thinking" | "excited" | "sad";

export interface AjLink {
  label: string;
  href: string;
}

export interface AjReply {
  text: string;
  emotion: AjEmotion;
  links?: AjLink[];
  chips?: string[];
}

export function getStarterChips(language: "en" | "ha" = "en"): string[] {
  if (language === "ha") {
    return [
      "Yaya zan fara koyon Turanci?",
      "Menene banbanci tsakanin 'a' da 'an'?",
      "Yadda ake gabatar da kai (Self Introduction)",
      "Nawa ne kudin karatun wata?",
    ];
  }

  return [
    "How do I start the 3-month foundation course?",
    "What is the difference between 'a' and 'an'?",
    "How to introduce myself in English?",
    "Take the free placement assessment",
  ];
}

export function getMrAjReply(input: string, language: "en" | "ha" = "en"): AjReply {
  const query = input.toLowerCase().trim();

  if (
    query.includes("cost") ||
    query.includes("fee") ||
    query.includes("price") ||
    query.includes("payment") ||
    query.includes("kudi") ||
    query.includes("nawa")
  ) {
    return {
      text:
        language === "ha"
          ? "Karatun Beginner/Foundation English Programme na Be-Kind Academy yana da sauki sosai kuma biyan wata-wata ne (Monthly subscription). Za ku koyi darussa 8 a kowane wata tare da aiyukan sauti da jarrabawa."
          : "The Beginner/Foundation English Programme at Be-Kind Academy is structured as an affordable monthly subscription. You receive 8 bite-sized lessons per month (2 per week) with audio drills and milestone quizzes.",
      emotion: "excited",
      links: [
        {
          label: "Enroll via WhatsApp Desk",
          href: "https://wa.me/2340000000000?text=Hello%20Teacher%20Mustapha,%20I%20want%20to%20inquire%20about%20fees%20and%20enrollment",
        },
      ],
      chips: ["Tell me about Month 1", "How many lessons per week?", "Take Placement Test"],
    };
  }

  if (
    query.includes("quiz") ||
    query.includes("test") ||
    query.includes("level") ||
    query.includes("placement") ||
    query.includes("gwaji")
  ) {
    return {
      text:
        language === "ha"
          ? "Kuna iya yin gwajin matakin Turanci na minti 3 kyauta don gano inda za ku fara tsakanin Month 1, Month 2, ko Month 3!"
          : "You can take our free 3-minute placement assessment right now to see where you stand and get your personalized starting level!",
      emotion: "excited",
      links: [{ label: "Start Free Placement Quiz", href: "/quiz" }],
      chips: ["What is Month 1?", "How do audio drills work?"],
    };
  }

  if (query.includes("'a'") || query.includes("'an'") || query.includes("vowel") || query.includes("article")) {
    return {
      text:
        language === "ha"
          ? "A cikin Turanci, muna amfani da 'AN' a gaban kalmomin da ke farawa da sautin wasali (Vowel sounds: A, E, I, O, U). Misali: 'an apple', 'an orange', 'an egg'. Muna amfani da 'A' a gaban sauran kalmomi (Consonants). Misali: 'a book', 'a car', 'a pen'."
          : "In English, we use 'AN' before words starting with a vowel sound (A, E, I, O, U). For example: 'an apple', 'an egg', 'an orange'. We use 'A' before consonant sounds: 'a book', 'a table', 'a teacher'.",
      emotion: "neutral",
      chips: ["Self-introduction guide", "How do I spell words?", "Curriculum details"],
    };
  }

  if (
    query.includes("introduce") ||
    query.includes("introduction") ||
    query.includes("gabatar") ||
    query.includes("myself")
  ) {
    return {
      text:
        language === "ha"
          ? "Don gabatar da kanka cikin sauki:\n1. 'Hello, my name is [Sunanka].'\n2. 'I am from [Garin da kake].'\n3. 'I am a [Sana'arka/Aiki].'\n4. 'Nice to meet you!'\n\nA Month 3 na kwas dinmu, muna koyar da wannan sosai da sautin murya."
          : "To introduce yourself with confidence:\n1. 'Hello, my name is [Your Name].'\n2. 'I live in [Your City].'\n3. 'I am a [Your Profession/Student].'\n4. 'It is nice to meet you!'\n\nIn Month 3 of our foundation programme, we drill this with live roleplay audio exercises.",
      emotion: "excited",
      chips: ["How to ask questions?", "Month 3 curriculum", "Take level test"],
    };
  }

  return {
    text:
      language === "ha"
        ? "Barka da zuwa Be-Kind English Academy! Ni ne Teacher Mustapha. Kwas dinmu na watanni 3 zai koya muku yadda ake karantawa, rubutawa, da yin magana cikin Turanci da kwarin gwiwa. Me kuke so ku koya yau?"
        : "Welcome to Be-Kind English Academy! I am Teacher Mustapha. Our 3-month foundation programme is designed to take you from the alphabet to confident everyday communication. How can I help your English journey today?",
    emotion: "welcome",
    links: [
      { label: "Take Placement Assessment", href: "/quiz" },
      { label: "View 24-Lesson Curriculum", href: "/#curriculum" },
    ],
    chips: getStarterChips(language),
  };
}
