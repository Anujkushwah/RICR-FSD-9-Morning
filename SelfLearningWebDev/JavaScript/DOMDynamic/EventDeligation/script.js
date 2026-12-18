
// Event Delegation Example
// Why use event delegation?
const items = document.querySelectorAll(".student");

items.forEach(function (item) {
    item.addEventListener("click", function () {
        console.log("Student clicked");
    });
});


// With event delegation, you attach one listener to the parent:
const studentList = document.getElementById("studentList");

studentList.addEventListener("click", function (event) {
    console.log("Something inside the student list was clicked");
});


// Using event.target to Identify the Clicked Child
const studentList1 = document.getElementById("studentList1");

studentList1.addEventListener("click", function (event) {
    console.log(event.target.textContent);
});


// Difference between event.target and event.currentTarget

// event.target - The actual element clicked, such as an li.
// event.currentTarget - The element whose listener is currently executing, which is the ul.


const students = document.getElementById("students");
const result = document.getElementById("result");

students.addEventListener("click", function (event) {
    if (event.target.matches("li")) {
        result.textContent = "You selected " + event.target.dataset.name;
    }
});


// Event Delegation with Dynamically Added Elements
const taskList = document.getElementById("taskList");
const addTask = document.getElementById("addTask");

taskList.addEventListener("click", function (event) {
    if (event.target.matches("li")) {
        console.log("Task selected:", event.target.textContent);
    }
});

addTask.addEventListener("click", function () {
    const newTask = document.createElement("li");
    newTask.textContent = "New task";
    taskList.append(newTask);
});





