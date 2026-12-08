// then() success/result handler
const marksPromise = new Promise((resolve, reject) => {
    resolve(85);
});

marksPromise.then(function (marks) {
    console.log("Student marks:", marks);
});


// catch() error handler
const resultPromise = new Promise((resolve, reject) => {
    reject("Student result could not be loaded");
});

resultPromise.catch(function (error) {
    console.log("Error:", error);
});



// then() success handler with arrow function
const messagePromise = new Promise((resolve, reject) => {
    resolve("Welcome to RICR");
});

messagePromise.then((message) => {
    console.log(message);
});



// catch() error handler with arrow function
const loginPromise = new Promise((resolve, reject) => {
    reject("Login failed");
});

loginPromise.catch((error) => {
    console.log(error);
});




const coursePromise = new Promise((resolve) => {
    resolve("Course information loaded");
});

// succes - tnen()
coursePromise.then((message) => {
    console.log(message);
});

// failure - catch()
coursePromise.catch((error) => {
    console.log("Please try again:", error);
});