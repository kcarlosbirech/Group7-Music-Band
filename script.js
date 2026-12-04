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

});
