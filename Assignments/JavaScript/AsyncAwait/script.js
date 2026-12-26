
// Function that returns a Promise
function getStudentData() {
    return new Promise((resolve, reject) => {
        // Change this value to true or false to test both outcomes
        let isSuccessful = true;
        if (isSuccessful) {
            // Promise resolved successfully
            const student = {
                id: 101,
                name: "Rahul Sharma",
                age: 21,
                course: "JavaScript"
            };
            resolve(student);
        } else {
            // Promise rejected because student data is unavailable
            reject("Error: Student information is unavailable.");
        }
    });
}

// Async function to display student information
async function displayStudentData() {
    try {
        // await pauses execution until the Promise is settled.
        // If resolved, it returns the student data.
        // If rejected, it throws an error that catch can handle.
        const student = await getStudentData();
        // Display retrieved student information
        console.log("Student Information:");
        console.log("ID:", student.id);
        console.log("Name:", student.name);
        console.log("Age:", student.age);
        console.log("Course:", student.course);
    } catch (error) {
        // catch handles errors from rejected awaited Promises.
        console.log("Failed to retrieve student data:", error);
    }
}

// Call the async function
displayStudentData();