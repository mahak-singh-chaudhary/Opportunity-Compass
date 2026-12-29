// =====================================
// OPPORTUNITY COMPASS - PROFILE SYSTEM
// =====================================


// 1. GET HTML ELEMENTS

const profileForm = document.getElementById("profileForm");

const categorySections = document.querySelectorAll(".category-section");

const saveProfileButton = document.getElementById("saveProfileButton");


// 2. GET SELECTED CATEGORIES

const selectedCategories = JSON.parse(
    localStorage.getItem("selectedProfileTypes") || "[]"
);


// 3. DISPLAY PERSONALIZED PROFILE SECTIONS

function displayProfileSections() {

    // Check whether categories were selected

    if (selectedCategories.length === 0) {

        alert("Please select your profile category first.");

        window.location.href = "choose-profile.html";

        return;

    }

    // Display only the sections matching selected categories

    categorySections.forEach(function(section) {

        const category = section.dataset.category;

        if (selectedCategories.includes(category)) {

            section.hidden = false;

        } else {

            section.hidden = true;

        }

    });

}


// Run the function when the page loads

displayProfileSections();


// 4. SAVE PROFILE INFORMATION

profileForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Collect basic information

    const profileData = {

        fullName: document.getElementById("fullName").value,

        age: document.getElementById("age").value,

        location: document.getElementById("location").value,

        education: document.getElementById("education").value,


        // Selected profile categories

        categories: selectedCategories,


        // Collect all form information

        details: {},


        // Collect opportunity interests

        interests: []

    };


    // Collect information from visible profile sections

    categorySections.forEach(function(section) {

        if (!section.hidden) {

            const inputs = section.querySelectorAll(
                "input, select, textarea"
            );

            inputs.forEach(function(input) {

                if (input.name) {

                    profileData.details[input.name] = input.value;

                }

            });

        }

    });


    // Collect selected opportunity interests

    const selectedInterests = document.querySelectorAll(
        'input[name="interests"]:checked'
    );

    selectedInterests.forEach(function(interest) {

        profileData.interests.push(interest.value);

    });


    // Save profile information in browser storage

    localStorage.setItem(
        "opportunityCompassProfile",
        JSON.stringify(profileData)
    );


    // Confirmation message

    alert(
        "Your profile has been saved successfully! Welcome to Opportunity Compass."
    );

});
