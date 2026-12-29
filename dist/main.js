import { Category } from './types.js';
import { addEntry, removeEntry, label, summary, totalsByCategory, } from './tracker.js';
// DOM Helper
function getElement(id) {
    const element = document.getElementById(id);
    if (!element) {
        throw new Error(`Element with id "${id}" not found`);
    }
    return element;
}
// HTML Elements
const typeSelect = getElement('type');
const categorySelect = getElement('category');
const titleInput = getElement('title');
const amountInput = getElement('amount');
const addButton = getElement('add');
const listElement = getElement('list');
const summaryElement = getElement('sum');
const categoryTotalsElement = getElement('categoryTotals');
// Data
let entries = [];
// Update Categories
function updateCategories() {
    const categories = typeSelect.value === 'expense'
        ? [Category.Food, Category.Transport, Category.Fun]
        : [Category.Salary];
    categorySelect.replaceChildren();
    categories.forEach((category) => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        categorySelect.appendChild(option);
    });
}
// Render Summary
function renderSummary() {
    const result = summary(entries);
    summaryElement.innerHTML = `
        Income: <b>${result.income}</b>
        · Spent: <b>${result.spent}</b>
        · Balance:
        <b class="${result.balance < 0 ? 'negative' : 'positive'}">
            ${result.balance}
        </b>
    `;
    // Category Totals
    const totals = totalsByCategory(entries);
    categoryTotalsElement.replaceChildren();
    Object.entries(totals).forEach(([category, amount]) => {
        const paragraph = document.createElement('p');
        paragraph.textContent = `${category}: ${amount}`;
        categoryTotalsElement.appendChild(paragraph);
    });
}
// Render Entries
function renderEntries() {
    listElement.replaceChildren();
    entries.forEach((entry) => {
        const li = document.createElement('li');
        const text = document.createElement('span');
        text.textContent = label(entry);
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.className = 'delete-button';
        deleteButton.addEventListener('click', () => {
            entries = removeEntry(entries, entry.id);
            render();
        });
        li.append(text, deleteButton);
        listElement.appendChild(li);
    });
}
// Render All
function render() {
    renderEntries();
    renderSummary();
}
// Change Type
typeSelect.addEventListener('change', () => {
    updateCategories();
});
// Add Entry
addButton.addEventListener('click', () => {
    const title = titleInput.value.trim();
    const amount = Number(amountInput.value);
    const selectedType = typeSelect.value;
    const selectedCategory = categorySelect.value;
    // Validation
    if (!title) {
        alert('Please enter a title');
        return;
    }
    if (amountInput.value.trim() === '' ||
        !Number.isFinite(amount) ||
        amount <= 0) {
        alert('Please enter a valid amount');
        return;
    }
    // Add Income
    if (selectedType === 'income') {
        entries = addEntry(entries, {
            type: 'income',
            title,
            amount,
            source: selectedCategory,
        });
    }
    // Add Expense
    else if (selectedType === 'expense') {
        entries = addEntry(entries, {
            type: 'expense',
            title,
            amount,
            category: selectedCategory,
        });
    }
    else {
        alert('Please select a valid type');
        return;
    }
    // Clear Inputs
    titleInput.value = '';
    amountInput.value = '';
    // Update UI
    render();
});
// Initial Setup
updateCategories();
render();
