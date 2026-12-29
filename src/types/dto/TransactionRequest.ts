import { TransactionType } from "../TransactionType";

export interface TransactionRequest {
  createdAt: string;
  categoryId: number;
  amount: number;
  type: TransactionType;
  currency: string;
  counterParty?: string;
  location?: string;
  description: string;
}
