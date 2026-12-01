
// ======================================
// 1. MOBILE NAVIGATION MENU
// ======================================

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

if (menuToggle && nav) {

    menuToggle.addEventListener("click", function () {

        nav.classList.toggle("open");

    });

}


// Close menu after clicking a navigation link

if (nav) {

    nav.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            nav.classList.remove("open");

        });

    });

}


// ======================================
// 2. DARK MODE / LIGHT MODE
// ======================================

const themeToggle = document.getElementById("themeToggle");

// Load saved theme

const savedTheme = localStorage.getItem("roadlens-theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark");

}


// Update theme button icon

function updateThemeIcon() {

    if (themeToggle) {

        if (document.body.classList.contains("dark")) {

            themeToggle.textContent = "☀";

        } else {

            themeToggle.textContent = "☾";

        }

    }

}

updateThemeIcon();


// Change theme when button is clicked

if (themeToggle) {

    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("dark");

        const currentTheme =
            document.body.classList.contains("dark")
                ? "dark"
                : "light";

        localStorage.setItem("roadlens-theme", currentTheme);

        updateThemeIcon();

    });

}


// ======================================
// 3. ANIMATED STATISTICS COUNTERS
// ======================================

const counters = document.querySelectorAll(".counter");

counters.forEach(function (counter) {

    const target = Number(counter.dataset.target);

    const duration = 1200;
    const startTime = performance.now();

    function updateCounter(currentTime) {

        const progress = Math.min(
            (currentTime - startTime) / duration,
            1
        );

        const currentValue = Math.floor(
            progress * target
        );

        counter.textContent =
            currentValue.toLocaleString("en-IN");

        if (progress < 1) {

            requestAnimationFrame(updateCounter);

        } else {

            counter.textContent =
                target.toLocaleString("en-IN");

        }

    }

    requestAnimationFrame(updateCounter);

});


// ======================================
// 4. SHOW / HIDE SQL QUERY OUTPUTS
// ======================================

const queryButtons = document.querySelectorAll(".query-toggle");

queryButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const output = button.nextElementSibling;

        const isOpen =
            button.getAttribute("aria-expanded") === "true";

        button.setAttribute(
            "aria-expanded",
            String(!isOpen)
        );

        output.hidden = isOpen;

        const icon = button.querySelector("span");

        if (icon) {

            icon.textContent = isOpen ? "+" : "−";

        }

    });

});


// ======================================
// 5. CONSOLE MESSAGE
// ======================================

console.log(
    "RoadLens Road Accident Analysis System is running successfully!"
);
