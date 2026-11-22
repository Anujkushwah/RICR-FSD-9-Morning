
// DOM traversal
const heading = document.querySelector("h2");

console.log(heading.parentElement);
console.log(heading.parentElement.children.length);
console.log(heading.parentElement.firstElementChild);
console.log(heading.parentElement.lastElementChild);



// accessing the next and previous siblings
const paragraph = document.querySelector("p");

console.log(paragraph.previousElementSibling.textContent);
console.log(paragraph.nextElementSibling.textContent);



// Working with Selected Elements
const status1 = document.getElementById("status");

status1.textContent = "Course started successfully";

console.log(status1.textContent);


// 

const heading1 = document.querySelector("#course h2");

const paragraph1 = heading1.nextElementSibling;

paragraph1.textContent = "Course started successfully";
