
// ==================================
// PROJECT CATEGORY FILTERS
// ==================================

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedCategory = button.dataset.filter;

        // Remove active state from all buttons
        filterButtons.forEach(item => {
            item.classList.remove("active");
        });

        // Highlight the selected button
        button.classList.add("active");

        // Display matching projects
        projectCards.forEach(card => {

            const category = card.dataset.category;

            card.hidden = !(
                selectedCategory === "all" ||
                selectedCategory === category
            );

        });

    });

});

// ==================================
// PLAYER QUEST SYSTEM
// ==================================

const questStorageKey = "aliPortfolioQuests";

const validQuests = [
    "background",
    "skills",
    "logic",
    "robotics",
    "challenge"
];

let completedQuests = [];

try {
    const saved = JSON.parse(
        localStorage.getItem(questStorageKey) || "[]"
    );

    if (Array.isArray(saved)) {
        completedQuests = [...new Set(saved)]
            .filter(quest => validQuests.includes(quest));
    }
} catch (error) {
    completedQuests = [];
}

function completeQuest(quest) {

    if (!validQuests.includes(quest)) {
        return;
    }

    if (!completedQuests.includes(quest)) {

        completedQuests.push(quest);

        localStorage.setItem(
            questStorageKey,
            JSON.stringify(completedQuests)
        );

    }

    updateQuestDashboard();
}

function updateQuestDashboard() {

    const xp = completedQuests.length * 100;
    const level = 1 + Math.floor(xp / 200);

    const xpCount = document.getElementById("xp-count");
    const playerLevel = document.getElementById("player-level");
    const xpFill = document.getElementById("xp-fill");
    const xpProgress = document.getElementById("xp-progress");

    const achievement = document.getElementById(
        "achievement-unlocked"
    );

    if (!xpCount) {
        return;
    }

    xpCount.textContent = xp + " XP";

    playerLevel.textContent =
        String(level).padStart(2, "0");

    xpFill.style.width = (xp / 500 * 100) + "%";

    xpProgress.textContent = xp + " / 500 XP";

    document.querySelectorAll(".quest-task").forEach(task => {

        const isCompleted =
            completedQuests.includes(task.dataset.quest);

        task.classList.toggle("completed", isCompleted);

        task.querySelector("strong").textContent =
            isCompleted ? "✓ Completed" : "+100 XP";

    });

    achievement.hidden = xp !== 500;

    const feedback = document.getElementById(
        "challenge-feedback"
    );

    if (completedQuests.includes("challenge")) {
        feedback.textContent = "✓ Challenge completed!";
        feedback.style.color = "#4ade80";
    }
}

// Background quest

const storyHeading = document.getElementById("my-story");

if (storyHeading && location.hash === "#my-story") {
    completeQuest("background");
}

// Skill tree quest

document.querySelectorAll(".skill-item").forEach(skill => {

    skill.addEventListener("toggle", () => {

        if (skill.open) {
            completeQuest("skills");
        }

    });

});

// Quest navigation

document.querySelectorAll(".quest-task").forEach(task => {

    task.addEventListener("click", () => {

        if (task.dataset.quest === "background") {
            completeQuest("background");
        }

    });

});

// Project exploration

function checkProjectQuest() {

    if (document.querySelector(".projects-page")) {

        if (location.hash === "#logic-gates") {
            completeQuest("logic");
        }

        if (location.hash === "#robotics") {
            completeQuest("robotics");
        }

    }

}

checkProjectQuest();

window.addEventListener("hashchange", checkProjectQuest);

document.querySelectorAll(".project-details").forEach(details => {

    details.addEventListener("toggle", () => {

        if (!details.open) return;

        const project = details.closest(".project-card");

        if (project.id === "logic-gates") {
            completeQuest("logic");
        }

        if (project.id === "robotics") {
            completeQuest("robotics");
        }

    });

});

// Logic challenge

document.querySelectorAll("[data-answer]").forEach(button => {

    button.addEventListener("click", () => {

        const feedback = document.getElementById(
            "challenge-feedback"
        );

        if (button.dataset.answer === "1") {

            completeQuest("challenge");

            feedback.textContent = "Correct! Challenge completed.";
            feedback.style.color = "#4ade80";

        } else {

            feedback.textContent = "Incorrect. Try again!";
            feedback.style.color = "#f87171";

        }

    });

});

// Reset game

const resetButton = document.getElementById("reset-quest");

if (resetButton) {

    resetButton.addEventListener("click", () => {

        completedQuests = [];

        localStorage.removeItem(questStorageKey);

        document.getElementById(
            "challenge-feedback"
        ).textContent = "";

        updateQuestDashboard();

    });

}

updateQuestDashboard();
