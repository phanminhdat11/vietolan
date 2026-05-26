"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useProfileQuery } from "@/services/practice/practice-api";

export function ProfileClient() {
  const { data, isLoading } = useProfileQuery();

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>Account and learning stats.</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-sm text-muted-foreground">Loading…</div>
          ) : (
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-[calc(var(--radius-lg)-6px)] border p-4">
                <div className="text-sm text-muted-foreground">Level</div>
                <div className="mt-1 text-3xl font-semibold">{data?.level ?? 1}</div>
              </div>
              <div className="rounded-[calc(var(--radius-lg)-6px)] border p-4">
                <div className="text-sm text-muted-foreground">Total practices</div>
                <div className="mt-1 text-3xl font-semibold">
                  {data?.totalPractices ?? 0}
                </div>
              </div>
              <div className="rounded-[calc(var(--radius-lg)-6px)] border p-4">
                <div className="text-sm text-muted-foreground">Favorites</div>
                <div className="mt-1 text-3xl font-semibold">
                  {data?.favoriteCount ?? 0}
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Practice volume</CardTitle>
          <CardDescription>Last 14 days</CardDescription>
        </CardHeader>
        <CardContent className="h-56">
          {data?.history?.length ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.history}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="practices" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="text-sm text-muted-foreground">No data yet.</div>
          )}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Accuracy trend</CardTitle>
          <CardDescription>Last 14 days</CardDescription>
        </CardHeader>
        <CardContent className="h-56">
          {data?.history?.length ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.history}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} domain={[0, 100]} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="accuracy"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="text-sm text-muted-foreground">No data yet.</div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
