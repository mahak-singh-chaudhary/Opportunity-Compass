function readStoredList(key) {
    try {
        const data = JSON.parse(localStorage.getItem(key));
        return Array.isArray(data) ? data : [];
    } catch (error) {
        return [];
    }
}

function saveStoredList(key, list) {
    localStorage.setItem(key, JSON.stringify(list));
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}


// ==========================================
// USER DATA
// ==========================================

const selectedInterests = [
    ...new Set(readStoredList("opportunityInterests"))
];

let selectedCategory = "All";

let savedOpportunities = readStoredList("savedOpportunities");
let pursuingOpportunities = readStoredList("pursuingOpportunities");


// ==========================================
// DEMONSTRATION OPPORTUNITIES
// ==========================================

const opportunities = [

    {
        id: 1,
        title: "National Scholarship Programme",
        organization: "Opportunity Compass Demo",
        category: "Scholarship",
        interests: ["Scholarships", "International Scholarships", "Fee Waivers"],
        location: "India",
        deadline: "30 June 2027",
        description: "A sample scholarship listing demonstrating financial support opportunities for students.",
        eligibility: "Eligibility depends on the actual scholarship provider.",
        requirements: ["Educational documents", "Identity proof", "Income certificate, if required"]
    },

    {
        id: 2,
        title: "Student Internship Programme",
        organization: "Opportunity Compass Demo",
        category: "Internship",
        interests: ["Internships", "International Internships", "Apprenticeships"],
        location: "India",
        deadline: "15 July 2027",
        description: "A sample internship opportunity for students and graduates interested in gaining practical experience.",
        eligibility: "Students and graduates interested in professional experience.",
        requirements: ["Updated resume", "Educational details", "Relevant skills"]
    },

    {
        id: 3,
        title: "Remote Career Opportunity",
        organization: "Opportunity Compass Demo",
        category: "Job",
        interests: ["Full-Time Jobs", "Part-Time Jobs", "Remote Jobs", "Freelancing"],
        location: "Remote",
        deadline: "Rolling applications",
        description: "A sample opportunity for people looking for remote or flexible work.",
        eligibility: "Applicants with relevant skills and experience.",
        requirements: ["Resume", "Portfolio, if applicable", "Relevant skills"]
    },

    {
        id: 4,
        title: "Worker Welfare Support Programme",
        organization: "Opportunity Compass Demo",
        category: "Government Scheme",
        interests: ["Worker Welfare", "Migrant Worker Support", "Wage Employment", "Housing Subsidies"],
        location: "India",
        deadline: "Check official programme",
        description: "A sample government-support listing for workers exploring welfare programmes.",
        eligibility: "Depends on the actual government programme.",
        requirements: ["Identity proof", "Address proof", "Other documents as required"]
    },

    {
        id: 5,
        title: "Small Business Development Grant",
        organization: "Opportunity Compass Demo",
        category: "Grant",
        interests: ["Startup Funding", "Business Grants", "International Grants", "NGO Grants"],
        location: "India",
        deadline: "20 August 2027",
        description: "A sample funding opportunity for business and community projects.",
        eligibility: "Depends on the funding provider.",
        requirements: ["Project proposal", "Budget details", "Applicant information"]
    },

    {
        id: 6,
        title: "Innovation and Ideas Challenge",
        organization: "Opportunity Compass Demo",
        category: "Hackathon",
        interests: ["Hackathons", "Competitions and Olympiads", "Pitch Competitions"],
        location: "India",
        deadline: "10 September 2027",
        description: "A sample competition for people interested in presenting innovative ideas.",
        eligibility: "Applicants interested in innovation and problem-solving.",
        requirements: ["Project idea", "Team details", "Presentation or prototype, if required"]
    },

    {
        id: 7,
        title: "Research and Fellowship Programme",
        organization: "Opportunity Compass Demo",
        category: "Fellowship",
        interests: ["Fellowships", "International Fellowships", "Humanitarian Fellowships"],
        location: "India",
        deadline: "25 October 2027",
        description: "A sample fellowship for people interested in research and professional development.",
        eligibility: "Depends on the fellowship provider.",
        requirements: ["Academic or professional profile", "Statement of purpose", "Supporting documents"]
    },

    {
        id: 8,
        title: "Digital Skills Development Programme",
        organization: "Opportunity Compass Demo",
        category: "Skill Development",
        interests: ["Free Courses", "Bootcamps", "Skill Training", "Mentorship", "Career Guidance"],
        location: "Online",
        deadline: "Rolling enrolment",
        description: "A sample learning opportunity for people interested in developing new skills.",
        eligibility: "Depends on the learning provider.",
        requirements: ["Basic registration details", "Interest in the learning area"]
    },

    {
        id: 9,
        title: "International Student Exchange",
        organization: "Opportunity Compass Demo",
        category: "Student Exchange",
        interests: ["Student Exchange", "Study Abroad", "International Conferences"],
        location: "International",
        deadline: "15 November 2027",
        description: "A sample international exchange opportunity for students.",
        eligibility: "Depends on the participating institution.",
        requirements: ["Academic records", "Statement of purpose", "Language requirements, if applicable"]
    },

    {
        id: 10,
        title: "Small Business Loan Support",
        organization: "Opportunity Compass Demo",
        category: "Business Support",
        interests: ["Business Loans", "Education Loans", "Dairy and Cooperative Loans"],
        location: "India",
        deadline: "Check provider",
        description: "A sample listing demonstrating financial support options.",
        eligibility: "Depends on the lending institution.",
        requirements: ["Identity proof", "Financial information", "Business or education details"]
    },

    {
        id: 11,
        title: "Women Entrepreneurship Support",
        organization: "Opportunity Compass Demo",
        category: "Business Support",
        interests: ["Women Entrepreneurship", "SHG Support", "Incubators"],
        location: "India",
        deadline: "Check provider",
        description: "A sample support opportunity for women interested in starting or growing a business.",
        eligibility: "Depends on the programme.",
        requirements: ["Applicant details", "Business idea", "Supporting documents, if required"]
    },

    {
        id: 12,
        title: "Agriculture and Farmer Support",
        organization: "Opportunity Compass Demo",
        category: "Government Scheme",
        interests: ["Agricultural Subsidies", "Crop Insurance", "Farmer Income Support"],
        location: "India",
        deadline: "Check official programme",
        description: "A sample listing for farmers exploring agricultural support programmes.",
        eligibility: "Depends on the relevant scheme.",
        requirements: ["Identity proof", "Land or cultivation details, where required", "Bank details, where required"]
    }

];


