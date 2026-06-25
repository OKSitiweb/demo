export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  description: string;
  date: string;
}

export interface Investment {
  id: string;
  name: string;
  type: string;
  initialAmount: number;
  annualRate: number;
  durationYears: number;
  compoundingFreq: 'monthly' | 'quarterly' | 'annually';
  startDate: string;
}

export interface FamilyWealthData {
  transactions: Transaction[];
  investments: Investment[];
  lastModified: string;
}