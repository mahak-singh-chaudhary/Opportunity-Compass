// Import Firebase functions
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    updateProfile,
    signOut
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";


// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBgxjWyZ6DKzH41avPCs-XDTi4DCZWkD7A",
    authDomain: "opportunity-campass.firebaseapp.com",
    projectId: "opportunity-campass",
    storageBucket: "opportunity-campass.firebasestorage.app",
    messagingSenderId: "337938408294",
    appId: "1:337938408294:web:0c7b0fd2f9ab8ed000dea7"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);


// Signup form
const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    try {

        const userCredential = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        await updateProfile(userCredential.user, {
            displayName: fullName
        });

        // Remove guest mode after successful account creation
        sessionStorage.removeItem("opportunityCompassGuest");

        alert("Account created successfully! Welcome to Opportunity Compass.");

        window.location.href = "profile.html";

    } catch (error) {

        alert("Signup failed: " + error.message);

    }

});


// Continue as Guest
const guestButton = document.getElementById("guestButton");

guestButton.addEventListener("click", async function () {

    try {

        // Sign out any previously active Firebase account
        await signOut(auth);

        // Mark this browser tab as a guest session
        sessionStorage.setItem("opportunityCompassGuest", "true");

        // Open the dashboard
        window.location.href = "dashboard.html";

    } catch (error) {

        alert("Unable to continue as guest. Please try again.");

        console.error("Guest access error:", error);

    }

});