// ==========================================
// PAGE ELEMENTS
// ==========================================

const categorySelect = document.getElementById("categorySelect");
const interestCount = document.getElementById("interestCount");

const opportunityGrid = document.getElementById("opportunityGrid");
const noResults = document.getElementById("noResults");

const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");

const sortFilter = document.getElementById("sortFilter");
const clearFiltersButton = document.getElementById("clearFilters");
const showAllButton = document.getElementById("showAllButton");

const resultsTitle = document.getElementById("resultsTitle");
const resultsSubtitle = document.getElementById("resultsSubtitle");

const opportunityModal = document.getElementById("opportunityModal");
const modalContent = document.getElementById("modalContent");
const closeModalButton = document.getElementById("closeModal");


// ==========================================
// CREATE INTEREST DROPDOWN
// ==========================================

function renderInterestOptions() {

    if (!categorySelect) return;

    categorySelect.innerHTML = `
        <option value="All">All Opportunities</option>
    `;

    selectedInterests.forEach(interest => {

        const option = document.createElement("option");

        option.value = interest;
        option.textContent = interest;

        categorySelect.appendChild(option);

    });

    if (interestCount) {
        interestCount.textContent =
            `${selectedInterests.length} ${
                selectedInterests.length === 1 ? "interest" : "interests"
            } selected`;
    }

    if (selectedInterests.length === 0) {

        categorySelect.innerHTML = `
            <option value="All">No interests selected</option>
        `;

        categorySelect.disabled = true;

        if (resultsSubtitle) {
            resultsSubtitle.innerHTML =
                'Please <a href="choose-profile.html">select your interests</a> first.';
        }

    } else {
        categorySelect.disabled = false;
    }

}

renderInterestOptions();


