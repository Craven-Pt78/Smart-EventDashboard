const form = document.getElementById("eventForm");
const eventContainer = document.getElementById("eventContainer");
const clearAllBtn = document.getElementById("clearAll");
const addSampleBtn = document.getElementById("addSample");
const keyDisplay = document.getElementById("keyDisplay");

// FORM SUBMIT
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const date = document.getElementById("date").value;
    const category = document.getElementById("category").value;
    const desc = document.getElementById("description").value;

    createEventCard(title, date, category, desc);

    form.reset();
});

// CREATE EVENT CARD FUNCTION
function createEventCard(title, date, category, desc) {

    document.querySelector(".empty-msg")?.remove();

    const card = document.createElement("div");
    card.classList.add("event-card");

    card.innerHTML = `
        <h3 class="event-title"></h3>
        <p class="event-date"></p>
        <p class="event-category"></p>
        <p class="event-desc"></p>
        <button class="complete-btn">Mark Completed</button>
        <button class="delete-btn">Delete</button>
    `;

    card.querySelector(".event-title").innerText = title;
    card.querySelector(".event-date").textContent = "Date: " + date;
    card.querySelector(".event-category").innerText = "Category: " + category;
    card.querySelector(".event-desc").innerText = desc;

    eventContainer.appendChild(card);
}

// EVENT DELEGATION
eventContainer.addEventListener("click", function (e) {

    if (e.target.classList.contains("delete-btn")) {
        e.target.parentNode.remove();
    }

    if (e.target.classList.contains("complete-btn")) {
        e.target.parentNode.classList.toggle("completed");
    }

    if (eventContainer.children.length === 0) {
        eventContainer.innerHTML = "<p class='empty-msg'>No events yet. Add your first event!</p>";
    }
});

// CLEAR ALL
clearAllBtn.addEventListener("click", function () {
    eventContainer.innerHTML = "<p class='empty-msg'>No events yet. Add your first event!</p>";
});

// ADD SAMPLE EVENTS
addSampleBtn.addEventListener("click", function () {
    createEventCard("Tech Conference", "2026-02-20", "Conference", "AI & Web Technologies");
    createEventCard("Team Meeting", "2026-02-22", "Meeting", "Project discussion");
});

// KEYBOARD EVENT (DOM DEMO)
document.addEventListener("keydown", function (e) {
    keyDisplay.innerText = "You Pressed: " + e.key;
});