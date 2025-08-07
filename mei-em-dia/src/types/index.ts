export interface User {
  id: string;
  email: string;
  displayName?: string;
  createdAt: Date;
  plan: 'free' | 'premium';
}

export interface Transaction {
  id: string;
  userId: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  description?: string;
  date: Date;
  isRecurring: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Category {
  id: string;
  name: string;
  type: 'income' | 'expense';
  color: string;
  icon: string;
}

export interface MonthlyReport {
  month: number;
  year: number;
  totalIncome: number;
  totalExpenses: number;
  netProfit: number;
  dasEstimated: number;
  transactions: Transaction[];
}

export interface DashboardData {
  currentBalance: number;
  totalIncome: number;
  totalExpenses: number;
  netProfit: number;
  dasEstimated: number;
  recentTransactions: Transaction[];
  monthlyData: {
    month: string;
    income: number;
    expenses: number;
  }[];
  expensesByCategory: {
    category: string;
    amount: number;
    color: string;
  }[];
}