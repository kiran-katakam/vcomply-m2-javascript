const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

async function getUser(id) {
  const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  return await response.json();
}

for (const value of [3, 2, 1]) {
  console.log(value);
  await wait(1000);
}
console.log('Go');


const user = await getUser(1);
console.log(user.name, 'lives in', user.address.city);
const users = await Promise.all([1, 2, 3].map(getUser));
console.log('Users:', users.map(entry => entry.name).join(', '));
const missing = await getUser(999);
console.log(missing?.name ?? 'User 999 was not found.');