// ==========================================
// FIND MATCHING OPPORTUNITIES
// ==========================================

function getMatchingOpportunities() {

    if (selectedInterests.length === 0) {
        return [];
    }

    return opportunities.filter(opportunity => {

        return opportunity.interests.some(interest =>
            selectedInterests.includes(interest)
        );

    });

}


// ==========================================
// DISPLAY OPPORTUNITY CARDS
// ==========================================

function displayOpportunities(list) {

    if (!opportunityGrid || !noResults) return;

    if (list.length === 0) {

        opportunityGrid.innerHTML = "";
        noResults.style.display = "block";

        return;
    }

    noResults.style.display = "none";

    opportunityGrid.innerHTML = list.map(opportunity => {

        const isSaved = savedOpportunities.includes(opportunity.id);
        const isPursuing = pursuingOpportunities.includes(opportunity.id);

        return `

            <article class="opportunity-card">

                <span class="demo-badge">DEMO LISTING</span>

                <div>
                    <span class="opportunity-category">
                        ${escapeHTML(opportunity.category)}
                    </span>
                </div>

                <h3>${escapeHTML(opportunity.title)}</h3>

                <p class="opportunity-organization">
                    ${escapeHTML(opportunity.organization)}
                </p>

                <p class="opportunity-description">
                    ${escapeHTML(opportunity.description)}
                </p>

                <div class="opportunity-details">

                    <p>
                        <strong>Location:</strong>
                        ${escapeHTML(opportunity.location)}
                    </p>

                    <p>
                        <strong>Deadline:</strong>
                        ${escapeHTML(opportunity.deadline)}
                    </p>

                </div>

                <div class="opportunity-actions">

                    <button
                        class="save-button ${isSaved ? "saved" : ""}"
                        data-action="save"
                        data-id="${opportunity.id}"
                    >
                        ${isSaved ? "Saved" : "Save"}
                    </button>

                    <button
                        class="pursue-button ${isPursuing ? "pursuing" : ""}"
                        data-action="pursue"
                        data-id="${opportunity.id}"
                    >
                        ${isPursuing ? "Pursuing" : "Pursue"}
                    </button>

                    <button
                        class="analyse-button"
                        data-action="analyse"
                        data-id="${opportunity.id}"
                    >
                        Analyse Eligibility
                    </button>

                </div>

            </article>

        `;

    }).join("");

}


// ==========================================
// FILTER AND SEARCH
// ==========================================

function filterOpportunities() {

    let filtered = getMatchingOpportunities();

    const selectedInterest = categorySelect
        ? categorySelect.value
        : "All";

    selectedCategory = selectedInterest;

    // Filter by selected interest
    if (selectedCategory !== "All") {

        filtered = filtered.filter(opportunity =>
            opportunity.interests.includes(selectedCategory)
        );

    }

    // Search
    const searchText = searchInput
        ? searchInput.value.trim().toLowerCase()
        : "";

    if (searchText) {

        filtered = filtered.filter(opportunity => {

            const searchableText = [

                opportunity.title,
                opportunity.description,
                opportunity.organization,
                opportunity.category,
                opportunity.location,
                ...opportunity.interests

            ].join(" ").toLowerCase();

            return searchableText.includes(searchText);

        });

    }

    // Sorting
    if (sortFilter) {

        if (sortFilter.value === "az") {

            filtered.sort((a, b) =>
                a.title.localeCompare(b.title)
            );

        }

        if (sortFilter.value === "za") {

            filtered.sort((a, b) =>
                b.title.localeCompare(a.title)
            );

        }

    }

    // Update heading
    if (resultsTitle) {

        resultsTitle.textContent =
            selectedCategory === "All"
                ? "All Matching Opportunities"
                : selectedCategory + " Opportunities";

    }

    if (resultsSubtitle) {

        if (selectedInterests.length > 0) {
            resultsSubtitle.textContent =
                `${filtered.length} demonstration opportunity ${
                    filtered.length === 1 ? "found" : "results"
                }`;
        }

    }

    displayOpportunities(filtered);

}


// ==========================================
// DROPDOWN CHANGE
// ==========================================

if (categorySelect) {

    categorySelect.addEventListener("change", function () {
        filterOpportunities();
    });

}


