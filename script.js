/* Commit 21: Link JavaScript to HTML */

// Wait until the HTML page has loaded
document.addEventListener("DOMContentLoaded", function () {

    console.log("The Rhythm Band website is ready!");

    // Select the main website sections
    const homeSection = document.getElementById("home");
    const musicSection = document.getElementById("music");
    const signupSection = document.getElementById("signup");

    // Confirm that the sections exist
    if (homeSection && musicSection && signupSection) {
        console.log("Website sections connected successfully!");
    }
/* Commit 22: Create Concert Countdown Timer */

// Set the next concert date
const concertDate = new Date("December 20, 2026 18:00:00").getTime();

// Find the countdown display
const countdownDisplay = document.getElementById("concertCountdown");

if (countdownDisplay) {

    function updateCountdown() {

        const now = new Date().getTime();
        const distance = concertDate - now;

        if (distance <= 0) {
            countdownDisplay.textContent = "The concert has started!";
            clearInterval(countdownInterval);
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor(
            (distance % (1000 * 60 * 60 * 24)) /
            (1000 * 60 * 60)
        );
        const minutes = Math.floor(
            (distance % (1000 * 60 * 60)) /
            (1000 * 60)
        );
        const seconds = Math.floor(
            (distance % (1000 * 60)) / 1000
        );

        countdownDisplay.textContent =
            days + " Days : " +
            hours + " Hours : " +
            minutes + " Minutes : " +
            seconds + " Seconds";
    }

    updateCountdown();

    const countdownInterval = setInterval(updateCountdown, 1000);
}
/* Commit 23: Add Play Music Functionality */

const bandAudio = document.getElementById("bandAudio");
const playButton = document.getElementById("playButton");

if (bandAudio && playButton) {

    playButton.addEventListener("click", function () {

        bandAudio.play()
            .then(function () {
                console.log("Music is playing!");
            })
            .catch(function (error) {
                console.log("Unable to play music:", error);
            });

    });

}// Commit 24: Add Pause Music Functionality

const audio = document.querySelector(".audio-player audio");
const pauseButton = document.getElementById("pauseButton");

if (audio && pauseButton) {
    pauseButton.addEventListener("click", function () {
        audio.pause();
        console.log("Music paused.");
    });
}// Commit 25: Custom Audio Controls

const bandAudio = document.getElementById("bandAudio");
const playButton = document.getElementById("playButton");
const pauseButton = document.getElementById("pauseButton");
const stopButton = document.getElementById("stopButton");

// Play music
if (bandAudio && playButton) {
    playButton.addEventListener("click", function () {
        bandAudio.play();
    });
}

// Pause music
if (bandAudio && pauseButton) {
    pauseButton.addEventListener("click", function () {
        bandAudio.pause();
    });
}

// Stop music and return to the beginning
if (bandAudio && stopButton) {
    stopButton.addEventListener("click", function () {
        bandAudio.pause();
        bandAudio.currentTime = 0;
    });
}// Commit 26: Validate Fan Name

const fanForm = document.getElementById("signupForm");
const fullnameInput = document.getElementById("fullname");
const formMessage = document.getElementById("formMessage");

if (fanForm && fullnameInput && formMessage) {
    fanForm.addEventListener("submit", function (event) {
        const fullname = fullnameInput.value.trim();

        if (fullname.length < 3) {
            event.preventDefault();

            formMessage.textContent =
                "Please enter a name with at least 3 characters.";

            formMessage.style.color = "red";
            fullnameInput.focus();
        } else {
            formMessage.textContent = "Name looks good!";
            formMessage.style.color = "green";
        }
    });
}// Commit 27: Validate Email Address

const emailInput = document.getElementById("email");

if (fanForm && emailInput && formMessage) {
    fanForm.addEventListener("submit", function (event) {
        const email = emailInput.value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            event.preventDefault();

            formMessage.textContent =
                "Please enter a valid email address.";

            formMessage.style.color = "red";
            emailInput.focus();
        } else {
            formMessage.textContent =
                "Email address is valid!";

            formMessage.style.color = "green";
        }
    });
}/* Commit 28: Complete Fan Registration Validation */

const signupForm = document.getElementById("signupForm");
const fullname = document.getElementById("fullname");
const email = document.getElementById("email");
const password = document.getElementById("password");
const country = document.getElementById("country");
const terms = document.getElementById("terms");
const formMessage = document.getElementById("formMessage");

if (signupForm) {
    signupForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (fullname.value.trim().length < 3) {
            formMessage.textContent =
                "Please enter a name with at least 3 characters.";
            formMessage.style.color = "red";
            fullname.focus();
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.value.trim())) {
            formMessage.textContent =
                "Please enter a valid email address.";
            formMessage.style.color = "red";
            email.focus();
            return;
        }

        if (password.value.length < 8) {
            formMessage.textContent =
                "Password must contain at least 8 characters.";
            formMessage.style.color = "red";
            password.focus();
            return;
        }

        if (!country.value) {
            formMessage.textContent =
                "Please select your country.";
            formMessage.style.color = "red";
            country.focus();
            return;
        }

        if (!terms.checked) {
            formMessage.textContent =
                "Please accept the terms and conditions.";
            formMessage.style.color = "red";
            terms.focus();
            return;
        }

        formMessage.textContent =
            "Registration form completed successfully!";
        formMessage.style.color = "green";

        signupForm.reset();
    });
}
});
