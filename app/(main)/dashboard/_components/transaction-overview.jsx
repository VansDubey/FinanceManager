"use client";

import { useState } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { format } from "date-fns";
import { ArrowDownRight, ArrowUpRight, Car, Film, Home, MoreHorizontal, ReceiptText, ShoppingBag, Utensils, Wallet } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/format";

const COLORS = ["#10b981", "#38bdf8", "#f59e0b", "#fb7185", "#8b5cf6", "#94a3b8"];
const categoryIcons = { food: Utensils, transportation: Car, shopping: ShoppingBag, housing: Home, entertainment: Film, salary: Wallet };
function CategoryIcon({ category }) { const Icon = categoryIcons[String(category).toLowerCase()] || ReceiptText; return <span className="rounded-xl bg-muted p-2.5 text-muted-foreground"><Icon className="h-4 w-4" /></span>; }

export function DashboardOverview({ accounts, transactions }) {
  const [selectedAccountId, setSelectedAccountId] = useState(accounts.find((a) => a.isDefault)?.id || accounts[0]?.id || "");
  const accountTransactions = transactions.filter((item) => item.accountId === selectedAccountId);
  const recent = [...accountTransactions].sort((a,b) => new Date(b.date)-new Date(a.date)).slice(0,5);
  const now = new Date();
  const grouped = accountTransactions.filter((item) => { const date = new Date(item.date); return item.type === "EXPENSE" && date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear(); }).reduce((result,item) => ({ ...result, [item.category]: (result[item.category] || 0) + Number(item.amount) }), {});
  const raw = Object.entries(grouped).sort((a,b) => b[1]-a[1]);
  const chartData = raw.slice(0,5).map(([name,value]) => ({name,value}));
  if (raw.length > 5) chartData.push({ name: "Other", value: raw.slice(5).reduce((sum,item) => sum + item[1],0) });
  const total = chartData.reduce((sum,item) => sum + item.value,0);
  return <div className="grid gap-5 xl:grid-cols-5">
    <Card className="xl:col-span-3"><CardHeader className="flex flex-row items-center justify-between space-y-0"><div><CardTitle className="text-lg">Recent activity</CardTitle><p className="mt-1 text-sm text-muted-foreground">Your five latest transactions</p></div>{accounts.length > 0 && <Select value={selectedAccountId} onValueChange={setSelectedAccountId}><SelectTrigger className="w-[150px]"><SelectValue /></SelectTrigger><SelectContent>{accounts.map(account => <SelectItem key={account.id} value={account.id}>{account.name}</SelectItem>)}</SelectContent></Select>}</CardHeader><CardContent className="space-y-1">{recent.length ? recent.map(item => <div key={item.id} className="flex items-center gap-3 rounded-xl px-2 py-3 transition-colors hover:bg-muted/70"><CategoryIcon category={item.category}/><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{item.description || item.category}</p><p className="text-xs capitalize text-muted-foreground">{item.category} · {format(new Date(item.date), "MMM d")}</p></div><p className={`flex items-center text-sm font-bold tabular-nums ${item.type === 'EXPENSE' ? 'text-rose-600' : 'text-emerald-600'}`}>{item.type === 'EXPENSE' ? <ArrowDownRight className="mr-1 h-4 w-4"/> : <ArrowUpRight className="mr-1 h-4 w-4"/>}{item.type === 'EXPENSE' ? '-' : '+'}{formatCurrency(item.amount)}</p></div>) : <div className="flex flex-col items-center py-12 text-center"><span className="rounded-2xl bg-muted p-4"><ReceiptText className="h-6 w-6 text-muted-foreground"/></span><p className="mt-4 font-semibold">No activity yet</p><p className="mt-1 text-sm text-muted-foreground">Add a transaction to see it here.</p></div>}</CardContent></Card>
    <Card className="xl:col-span-2"><CardHeader><CardTitle className="text-lg">Spending by category</CardTitle><p className="text-sm text-muted-foreground">This month&apos;s top categories</p></CardHeader><CardContent>{chartData.length ? <><div className="relative h-52"><ResponsiveContainer><PieChart><Pie data={chartData} dataKey="value" nameKey="name" innerRadius={62} outerRadius={86} paddingAngle={3} stroke="none">{chartData.map((item,index) => <Cell key={item.name} fill={COLORS[index%COLORS.length]}/>)}</Pie><Tooltip formatter={(value) => formatCurrency(value)} contentStyle={{borderRadius:14,border:"1px solid hsl(var(--border))",background:"hsl(var(--card))"}}/></PieChart></ResponsiveContainer><div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"><span className="text-xs text-muted-foreground">Total spent</span><strong className="text-xl tabular-nums">{formatCurrency(total)}</strong></div></div><div className="space-y-2">{chartData.map((item,index) => <div key={item.name} className="flex items-center text-sm"><span className="mr-2 h-2.5 w-2.5 rounded-full" style={{background:COLORS[index%COLORS.length]}}/><span className="flex-1 capitalize text-muted-foreground">{item.name}</span><span className="font-semibold tabular-nums">{total ? ((item.value/total)*100).toFixed(0) : 0}%</span></div>)}</div></> : <div className="flex flex-col items-center py-12 text-center"><MoreHorizontal className="h-8 w-8 text-muted-foreground"/><p className="mt-3 font-semibold">No expenses this month</p><p className="text-sm text-muted-foreground">Your category breakdown will appear here.</p></div>}</CardContent></Card>
  </div>;
}
