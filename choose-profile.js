const interestForm = document.getElementById("interestForm");
const selectedCount = document.getElementById("selectedCount");
const clearAllButton = document.getElementById("clearAll");
const continueButton = document.getElementById("continueButton");
const selectionMessage = document.getElementById("selectionMessage");

const interestCheckboxes = document.querySelectorAll(
    'input[name="interests"]'
);

// Update the selected interest count
function updateSelection() {
    const selectedInterests = document.querySelectorAll(
        'input[name="interests"]:checked'
    );

    const count = selectedInterests.length;

    selectedCount.textContent =
        `${count} ${count === 1 ? "interest" : "interests"} selected`;

    continueButton.disabled = count === 0;

    if (count === 0) {
        selectionMessage.textContent =
            "Select at least one interest to continue.";
    } else {
        selectionMessage.textContent =
            `Great! You have selected ${count} interests.`;
    }
}

// Listen for checkbox selection changes
interestCheckboxes.forEach((checkbox) => {
    checkbox.addEventListener("change", updateSelection);
});

// Clear all selected interests
clearAllButton.addEventListener("click", function () {
    interestCheckboxes.forEach((checkbox) => {
        checkbox.checked = false;
    });

    updateSelection();
});

// Save interests and continue
interestForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const selectedInterests = Array.from(
        document.querySelectorAll('input[name="interests"]:checked')
    ).map((checkbox) => checkbox.value);

    if (selectedInterests.length === 0) {
        selectionMessage.textContent =
            "Please select at least one interest.";
        return;
    }

    // Save selected interests in the browser
    localStorage.setItem(
        "opportunityInterests",
        JSON.stringify(selectedInterests)
    );

    // Move to the next page
    window.location.href = "profile.html";
});

// Initial count
updateSelection();