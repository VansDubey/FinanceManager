import { ArrowDownRight, ArrowUpRight, PiggyBank, Wallet } from "lucide-react";
import { formatCurrency } from "@/lib/format";

export function FinancialSummary({ accounts, transactions }) {
  const now = new Date();
  const current = transactions.filter((item) => { const date = new Date(item.date); return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear(); });
  const income = current.filter((item) => item.type === "INCOME").reduce((sum,item) => sum + Number(item.amount), 0);
  const expenses = current.filter((item) => item.type === "EXPENSE").reduce((sum,item) => sum + Number(item.amount), 0);
  const balance = accounts.reduce((sum,item) => sum + Number(item.balance), 0);
  const savingsRate = income > 0 ? Math.max(0, ((income - expenses) / income) * 100) : 0;
  const cards = [
    { label: "Total balance", value: formatCurrency(balance), note: `${accounts.length} connected account${accounts.length === 1 ? '' : 's'}`, icon: Wallet, tone: "text-sky-600 bg-sky-500/10" },
    { label: "Income this month", value: formatCurrency(income), note: "Money coming in", icon: ArrowUpRight, tone: "text-emerald-600 bg-emerald-500/10" },
    { label: "Expenses this month", value: formatCurrency(expenses), note: "Money going out", icon: ArrowDownRight, tone: "text-rose-600 bg-rose-500/10" },
    { label: "Savings rate", value: `${savingsRate.toFixed(1)}%`, note: income ? "Of monthly income" : "Add income to calculate", icon: PiggyBank, tone: "text-amber-600 bg-amber-500/10" },
  ];
  return <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{cards.map(({label,value,note,icon:Icon,tone}) => <div key={label} className="rounded-2xl border border-border/70 bg-card p-5 shadow-sm"><div className="flex items-center justify-between"><p className="text-sm font-medium text-muted-foreground">{label}</p><span className={`rounded-xl p-2 ${tone}`}><Icon className="h-4 w-4" /></span></div><p className="mt-4 truncate text-2xl font-extrabold tabular-nums">{value}</p><p className="mt-1 text-xs text-muted-foreground">{note}</p></div>)}</div>;
}
