//Categories
export enum Category {
  Food= "Food",
  Transport= "Transport",
  Fun= "Fun",
  Salary= "Salary"
}

// Expense categories
export type ExpenseCategory = Exclude<Category, Category.Salary>;

// Base Interface,
export interface BaseEntry {
  readonly id: number;
  title: string;
  amount: number;
  note?: string;
}

// Income Type 
export type Income = BaseEntry & {
  type: "income";
  source: string;
}

// Expense Type
export type Expense = BaseEntry & {
  type: "expense";
  category: ExpenseCategory;
};

// Discriminated Union
export type Entry = Income | Expense;

// New Entry without ID
export type NewEntry = 
  | Omit<Income, "id">
  | Omit<Expense, "id">;

// Summary Interface
export interface Summary {
  income: number;
  spent: number;
  balance: number;
}