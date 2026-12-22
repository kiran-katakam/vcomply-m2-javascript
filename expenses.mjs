export const categories = ['Food', 'Transport', 'Shopping', 'Other'];

export function expenseFields(description, amount, category) {
  const cents = Math.round(Number(amount) * 100);
  if (!description.trim()) throw new Error('Enter a description.');
  if (!Number.isSafeInteger(cents) || cents <= 0) throw new Error('Enter an amount greater than zero.');
  if (!categories.includes(category)) throw new Error('Choose a category.');
  return { description: description.trim(), cents, category };
}

export const filterExpenses = (expenses, category) =>
  category ? expenses.filter(expense => expense.category === category) : expenses;

export const totalCents = expenses => expenses.reduce((sum, expense) => sum + expense.cents, 0);

export function loadExpenses(storage) {
  const raw = storage.getItem('expenses');
  if (raw === null) return [];
  const expenses = JSON.parse(raw);
  if (!Array.isArray(expenses) || !expenses.every(expense =>
    expense && typeof expense.id === 'string' && typeof expense.description === 'string' &&
    expense.description.trim() && Number.isSafeInteger(expense.cents) && expense.cents > 0 &&
    categories.includes(expense.category)
  )) throw new Error('Saved expenses are invalid.');
  return expenses;
}

export function saveExpenses(storage, expenses) {
  storage.setItem('expenses', JSON.stringify(expenses));
}
