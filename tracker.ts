import type { Entry, Expense, NewEntry, Summary } from './types.js';

import { sumBy, groupBy } from './utils.js';

// Generate IDs
let nextId = 1;

// Add Entry
export function addEntry(list: Entry[], data: NewEntry): Entry[] {
  const newEntry = {
    ...data,
    id: nextId++,
  } as Entry;

  return [...list, newEntry];
}  

// Remove Entry
export function removeEntry(list: Entry[], id: number): Entry[] {
  return list.filter((entry) => entry.id !== id);
}

// Type Guard
export const isExpense = (entry: Entry): entry is Expense => {
  return entry.type === 'expense';
};

// Label
export function label(entry: Entry): string {
  if (entry.type === 'income') {
    return `💰 ${entry.title}: ${entry.amount} (from ${entry.source})`;
  }

  const note = entry.note ? ` - ${entry.note}` : '';

  return `🧾 ${entry.title}: ${entry.amount} [${entry.category}]${note}`;
}

// Summary
export function summary(list: Entry[]): Summary {
  const income = sumBy(
    list.filter((entry) => entry.type === 'income'),
    (entry) => entry.amount,
  );

  const spent = sumBy(list.filter(isExpense), (entry) => entry.amount);

  return {
    income,
    spent,
    balance: income - spent,
  };
}

// Totals By Category
export function totalsByCategory(list: Entry[]): Record<string, number> {
  const expenses = list.filter(isExpense);

  const grouped = groupBy(expenses, (entry) => entry.category);

  const result: Record<string, number> = {};

  for (const category of Object.keys(grouped)) {
    const entries = grouped[category as keyof typeof grouped];

    if (entries) {
      result[category] = sumBy(entries, (entry) => entry.amount);
    }
  }

  return result;
}
