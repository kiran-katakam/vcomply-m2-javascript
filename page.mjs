import { categories, expenseFields, filterExpenses, loadExpenses, saveExpenses, totalCents } from './expenses.mjs';

const form = document.querySelector('#expense-form');
const filter = document.querySelector('#filter');
const list = document.querySelector('#expenses');
const status = document.querySelector('#status');
const money = cents => (cents / 100).toFixed(2);
let expenses = [];
let canSave = false;

for (const category of categories) {
  form.elements.category.add(new Option(category));
  filter.add(new Option(category));
}

try {
  expenses = loadExpenses(localStorage);
  canSave = true;
} catch {
  status.textContent = 'Could not load saved expenses. Changes are disabled.';
  form.querySelector('button').disabled = true;
}

function update(next) {
  if (!canSave) return false;
  try {
    saveExpenses(localStorage, next);
    expenses = next;
    status.textContent = '';
    render();
    return true;
  } catch {
    status.textContent = 'Could not save expenses. Your list has stayed the same.';
    return false;
  }
}

function render() {
  const visible = filterExpenses(expenses, filter.value);
  list.replaceChildren();
  document.querySelector('#empty').hidden = visible.length > 0;
  document.querySelector('#total').textContent = money(totalCents(expenses));
  for (const expense of visible) {
    const item = document.createElement('li');
    const label = document.createElement('span');
    label.textContent = expense.description + ' · ' + expense.category + ' · ' + money(expense.cents);
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = 'Delete';
    remove.setAttribute('aria-label', 'Delete ' + expense.description);
    remove.addEventListener('click', () => {
      if (update(expenses.filter(entry => entry.id !== expense.id))) {
        (list.querySelector('button') ?? form.elements.description).focus();
      }
    });
    item.append(label, remove);
    list.append(item);
  }
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const fields = new FormData(form);
  try {
    const expense = expenseFields(fields.get('description'), fields.get('amount'), fields.get('category'));
    if (update([...expenses, { ...expense, id: crypto.randomUUID() }])) form.reset();
  } catch (error) {
    status.textContent = error.message;
  }
});
filter.addEventListener('change', render);
render();
