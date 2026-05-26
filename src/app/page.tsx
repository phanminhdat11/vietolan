import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import { LogoMark } from "@/components/common/logo-mark";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function Home() {
  return (
    <main className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-80 [mask-image:radial-gradient(55%_55%_at_50%_30%,black,transparent)]">
        <div className="absolute -left-24 top-8 h-80 w-80 rounded-full bg-gradient-to-br from-indigo-500/25 via-sky-500/15 to-emerald-500/25 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-gradient-to-br from-fuchsia-500/15 via-rose-500/15 to-amber-500/15 blur-3xl" />
      </div>

      <header className="relative mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <LogoMark />
          <div className="font-semibold tracking-tight">Vietolan</div>
        </div>
        <div className="flex items-center gap-2">
          <Button asChild variant="ghost">
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/register">
              Get started <ArrowRight className="ml-1" />
            </Link>
          </Button>
        </div>
      </header>

      <section className="relative mx-auto grid w-full max-w-6xl gap-10 px-6 pb-16 pt-6 md:grid-cols-2 md:items-center md:pt-10">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1 text-sm text-muted-foreground backdrop-blur">
            <Sparkles className="size-4 text-indigo-500" />
            AI feedback + premium UX
          </div>
          <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-5xl">
            Practice Vietnamese ↔ English rewriting, with AI that explains and improves.
          </h1>
          <p className="text-pretty text-base leading-7 text-muted-foreground md:text-lg">
            Choose a topic and difficulty, write your answer, then get error highlights,
            natural rewrites, and a score breakdown for grammar, vocabulary, fluency, and naturalness.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/practice">
                Start practicing <ArrowRight className="ml-1" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/dashboard">View dashboard</Link>
            </Button>
          </div>
          <div className="text-sm text-muted-foreground">
            JWT-ready auth, RTK Query data layer, and a design system inspired by shadcn/ui.
          </div>
        </div>

        <div className="grid gap-4">
          <Card className="relative overflow-hidden p-5">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-emerald-500/10" />
            <div className="relative space-y-3">
              <div className="text-sm font-medium text-muted-foreground">Prompt</div>
              <div className="text-base font-semibold">“Bạn thường làm gì vào cuối tuần?”</div>
              <div className="rounded-[calc(var(--radius-lg)-6px)] border bg-background/60 p-3 text-sm">
                <div className="text-muted-foreground">Your answer</div>
                <div className="mt-1 font-medium">I usually go to coffee with my friend.</div>
              </div>
              <div className="rounded-[calc(var(--radius-lg)-6px)] border bg-background/60 p-3 text-sm">
                <div className="text-muted-foreground">AI feedback</div>
                <div className="mt-1">
                  <span className="font-medium text-destructive">Grammar:</span>{" "}
                  “go for coffee” is more natural.
                </div>
                <div className="mt-2 font-medium">
                  Better:{" "}
                  <span className="text-foreground">
                    I usually go for coffee with my friends.
                  </span>
                </div>
              </div>
            </div>
          </Card>
          <div className="grid grid-cols-2 gap-4">
            <Card className="p-5">
              <div className="text-sm text-muted-foreground">Today’s streak</div>
              <div className="mt-2 text-3xl font-semibold">3</div>
            </Card>
            <Card className="p-5">
              <div className="text-sm text-muted-foreground">Accuracy</div>
              <div className="mt-2 text-3xl font-semibold">82%</div>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
}
