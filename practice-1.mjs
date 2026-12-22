import assert from 'node:assert/strict';

const parity = number => number % 2 === 0 ? 'even' : 'odd';

function fizzBuzz(number) {
  if (number % 15 === 0) return 'FizzBuzz';
  if (number % 3 === 0) return 'Fizz';
  if (number % 5 === 0) return 'Buzz';
  return String(number);
}

function makeWallet(start) {
  if (!Number.isFinite(start) || start < 0) throw new RangeError('Invalid starting balance');
  let amount = start;
  const positive = value => Number.isFinite(value) && value > 0;
  return {
    add(value) {
      if (!positive(value) || !Number.isFinite(amount + value)) return false;
      amount += value;
      return true;
    },
    spend(value) {
      if (!positive(value) || value > amount) return false;
      amount -= value;
      return true;
    },
    balance: () => amount,
  };
}

console.log('2 is', parity(2), '| 7 is', parity(7));
for (let number = 1; number <= 30; number++) console.log(fizzBuzz(number));

const wallet = makeWallet(100);
assert.equal(wallet.add(25), true);
assert.equal(wallet.spend(30), true);
assert.equal(wallet.spend(200), false);
assert.equal(wallet.balance(), 95);
console.log('Wallet balance:', wallet.balance(), '(overspend refused)');
