

// 
// element.addEventListener("click", callback, {
//     capture: true
// });


// Event Capturing in Action
// Example with nested elements
const grandparent = document.getElementById("grandparent");
const parent = document.getElementById("parent");
const child = document.getElementById("child");

grandparent.addEventListener("click", function () {
    console.log("Grandparent");
}, true);

parent.addEventListener("click", function () {
    console.log("Parent");
}, true);

child.addEventListener("click", function () {
    console.log("Child");
});











