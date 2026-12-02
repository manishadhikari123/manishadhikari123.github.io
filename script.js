
document.addEventListener("DOMContentLoaded", function () {

    const themeButton = document.getElementById("theme-toggle");

    function applyTheme(theme) {

        document.documentElement.setAttribute("data-theme", theme);

        if (themeButton) {
            themeButton.textContent =
                theme === "light" ? "🌙" : "☀️";

            themeButton.setAttribute(
                "aria-label",
                theme === "light"
                    ? "Switch to dark mode"
                    : "Switch to light mode"
            );
        }
    }

    let savedTheme = "dark";

    try {
        savedTheme = localStorage.getItem("theme") || "dark";
    } catch (error) {
        console.log("Browser storage unavailable");
    }

    applyTheme(savedTheme);

    if (themeButton) {

        themeButton.addEventListener("click", function () {

            const currentTheme =
                document.documentElement.getAttribute("data-theme");

            const newTheme =
                currentTheme === "dark" ? "light" : "dark";

            applyTheme(newTheme);

            try {
                localStorage.setItem("theme", newTheme);
            } catch (error) {
                console.log("Unable to save theme");
            }

        });

    }

});


// ========================================
// MOBILE NAVIGATION MENU
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    const menuButton = document.getElementById("menu-toggle");

    const navLinks = document.querySelector(".nav-links");

    if (!menuButton || !navLinks) {
        return;
    }

    // Open or close the menu

    function closeMenu() {

        navLinks.classList.remove("active");

        menuButton.textContent = "☰";

        menuButton.setAttribute("aria-expanded", "false");

        menuButton.setAttribute(
            "aria-label",
            "Open navigation menu"
        );
    }

    menuButton.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("active");

        menuButton.textContent = isOpen ? "✕" : "☰";

        menuButton.setAttribute("aria-expanded", String(isOpen));

        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });


    // Close menu after clicking a navigation link

    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", closeMenu);

    });


    // Close menu when clicking outside

    document.addEventListener("click", function (event) {

        if (
            !navLinks.contains(event.target) &&
            !menuButton.contains(event.target)
        ) {
            closeMenu();
        }

    });


    // Close menu when pressing Escape

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeMenu();
        }

    });


    // Reset menu when returning to desktop view

    window.addEventListener("resize", function () {

        if (window.innerWidth > 768) {
            closeMenu();
        }

    });

});
