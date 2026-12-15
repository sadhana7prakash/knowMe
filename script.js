
// Welcome message when the homepage loads

const currentPage = window.location.pathname;

if (currentPage.endsWith("index.html") ||
    currentPage.endsWith("/")) {

    console.log("Welcome to Sadhana's Portfolio!");
}

// Automatically update copyright year

const footerText = document.querySelector("footer p");

if (footerText) {
    footerText.innerHTML =
        footerText.innerHTML.replace("2026", new Date().getFullYear());
}

// Log the current page

console.log("Portfolio page loaded successfully.");
