import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-card">
      <div className="app-container grid gap-10 py-12 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="text-xl font-extrabold tracking-tight">Welth</p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-muted-foreground">A calmer, clearer way to understand your money and make confident financial decisions.</p>
        </div>
        <div className="space-y-3 text-sm">
          <p className="font-semibold">Product</p>
          <Link href="/#features" className="block text-muted-foreground hover:text-foreground">Features</Link>
          <Link href="/#how-it-works" className="block text-muted-foreground hover:text-foreground">How it works</Link>
          <Link href="/dashboard" className="block text-muted-foreground hover:text-foreground">Dashboard</Link>
        </div>
        <div className="space-y-3 text-sm">
          <p className="font-semibold">Trust</p>
          <Link href="/#security" className="block text-muted-foreground hover:text-foreground">Security</Link>
          <span className="block text-muted-foreground">Privacy</span>
          <span className="block text-muted-foreground">Terms</span>
        </div>
      </div>
      <div className="app-container border-t border-border/60 py-5 text-sm text-muted-foreground">© {new Date().getFullYear()} Welth. Built for better financial decisions.</div>
    </footer>
  );
}
