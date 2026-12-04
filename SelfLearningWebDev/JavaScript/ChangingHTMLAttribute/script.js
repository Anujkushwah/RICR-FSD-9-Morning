// Reading an attribute with getAttribute()
const image = document.getElementById("courseImage");
console.log(image.getAttribute("src"));
console.log(image.getAttribute("alt"));


// Changing an attribute with setAttribute()
const images = document.getElementById("courseImage");
images.setAttribute("src", "javascript-course.png");
images.setAttribute("alt", "JavaScript Course");


// Working with a link's href attribute
const link = document.getElementById("courseLink");
link.setAttribute("href", "javascript.html");

// identifying the href
const newImage = document.getElementById("courseImage");
console.log(newImage.getAttribute("href"));



// Adding and Removing Attributes
// Adding an attribute
const notice = document.getElementById("notice");
notice.setAttribute("title", "Read course information");

// Removing an attribute
const input = document.getElementById("studentName");
input.removeAttribute("disabled");

// Checking whether an attribute exists
const button = document.getElementById("submitButton");
console.log(button.hasAttribute("disabled"));
console.log(button.hasAttribute("title"));
button.removeAttribute("disabled");
console.log(button.hasAttribute("disabled"));










