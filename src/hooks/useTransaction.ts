import { useMemo } from 'react';
import { useTransactionStore } from '@/store/useTransactionStore';
import { TransactionFilters } from '@/types';
import { isWithinInterval } from 'date-fns';

export function useTransaction(filters?: TransactionFilters) {
  const transactions = useTransactionStore((state) => state.transactions);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((t) => {
      let matches = true;

      if (filters?.type && filters.type !== 'ALL') {
        if (t.type !== filters.type) matches = false;
      }

      if (filters?.category && filters.category !== 'ALL') {
        if (t.category !== filters.category) matches = false;
      }

      if (filters?.dateRange?.from && filters?.dateRange?.to) {
        const transactionDate = new Date(t.date);
        if (
          !isWithinInterval(transactionDate, {
            start: filters.dateRange.from,
            end: filters.dateRange.to,
          })
        ) {
          matches = false;
        }
      }

      return matches;
    }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [transactions, filters]);

  const totals = useMemo(() => {
    let income = 0;
    let expense = 0;

    filteredTransactions.forEach((t) => {
      // Maintain backwards compatibility with old cached data
      if (t.type === 'Receita' || (t.type as string) === 'INCOME') income += t.amount;
      if (t.type === 'Despesa' || (t.type as string) === 'EXPENSE') expense += t.amount;
    });

    return {
      income,
      expense,
      balance: income - expense,
    };
  }, [filteredTransactions]);

  const expensesByCategory = useMemo(() => {
    const expenses = filteredTransactions.filter(t => t.type === 'Despesa' || (t.type as string) === 'EXPENSE');
    const grouped = expenses.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {} as Record<string, number>);
    
    return Object.entries(grouped)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [filteredTransactions]);

  const cashflowOverTime = useMemo(() => {
    // Generate simple aggregation by YYYY-MM
    const grouped = filteredTransactions.reduce((acc, curr) => {
      const date = new Date(curr.date);
      const monthYear = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      if (!acc[monthYear]) {
        acc[monthYear] = { name: monthYear, income: 0, expense: 0 };
      }
      if (curr.type === 'Receita' || (curr.type as string) === 'INCOME') acc[monthYear].income += curr.amount;
      else acc[monthYear].expense += curr.amount;
      return acc;
    }, {} as Record<string, { name: string, income: number, expense: number }>);
    
    return Object.values(grouped).sort((a, b) => a.name.localeCompare(b.name));
  }, [filteredTransactions]);

  return {
    transactions: filteredTransactions,
    totals,
    expensesByCategory,
    cashflowOverTime
  };
}
