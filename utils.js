// utils.js
export function greet(firstName, lastName, course = 'G@I College') {
  console.log(`Welcome ${firstName} ${lastName} to ${course}!`);
}

export function minutesToHours(minutes) {
  if (typeof minutes !== 'number') throw new TypeError('minutes must be a number');
  const hours = minutes / 60;
  return Number(hours.toFixed(2));
}

export function factorial(n) {
  if (!Number.isInteger(n) || n < 0) throw new TypeError('n must be a non-negative integer');
  if (n === 0 || n === 1) return 1;
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

export function generatePasswords(count = 5, length = 8) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=';
  return Array.from({ length: count }, () => {
    let pw = '';
    for (let i = 0; i < length; i++) pw += chars.charAt(Math.floor(Math.random() * chars.length));
    return pw;
  });
}
