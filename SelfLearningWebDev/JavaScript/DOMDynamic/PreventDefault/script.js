
// Example: Preventing a link from navigating
const link = document.getElementById("myLink");

link.addEventListener("click", function (event) {
    event.preventDefault();

    console.log("Link navigation prevented!");
});


// Using preventDefault() with forms
const form = document.getElementById("studentForm");
const nameInput = document.getElementById("studentName");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (nameInput.value.trim() === "") {
        message.textContent = "Please enter your name.";
    } else {
        message.textContent =
            "Welcome, " + nameInput.value + "!";
    }
});



