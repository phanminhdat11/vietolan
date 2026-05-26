"use client";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useDashboardQuery } from "@/services/practice/practice-api";

export function DashboardClient() {
  const { data, isLoading } = useDashboardQuery();

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Dashboard</CardTitle>
          <CardDescription>Your progress at a glance.</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-sm text-muted-foreground">Loading…</div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-sm text-muted-foreground">
                Recommended:{" "}
                <span className="font-medium text-foreground">
                  {data?.recommended.topic} ({data?.recommended.difficulty})
                </span>
              </div>
              <Button asChild variant="outline">
                <Link href="/practice">Practice now</Link>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Today’s streak</CardTitle>
          <CardDescription>Keep the chain going.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-semibold">{data?.todayStreak ?? 0}</div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Accuracy</CardTitle>
          <CardDescription>Last 30 practices</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-semibold">{data?.accuracy ?? 0}%</div>
          <div className="mt-3">
            <Progress value={data?.accuracy ?? 0} />
          </div>
        </CardContent>
      </Card>
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Weak topics</CardTitle>
          <CardDescription>Where to focus next.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3">
          {data?.weakTopics?.length ? (
            data.weakTopics.map((t) => (
              <div key={t.topic} className="grid gap-2">
                <div className="flex items-center justify-between text-sm">
                  <div className="font-medium">{t.topic}</div>
                  <div className="text-muted-foreground">{t.accuracy}%</div>
                </div>
                <Progress value={t.accuracy} />
              </div>
            ))
          ) : (
            <div className="text-sm text-muted-foreground">
              Do a few practices to see insights.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
