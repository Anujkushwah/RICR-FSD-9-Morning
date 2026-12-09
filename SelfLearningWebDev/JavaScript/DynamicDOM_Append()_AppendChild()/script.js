
// basic syntax of append()
// parentelement.append(content);

const paragraph = document.createElement("p");
paragraph.textContent = "Welcome to RICR!";

const container = document.getElementById("container");
container.append(paragraph);

// 
const message = document.getElementById("message");
message.append("Students!");

const newPara = document.createElement("p");
newPara.textContent = " Now, we have multiple opportuinities in Bhopal!";
container.append(newPara);


// appending multiple values
const result = document.getElementById("result");
const heading = document.createElement("h3");
const anotherParagraph = document.createElement("p");

heading.textContent = "JavaScript";
anotherParagraph.textContent = "Learn step by step.";

result.append(heading, paragraph);



// basic syntax of appendChile()
// parentElement.appendChild(childNode);

// 
const newContainer = document.getElementById("newContainer");
const newHeading = document.createElement("h2");
newHeading.textContent = "Welcome Students!";
newContainer.appendChild(newHeading);


const message5 = document.getElementById("message");
const secondContainer = document.getElementById("secondContainer");
secondContainer.appendChild(message5);





//

const container9 = document.getElementById("container");
const paragraph9 = document.createElement("p");

const insertedNode = container9.appendChild(paragraph9);

console.log(insertedNode === paragraph9);




// using append()
const container7 = document.getElementById("container");
const paragraph7 = document.createElement("p");

paragraph7.textContent = "Hello!";

const result7 = container7.append(paragraph7);

console.log(result7);


// using appendChild()
const container3 = document.getElementById("container");
const paragraph3 = document.createElement("p");

paragraph3.textContent = "Hello!";

const result3 = container3.appendChild(paragraph3);

console.log(result3 === paragraph3);



// appending text
const container11 = document.getElementById("container");
container11.append("Hello Students!");

const textNode11 = document.createTextNode("Hello Students!");

container.appendChild(textNode11);


