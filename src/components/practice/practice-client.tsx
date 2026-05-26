"use client";

import * as React from "react";
import { BookmarkPlus, Sparkles } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import {
  practiceFeedbackSet,
  practicePromptSet,
  practiceSettingsUpdated,
  type PracticeDifficulty,
  type PracticeMode,
  type PracticeTopic,
} from "@/features/practice/practice-slice";
import {
  useCheckAnswerMutation,
  useFavoriteAddMutation,
  useGeneratePromptMutation,
} from "@/services/practice/practice-api";
import { useAppDispatch, useAppSelector } from "@/store/hooks";

export function PracticeClient() {
  const dispatch = useAppDispatch();
  const { mode, topic, difficulty, currentPrompt, lastFeedback } = useAppSelector(
    (s) => s.practice,
  );

  const [answer, setAnswer] = React.useState("");
  const [generatePrompt, genState] = useGeneratePromptMutation();
  const [checkAnswer, checkState] = useCheckAnswerMutation();
  const [favoriteAdd, favState] = useFavoriteAddMutation();

  const loading = genState.isLoading || checkState.isLoading;

  async function onGenerate() {
    try {
      const prompt = await generatePrompt({ mode, topic, difficulty }).unwrap();
      dispatch(practicePromptSet(prompt));
      setAnswer("");
    } catch (err) {
      const message =
        typeof err === "object" && err && "data" in err
          ? // @ts-expect-error RTKQ error shape
            (err.data?.message as string | undefined)
          : undefined;
      toast.error(message || "Failed to generate prompt");
    }
  }

  async function onCheck() {
    if (!currentPrompt) {
      toast.error("Generate a prompt first");
      return;
    }
    try {
      const res = await checkAnswer({
        promptId: currentPrompt.id,
        prompt: currentPrompt.prompt,
        mode,
        topic,
        difficulty,
        answer,
      }).unwrap();
      dispatch(practiceFeedbackSet(res.feedback));
      toast.success("Checked");
    } catch (err) {
      const message =
        typeof err === "object" && err && "data" in err
          ? // @ts-expect-error RTKQ error shape
            (err.data?.message as string | undefined)
          : undefined;
      toast.error(message || "Check failed");
    }
  }

  async function onSaveFavorite() {
    if (!currentPrompt || !lastFeedback) return;
    if (!answer.trim()) return;
    try {
      await favoriteAdd({
        promptId: currentPrompt.id,
        prompt: currentPrompt.prompt,
        yourAnswer: answer.trim(),
        betterAnswer: lastFeedback.betterAnswer,
        naturalAnswer: lastFeedback.naturalAnswer,
      }).unwrap();
      toast.success("Saved to favorites");
    } catch {
      toast.error("Could not save favorite");
    }
  }

  React.useEffect(() => {
    if (currentPrompt) return;
    // Defer the initial generate to avoid sync state updates inside the effect body.
    const t = window.setTimeout(() => {
      void onGenerate();
    }, 0);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPrompt]);

  return (
    <div className="grid gap-4">
      <Card className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-emerald-500/10" />
        <CardHeader className="relative">
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="size-4 text-indigo-500" />
            Practice
          </CardTitle>
          <CardDescription>
            Choose mode/topic/difficulty, then submit for AI feedback.
          </CardDescription>
        </CardHeader>
        <CardContent className="relative grid gap-3">
          <div className="grid gap-3 md:grid-cols-3">
            <div className="grid gap-2">
              <div className="text-sm font-medium">Mode</div>
              <select
                className="h-10 rounded-[calc(var(--radius-lg)-4px)] border bg-background px-3 text-sm"
                value={mode}
                onChange={(e) =>
                  dispatch(
                    practiceSettingsUpdated({
                      mode: e.target.value as PracticeMode,
                      topic,
                      difficulty,
                    }),
                  )
                }
              >
                <option value="vi-en">Vietnamese → English</option>
                <option value="en-vi">English → Vietnamese</option>
              </select>
            </div>
            <div className="grid gap-2">
              <div className="text-sm font-medium">Topic</div>
              <select
                className="h-10 rounded-[calc(var(--radius-lg)-4px)] border bg-background px-3 text-sm"
                value={topic}
                onChange={(e) =>
                  dispatch(
                    practiceSettingsUpdated({
                      mode,
                      topic: e.target.value as PracticeTopic,
                      difficulty,
                    }),
                  )
                }
              >
                <option value="daily">Daily Conversation</option>
                <option value="business">Business</option>
                <option value="travel">Travel</option>
                <option value="technology">Technology</option>
                <option value="education">Education</option>
                <option value="love">Love</option>
                <option value="weather">Weather</option>
                <option value="interview">Interview</option>
                <option value="ielts">IELTS</option>
                <option value="random">Random</option>
              </select>
            </div>
            <div className="grid gap-2">
              <div className="text-sm font-medium">Difficulty</div>
              <select
                className="h-10 rounded-[calc(var(--radius-lg)-4px)] border bg-background px-3 text-sm"
                value={difficulty}
                onChange={(e) =>
                  dispatch(
                    practiceSettingsUpdated({
                      mode,
                      topic,
                      difficulty: e.target.value as PracticeDifficulty,
                    }),
                  )
                }
              >
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-sm text-muted-foreground">
              Tip: focus on meaning first, then naturalness.
            </div>
            <Button variant="outline" type="button" onClick={onGenerate} disabled={loading}>
              New prompt
            </Button>
          </div>

          <div className="rounded-[calc(var(--radius-lg)-6px)] border bg-background/60 p-3 text-sm">
            <div className="text-muted-foreground">Prompt</div>
            <div className="mt-1 font-medium">
              {currentPrompt?.prompt ?? "Generating…"}
            </div>
          </div>
          <Textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Write your answer here…"
          />
          <div className="flex items-center justify-end gap-2">
            <Button variant="outline" type="button" onClick={() => setAnswer("")}>
              Clear
            </Button>
            <Button type="button" onClick={onCheck} disabled={loading || !answer.trim()}>
              {checkState.isLoading ? "Checking…" : "Check answer"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {lastFeedback ? (
        <Card>
          <CardHeader>
            <CardTitle>Feedback</CardTitle>
            <CardDescription>
              {lastFeedback.overall === "correct"
                ? "Nice — this reads naturally."
                : lastFeedback.overall === "partial"
                  ? "Good attempt — here’s how to improve."
                  : "Let’s fix this step by step."}
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid gap-3 md:grid-cols-2">
              <div className="grid gap-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Grammar</span>
                  <span className="font-medium">{lastFeedback.score.grammar}</span>
                </div>
                <Progress value={lastFeedback.score.grammar} />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Vocabulary</span>
                  <span className="font-medium">{lastFeedback.score.vocabulary}</span>
                </div>
                <Progress value={lastFeedback.score.vocabulary} />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Naturalness</span>
                  <span className="font-medium">{lastFeedback.score.naturalness}</span>
                </div>
                <Progress value={lastFeedback.score.naturalness} />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Fluency</span>
                  <span className="font-medium">{lastFeedback.score.fluency}</span>
                </div>
                <Progress value={lastFeedback.score.fluency} />
              </div>
            </div>

            {lastFeedback.issues.length ? (
              <div className="rounded-[calc(var(--radius-lg)-6px)] border bg-muted/30 p-4">
                <div className="text-sm font-medium">Issues</div>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                  {lastFeedback.issues.map((i, idx) => (
                    <li key={idx}>
                      <span className="font-medium text-foreground">
                        {i.kind}
                      </span>
                      : {i.message}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="grid gap-3 md:grid-cols-2">
              <div className="rounded-[calc(var(--radius-lg)-6px)] border bg-background p-4 text-sm">
                <div className="text-muted-foreground">Better</div>
                <div className="mt-1 font-medium">{lastFeedback.betterAnswer}</div>
              </div>
              <div className="rounded-[calc(var(--radius-lg)-6px)] border bg-background p-4 text-sm">
                <div className="text-muted-foreground">Natural</div>
                <div className="mt-1 font-medium">{lastFeedback.naturalAnswer}</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={onSaveFavorite}
                disabled={favState.isLoading}
              >
                <BookmarkPlus className="mr-1" />
                Save favorite
              </Button>
              <Button type="button" onClick={onGenerate} disabled={loading}>
                Next
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
