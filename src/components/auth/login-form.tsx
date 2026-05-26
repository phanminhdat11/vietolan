"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { AuthCard } from "@/components/auth/auth-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authHydrated } from "@/features/auth/auth-slice";
import { useLoginMutation } from "@/services/auth/auth-api";
import { useAppDispatch } from "@/store/hooks";

const schema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "At least 6 characters"),
});

type FormValues = z.infer<typeof schema>;

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();
  const [login, loginState] = useLoginMutation();
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "" },
  });

  async function onSubmit(values: FormValues) {
    try {
      const session = await login(values).unwrap();
      dispatch(authHydrated({ user: session.user }));
      toast.success("Welcome back!");
      const next = searchParams.get("next");
      router.push(next || "/dashboard");
    } catch (err) {
      const message =
        typeof err === "object" && err && "data" in err
          ? // @ts-expect-error RTKQ error shape
            (err.data?.message as string | undefined)
          : undefined;
      toast.error(message || "Login failed");
    }
  }

  return (
    <AuthCard
      title="Login"
      description="Welcome back. Continue your streak."
      footer={
        <>
          No account?{" "}
          <Link className="text-foreground underline underline-offset-4" href="/register">
            Create one
          </Link>
        </>
      }
    >
      <form className="grid gap-4" onSubmit={form.handleSubmit(onSubmit)}>
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" autoComplete="email" {...form.register("email")} />
          {form.formState.errors.email ? (
            <p className="text-xs text-destructive">
              {form.formState.errors.email.message}
            </p>
          ) : null}
        </div>
        <div className="grid gap-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>
            <Link className="text-xs text-muted-foreground hover:underline" href="/forgot-password">
              Forgot password?
            </Link>
          </div>
          <Input id="password" type="password" autoComplete="current-password" {...form.register("password")} />
          {form.formState.errors.password ? (
            <p className="text-xs text-destructive">
              {form.formState.errors.password.message}
            </p>
          ) : null}
        </div>
        <Button type="submit" className="w-full" disabled={loginState.isLoading}>
          Login
        </Button>
      </form>
    </AuthCard>
  );
}
