/* =====================================
   OPPORTUNITY NOTIFICATIONS
===================================== */

// Read saved data from localStorage
function readList(key) {
    try {
        const data = JSON.parse(localStorage.getItem(key) || "[]");
        return Array.isArray(data) ? data : [];
    } catch (error) {
        return [];
    }
}

// Get saved and pursued opportunities
const savedOpportunities = readList("savedOpportunities");
const pursuingOpportunities = readList("pursuingOpportunities");

// Load previously generated notifications
let notifications = [];

try {
    const stored = JSON.parse(
        localStorage.getItem("opportunityNotifications") || "[]"
    );

    notifications = Array.isArray(stored) ? stored : [];

} catch (error) {
    notifications = [];
}

// Only keep notifications connected to opportunities
// the user has saved or is pursuing.
function isUserOpportunity(notification) {

    const relatedItems = [
        ...savedOpportunities,
        ...pursuingOpportunities
    ];

    return relatedItems.some(item => {

        const itemId = typeof item === "object"
            ? item.id
            : item;

        return String(itemId) === String(notification.opportunityId);

    });

}

// Remove unrelated notifications
notifications = notifications.filter(isUserOpportunity);

// =====================================
// ELEMENTS
// =====================================

const notificationList =
    document.getElementById("notificationList");

const emptyState =
    document.getElementById("emptyState");

const totalCount =
    document.getElementById("totalCount");

const unreadCount =
    document.getElementById("unreadCount");

const markAllReadButton =
    document.getElementById("markAllRead");

const filterButtons =
    document.querySelectorAll(".filter-button");

let currentFilter = "all";

// =====================================
// SAVE NOTIFICATIONS
// =====================================

function saveNotifications() {

    localStorage.setItem(
        "opportunityNotifications",
        JSON.stringify(notifications)
    );

}

// =====================================
// UPDATE SUMMARY
// =====================================

function updateSummary() {

    totalCount.textContent = notifications.length;

    unreadCount.textContent = notifications.filter(
        item => !item.read
    ).length;

}

// =====================================
// DISPLAY NOTIFICATIONS
// =====================================

function displayNotifications() {

    notificationList.innerHTML = "";

    updateSummary();

    let filtered = notifications;

    if (currentFilter === "unread") {
        filtered = notifications.filter(item => !item.read);
    }

    if (currentFilter === "read") {
        filtered = notifications.filter(item => item.read);
    }

    emptyState.style.display =
        filtered.length === 0 ? "block" : "none";

    filtered.forEach(notification => {

        const card = document.createElement("div");

        card.className = "notification-card";

        if (!notification.read) {
            card.classList.add("unread");
        }

        const content = document.createElement("div");
        content.className = "notification-content";

        const heading = document.createElement("h3");
        heading.textContent = notification.title;

        const message = document.createElement("p");
        message.textContent = notification.message;

        const time = document.createElement("span");
        time.className = "notification-time";
        time.textContent = notification.time || "Reminder";

        content.append(heading, message, time);

        const icon = document.createElement("div");
        icon.className = "notification-icon reminder-icon";
        icon.textContent = "⏰";

        const actions = document.createElement("div");
        actions.className = "notification-actions";

        if (!notification.read) {

            const readButton = document.createElement("button");

            readButton.className = "read-button";
            readButton.textContent = "Mark Read";

            readButton.addEventListener("click", () => {

                notification.read = true;

                saveNotifications();
                displayNotifications();

            });

            actions.appendChild(readButton);

        }

        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-button";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {

            notifications = notifications.filter(
                item => item.id !== notification.id
            );

            saveNotifications();
            displayNotifications();

        });

        actions.appendChild(deleteButton);

        card.append(icon, content, actions);

        notificationList.appendChild(card);

    });

}

// =====================================
// MARK ALL AS READ
// =====================================

markAllReadButton.addEventListener("click", () => {

    notifications.forEach(item => {
        item.read = true;
    });

    saveNotifications();
    displayNotifications();

});

// =====================================
// FILTERS
// =====================================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        displayNotifications();

    });

});

// =====================================
// INITIAL DISPLAY
// =====================================

saveNotifications();
displayNotifications();