import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import {
    getAuth,
    onAuthStateChanged,
    updateProfile
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";


// =====================================
// FIREBASE CONFIGURATION
// =====================================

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


// =====================================
// HTML ELEMENTS
// =====================================

const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");
const avatarInitial = document.getElementById("avatarInitial");

const fullName = document.getElementById("fullName");
const emailInput = document.getElementById("email");

const saveButton = document.getElementById("saveProfileButton");
const cancelButton = document.getElementById("cancelProfileButton");
const editButton = document.getElementById("editProfileButton");

const dateOfBirth = document.getElementById("dateOfBirth");
const age = document.getElementById("age");

const profileImage = document.getElementById("profileImage");
const profileAvatar = document.getElementById("profileAvatar");

const interestList = document.getElementById("interestList");


// =====================================
// ALL PROFILE INPUTS
// =====================================

const profileFields = document.querySelectorAll(
    ".profile-content input:not([type='file']), .profile-content select, .profile-content textarea"
);


// =====================================
// CURRENT USER
// =====================================

let currentUser = null;


// =====================================
// DISPLAY USER INFORMATION
// =====================================

function displayUser(user) {

    const name = user.displayName || user.email.split("@")[0];

    profileName.textContent = name;
    profileEmail.textContent = user.email;

    fullName.value = name;
    emailInput.value = user.email;

    avatarInitial.textContent = name
        .split(" ")
        .map(word => word.charAt(0))
        .join("")
        .substring(0, 2)
        .toUpperCase();
}


// =====================================
// LOAD SAVED PROFILE
// =====================================

function loadProfile(user) {

    const savedData = JSON.parse(
        localStorage.getItem("opportunityCompassProfile_" + user.uid) || "{}"
    );

    profileFields.forEach(field => {

        if (field.id && savedData[field.id] !== undefined) {
            field.value = savedData[field.id];
        }

    });

    fullName.value = savedData.fullName || user.displayName || user.email.split("@")[0];
    emailInput.value = user.email;

    if (savedData.profilePhoto) {
        profileAvatar.style.backgroundImage = `url("${savedData.profilePhoto}")`;
        avatarInitial.style.display = "none";
    }

    if (savedData.interests && savedData.interests.length) {

        interestList.innerHTML = "";

        savedData.interests.forEach(interest => {

            const tag = document.createElement("span");
            tag.textContent = interest;
            tag.className = "interest-tag";

            interestList.appendChild(tag);

        });

    }

}


// =====================================
// SAVE PROFILE
// =====================================

saveButton.addEventListener("click", async function () {

    if (!currentUser) return;

    const profileData = {};

    profileFields.forEach(field => {

        if (field.id) {
            profileData[field.id] = field.value;
        }

    });

    profileData.fullName = fullName.value.trim();

    profileData.profilePhoto = localStorage.getItem(
        "profilePhoto_" + currentUser.uid
    ) || "";

    const selectedInterests = JSON.parse(
        localStorage.getItem("opportunityInterests") || "[]"
    );

    profileData.interests = selectedInterests;

    localStorage.setItem(
        "opportunityCompassProfile_" + currentUser.uid,
        JSON.stringify(profileData)
    );

    try {

        await updateProfile(currentUser, {
            displayName: profileData.fullName
        });

        displayUser(currentUser);

        alert("Your profile has been saved successfully!");

    } catch (error) {

        alert("Unable to update your name: " + error.message);

    }

});


// =====================================
// EDIT PROFILE
// =====================================

editButton.addEventListener("click", function () {

    fullName.focus();

});


// =====================================
// CANCEL CHANGES
// =====================================

cancelButton.addEventListener("click", function () {

    if (currentUser) {
        loadProfile(currentUser);
        displayUser(currentUser);
    }

});


// =====================================
// AUTOMATIC AGE CALCULATION
// =====================================

dateOfBirth.addEventListener("change", function () {

    if (!dateOfBirth.value) return;

    const birthDate = new Date(dateOfBirth.value);
    const today = new Date();

    let calculatedAge = today.getFullYear() - birthDate.getFullYear();

    const monthDifference = today.getMonth() - birthDate.getMonth();

    if (
        monthDifference < 0 ||
        (monthDifference === 0 && today.getDate() < birthDate.getDate())
    ) {
        calculatedAge--;
    }

    age.value = calculatedAge;

});


// =====================================
// PROFILE PHOTO UPLOAD
// =====================================

profileImage.addEventListener("change", function () {

    const file = profileImage.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please select an image file.");
        return;
    }

    const reader = new FileReader();

    reader.onload = function (event) {

        const imageData = event.target.result;

        profileAvatar.style.backgroundImage = `url("${imageData}")`;
        avatarInitial.style.display = "none";

        localStorage.setItem(
            "profilePhoto_" + currentUser.uid,
            imageData
        );

    };

    reader.readAsDataURL(file);

});


// =====================================
// AUTHENTICATION CHECK
// =====================================

onAuthStateChanged(auth, function (user) {

    if (user) {

        currentUser = user;

        displayUser(user);
        loadProfile(user);

    } else {

        alert("Please log in to view your profile.");

        window.location.href = "login.html";

    }

});
