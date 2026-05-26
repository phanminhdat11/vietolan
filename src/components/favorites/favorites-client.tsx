"use client";

import Link from "next/link";
import dayjs from "dayjs";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useFavoritesQuery } from "@/services/practice/practice-api";

export function FavoritesClient() {
  const { data, isLoading } = useFavoritesQuery();
  const items = data?.items ?? [];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Favorites</CardTitle>
        <CardDescription>Saved prompts, answers, and AI rewrites.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        {isLoading ? (
          <div className="text-sm text-muted-foreground">Loading…</div>
        ) : items.length ? (
          <div className="grid gap-4">
            {items.map((item) => (
              <div key={item.id} className="rounded-[calc(var(--radius-lg)-6px)] border p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-sm font-medium">Prompt</div>
                  <div className="text-xs text-muted-foreground">
                    {dayjs(item.createdAt).format("MMM D, YYYY")}
                  </div>
                </div>
                <div className="mt-1 text-sm">{item.prompt}</div>
                <Separator className="my-3" />
                <div className="grid gap-3 md:grid-cols-3">
                  <div>
                    <div className="text-xs text-muted-foreground">Your answer</div>
                    <div className="mt-1 text-sm font-medium">{item.yourAnswer}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Better</div>
                    <div className="mt-1 text-sm font-medium">{item.betterAnswer}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Natural</div>
                    <div className="mt-1 text-sm font-medium">{item.naturalAnswer}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-between gap-4">
            <div className="text-sm text-muted-foreground">
              You haven’t saved anything yet.
            </div>
            <Button asChild variant="outline">
              <Link href="/practice">Go practice</Link>
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
