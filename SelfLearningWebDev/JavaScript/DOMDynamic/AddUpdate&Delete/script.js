
// 
const student = {
  name: "Aarav",
  age: 20
};


// Addingg property with dot (.) notation
student.course = "MERN Stack";
console.log(student);


// Adding a property using bracket notation
const student1 = {
  name: "Aarav"
};
student1["city"] = "Bhopal";
console.log(student1);


// Updating Existing Properties
// What does updating a property mean?
const student3 = {
  name: "Anuj",
  age: 32,
  course: "Full Stack WebDevelopment"
};

// updating properties value using dot (.) notation
student3.course = "JavaScript";
console.log(student3);

// Updating a property using bracket notation
student3["age"] = 34;
console.log(student3.age);


// Adding vs updating a property
const product = {
  name: "Laptop",
  price: 45000
};
product.price = 42000;  // Updates existing property
product.color = "Black"; // Adds new property
console.log(product);



// Deleting Properties from an Object
// 1. What does deleting a property mean?
// delete objectName.propertyName;
const student5 = {
  name: "Aarav",
  age: 20,
  course: "JavaScript"
};
delete student5.age;
console.log(student5);

// 2. Deleting a property using bracket notation
const product5 = {
  name: "Laptop",
  price: 45000,
  color: "Black"
};
delete product5["color"];
console.log(product5);

// 3. What happens when you access a deleted property?
const student6 = {
  name: "Aarav",
  age: 20
};
delete student6.age;
console.log(student6.age);






