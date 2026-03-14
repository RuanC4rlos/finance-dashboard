export type TransactionType = 'Receita' | 'Despesa';

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  date: string; // ISO string
  category: string;
  type: TransactionType;
}

export interface DateRange {
  from?: Date;
  to?: Date;
}

export interface TransactionFilters {
  dateRange?: DateRange;
  category?: string;
  type?: TransactionType | 'ALL';
}
