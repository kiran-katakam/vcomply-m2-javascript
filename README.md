# Milestone 2 · JavaScript

Requires Node.js 22 or newer for the practice sets.

- `node practice-1.mjs` runs parity, FizzBuzz, and the closure-based wallet.
- `node practice-2.mjs` prints the passing names, average, ranked students, and grades. Grades use A ≥ 80, B ≥ 60, C ≥ 40, and F below 40.
- `node practice-3.mjs` runs a countdown and fetches users from JSONPlaceholder. Internet access is required. The final request demonstrates the missing-user response.

## Expense Tracker

Run `python3 -m http.server 8000` from this directory and open `http://localhost:8000`. Add an expense, filter by category, refresh to see the saved list, and delete a row. The total includes all expenses, even when a category filter is active.

`expenses.mjs` handles validation, filtering, cents arithmetic, and local storage. `page.mjs` connects it to the form and list. The page uses plain HTML, CSS, and JavaScript.
