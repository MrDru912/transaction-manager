import { apiClient } from './client';
import type { Transaction } from '../types/index';
import type { TransactionRequest } from '../types/dto/TransactionRequest';
import type { TransactionDTO } from '../types/dto';
import { dateToLocalDateTimeString } from '../utils/dateUtils';

const dtoToTransaction = ({ createdAt, counterParty, ...dto }: TransactionDTO): Transaction => ({
  ...dto,
  createdAt: new Date(createdAt),
  counterparty: counterParty,
})

const toTransactionRequest = (transaction: Omit<Transaction, 'id'>): TransactionRequest => {
  const categoryId = transaction.category?.id;
  if (categoryId == null) {
    throw new Error('A transaction category with an ID is required.');
  }

  return {
    createdAt: dateToLocalDateTimeString(transaction.createdAt),
    categoryId,
    amount: transaction.amount,
    type: transaction.type,
    currency: transaction.currency,
    counterParty: transaction.counterparty,
    location: transaction.location,
    description: transaction.description,
  };
};

export const transactionApi = {

  // GET /api/transactions
  getAllTransactions: async (): Promise<Transaction[]> => {
    const { data } = await apiClient.get<TransactionDTO[]>('/transactions');
        return data.map(dtoToTransaction);

  },

  // GET /api/transactions/{id}
  getTransactionById: async (id: number): Promise<Transaction> => {
    const { data } = await apiClient.get<TransactionDTO>(`/transactions/${id}`);
    return dtoToTransaction(data);
  },

  // POST /api/transactions
  createTransaction: async (transaction: Omit<Transaction, 'id'>): Promise<number> => {
    const { data } = await apiClient.post<number>('/transactions', toTransactionRequest(transaction));
    return data;
  },

  // PUT /api/transactions/{id}
  updateTransaction: async (transaction: Transaction): Promise<void> => {
    console.log('Updating transaction:', transaction);
    await apiClient.put(`/transactions/${transaction.id}`, toTransactionRequest(transaction));
  }, 

  // DELETE /api/transactions/{id}
  deleteTransaction: async (id: number): Promise<void> => {
    await apiClient.delete(`/transactions/${id}`);
  },
};