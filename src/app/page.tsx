"use client";

import { SummaryCards } from "@/components/features/SummaryCards";
import { DashboardChart } from "@/components/features/DashboardChart";
import { ExpenseDonutChart } from "@/components/features/ExpenseDonutChart";
import { RecentTransactions } from "@/components/features/RecentTransactions";

export default function DashboardOverview() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-muted-foreground">Visão geral das suas finanças.</p>
      </div>

      <SummaryCards />

      <div className="grid gap-4 md:grid-cols-7">
        <DashboardChart />
        <ExpenseDonutChart />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <RecentTransactions />
      </div>
    </div>
  );
}
