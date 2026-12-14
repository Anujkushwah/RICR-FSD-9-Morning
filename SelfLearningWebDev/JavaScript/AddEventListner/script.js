

// Basic syntax of event listner
// element.addEventListener("eventType", callbackFunction);
// below is an another example
// button.addEventListener("click", function () {
//     console.log("Button clicked!");
// });



// 
const button = document.getElementById("welcomeBtn");
const message = document.getElementById("message");

button.addEventListener("click", function () {
    message.textContent = "Welcome to JavaScript!";
    alert("Button clicked!");
});


// Using function - greet me
const button1 = document.getElementById("greetBtn");
const result = document.getElementById("result");

// function greetUser() {
//     result.textContent = "Hello, Students!";
// }

// button1.addEventListener("click", greetUser);


// Using an arrow function
button1.addEventListener("click", () => {
    result.textContent = "Hello, student!";
});


//  Adding multiple listeners to one element
const button2 = document.getElementById("taskBtn");

button2.addEventListener("click", function () {
    document.getElementById("taskOne").textContent = "Task 1 completed";
});

button2.addEventListener("click", function () {
    document.getElementById("taskTwo").textContent = "Task 2 completed";
});



// addEventListener() versus onclick
function firstTask() {
    result.textContent = "Hi, this is the first task."
}

function secondTask() {
    result.textContent = "Hi, this is the second task."
}

button2.addEventListener("click", firstTask);
button2.addEventListener("click", secondTask);

button2.onclick = firstTask;
button2.onclick = secondTask;



// Using once: true
const button3 = document.getElementById("offerBtn");
const message3 = document.getElementById("offerMessage");

button3.addEventListener("click", function () {
    message3.textContent = "Offer claimed!";
}, { once: true });


// A practical application: tracking a button click
const attendanceBtn = document.getElementById("attendanceBtn");

const attendanceStatus = document.getElementById("attendanceStatus");

attendanceBtn.addEventListener("click", function () {
    attendanceStatus.textContent = "Attendance button clicked successfully!";
});



