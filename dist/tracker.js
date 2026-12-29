import { sumBy, groupBy } from './utils.js';
// Generate IDs
let nextId = 1;
// Add Entry
export function addEntry(list, data) {
    const newEntry = {
        ...data,
        id: nextId++,
    };
    return [...list, newEntry];
}
// Remove Entry
export function removeEntry(list, id) {
    return list.filter((entry) => entry.id !== id);
}
// Type Guard
export const isExpense = (entry) => {
    return entry.type === 'expense';
};
// Label
export function label(entry) {
    if (entry.type === 'income') {
        return `💰 ${entry.title}: ${entry.amount} (from ${entry.source})`;
    }
    const note = entry.note ? ` - ${entry.note}` : '';
    return `🧾 ${entry.title}: ${entry.amount} [${entry.category}]${note}`;
}
// Summary
export function summary(list) {
    const income = sumBy(list.filter((entry) => entry.type === 'income'), (entry) => entry.amount);
    const spent = sumBy(list.filter(isExpense), (entry) => entry.amount);
    return {
        income,
        spent,
        balance: income - spent,
    };
}
// Totals By Category
export function totalsByCategory(list) {
    const expenses = list.filter(isExpense);
    const grouped = groupBy(expenses, (entry) => entry.category);
    const result = {};
    for (const category of Object.keys(grouped)) {
        const entries = grouped[category];
        if (entries) {
            result[category] = sumBy(entries, (entry) => entry.amount);
        }
    }
    return result;
}
