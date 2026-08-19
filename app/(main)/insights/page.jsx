import { ArrowDownRight, ArrowRight, ArrowUpRight, CalendarClock, CircleDollarSign, Lightbulb, PiggyBank, Sparkles, Target, TrendingUp, WalletCards } from "lucide-react";
import Link from "next/link";
import { getFinancialSnapshot } from "@/actions/dashboard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { formatCurrency } from "@/lib/format";

function monthBounds(offset = 0) {
  const now = new Date();
  return {
    start: new Date(now.getFullYear(), now.getMonth() + offset, 1),
    end: new Date(now.getFullYear(), now.getMonth() + offset + 1, 1),
  };
}

function inRange(transaction, range) {
  const date = new Date(transaction.date);
  return date >= range.start && date < range.end;
}

export default async function InsightsPage() {
  const { transactions = [], budgetData } = await getFinancialSnapshot();
  const current = transactions.filter((item) => inRange(item, monthBounds()));
  const previous = transactions.filter((item) => inRange(item, monthBounds(-1)));
  const sum = (items, type) => items.filter((item) => item.type === type).reduce((total, item) => total + Number(item.amount), 0);
  const income = sum(current, "INCOME");
  const expenses = sum(current, "EXPENSE");
  const previousExpenses = sum(previous, "EXPENSE");
  const savings = income - expenses;
  const savingsRate = income > 0 ? (savings / income) * 100 : 0;
  const expenseChange = previousExpenses > 0 ? ((expenses - previousExpenses) / previousExpenses) * 100 : 0;
  const budgetAmount = Number(budgetData?.budget?.amount || 0);
  const budgetUsed = budgetAmount > 0 ? (Number(budgetData?.currentExpenses || 0) / budgetAmount) * 100 : 0;
  const now = new Date();
  const projectedSpend = (expenses / Math.max(1, now.getDate())) * new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const healthScore = Math.round(Math.max(0, Math.min(100, 45 + Math.min(25, Math.max(-15, savingsRate / 2)) + (budgetAmount ? Math.max(-20, 20 - Math.max(0, budgetUsed - 70)) : 0) + (expenseChange <= 0 ? 10 : Math.max(-10, 10 - expenseChange)))));
  const groupExpenses = (items) => items.filter((item) => item.type === "EXPENSE").reduce((result, item) => ({ ...result, [item.category]: (result[item.category] || 0) + Number(item.amount) }), {});
  const currentCategories = groupExpenses(current);
  const previousCategories = groupExpenses(previous);
  const categoryChanges = Object.entries(currentCategories).map(([name, amount]) => ({
    name,
    amount,
    change: previousCategories[name] ? ((amount - previousCategories[name]) / previousCategories[name]) * 100 : null,
  })).sort((a, b) => b.amount - a.amount).slice(0, 5);
  const recurring = transactions.filter((item) => item.isRecurring).sort((a, b) => new Date(a.nextRecurringDate || a.date) - new Date(b.nextRecurringDate || b.date)).slice(0, 4);
  const topCategory = categoryChanges[0];

  return (
    <div className="space-y-6">
      <div>
        <span className="eyebrow"><Sparkles className="mr-2 h-4 w-4" />Financial intelligence</span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">Insights</h1>
        <p className="mt-2 text-muted-foreground">Patterns, forecasts, and practical next steps based on your activity.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-slate-950 text-white"><CardContent className="p-6"><div className="flex items-center justify-between"><p className="text-sm text-slate-400">Financial health</p><Target className="text-emerald-300" /></div><p className="mt-5 text-5xl font-black">{healthScore}<span className="text-xl text-slate-500">/100</span></p><p className="mt-3 text-sm text-slate-300">{healthScore >= 75 ? "Strong financial momentum" : healthScore >= 50 ? "A solid base with room to improve" : "Focus on cash flow and budget consistency"}</p></CardContent></Card>
        <Card><CardContent className="p-6"><div className="flex items-center justify-between"><p className="text-sm text-muted-foreground">Savings this month</p><PiggyBank className="text-primary" /></div><p className="mt-5 text-3xl font-extrabold tabular-nums">{formatCurrency(savings)}</p><p className={`mt-3 flex items-center text-sm font-semibold ${savingsRate >= 0 ? "text-emerald-600" : "text-rose-600"}`}>{savingsRate >= 0 ? <ArrowUpRight className="mr-1 h-4 w-4" /> : <ArrowDownRight className="mr-1 h-4 w-4" />}{savingsRate.toFixed(1)}% of income</p></CardContent></Card>
        <Card><CardContent className="p-6"><div className="flex items-center justify-between"><p className="text-sm text-muted-foreground">Projected spending</p><TrendingUp className="text-sky-500" /></div><p className="mt-5 text-3xl font-extrabold tabular-nums">{formatCurrency(projectedSpend)}</p><p className="mt-3 text-sm text-muted-foreground">Estimated month-end total</p></CardContent></Card>
      </div>

      <Card><CardHeader><CardTitle className="flex items-center gap-2"><Lightbulb className="text-amber-500" />Your monthly summary</CardTitle></CardHeader><CardContent className="grid gap-3 md:grid-cols-3"><Insight label="Cash flow" text={`You received ${formatCurrency(income)} and spent ${formatCurrency(expenses)} this month.`} /><Insight label="Spending trend" text={`Expenses are ${Math.abs(expenseChange).toFixed(1)}% ${expenseChange <= 0 ? "lower" : "higher"} than last month.`} /><Insight label="Top opportunity" text={topCategory ? `${topCategory.name} is your largest category at ${formatCurrency(topCategory.amount)}.` : "Add expenses to receive category recommendations."} /></CardContent></Card>

      <div className="grid gap-5 xl:grid-cols-2">
        <Card><CardHeader><CardTitle>Spending changes</CardTitle><p className="text-sm text-muted-foreground">Top categories compared with last month</p></CardHeader><CardContent className="space-y-3">{categoryChanges.length ? categoryChanges.map((item) => <div key={item.name} className="flex items-center rounded-xl border p-3"><span className="mr-3 rounded-xl bg-primary/10 p-2 text-primary"><CircleDollarSign className="h-4 w-4" /></span><div className="min-w-0 flex-1"><p className="capitalize font-semibold">{item.name}</p><p className="text-xs text-muted-foreground">{formatCurrency(item.amount)} this month</p></div><span className={`text-sm font-bold ${item.change === null ? "text-muted-foreground" : item.change <= 0 ? "text-emerald-600" : "text-rose-600"}`}>{item.change === null ? "New" : `${item.change > 0 ? "+" : ""}${item.change.toFixed(0)}%`}</span></div>) : <EmptyState text="Add transactions to compare spending categories." />}</CardContent></Card>
        <Card><CardHeader><CardTitle>Budget forecast</CardTitle><p className="text-sm text-muted-foreground">Your estimated position at month end</p></CardHeader><CardContent>{budgetAmount ? <div className="space-y-5"><div className="flex items-end justify-between"><div><p className="text-sm text-muted-foreground">Projected</p><p className="text-3xl font-extrabold tabular-nums">{formatCurrency(projectedSpend)}</p></div><p className={`text-sm font-bold ${projectedSpend > budgetAmount ? "text-rose-600" : "text-emerald-600"}`}>{projectedSpend > budgetAmount ? `${formatCurrency(projectedSpend - budgetAmount)} over` : `${formatCurrency(budgetAmount - projectedSpend)} under`}</p></div><Progress value={Math.min(100, (projectedSpend / budgetAmount) * 100)} className="h-3" extraStyles={projectedSpend > budgetAmount ? "bg-rose-500" : "bg-emerald-500"} /><p className="text-sm leading-6 text-muted-foreground">You have used {budgetUsed.toFixed(1)}% of your {formatCurrency(budgetAmount)} budget. This forecast is based on average daily spending.</p></div> : <EmptyState text="Set a monthly budget to unlock spending forecasts." />}</CardContent></Card>
      </div>

      <Card><CardHeader className="flex flex-row items-center justify-between"><div><CardTitle>Recurring payments</CardTitle><p className="mt-1 text-sm text-muted-foreground">Upcoming automated activity</p></div><CalendarClock className="text-primary" /></CardHeader><CardContent>{recurring.length ? <div className="grid gap-3 sm:grid-cols-2">{recurring.map((item) => <div key={item.id} className="flex items-center rounded-xl border p-4"><span className="rounded-xl bg-sky-500/10 p-2 text-sky-500"><WalletCards className="h-4 w-4" /></span><div className="ml-3 min-w-0 flex-1"><p className="truncate font-semibold">{item.description || item.category}</p><p className="text-xs capitalize text-muted-foreground">{String(item.recurringInterval).toLowerCase()}</p></div><p className="font-bold tabular-nums">{formatCurrency(item.amount)}</p></div>)}</div> : <div className="flex items-center justify-between gap-4 rounded-xl bg-muted/60 p-5"><p className="text-sm text-muted-foreground">No recurring transactions configured yet.</p><Button variant="outline" asChild><Link href="/transaction/create">Add one <ArrowRight /></Link></Button></div>}</CardContent></Card>
      <p className="text-center text-xs text-muted-foreground">Forecasts are estimates based on recorded transactions and are not financial advice.</p>
    </div>
  );
}

function Insight({ label, text }) {
  return <div className="rounded-xl bg-muted/60 p-4"><p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{label}</p><p className="mt-2 text-sm leading-6">{text}</p></div>;
}

function EmptyState({ text }) {
  return <div className="flex min-h-36 items-center justify-center rounded-xl border border-dashed p-6 text-center text-sm text-muted-foreground">{text}</div>;
}
