document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        removeStuffFromPage();
    }, 1000);
});

window.addEventListener("load", (event) => {
    setTimeout(() => {
        removeStuffFromPage();
    }, 1000);
});

// Get the URL for the background image
const imageURL = chrome.runtime.getURL("background.jpg");

// Dynamically set the background image in the body
document.body.style.backgroundImage = `url('${imageURL}')`;

// Function to remove extra elements and inject HTML from superbuttons.html
function removeStuffFromPage() {
    let buttonContainer = document.querySelector('.helpDiv');
    if (!buttonContainer) {
        console.error("Error: .helpDiv not found.");
        return;
    }

    // Get the URL of the superbuttons.html file
    const superbuttonsURL = chrome.runtime.getURL('resources/superbuttons.html');

    // Fetch the content of the HTML file and insert it
    fetch(superbuttonsURL)
        .then(response => response.text())  // Convert response to text
        .then(html => {
            buttonContainer.innerHTML = html; // Insert HTML content
        })
        .catch(error => console.error("Error loading superbuttons.html:", error));
}
