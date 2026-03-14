"use client";

import { useTransaction } from "@/hooks/useTransaction";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowDownIcon, ArrowUpIcon } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

export function RecentTransactions() {
  const { transactions } = useTransaction();
  const recent = transactions.slice(0, 5);

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);

  if (recent.length === 0) {
    return (
      <Card className="col-span-3 md:col-span-2">
        <CardHeader>
          <CardTitle>Últimas Transações</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-sm">Nenhuma transação encontrada.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="col-span-3 md:col-span-2">
      <CardHeader>
        <CardTitle>Últimas Transações</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recent.map((transaction) => (
            <div key={transaction.id} className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`p-2 rounded-full ${(transaction.type as string) === 'Receita' || (transaction.type as string) === 'INCOME' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                  {(transaction.type as string) === 'Receita' || (transaction.type as string) === 'INCOME' ? <ArrowUpIcon className="h-4 w-4" /> : <ArrowDownIcon className="h-4 w-4" />}
                </div>
                <div>
                  <p className="text-sm font-medium leading-none">{transaction.description}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {format(new Date(transaction.date), "dd/MM/yyyy", { locale: ptBR })} • {transaction.category}
                  </p>
                </div>
              </div>
              <div className={`text-sm font-bold ${(transaction.type as string) === 'Receita' || (transaction.type as string) === 'INCOME' ? 'text-green-500' : 'text-red-500'}`}>
                {(transaction.type as string) === 'Receita' || (transaction.type as string) === 'INCOME' ? '+' : '-'}{formatCurrency(transaction.amount)}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
