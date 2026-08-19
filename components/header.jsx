import { ArrowRight, LayoutDashboard, PenLine } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { checkUser } from "@/lib/checkUser";

export default async function Header() {
  await checkUser();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <nav className="app-container flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Welth home">
          <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-white p-1.5 shadow-sm ring-1 ring-border/70">
            <Image src="/logo-sm.png" alt="" width={32} height={32} className="h-full w-full object-contain" priority />
          </span>
          <span className="text-xl font-extrabold tracking-[-0.04em] text-foreground">Welth</span>
        </Link>

        <div className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
          <SignedOut>
            <Link href="/#features" className="transition-colors hover:text-foreground">Features</Link>
            <Link href="/#how-it-works" className="transition-colors hover:text-foreground">How it works</Link>
            <Link href="/#security" className="transition-colors hover:text-foreground">Security</Link>
          </SignedOut>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <SignedIn>
            <Button variant="ghost" asChild className="hidden sm:inline-flex">
              <Link href="/dashboard"><LayoutDashboard /> Dashboard</Link>
            </Button>
            <Button asChild>
              <Link href="/transaction/create"><PenLine /><span className="hidden sm:inline">Add transaction</span></Link>
            </Button>
            <UserButton appearance={{ elements: { avatarBox: "h-10 w-10" } }} />
          </SignedIn>
          <SignedOut>
            <SignInButton forceRedirectUrl="/dashboard"><Button variant="ghost">Sign in</Button></SignInButton>
            <Button asChild className="hidden sm:inline-flex">
              <Link href="/dashboard">Get started <ArrowRight /></Link>
            </Button>
          </SignedOut>
        </div>
      </nav>
    </header>
  );
}
