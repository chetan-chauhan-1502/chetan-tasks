"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/lib/auth";

export function LoginForm() {
  const router = useRouter();
  const { user, ready, login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (ready && user) router.replace("/");
  }, [ready, user, router]);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError("Enter your email and password.");
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();
    if (!login(normalizedEmail, password)) {
      setError("Invalid email or password.");
      return;
    }

    toast(`Welcome, ${normalizedEmail}`);
    router.push("/");
  }

  return (
    <Card className="mx-auto mt-4 max-w-[420px] animate-rise">
      <CardHeader className="p-5 pb-2 sm:p-8 sm:pb-2">
        <CardTitle>Login</CardTitle>
        <CardDescription>Enter your email and password to manage tasks.</CardDescription>
      </CardHeader>
      <CardContent className="p-5 pt-3 sm:p-8 sm:pt-4">
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} autoFocus required />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" autoComplete="current-password" placeholder="Your password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <p role="alert" className="min-h-[18px] text-[13px] font-bold">
            {error}
          </p>
          <div className="flex flex-wrap gap-2.5">
            <Button type="submit">Login</Button>
            <Button type="button" variant="outline" asChild>
              <Link href="/">Back to list</Link>
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
