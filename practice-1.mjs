import assert from "node:assert/strict";

const parity = (number) => (number % 2 == "0" ? "even" : "odd");

function fizzBuzz(number) {
  if (number % 15 === 0) return "FizzBuzz";
  if (number % 3 === 0) return "Fizz";
  if (number % 5 === 0) return "Buzz";
  return String(number);
}

function makeWallet(start) {
  let amount = start;
  const positive = (value) => Number.isFinite(value) && value > 0;
  return {
    add(value) {
      if (!positive(value)) {
        console.log("Val must be positive");
      }
      amount += value;
      console.log(`New bal ${amount}`);
    },
    spend(value) {
      if (!positive(value) || value > amount) {
        console.log("Overspend refused");
        return;
      }
      amount -= value;
      console.log(`New bal ${amount}`);
    },
    balance: () => amount,
  };
}

console.log("2 is", parity(2), "| 7 is", parity(7));
for (let number = 1; number <= 30; number++) console.log(fizzBuzz(number));

const wallet = makeWallet(100);
wallet.add(25)
wallet.spend(30)
wallet.spend(200)
console.log(wallet.balance())