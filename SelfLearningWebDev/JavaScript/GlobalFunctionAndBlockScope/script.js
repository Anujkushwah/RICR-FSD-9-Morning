// Global Scop
let name = "Raj";
console.log(name);


// Example of accessing a global variable
let course = "JavaScript";
function showCourse() {
    console.log(course);
}
showCourse();


// Using a Global Variable in Different Places
let institute = "RICR";
console.log(institute);
function displayInstitute() {
    console.log(institute);
}
displayInstitute();


// Function Scope
function greet() {
    let message = "Hello";

    console.log(message);
}
greet();



// Message is not available outside
function greet() {
    let message = "Hello";
}
// console.log(message);


// Local Function Variable
function calculateScore() {
    let score = 100;
    console.log(score);
}
calculateScore();



// Variable Outside and Inside a Function
let course2 = "JavaScript";

function showCourse2() {
    let lesson = "Scope";

    console.log(course2);
    console.log(lesson);
}
showCourse2();


// Block Scope
{
    let message = "Hello";
    console.log(message);
}


// let with Block Scope
{
    let score = 50;
    console.log(score);
}

// But this will cause an error
{
    let score = 50;
}
// console.log(score);


// const with Block Scope
if (true) {
    const message = "Welcome";
    console.log(message);
}

// But message cannot be accessed outside the if block
if (true) {
    const message = "Welcome";
}
// console.log(message);



// Understanding Scope with var, let and const
if (true) {
    let a = 10;
    const b = 20;
    console.log(a);
    console.log(b);
}

// var is function-scoped, rather than block-scoped
function test() {
    if (true) {
        var score = 100;
    }
    console.log(score);
}
// test();


// Although score was declared inside the if block, it is still accessible within the surrounding function because var is function-scoped. Compare that with let:
function test() {
    if (true) {
        let score2 = 100;
    }
    console.log(score2);
}
// test();


// var vs let
function example() {
    if (true) {
        var a = 10;
        let b = 20;
    }
    console.log(a);
    // console.log(b);
}
example();



// Choosing the Appropriate Keyword
let score = 50;

if (score >= 40) {
    const result = "Pass";

    console.log(result);
}
console.log(score);













