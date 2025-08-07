import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  Timestamp
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { Transaction, DashboardData } from '../types';

const TRANSACTIONS_COLLECTION = 'transactions';

// Categorias padrão
export const defaultCategories = {
  income: [
    'Vendas de Produtos',
    'Prestação de Serviços',
    'Consultoria',
    'Freelancer',
    'Outros'
  ],
  expense: [
    'Alimentação',
    'Transporte',
    'Material de Escritório',
    'Marketing',
    'Aluguel',
    'Energia',
    'Internet',
    'Telefone',
    'Impostos',
    'Outros'
  ]
};

// Criar nova transação
export async function createTransaction(transaction: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>) {
  try {
    const now = new Date();
    const docRef = await addDoc(collection(db, TRANSACTIONS_COLLECTION), {
      ...transaction,
      date: Timestamp.fromDate(transaction.date),
      createdAt: Timestamp.fromDate(now),
      updatedAt: Timestamp.fromDate(now)
    });
    return docRef.id;
  } catch (error) {
    console.error('Error creating transaction:', error);
    throw error;
  }
}

// Atualizar transação
export async function updateTransaction(id: string, updates: Partial<Transaction>) {
  try {
    const docRef = doc(db, TRANSACTIONS_COLLECTION, id);
    const updateData: any = {
      ...updates,
      updatedAt: Timestamp.fromDate(new Date())
    };
    
    if (updates.date) {
      updateData.date = Timestamp.fromDate(updates.date);
    }
    
    await updateDoc(docRef, updateData);
  } catch (error) {
    console.error('Error updating transaction:', error);
    throw error;
  }
}

// Deletar transação
export async function deleteTransaction(id: string) {
  try {
    const docRef = doc(db, TRANSACTIONS_COLLECTION, id);
    await deleteDoc(docRef);
  } catch (error) {
    console.error('Error deleting transaction:', error);
    throw error;
  }
}

// Buscar transações do usuário
export async function getUserTransactions(userId: string, limitCount?: number) {
  try {
    let q = query(
      collection(db, TRANSACTIONS_COLLECTION),
      where('userId', '==', userId),
      orderBy('date', 'desc')
    );
    
    if (limitCount) {
      q = query(q, limit(limitCount));
    }
    
    const querySnapshot = await getDocs(q);
    const transactions: Transaction[] = [];
    
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      transactions.push({
        id: doc.id,
        ...data,
        date: data.date.toDate(),
        createdAt: data.createdAt.toDate(),
        updatedAt: data.updatedAt.toDate()
      } as Transaction);
    });
    
    return transactions;
  } catch (error) {
    console.error('Error fetching transactions:', error);
    throw error;
  }
}

// Calcular DAS mensal (simulação simples - 5% sobre o salário mínimo)
function calculateDAS(monthlyIncome: number): number {
  const minimumWage = 1412; // Salário mínimo 2024 (atualizar conforme necessário)
  return minimumWage * 0.05; // 5% do salário mínimo
}

// Obter dados do dashboard
export async function getDashboardData(userId: string): Promise<DashboardData> {
  try {
    const transactions = await getUserTransactions(userId);
    const recentTransactions = transactions.slice(0, 5);
    
    // Calcular totais
    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const totalExpenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const currentBalance = totalIncome - totalExpenses;
    const netProfit = currentBalance;
    const dasEstimated = calculateDAS(totalIncome);
    
    // Dados mensais dos últimos 6 meses
    const now = new Date();
    const monthlyData = [];
    
    for (let i = 5; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthName = date.toLocaleDateString('pt-BR', { month: 'short', year: '2-digit' });
      
      const monthTransactions = transactions.filter(t => {
        const transactionDate = new Date(t.date);
        return transactionDate.getMonth() === date.getMonth() && 
               transactionDate.getFullYear() === date.getFullYear();
      });
      
      const monthIncome = monthTransactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
      
      const monthExpenses = monthTransactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);
      
      monthlyData.push({
        month: monthName,
        income: monthIncome,
        expenses: monthExpenses
      });
    }
    
    // Despesas por categoria
    const expensesByCategory = transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => {
        const existing = acc.find(item => item.category === t.category);
        if (existing) {
          existing.amount += t.amount;
        } else {
          acc.push({
            category: t.category,
            amount: t.amount,
            color: '#0369a1' // Cor padrão, pode ser personalizada
          });
        }
        return acc;
      }, [] as { category: string; amount: number; color: string }[]);
    
    return {
      currentBalance,
      totalIncome,
      totalExpenses,
      netProfit,
      dasEstimated,
      recentTransactions,
      monthlyData,
      expensesByCategory
    };
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    throw error;
  }
}

// Buscar transações por período
export async function getTransactionsByPeriod(
  userId: string, 
  startDate: Date, 
  endDate: Date
): Promise<Transaction[]> {
  try {
    const q = query(
      collection(db, TRANSACTIONS_COLLECTION),
      where('userId', '==', userId),
      where('date', '>=', Timestamp.fromDate(startDate)),
      where('date', '<=', Timestamp.fromDate(endDate)),
      orderBy('date', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
    const transactions: Transaction[] = [];
    
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      transactions.push({
        id: doc.id,
        ...data,
        date: data.date.toDate(),
        createdAt: data.createdAt.toDate(),
        updatedAt: data.updatedAt.toDate()
      } as Transaction);
    });
    
    return transactions;
  } catch (error) {
    console.error('Error fetching transactions by period:', error);
    throw error;
  }
}