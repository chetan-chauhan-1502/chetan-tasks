"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { useAuth } from "@/lib/auth";

export function SiteHeader() {
  const { user, ready, logout } = useAuth();
  const router = useRouter();

  return (
    <header className="sticky top-[env(safe-area-inset-top)] z-40 px-3 pt-2 sm:px-4">
      <div className="mx-auto flex max-w-[1180px] items-center gap-2.5 rounded-2xl border bg-card/75 py-2 pl-3.5 pr-2.5 shadow-soft backdrop-blur-xl">
        <Link href="/" className="mr-auto flex items-center gap-2.5 text-lg font-extrabold tracking-tight">
          <Image
            src="/logo.png"
            alt="Chetan Tasks logo"
            width={34}
            height={34}
            className="size-[34px] rounded-full object-cover"
          />
          <span className="max-[520px]:hidden">Chetan Tasks</span>
        </Link>

        <ThemeToggle />

        {!ready ? (
          <div className="h-9 w-20" />
        ) : user ? (
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-2 rounded-full border bg-card py-[3px] pl-[3px] pr-3 text-sm font-bold max-[520px]:pr-[3px]" title={user}>
              <span className="grid size-7 place-items-center rounded-full bg-gradient-to-br from-primary to-accent text-[13px] font-extrabold text-white">
                {user.charAt(0).toUpperCase()}
              </span>
              <span className="max-w-[110px] truncate max-[520px]:hidden">{user}</span>
            </span>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                logout();
                toast("Logged out");
                router.push("/");
              }}
            >
              Logout
            </Button>
          </div>
        ) : (
          <Button size="sm" asChild>
            <Link href="/login">Login</Link>
          </Button>
        )}
      </div>
    </header>
  );
}
