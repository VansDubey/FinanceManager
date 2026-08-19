"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Building2, Landmark } from "lucide-react";
import { toast } from "sonner";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import useFetch from "@/hooks/use-fetch";
import { updateDefaultAccount } from "@/actions/account";
import { formatCurrency } from "@/lib/format";

export function AccountCard({ account }) {
  const { name, type, balance, id, isDefault, _count } = account;
  const { loading, fn: updateDefault, data, error } = useFetch(updateDefaultAccount);
  const Icon = type === "SAVINGS" ? Landmark : Building2;
  async function handleDefault(event) { event.preventDefault(); event.stopPropagation(); if (isDefault) return toast.warning("At least one account must remain the default."); await updateDefault(id); }
  useEffect(() => { if (data?.success) toast.success("Default account updated"); }, [data]);
  useEffect(() => { if (error) toast.error(error.message || "Could not update the account"); }, [error]);
  return (
    <Card className="group relative overflow-hidden hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 to-sky-500" />
      <Link href={`/account/${id}`} className="block p-6">
        <div className="flex items-start justify-between"><span className="rounded-2xl bg-primary/10 p-3 text-primary"><Icon className="h-5 w-5" /></span><div className="flex items-center gap-2" onClick={(event) => event.preventDefault()}>{isDefault && <Badge className="rounded-full bg-primary/10 text-primary hover:bg-primary/10">Default</Badge>}<Switch aria-label={`Make ${name} the default account`} checked={isDefault} onClick={handleDefault} disabled={loading} /></div></div>
        <p className="mt-6 text-sm font-semibold capitalize text-muted-foreground">{name}</p><p className="mt-1 text-3xl font-extrabold tracking-tight tabular-nums">{formatCurrency(balance)}</p>
        <div className="mt-6 flex items-center justify-between border-t pt-4 text-sm"><span className="text-muted-foreground">{type.charAt(0)+type.slice(1).toLowerCase()} · {_count?.transactions || 0} transactions</span><ArrowRight className="h-4 w-4 text-primary transition-transform group-hover:translate-x-1" /></div>
      </Link>
    </Card>
  );
}
