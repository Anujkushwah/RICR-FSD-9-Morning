

// Creating element dynamically
const container = document.getElementById("courseContainer");
const heading = document.createElement("h2");
heading.textContent = "JavaScript Course";
container.append(heading);


// Creating and Preparing Elements with JavaScript
const container1 = document.getElementById("messageContainer");
const paragraph = document.createElement("p");
paragraph.textContent = "Your assignment is ready.";
container1.append(paragraph);


const container2 = document.getElementById("btnContainer");
const button = document.createElement("button");
button.textContent = "Add New Paragraph";
container2.append(button);


const btnRemovePara = document.createElement("button");
btnRemovePara.textContent = "Remove Paragraph";
container2.append(btnRemovePara);


const newPara = document.createElement("p");
newPara.textContent = "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nesciunt soluta ab temporibus a reiciendis voluptatibus voluptatum aperiam, maxime quibusdam numquam quae accusantium sit totam nostrum cumque voluptates magnam iusto voluptatem.";
button.addEventListener("click", () => {
    container.append(newPara);
    alert("Button is clicked, and new paragraph added successfully!");
});


btnRemovePara.addEventListener("click", () => {
    container.remove(newPara);
    alert("Paragraph removed successfully");
});



// 
const container3 = document.getElementById("linkContainer");
const link = document.createElement("a");

link.textContent = "Visit the course page";
link.setAttribute("href", "https://www.google.com");

container3.append(link);



// 
const container4 = document.getElementById("buttonContainer");
const button4 = document.createElement("button");
button4.textContent = "Start Learning";
container4.append(button4);




