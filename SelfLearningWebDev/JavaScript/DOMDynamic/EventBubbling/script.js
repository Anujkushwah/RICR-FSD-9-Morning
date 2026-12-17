
// A simple event bubbling example
const parent = document.getElementById("parent");
const child = document.getElementById("child");

parent.addEventListener("click", function () {
  console.log("Parent clicked");
});

child.addEventListener("click", function () {
  console.log("Child clicked");
});


// Event Bubbling with Multiple Nested Elements
const grandparent1 = document.getElementById("grandparent1");
const parent1 = document.getElementById("parent1");
const child1 = document.getElementById("child1");

grandparent1.addEventListener("click", function () {
  console.log("Grandparent");
});

parent1.addEventListener("click", function () {
  console.log("Parent");
});

child1.addEventListener("click", function () {
  console.log("Child");
});


// Stopping event bubbling with stopPropagation()
child2.addEventListener("click", function (event) {
  console.log("Child");
  event.stopPropagation();
});

parent2.addEventListener("click", function () {
  console.log("Parent");
});

grandparent2.addEventListener("click", function () {
  console.log("Grandparent");
});
















