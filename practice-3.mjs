const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

async function getUser(id) {
  const response = await fetch('https://jsonplaceholder.typicode.com/users/' + id, {
    signal: AbortSignal.timeout(5000),
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error('HTTP ' + response.status);
  return response.json();
}

for (const value of [3, 2, 1]) {
  console.log(value);
  await wait(1000);
}
console.log('Go');

try {
  const user = await getUser(1);
  if (user) console.log(user.name, 'lives in', user.address.city);
  const users = await Promise.all([1, 2, 3].map(getUser));
  console.log('Users:', users.map(entry => entry?.name ?? 'User not found').join(', '));
  const missing = await getUser(999);
  console.log(missing?.name ?? 'User 999 was not found.');
} catch (error) {
  console.error('Could not reach JSONPlaceholder:', error.message);
  process.exitCode = 1;
}
