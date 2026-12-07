
// RHYTHM BAND CONCERT COUNTDOWN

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


// RHYTHM BAND MUSIC PLAYER

const audio = document.getElementById("bandAudio");

const playButton = document.getElementById("playButton");
const pauseButton = document.getElementById("pauseButton");
const stopButton = document.getElementById("stopButton");

const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");
const progress = document.getElementById("songProgress");

// PLAY MUSIC
if (audio && playButton) {
    playButton.addEventListener("click", function () {
        audio.play().catch(() => {
            alert("Please check your music file.");
        });
    });
}

// PAUSE MUSIC
if (audio && pauseButton) {
    pauseButton.addEventListener("click", function () {
        audio.pause();
    });
}

// STOP MUSIC
if (audio && stopButton) {
    stopButton.addEventListener("click", function () {
        audio.pause();
        audio.currentTime = 0;
    });
}

// FORMAT SONG TIME
function formatTime(time) {
    if (!Number.isFinite(time)) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return minutes + ":" + String(seconds).padStart(2, "0");
}

// DISPLAY SONG DURATION
if (audio) {
    audio.addEventListener("loadedmetadata", function () {
        if (duration) {
            duration.textContent = formatTime(audio.duration);
        }
    });

    // UPDATE SONG TIMER
    audio.addEventListener("timeupdate", function () {
        if (currentTime) {
            currentTime.textContent = formatTime(audio.currentTime);
        }

        if (progress && Number.isFinite(audio.duration) && audio.duration > 0) {
            progress.value = (audio.currentTime / audio.duration) * 100;
        }
    });

    // RESET TIMER WHEN SONG ENDS
    audio.addEventListener("ended", function () {
        if (progress) progress.value = 0;
    });
}

// MOVE SONG FORWARD OR BACKWARD
if (audio && progress) {
    progress.addEventListener("input", function () {
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
            audio.currentTime = (progress.value / 100) * audio.duration;
        }
    });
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
