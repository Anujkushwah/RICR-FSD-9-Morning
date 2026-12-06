


const message = document.getElementById("message");



message.classList.add("highlight");

message.classList.add("highlight", "important");

message.classList.remove("highlight", "important");

// const message = document.getElementById("message");
const button = document.getElementById("toggleButton");

button.addEventListener("click", function () {
  message.classList.toggle("highlight");
});



const message1 = document.getElementById("message");

console.log(message1.classList.contains("highlight"));
console.log(message1.classList.contains("important"));



const message2 = document.getElementById("message");

if (message2.classList.contains("highlight")) {
  console.log("The message is highlighted.");
} else {
  console.log("The message is not highlighted.");
}