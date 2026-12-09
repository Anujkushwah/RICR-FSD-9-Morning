
// example of creating element by DOM
document.createElement("tagName");



const heading = document.createElement("h1");
const paragraph = document.createElement("p");
const button = document.createElement("button");

console.log(heading);
console.log(paragraph);
console.log(button);


const mainHeading = document.createElement("h1");
console.log(mainHeading);


// 
const heading2 = document.createElement("h2");
console.log(heading2.tagName);
console.log(heading2 instanceof HTMLElement);


// 
const firstParagraph = document.createElement("p");
const secondParagraph = document.createElement("p");
console.log(firstParagraph === secondParagraph);


// creating an element inside a function
function createHeading() {
  const heading = document.createElement("h3");

  return heading;
}

const courseHeading = createHeading();
console.log(courseHeading.tagName);



const paragraph1 = document.createElement("p");
console.log(paragraph1.tagName);
console.log(document.getElementById("container").children.length);

