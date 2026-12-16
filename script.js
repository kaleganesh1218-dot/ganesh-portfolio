document.addEventListener("DOMContentLoaded", () => {

    console.log("Ganesh Kale Portfolio Loaded Successfully!");

    // Navigation click interaction
    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            console.log("Navigating to: " + link.textContent);
        });
    });

    // Button hover interaction
    document.querySelectorAll(".btn").forEach(button => {
        button.addEventListener("mouseenter", () => {
            button.style.transition = "0.3s ease";
        });
    });

});
