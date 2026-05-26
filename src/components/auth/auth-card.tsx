import Link from "next/link";

import { LogoMark } from "@/components/common/logo-mark";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function AuthCard({
  title,
  description,
  footer,
  children,
}: {
  title: string;
  description: string;
  footer?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-4">
      <Link href="/" className="mx-auto flex w-fit items-center gap-3">
        <LogoMark />
        <div className="leading-tight">
          <div className="text-sm font-semibold tracking-tight">Vietolan</div>
          <div className="text-xs text-muted-foreground">AI writing practice</div>
        </div>
      </Link>
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">{children}</CardContent>
      </Card>
      {footer ? (
        <div className="text-center text-sm text-muted-foreground">{footer}</div>
      ) : null}
    </div>
  );
}

