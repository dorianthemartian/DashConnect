// Connect to the APIs and make it happen :)

// RANDOM DOG

// Select Dog Button and Containers
    const dogButton = document.getElementById('dog-button');
    const dogOutput = document.getElementById('dog-output');

    // Function to fetch and display a single random dog image
    async function getDogImage() {
        // Fetch data from the Dog API
        const response = await fetch('https://dog.ceo/api/breeds/image/random');
        const data = await response.json();
        
        // Clear previous image
        dogOutput.innerHTML = '';

        // Create an image element and set its source
        const img = document.createElement('img');
        img.src = data.message;

        // Append the image to the container
        dogOutput.appendChild(img);
    }

    // Add event listeners to buttons
    dogButton.addEventListener('click', getDogImage);

// RANDOM CAT

// Select Cat Button and Containers
    const catButton = document.getElementById('cat-button');
    const catOutput = document.getElementById('cat-output');

    // Function to fetch and display a single random cat image
    async function getCatImage() {
        // Fetch data from the Cat API
        const response = await fetch('https://dog.ceo/api/breeds/image/random');
        const data = await response.json();
        
        // Clear previous image
        catOutput.innerHTML = '';

        // Create an image element and set its source
        const img = document.createElement('img');
        img.src = data.message;

        // Append the image to the container
        catOutput.appendChild(img);
    }

    // Add event listeners to buttons
    catButton.addEventListener('click', getCatImage);

// WEATHER INFO

    const fremont = document.getElementById('fremont');
    const tempC = document.getElementById('temperature');
 
    
    async function getWeather() {
        
        try {
        // Fetch data from the Weather API
        const response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=37.5483&longitude=-121.9886&hourly=temperature_2m&timezone=America%2FLos_Angeles");
        const data = await response.json();
        const user = data.tempurature_2m[0];
        
        fremont.textContent = "Weather for Fremont, CA in Celsius";
        tempC.textContent = `${user.tempurature_2m[0]}`;

        } catch (error) {
            tempC.textContent = "Sorry, couldn't find the weather."
        
        }

    }

// CURRENCY RATES



// RANDOM USER (Github Requires Authentication)

    const firstNameElem = document.getElementById('firstName');
    const lastNameElem = document.getElementById('lastName');
    const emailElem = document.getElementById('email');
    
    async function getRandomUser() {
        
        try {
        // Fetch data from the User API
        const response = await fetch("https://randomuser.me/api");
        const data = await response.json();
        const user = data.results[0];
        
        firstNameElem.textContent = "First Name: " + `${user.name.first}`;
        lastNameElem.textContent = "Last Name: " + `${user.name.last}`;
        emailElem.textContent = "E-mail: " + `${user.email}`;

        } catch (error) {
            firstNameElem.textContent = "Sorry, couldn't find a user."
            lastNameElem.textContent = "";
            emailElem.textContent = "";
        }

    }


// RANDOM JOKE   

        const setupElem = document.getElementById('setup');
        const punchlineElem = document.getElementById('punchline');

    // Function to fetch and display a random joke
    async function getJoke() {
        

        setupElem.textContent = "Loading...";
        punchlineElem.textContent = "";
        
        try {
        // Fetch data from the Joke API
        const response = await fetch("https://official-joke-api.appspot.com/random_joke");
        const joke = await response.json();
        
        setupElem.textContent = joke.setup;
        punchlineElem.textContent = joke.punchline;

        } catch (error) {
            setupElem.textContent = "Sorry, couldn't find a joke."
            punchlineElem.textContent = "";
        }

    }




