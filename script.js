
// RHYTHM BAND CONCERT COUNTDOWN

const loader = document.getElementById("loader");

window.addEventListener("load", function () {
    if (loader) {
        loader.classList.add("is-hidden");
    }
});

const countdown = document.getElementById("concertCountdown");

const concertDate = new Date("2026-12-20T18:00:00").getTime();

function updateCountdown() {
    if (!countdown) return;

    const now = new Date().getTime();
    const distance = concertDate - now;

    if (distance <= 0) {
        countdown.textContent = "THE CONCERT HAS STARTED!";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    countdown.textContent =
        days + " Days : " +
        hours + " Hours : " +
        minutes + " Minutes : " +
        seconds + " Seconds";
}

if (countdown) {
    updateCountdown();
    setInterval(updateCountdown, 1000);
}


// RHYTHM BAND FAN CLUB FORM

const signupForm = document.getElementById("signupForm");
const formMessage = document.getElementById("formMessage");

if (signupForm && formMessage) {
    signupForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const fullName = document.getElementById("fullname");
        const email = document.getElementById("email");
        const password = document.getElementById("password");
        const country = document.getElementById("country");
        const terms = document.getElementById("terms");

        if (!fullName || !email || !password || !country || !terms) return;

        if (!fullName.value.trim()) {
            formMessage.textContent = "Please enter your full name.";
            formMessage.style.color = "#ff6b6b";
            fullName.focus();
            return;
        }

        if (password.value.length < 8) {
            formMessage.textContent = "Password must contain at least 8 characters.";
            formMessage.style.color = "#ff6b6b";
            password.focus();
            return;
        }

        if (!terms.checked) {
            formMessage.textContent = "Please agree to join the fan community.";
            formMessage.style.color = "#ff6b6b";
            terms.focus();
            return;
        }

        formMessage.textContent =
            "Welcome to the fan club, " + fullName.value.trim() + "! Registration successful.";
        formMessage.style.color = "#00e5ff";
        signupForm.reset();
    });
}

// MOBILE NAVIGATION MENU
const navigation = document.querySelector("header nav");
const navToggle = document.getElementById("navToggle");
const primaryNavigation = document.getElementById("primaryNavigation");

if (navigation && navToggle && primaryNavigation) {
    navigation.classList.add("menu-ready");

    function closeNavigation() {
        navToggle.setAttribute("aria-expanded", "false");
        primaryNavigation.classList.remove("is-open");
    }

    navToggle.addEventListener("click", function () {
        const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
        navToggle.setAttribute("aria-expanded", String(!isExpanded));
        primaryNavigation.classList.toggle("is-open", !isExpanded);
    });

    primaryNavigation.addEventListener("click", function (event) {
        if (event.target instanceof Element && event.target.closest("a")) {
            closeNavigation();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            const wasExpanded = navToggle.getAttribute("aria-expanded") === "true";
            closeNavigation();

            if (wasExpanded) navToggle.focus();
        }
    });
}

// BACK TO TOP BUTTON
const backToTopButton = document.getElementById("backToTop");

if (backToTopButton) {
    function updateBackToTopVisibility() {
        backToTopButton.hidden = window.scrollY < 400;
    }

    window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });

    backToTopButton.addEventListener("click", function () {
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion ? "auto" : "smooth"
        });
    });

    updateBackToTopVisibility();
}
