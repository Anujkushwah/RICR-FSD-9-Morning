// function to get jokes
async function getNewJoke() {
    try {
        const response = await fetch("https://v2.jokeapi.dev/joke/Programming,Miscellaneous?blacklistFlags=religious,political,racist,sexist,explicit&type=twopart",);
        const data = await response.json();
        console.log(response.status, response.statusText);

        console.log(response.ok);

        document.getElementById("setup").innerText = data.setup;
        document.getElementById("delivery").innerHTML = data.delivery;
    }

    catch (error) {
        console.log("Oops! Unable to fetch a joke. Please try again.");
    } finally {
        console.log("API called successfully");
    }
}