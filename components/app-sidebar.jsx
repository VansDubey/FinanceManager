"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, LayoutDashboard, PlusCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/transaction/create", label: "Add transaction", icon: PlusCircle },
  { href: "/insights", label: "Insights", icon: BarChart3 },
];

export function AppSidebar() {
  const pathname = usePathname();
  return (
    <>
      <aside className="sticky top-28 hidden h-[calc(100vh-8rem)] w-60 shrink-0 flex-col justify-between rounded-2xl border border-border/70 bg-card p-3 shadow-sm lg:flex">
        <div><p className="px-3 pb-3 pt-2 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">Workspace</p><nav className="space-y-1">{items.map(({ href,label,icon:Icon }) => { const active = pathname === href; return <Link key={href} href={href} className={cn("flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground", active && "bg-primary/10 text-primary")}><Icon className="h-4 w-4" />{label}</Link>; })}</nav></div>
      </aside>
      <nav className="fixed inset-x-3 bottom-3 z-40 flex justify-around rounded-2xl border bg-card/95 p-2 shadow-2xl backdrop-blur lg:hidden">{items.map(({href,label,icon:Icon}) => <Link key={href} href={href} className="flex min-w-20 flex-col items-center gap-1 rounded-xl px-2 py-1.5 text-[10px] font-semibold text-muted-foreground hover:bg-accent hover:text-primary"><Icon className="h-5 w-5" />{label.split(' ')[0]}</Link>)}</nav>
    </>
  );
}
