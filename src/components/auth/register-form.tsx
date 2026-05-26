"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { AuthCard } from "@/components/auth/auth-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authHydrated } from "@/features/auth/auth-slice";
import { useRegisterMutation } from "@/services/auth/auth-api";
import { useAppDispatch } from "@/store/hooks";

const schema = z
  .object({
    username: z.string().min(2, "At least 2 characters").max(24),
    email: z.string().email("Invalid email"),
    password: z.string().min(6, "At least 6 characters"),
    confirmPassword: z.string().min(6, "At least 6 characters"),
  })
  .refine((v) => v.password === v.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type FormValues = z.infer<typeof schema>;

export function RegisterForm() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [register, registerState] = useRegisterMutation();
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  async function onSubmit(values: FormValues) {
    try {
      const session = await register({
        username: values.username,
        email: values.email,
        password: values.password,
      }).unwrap();
      dispatch(authHydrated({ user: session.user }));
      toast.success("Account created!");
      router.push("/dashboard");
    } catch (err) {
      const message =
        typeof err === "object" && err && "data" in err
          ? // @ts-expect-error RTKQ error shape
            (err.data?.message as string | undefined)
          : undefined;
      toast.error(message || "Registration failed");
    }
  }

  return (
    <AuthCard
      title="Create account"
      description="Start practicing and track your progress."
      footer={
        <>
          Already have an account?{" "}
          <Link className="text-foreground underline underline-offset-4" href="/login">
            Login
          </Link>
        </>
      }
    >
      <form className="grid gap-4" onSubmit={form.handleSubmit(onSubmit)}>
        <div className="grid gap-2">
          <Label htmlFor="username">Username</Label>
          <Input id="username" autoComplete="username" {...form.register("username")} />
          {form.formState.errors.username ? (
            <p className="text-xs text-destructive">
              {form.formState.errors.username.message}
            </p>
          ) : null}
        </div>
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
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" autoComplete="new-password" {...form.register("password")} />
          {form.formState.errors.password ? (
            <p className="text-xs text-destructive">
              {form.formState.errors.password.message}
            </p>
          ) : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="confirmPassword">Confirm password</Label>
          <Input
            id="confirmPassword"
            type="password"
            autoComplete="new-password"
            {...form.register("confirmPassword")}
          />
          {form.formState.errors.confirmPassword ? (
            <p className="text-xs text-destructive">
              {form.formState.errors.confirmPassword.message}
            </p>
          ) : null}
        </div>
        <Button
          type="submit"
          className="w-full"
          disabled={registerState.isLoading}
        >
          Create account
        </Button>
      </form>
    </AuthCard>
  );
}
