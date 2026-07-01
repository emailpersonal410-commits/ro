/*==================================================
STORY WORLD
ACHIEVEMENTS.JS
==================================================*/

"use strict";

const ACHIEVEMENT_KEY = "storyworld-achievements";

/*==================================================
INITIALIZE
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    checkAchievements();

});

/*==================================================
GET ACHIEVEMENTS
==================================================*/

function getAchievements() {

    return JSON.parse(

        localStorage.getItem(ACHIEVEMENT_KEY)

    ) || [];

}

/*==================================================
SAVE ACHIEVEMENTS
==================================================*/

function saveAchievements(list) {

    localStorage.setItem(

        ACHIEVEMENT_KEY,

        JSON.stringify(list)

    );

}

/*==================================================
UNLOCK
==================================================*/

function unlockAchievement(id, title) {

    let achievements = getAchievements();

    const exists = achievements.find(item => item.id === id);

    if (exists) return;

    achievements.push({

        id,

        title,

        date: new Date().toLocaleDateString()

    });

    saveAchievements(achievements);

    showAchievement(title);

}

/*==================================================
POPUP
==================================================*/

function showAchievement(title) {

    const popup = document.createElement("div");

    popup.className = "achievement-popup";

    popup.innerHTML = `

        <div class="achievement-icon">
            🏆
        </div>

        <div class="achievement-text">

            <strong>Achievement Unlocked</strong>

            <p>${title}</p>

        </div>

    `;

    document.body.appendChild(popup);

    setTimeout(() => {

        popup.classList.add("show");

    }, 100);

    setTimeout(() => {

        popup.classList.remove("show");

        setTimeout(() => {

            popup.remove();

        }, 500);

    }, 3500);

}

/*==================================================
CHECK
==================================================*/

function checkAchievements() {

    if (typeof getCompletedStories !== "function") return;

    const completed = getCompletedStories();

    if (completed >= 1) {

        unlockAchievement(

            "first_story",

            "Finished Your First Story"

        );

    }

    if (completed >= 5) {

        unlockAchievement(

            "five_stories",

            "Read Five Stories"

        );

    }

    if (completed >= 10) {

        unlockAchievement(

            "ten_stories",

            "Master Reader"

        );

    }

    if (completed >= 20) {

        unlockAchievement(

            "legend",

            "Story World Legend"

        );

    }

}

/*==================================================
DISPLAY ALL
==================================================*/

function renderAchievements() {

    const container = document.getElementById("achievementList");

    if (!container) return;

    container.innerHTML = "";

    const achievements = getAchievements();

    if (!achievements.length) {

        container.innerHTML = `

            <p>No achievements unlocked yet.</p>

        `;

        return;

    }

    achievements.forEach(item => {

        container.innerHTML += `

        <div class="achievement-card">

            <h3>${item.title}</h3>

            <small>${item.date}</small>

        </div>

        `;

    });

}

/*==================================================
RESET
==================================================*/

function resetAchievements() {

    localStorage.removeItem(ACHIEVEMENT_KEY);

}

/*==================================================
READY
==================================================*/

console.log("Achievements Loaded");