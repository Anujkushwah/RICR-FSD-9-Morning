
// Converting numbers into strings
const price = 250;

console.log(price.toString());
console.log(typeof price.toString());
console.log(typeof price);


// toString() Method with Radix
const value = 10;

console.log(value.toString(2));
console.log(value.toString(8));
console.log(value.toString(16));



// toLocaleString() Method
const amount = 1234567.89;

console.log(amount.toLocaleString("en-US"));
console.log(amount.toLocaleString("de-DE"));
console.log(amount.toLocaleString("en-IN"));



// toFixed() Method
const price1 = 125.6789;

console.log(price1.toFixed(0));
console.log(price1.toFixed(2));
console.log(price1.toFixed(3));


// toFixed() Method
const price2 = 25;

console.log(price2.toFixed(2));
console.log(typeof price2.toFixed(2));



// toPrecision() Method
const value1 = 123.456;

console.log(value1.toPrecision(3));
console.log(value1.toPrecision(5));
console.log(value1.toPrecision(7));



// toExponential() Method
const value5 = 12500;

console.log(value5.toExponential());
console.log(value5.toExponential(2));
console.log(value5.toExponential(4));


// Number.isInteger()
console.log(Number.isInteger(10));
console.log(Number.isInteger(10.5));
console.log(Number.isInteger("10"));
console.log(Number.isInteger(10.0));


// Number.isNaN()
console.log(Number.isNaN(NaN));
console.log(Number.isNaN(25));
console.log(Number.isNaN("hello"));


// Number.isFinite()
console.log(Number.isFinite(100));
console.log(Number.isFinite(10.5));
console.log(Number.isFinite(Infinity));
console.log(Number.isFinite(NaN));
console.log(Number.isFinite("100"));


// Number.isSafeInteger()
console.log(Number.isSafeInteger(100));
console.log(Number.isSafeInteger(10.5));
console.log(Number.isSafeInteger(Number.MAX_SAFE_INTEGER));
console.log(Number.isSafeInteger(Number.MAX_SAFE_INTEGER + 1));


// Parsing strings into numbers
// Number.parseInt() Method
console.log(Number.parseInt("25"));
console.log(Number.parseInt("45.89"));
console.log(Number.parseInt("120px"));
console.log(Number.parseInt("hello"));


// Number.parseFloat() Method
console.log(Number.parseFloat("45.89"));
console.log(Number.parseFloat("120.50px"));
console.log(Number.parseFloat("8"));
console.log(Number.parseFloat("hello"));








