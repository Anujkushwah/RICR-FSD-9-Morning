

const nameField = document.getElementById("studentName");
const preview = document.getElementById("preview");

nameField.addEventListener("input", function () {
    preview.textContent = nameField.value;
});


// The submit event
  const form = document.getElementById("registrationForm");
  const message = document.getElementById("message");

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    message.textContent = "Registration form submitted!";
  });





















