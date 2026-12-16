
// Building a Dynamic Card with JavaScript
// Step 1: Prepare the HTML container
const container = document.getElementById("course-container");

// Create the main card
const card = document.createElement("div");
card.classList.add("course-card");

// Create the course title
const title = document.createElement("h2");
title.textContent = "Web Development";

// Create the description
const description = document.createElement("p");
description.textContent = "Learn to build webpages using web technologies.";

// Create the duration
const duration = document.createElement("p");
duration.textContent = "Duration: 12 weeks";

// Group the content inside the card
card.append(title, description, duration);

// Display the card
container.append(card);



















