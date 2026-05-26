import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Welcome — Vietolan",
  description: "Sign in to start practicing with AI feedback.",
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-background px-4 py-10">
      <div className="pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(55%_55%_at_50%_40%,black,transparent)]">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-gradient-to-br from-indigo-400/30 via-sky-400/20 to-emerald-300/30 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-gradient-to-br from-fuchsia-400/20 via-rose-400/20 to-amber-300/20 blur-3xl" />
      </div>
      <div className="relative w-full max-w-md">{children}</div>
    </div>
  );
}

