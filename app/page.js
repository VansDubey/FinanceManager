import Link from "next/link";
import { ArrowRight, CheckCircle2, LockKeyhole, ShieldCheck, Sparkles } from "lucide-react";
import { featuresData, howItWorksData } from "@/data/landing";
import HeroSection from "@/components/hero";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <div className="overflow-hidden">
      <HeroSection />

      <section className="border-y border-border/60 bg-card/70 py-8">
        <div className="app-container grid grid-cols-2 gap-6 text-center md:grid-cols-4">
          {[['One view','Across every account'],['Instant','Transaction insights'],['AI-assisted','Receipt capture'],['Always on','Budget monitoring']].map(([value,label]) => <div key={label}><p className="text-xl font-extrabold sm:text-2xl">{value}</p><p className="mt-1 text-xs text-muted-foreground sm:text-sm">{label}</p></div>)}
        </div>
      </section>

      <section id="features" className="scroll-mt-24 py-24 sm:py-32">
        <div className="app-container">
          <div className="mx-auto max-w-2xl text-center"><span className="eyebrow">Everything in one place</span><h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-5xl">Clarity for every financial decision</h2><p className="mt-5 text-lg text-muted-foreground">Powerful tools without the spreadsheet fatigue or financial jargon.</p></div>
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featuresData.map((feature, index) => <article key={feature.title} className="group rounded-2xl border border-border/70 bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl"><div className="mb-6 inline-flex rounded-2xl bg-primary/10 p-3 text-primary">{feature.icon}</div><p className="mb-2 text-lg font-bold">{feature.title}</p><p className="leading-7 text-muted-foreground">{feature.description}</p><span className="mt-6 inline-flex items-center text-sm font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">Learn more <ArrowRight className="ml-1 h-4 w-4" /></span></article>)}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-24 bg-slate-950 py-24 text-white sm:py-32">
        <div className="app-container"><div className="max-w-2xl"><span className="eyebrow border-emerald-300/20 text-emerald-300">Simple by design</span><h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-5xl">From scattered data to a clear plan</h2></div>
          <div className="mt-14 grid gap-5 md:grid-cols-3">{howItWorksData.map((step,index) => <div key={step.title} className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-7"><span className="text-5xl font-black text-white/10">0{index+1}</span><div className="my-5 inline-flex rounded-xl bg-emerald-400/10 p-3 text-emerald-300">{step.icon}</div><h3 className="text-xl font-bold">{step.title.replace(/^\d\.\s*/, '')}</h3><p className="mt-3 leading-7 text-slate-400">{step.description}</p></div>)}</div>
        </div>
      </section>

      <section id="security" className="scroll-mt-24 py-24 sm:py-32"><div className="app-container grid items-center gap-12 lg:grid-cols-2"><div><span className="eyebrow"><ShieldCheck className="mr-2 h-4 w-4" />Security first</span><h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-5xl">Your financial life deserves serious protection</h2><p className="mt-5 text-lg leading-8 text-muted-foreground">Authentication, intelligent request protection, and secure server-side data access are built into the experience.</p><div className="mt-8 space-y-4">{['Secure authentication with Clerk','Protected application routes','Server-side database access'].map(item => <p key={item} className="flex items-center gap-3 font-medium"><CheckCircle2 className="text-primary" />{item}</p>)}</div></div><div className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center rounded-[32px] border bg-card shadow-2xl"><div className="absolute inset-10 rounded-full bg-emerald-500/10 blur-2xl"/><div className="relative rounded-[28px] border border-primary/20 bg-primary/10 p-10 text-primary"><LockKeyhole className="h-24 w-24" /></div></div></div></section>

      <section className="pb-24 sm:pb-32"><div className="app-container"><div className="relative overflow-hidden rounded-[32px] bg-slate-950 px-6 py-16 text-center text-white sm:px-12"><div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(16,185,129,0.3),transparent_50%)]"/><Sparkles className="relative mx-auto mb-5 text-emerald-300"/><h2 className="relative text-3xl font-extrabold sm:text-5xl">Make your next money move count.</h2><p className="relative mx-auto mt-5 max-w-xl text-slate-300">Start tracking, planning, and building better financial habits today.</p><Button size="lg" asChild className="relative mt-8"><Link href="/dashboard">Open your dashboard <ArrowRight /></Link></Button></div></div></section>
      <Footer />
    </div>
  );
}
