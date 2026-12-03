
// text reading
const heading = document.getElementById("title");
console.log(heading.textContent);


// changing text using textContent
// const message = document.getElementById("message");
// message.textContent = "Your class has started!"

// 
const message = document.getElementById("message");
message.textContent = "<strong>Welcome Students!</strong>";


// Adding HTML content
const content = document.getElementById("content");
content.innerHTML = "<h2>Welcome Students!</h2>";

// Adding multiple HTML elements
const courseInfo = document.getElementById("courseInfo");
courseInfo.innerHTML = `
  <h3>JavaScript Course</h3>
  <p>Learn programming step by step.</p>
`;

const myPara = document.getElementById("myPara");
myPara.innerHTML = `
<h1>Anuj Kushwah</h1>
<p>This is information of anuj kushwah</p>
`;

// reading HTML using innerHTML
const details = document.getElementById("details");
console.log(details.innerHTML);



// Differences Between innerHTML and textContent
// const box = document.getElementById("output");
// box.textContent = "<strong>Hello Students!</strong>";

const box = document.getElementById("output");
box.innerHTML = "<strong>Hello Students!</strong>";