// ==========================================
// SEARCH EVENTS
// ==========================================

if (searchInput) {

    searchInput.addEventListener("input", filterOpportunities);

}

if (searchButton) {

    searchButton.addEventListener("click", filterOpportunities);

}


// ==========================================
// SORT EVENTS
// ==========================================

if (sortFilter) {

    sortFilter.addEventListener("change", filterOpportunities);

}


// ==========================================
// RESET FILTERS
// ==========================================

if (clearFiltersButton) {

    clearFiltersButton.addEventListener("click", function () {

        if (categorySelect) {
            categorySelect.value = "All";
        }

        if (searchInput) {
            searchInput.value = "";
        }

        if (sortFilter) {
            sortFilter.value = "default";
        }

        filterOpportunities();

    });

}


// ==========================================
// SHOW ALL OPPORTUNITIES
// ==========================================

if (showAllButton) {

    showAllButton.addEventListener("click", function () {

        if (categorySelect) {
            categorySelect.value = "All";
        }

        if (searchInput) {
            searchInput.value = "";
        }

        filterOpportunities();

    });

}


// ==========================================
// SAVE AND PURSUE
// ==========================================

if (opportunityGrid) {

    opportunityGrid.addEventListener("click", function (event) {

        const button = event.target.closest("button[data-action]");

        if (!button) return;

        const action = button.dataset.action;
        const id = Number(button.dataset.id);

        const opportunity = opportunities.find(item => item.id === id);

        if (!opportunity) return;


        if (action === "save") {

            if (savedOpportunities.includes(id)) {

                savedOpportunities = savedOpportunities.filter(
                    item => item !== id
                );

            } else {

                savedOpportunities.push(id);

            }

            saveStoredList("savedOpportunities", savedOpportunities);

            filterOpportunities();

        }


        if (action === "pursue") {

            if (pursuingOpportunities.includes(id)) {

                pursuingOpportunities = pursuingOpportunities.filter(
                    item => item !== id
                );

            } else {

                pursuingOpportunities.push(id);

            }

            saveStoredList("pursuingOpportunities", pursuingOpportunities);

            filterOpportunities();

        }


        if (action === "analyse") {

            openOpportunityModal(opportunity);

        }

    });

}


// ==========================================
// ELIGIBILITY MODAL
// ==========================================

function openOpportunityModal(opportunity) {

    if (!opportunityModal || !modalContent) return;

    modalContent.innerHTML = `

        <span class="demo-badge">DEMO LISTING</span>

        <div class="modal-opportunity">

            <h2>${escapeHTML(opportunity.title)}</h2>

            <p>
                <strong>Organisation:</strong>
                ${escapeHTML(opportunity.organization)}
            </p>

            <p>
                <strong>Category:</strong>
                ${escapeHTML(opportunity.category)}
            </p>

            <p>
                <strong>Location:</strong>
                ${escapeHTML(opportunity.location)}
            </p>

            <p>
                <strong>Deadline:</strong>
                ${escapeHTML(opportunity.deadline)}
            </p>

            <h3>Eligibility Information</h3>

            <p>${escapeHTML(opportunity.eligibility)}</p>

            <h3>Possible Requirements</h3>

            <ul>
                ${opportunity.requirements.map(requirement => `
                    <li>${escapeHTML(requirement)}</li>
                `).join("")}
            </ul>

            <div class="eligibility-note">

                <strong>Important:</strong>

                This is a demonstration listing. Your profile has not
                yet been checked against the official eligibility rules.
                Please verify all requirements with the actual provider.

            </div>

        </div>

    `;

    opportunityModal.style.display = "flex";

}


// ==========================================
// CLOSE MODAL
// ==========================================

if (closeModalButton) {

    closeModalButton.addEventListener("click", function () {

        opportunityModal.style.display = "none";

    });

}

if (opportunityModal) {

    opportunityModal.addEventListener("click", function (event) {

        if (event.target === opportunityModal) {
            opportunityModal.style.display = "none";
        }

    });

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            opportunityModal.style.display = "none";
        }

    });

}


// ==========================================
// INITIAL PAGE LOAD
// ==========================================

filterOpportunities();