// Connect to the APIs and make it happen :)

document.addEventListener('DOMContentLoaded', () => {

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

});