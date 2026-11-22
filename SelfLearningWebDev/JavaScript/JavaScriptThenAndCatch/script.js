const marksPromise = new Promise((resolve, reject) => {
    resolve(85);
});

marksPromise.then(function (marks) {
    console.log("Student marks:", marks);
});



const messagePromise = new Promise((resolve, reject) => {
    resolve("Welcome to RICR");
});

messagePromise.then((message) => {
    console.log(message);
});