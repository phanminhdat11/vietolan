"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { AuthCard } from "@/components/auth/auth-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForgotPasswordMutation } from "@/services/auth/auth-api";

const schema = z.object({
  email: z.string().email("Invalid email"),
});

type FormValues = z.infer<typeof schema>;

export function ForgotPasswordForm() {
  const [forgotPassword, forgotState] = useForgotPasswordMutation();
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "" },
  });

  async function onSubmit(values: FormValues) {
    try {
      const res = await forgotPassword(values).unwrap();
      // Token is returned only in dev for convenience.
      // @ts-expect-error dev-only token field
      const token: string | undefined = res.token;
      if (token) {
        toast.success("Reset token generated (dev)");
        toast.message("Open reset page", {
          description: `/reset-password?token=${token}`,
        });
      } else {
        toast.success("If that email exists, a reset link was sent.");
      }
    } catch {
      toast.error("Request failed");
    }
  }

  return (
    <AuthCard
      title="Forgot password"
      description="We’ll email you a reset link."
      footer={
        <Link className="text-foreground underline underline-offset-4" href="/login">
          Back to login
        </Link>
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
        <Button type="submit" className="w-full" disabled={forgotState.isLoading}>
          Send reset link
        </Button>
      </form>
    </AuthCard>
  );
}
