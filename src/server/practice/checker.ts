import type {
  PracticeDifficulty,
  PracticeFeedback,
  PracticeMode,
  PracticeTopic,
} from "@/features/practice/practice-slice";

function clampScore(n: number) {
  return Math.max(0, Math.min(100, Math.round(n)));
}

function avgScore(score: PracticeFeedback["score"]) {
  return (
    (score.grammar + score.vocabulary + score.naturalness + score.fluency) / 4
  );
}

function overallFromAvg(avg: number): PracticeFeedback["overall"] {
  if (avg >= 85) return "correct";
  if (avg >= 65) return "partial";
  return "incorrect";
}

function normalize(text: string) {
  return text.trim().replace(/\s+/g, " ");
}

export function checkAnswer(args: {
  promptId: string;
  prompt: string;
  mode: PracticeMode;
  topic: PracticeTopic;
  difficulty: PracticeDifficulty;
  answer: string;
}): { feedback: PracticeFeedback; scoreAvg: number } {
  const answer = normalize(args.answer);
  const issues: PracticeFeedback["issues"] = [];

  if (!answer) {
    const score = { grammar: 0, vocabulary: 0, naturalness: 0, fluency: 0 };
    const feedback: PracticeFeedback = {
      overall: "incorrect",
      score,
      issues: [{ kind: "empty", message: "Please write an answer before checking." }],
      betterAnswer: "",
      naturalAnswer: "",
    };
    return { feedback, scoreAvg: avgScore(score) };
  }

  let grammar = 86;
  let vocabulary = 82;
  let naturalness = 80;
  let fluency = 84;

  const lower = answer.toLowerCase();
  if (args.mode === "vi-en") {
    if (lower.includes("go to coffee")) {
      issues.push({
        kind: "grammar",
        message: "In English, we usually say “go for coffee”, not “go to coffee”.",
      });
      grammar -= 12;
      naturalness -= 10;
    }
    if (!/[.!?]$/.test(answer)) {
      issues.push({
        kind: "mechanics",
        message: "Add punctuation at the end (., !, or ?).",
      });
      grammar -= 4;
      fluency -= 2;
    }
    if (lower.includes("with my friend") && !lower.includes("friends")) {
      issues.push({
        kind: "vocabulary",
        message:
          "If you mean more than one friend, use “with my friends”. If only one, “with a friend” sounds more natural.",
      });
      vocabulary -= 4;
      naturalness -= 3;
    }
  } else {
    // en-vi heuristics
    if (answer.length < 6) {
      issues.push({
        kind: "fluency",
        message: "Try a fuller Vietnamese sentence.",
      });
      fluency -= 10;
      naturalness -= 8;
    }
  }

  const score = {
    grammar: clampScore(grammar),
    vocabulary: clampScore(vocabulary),
    naturalness: clampScore(naturalness),
    fluency: clampScore(fluency),
  };

  const scoreAvg = avgScore(score);

  const defaults = {
    betterAnswer:
      args.mode === "vi-en"
        ? answer.replace(/go to coffee/gi, "go for coffee")
        : answer,
    naturalAnswer:
      args.mode === "vi-en"
        ? `On weekends, ${answer.replace(/^[Ii]\s+/, "")}`
        : answer,
  };

  if (args.promptId === "daily_1_easy" && args.mode === "vi-en") {
    defaults.betterAnswer = "I usually go for coffee with my friends.";
    defaults.naturalAnswer = "On weekends, I usually grab coffee with friends.";
  }

  const feedback: PracticeFeedback = {
    overall: overallFromAvg(scoreAvg),
    score,
    issues,
    betterAnswer: defaults.betterAnswer,
    naturalAnswer: defaults.naturalAnswer,
  };

  return { feedback, scoreAvg };
}

