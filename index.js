// index.js
import { greet, minutesToHours, factorial, generatePasswords } from './utils.js';

console.log('--- Lab2 JS Modules Demo ---\n');

// greet both authors
greet('Smarika', 'Pokhrel', 'Computer Programming Diploma');
greet('Aayush', 'Rasaili', 'Computer Programming Diploma');

const minutes = 135;
console.log(`${minutes} minutes = ${minutesToHours(minutes)} hours`);

const n = 6;
console.log(`Factorial of ${n} is ${factorial(n)}`);

console.log('Generated passwords:', generatePasswords(3, 12));

console.log('\n--- End of Demo ---');
