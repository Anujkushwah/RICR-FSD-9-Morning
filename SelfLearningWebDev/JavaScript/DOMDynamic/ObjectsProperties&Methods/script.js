
// Object properties example
const student = {
    name: "Priya",
    age: 19,
    course: "Full Stack Development",
    isEnrolled: true
};


// Accessing properties using dot (.) notation
// objectName.propertyName
console.log(student.name);
console.log(student.age);
console.log(student.course);


// Accessing properties using bracket notation
// objectName["propertyName"]
console.log(student["name"]);
console.log(student["age"]);


// Bracket notation is especially useful when the property name is stored in a variable.
const selectedProperty = "name";
console.log(student[selectedProperty]);


// For example, a property named "student name" must be accessed using bracket notation:
const student1 = {
    "student name": "Priya"
};

console.log(student1["student name"]);




// Object Methods
const student3 = {
    name: "Priya",
    course: "Full Stack Development",
    introduce: function () {
        console.log("Hello, I am Priya.");
    }
};

student3.introduce();


// two ways to define a methos
// Method 1: Function expression
const calculator1 = {
    add: function () {
        console.log(10 + 5);
    }
};
calculator1.add();


// Method 2: Shorthand method syntax
const calculator2 = {
    add() {
        console.log(10 + 5);
    }
};
calculator2.add();


// Calling a method
// objectName.methodName();
const user = {
    greet() {
        console.log("Welcome to the student portal!");
    }
};
user.greet();
user.greet();















