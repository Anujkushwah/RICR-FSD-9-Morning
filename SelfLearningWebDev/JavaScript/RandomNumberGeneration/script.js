
// Generating a number between 0 and 1
Math.random();
console.log(Math.random());
console.log(Math.random());
console.log(Math.random());

// Generating a random decimal in a smaller range
console.log(Math.round(Math.random() * 10));
console.log(Math.round(Math.random() * 1000));

// Generate and display a new random number
// Generate an integer from 0 to 9
const number = Math.floor(Math.random() * 10);
console.log(number);

// Generate an integer from 1 to 10
const number1 = Math.floor(Math.random() * 10) + 1;
console.log(number1);

// Generate an integer between any two limits
// Math.floor(Math.random() * (max - min + 1)) + min;
const min = 5;
const max = 15;
const number2 = Math.floor(Math.random() * (max - min + 1)) + min;
console.log(number2);

// Generate an integer with an exclusive maximum
const min1 = 5;
const max1 = 15;
const number3 = Math.floor(Math.random() * (max1 - min1)) + min1;
console.log(number3);


// test
console.log(Math.floor(Math.random() * 10));
console.log(Math.floor(Math.random() * (15 - 5)) + 5);


// Generating random numbers within a range
// Random decimal between two limits
// Math.random() * (max - min) + min;

const min5 = 10;
const max5 = 20;
const number5 = Math.random() * (max5 - min5) + min5;
console.log(number5);














































































