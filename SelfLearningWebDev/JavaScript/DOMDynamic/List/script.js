
// Sample UL
const list = document.createElement("ul");
const item = document.createElement("li");
item.textContent = "HTML";
list.append(item);




// dynamic list using array
const topics = ["HTML", "CSS", "JavaScript"];

const topicList = document.getElementById("topicList");

topics.forEach(function (topic) {
    const item = document.createElement("li");
    item.textContent = topic;

    topicList.append(item);
});


// generating a numbered list
const tasks = ["Attend class", "Practice coding", "Review notes"];

const taskList = document.getElementById("taskList");

tasks.forEach(function (task) {
    const item = document.createElement("li");
    item.textContent = task;
    taskList.append(item);
});



// Displaying a list of students
const students = ["Aman", "Priya", "Rahul"];
const studentList = document.getElementById("studentList");
students.forEach(function (student) {
  const item = document.createElement("li");
  item.textContent = student;
  studentList.append(item);
});







