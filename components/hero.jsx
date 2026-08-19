"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Play, Sparkles, TrendingDown, WalletCards } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden pb-24 pt-36 sm:pt-44">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(16,185,129,0.16),transparent_42%)]" />
      <div className="absolute inset-0 -z-10 opacity-40 [background-image:linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] [background-size:52px_52px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />

      <div className="app-container text-center">
        <span className="eyebrow"><Sparkles className="mr-2 h-3.5 w-3.5" /> AI-powered personal finance</span>
        <h1 className="mx-auto mt-7 max-w-5xl text-balance text-5xl font-extrabold tracking-[-0.055em] sm:text-7xl lg:text-[82px] lg:leading-[0.98]">
          Understand your money. <span className="gradient-title">Build a better future.</span>
        </h1>
        <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">Track every account, uncover spending patterns, and get intelligent insights that turn your financial data into confident decisions.</p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Button size="lg" asChild><Link href="/dashboard">Start for free <ArrowRight /></Link></Button>
          <Button size="lg" variant="outline" asChild><a href="#product-preview"><Play className="fill-current" /> See how it works</a></Button>
        </div>
        <div className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          {['Free to start', 'Secure by design', 'No credit card'].map((item) => <span key={item} className="flex items-center gap-1.5"><Check className="h-4 w-4 text-emerald-500" />{item}</span>)}
        </div>

        <div id="product-preview" className="relative mx-auto mt-16 max-w-6xl scroll-mt-28">
          <div className="rounded-[24px] border border-white/20 bg-slate-950 p-2 shadow-[0_40px_100px_-30px_rgba(15,23,42,0.55)] sm:p-3">
            <div className="flex items-center gap-2 px-3 py-2"><span className="h-2.5 w-2.5 rounded-full bg-red-400" /><span className="h-2.5 w-2.5 rounded-full bg-amber-400" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-400" /><span className="mx-auto h-5 w-2/5 rounded-md bg-white/10" /></div>
            <Image src="/banner.jpeg" width={1280} height={720} alt="Welth financial dashboard preview" className="rounded-xl border border-white/10" priority />
          </div>
          <div className="absolute -left-2 top-1/4 hidden items-center gap-3 rounded-2xl border bg-card/95 p-4 text-left shadow-xl backdrop-blur md:flex">
            <span className="rounded-xl bg-emerald-500/10 p-2 text-emerald-600"><TrendingDown /></span><div><p className="text-xs text-muted-foreground">Spending this month</p><p className="font-bold text-emerald-600">Down 12.4%</p></div>
          </div>
          <div className="absolute -right-2 bottom-1/4 hidden items-center gap-3 rounded-2xl border bg-card/95 p-4 text-left shadow-xl backdrop-blur md:flex">
            <span className="rounded-xl bg-sky-500/10 p-2 text-sky-500"><WalletCards /></span><div><p className="text-xs text-muted-foreground">Budget status</p><p className="font-bold">Right on track</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}
