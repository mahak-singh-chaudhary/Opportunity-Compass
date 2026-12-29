import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import {
    getAuth,
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyBgxjWyZ6DKzH41avPCs-XDTi4DCZWkD7A",
    authDomain: "opportunity-campass.firebaseapp.com",
    projectId: "opportunity-campass",
    storageBucket: "opportunity-campass.firebasestorage.app",
    messagingSenderId: "337938408294",
    appId: "1:337938408294:web:0c7b0fd2f9ab8ed000dea7"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const loginForm = document.getElementById("loginForm");
const loginButton = document.getElementById("loginButton");
const guestButton = document.getElementById("guestButton");

// Normal Firebase Login
loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    loginButton.disabled = true;
    loginButton.textContent = "Logging in...";

    try {
        await signInWithEmailAndPassword(auth, email, password);

        // Remove guest mode after normal login
        sessionStorage.removeItem("guestMode");

        alert("Login successful! Welcome back to Opportunity Compass.");

        window.location.href = "dashboard.html";

    } catch (error) {
        alert("Login failed: " + error.message);

        loginButton.disabled = false;
        loginButton.textContent = "Login";
    }
});

// Guest Access
guestButton.addEventListener("click", function () {

    // Mark this browser session as a guest session
    sessionStorage.setItem("guestMode", "true");

    // Open dashboard without Firebase login
    window.location.href = "dashboard.html?guest=true";
});