"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowDownIcon, ArrowUpIcon, WalletIcon } from "lucide-react";
import { useTransaction } from "@/hooks/useTransaction";

export function SummaryCards() {
  const { totals } = useTransaction();

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);

  return (
    <div className="grid gap-4 md:grid-cols-3 mb-8">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Saldo Total</CardTitle>
          <WalletIcon className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrency(totals.balance)}</div>
          <p className="text-xs text-muted-foreground mt-1 text-green-500 flex items-center">
            <ArrowUpIcon className="h-3 w-3 mr-1" />
            +2.5% em relação ao mês anterior
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Receitas</CardTitle>
          <ArrowUpIcon className="h-4 w-4 text-green-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-green-500">
            {formatCurrency(totals.income)}
          </div>
          <p className="text-xs text-muted-foreground mt-1 text-green-500 flex items-center">
            <ArrowUpIcon className="h-3 w-3 mr-1" />
            +5% em relação ao mês anterior
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Despesas</CardTitle>
          <ArrowDownIcon className="h-4 w-4 text-red-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-red-500">
            {formatCurrency(totals.expense)}
          </div>
          <p className="text-xs text-muted-foreground mt-1 text-red-500 flex items-center">
            <ArrowDownIcon className="h-3 w-3 mr-1" />
            -1.2% em relação ao mês anterior
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
