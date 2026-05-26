import type {
  PracticeDifficulty,
  PracticeMode,
  PracticeTopic,
} from "@/features/practice/practice-slice";

export type PromptPair = {
  id: string;
  topic: PracticeTopic;
  difficulty: PracticeDifficulty;
  vi: string;
  en: string;
};

const BANK: PromptPair[] = [
  {
    id: "daily_1_easy",
    topic: "daily",
    difficulty: "easy",
    vi: "Bạn thường làm gì vào cuối tuần?",
    en: "What do you usually do on weekends?",
  },
  {
    id: "daily_2_easy",
    topic: "daily",
    difficulty: "easy",
    vi: "Bạn thích uống cà phê hay trà?",
    en: "Do you prefer coffee or tea?",
  },
  {
    id: "travel_1_easy",
    topic: "travel",
    difficulty: "easy",
    vi: "Bạn muốn đi du lịch ở đâu trong năm nay?",
    en: "Where do you want to travel this year?",
  },
  {
    id: "business_1_medium",
    topic: "business",
    difficulty: "medium",
    vi: "Bạn có thể giới thiệu ngắn gọn về kinh nghiệm làm việc của mình không?",
    en: "Can you briefly introduce your work experience?",
  },
  {
    id: "technology_1_medium",
    topic: "technology",
    difficulty: "medium",
    vi: "Bạn nghĩ AI sẽ thay đổi công việc của chúng ta như thế nào?",
    en: "How do you think AI will change our jobs?",
  },
  {
    id: "ielts_1_hard",
    topic: "ielts",
    difficulty: "hard",
    vi: "Nhiều người cho rằng công nghệ khiến con người ít giao tiếp trực tiếp hơn. Bạn đồng ý hay không?",
    en: "Some people think technology reduces face-to-face communication. Do you agree or disagree?",
  },
  {
    id: "interview_1_medium",
    topic: "interview",
    difficulty: "medium",
    vi: "Hãy kể về một lần bạn gặp thất bại và bạn đã học được gì.",
    en: "Tell me about a time you failed and what you learned from it.",
  },
  {
    id: "weather_1_easy",
    topic: "weather",
    difficulty: "easy",
    vi: "Hôm nay thời tiết như thế nào ở chỗ bạn?",
    en: "What’s the weather like where you are today?",
  },
  {
    id: "education_1_medium",
    topic: "education",
    difficulty: "medium",
    vi: "Bạn nghĩ học online có hiệu quả không? Vì sao?",
    en: "Do you think online learning is effective? Why or why not?",
  },
  {
    id: "love_1_easy",
    topic: "love",
    difficulty: "easy",
    vi: "Bạn nghĩ điều gì quan trọng nhất trong một mối quan hệ?",
    en: "What do you think is most important in a relationship?",
  },
];

function pickRandom<T>(arr: T[]) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function generatePromptText(args: {
  mode: PracticeMode;
  topic: PracticeTopic;
  difficulty: PracticeDifficulty;
}) {
  const pool =
    args.topic === "random"
      ? BANK.filter((p) => p.difficulty === args.difficulty)
      : BANK.filter(
          (p) => p.topic === args.topic && p.difficulty === args.difficulty,
        );

  const chosen = pickRandom(pool.length ? pool : BANK);
  return {
    id: chosen.id,
    prompt: args.mode === "vi-en" ? chosen.vi : chosen.en,
    pair: chosen,
  };
}

