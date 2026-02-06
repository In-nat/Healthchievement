/* =========================================
   Healthchievements - Main JavaScript
   Simple, beginner-friendly interactions
   ========================================= */

// --- Wait for the page to fully load before running any code ---
document.addEventListener("DOMContentLoaded", function () {

    // ===========================
    // 1. XP BAR ANIMATION
    // Fills up the XP bar in the hero section
    // ===========================
    var xpBar = document.getElementById("hero-xp-bar");
    if (xpBar) {
        // Small delay so the user can see the animation
        setTimeout(function () {
            xpBar.style.width = "72%"; // Simulating 72% XP progress
        }, 500);
    }

    // ===========================
    // 2. HAMBURGER MENU (Mobile)
    // Toggles the navigation menu on small screens
    // ===========================
    var hamburgerBtn = document.getElementById("hamburger-btn");
    var navLinks = document.querySelector(".nav-links");

    if (hamburgerBtn && navLinks) {
        hamburgerBtn.addEventListener("click", function () {
            // Toggle the "open" class to show/hide the menu
            navLinks.classList.toggle("open");
        });
    }

    // ===========================
    // 3. CARD HOVER SOUND EFFECT (Optional fun!)
    // Adds a subtle visual "pop" when hovering over quest cards
    // ===========================
    var featureCards = document.querySelectorAll(".feature-card");

    featureCards.forEach(function (card) {
        card.addEventListener("mouseenter", function () {
            // Add a small scale-up effect
            card.style.transform = "translateY(-5px) scale(1.02)";
        });

        card.addEventListener("mouseleave", function () {
            // Reset the card back to normal
            card.style.transform = "translateY(0) scale(1)";
        });
    });

    // ===========================
    // 4. SMOOTH SCROLL FOR NAV LINKS
    // When clicking on links that point to sections on this page
    // ===========================
    var smoothScrollLinks = document.querySelectorAll('a[href^="#"]');

    smoothScrollLinks.forEach(function (link) {
        link.addEventListener("click", function (event) {
            var targetId = link.getAttribute("href");

            // Only smooth scroll if it's a page anchor (starts with #)
            if (targetId && targetId.length > 1) {
                var targetElement = document.querySelector(targetId);

                if (targetElement) {
                    event.preventDefault();
                    targetElement.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                    // Close mobile menu if it's open
                    if (navLinks) {
                        navLinks.classList.remove("open");
                    }
                }
            }
        });
    });

    // ===========================
    // 5. SCROLL FADE-IN ANIMATION
    // Cards and sections fade in as you scroll down
    // ===========================
    var animatedElements = document.querySelectorAll(
        ".feature-card, .partner-card, .step"
    );

    // Add the initial hidden state
    animatedElements.forEach(function (element) {
        element.style.opacity = "0";
        element.style.transform = "translateY(20px)";
        element.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    });

    // Function to check if an element is visible on screen
    function checkVisibility() {
        animatedElements.forEach(function (element) {
            var rect = element.getBoundingClientRect();
            var windowHeight = window.innerHeight;

            // If the element is in the viewport
            if (rect.top < windowHeight - 80) {
                element.style.opacity = "1";
                element.style.transform = "translateY(0)";
            }
        });
    }

    // Check on scroll and on initial load
    window.addEventListener("scroll", checkVisibility);
    checkVisibility(); // Run once on page load

    // ===========================
    // 6. CONSOLE WELCOME MESSAGE
    // A fun message for curious beginners who open the console
    // ===========================
    console.log("%c🏆 Welcome to Healthchievements!", "color: #ffd700; font-size: 20px; font-weight: bold;");
    console.log("%cYou found the developer console - that's +50 XP!", "color: #6c63ff; font-size: 14px;");
    console.log("Feel free to explore the code and learn how it works. Happy coding!");

});
