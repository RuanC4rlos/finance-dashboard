"use client";

import { TransactionTable } from "@/components/features/TransactionTable";

export default function TransactionsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Gerenciamento de Transações</h2>
        <p className="text-muted-foreground">Adicione, edite e filtre suas receitas e despesas.</p>
      </div>

      <TransactionTable />
    </div>
  );
}
