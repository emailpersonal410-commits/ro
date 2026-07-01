/*==================================================
STORY WORLD
PROGRESS.JS
==================================================*/

"use strict";

const PROGRESS_KEY = "storyworld-progress";

/*==================================================
INITIALIZE
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    updateReadingStatistics();

});

/*==================================================
SAVE PROGRESS
==================================================*/

function saveProgress(storyId, chapter) {

    let progress = JSON.parse(

        localStorage.getItem(PROGRESS_KEY)

    ) || {};

    progress[storyId] = {

        chapter: chapter,

        completed: false,

        updated: Date.now()

    };

    localStorage.setItem(

        PROGRESS_KEY,

        JSON.stringify(progress)

    );

    updateReadingStatistics();

}

/*==================================================
MARK COMPLETE
==================================================*/

function completeStory(storyId) {

    let progress = JSON.parse(

        localStorage.getItem(PROGRESS_KEY)

    ) || {};

    if (!progress[storyId]) {

        progress[storyId] = {};

    }

    progress[storyId].completed = true;

    progress[storyId].updated = Date.now();

    localStorage.setItem(

        PROGRESS_KEY,

        JSON.stringify(progress)

    );

    updateReadingStatistics();

}

/*==================================================
GET STORY PROGRESS
==================================================*/

function getStoryProgress(storyId) {

    let progress = JSON.parse(

        localStorage.getItem(PROGRESS_KEY)

    ) || {};

    return progress[storyId] || null;

}

/*==================================================
TOTAL STORIES READ
==================================================*/

function getCompletedStories() {

    let progress = JSON.parse(

        localStorage.getItem(PROGRESS_KEY)

    ) || {};

    return Object.values(progress)

        .filter(item => item.completed)

        .length;

}

/*==================================================
CURRENTLY READING
==================================================*/

function getReadingStories() {

    let progress = JSON.parse(

        localStorage.getItem(PROGRESS_KEY)

    ) || {};

    return Object.values(progress)

        .filter(item => !item.completed)

        .length;

}

/*==================================================
READING PERCENTAGE
==================================================*/

function getReadingPercentage() {

    if (typeof STORY_DATABASE === "undefined") {

        return 0;

    }

    return Math.round(

        (getCompletedStories() / STORY_DATABASE.length) * 100

    );

}

/*==================================================
UPDATE DASHBOARD
==================================================*/

function updateReadingStatistics() {

    const completed = document.getElementById("completedStories");

    const reading = document.getElementById("readingStories");

    const percent = document.getElementById("readingPercentage");

    if (completed) {

        completed.textContent = getCompletedStories();

    }

    if (reading) {

        reading.textContent = getReadingStories();

    }

    if (percent) {

        percent.textContent =

            getReadingPercentage() + "%";

    }

}

/*==================================================
RESET ALL PROGRESS
==================================================*/

function resetReadingProgress() {

    localStorage.removeItem(PROGRESS_KEY);

    updateReadingStatistics();

}

/*==================================================
READY
==================================================*/

console.log("Reading Progress Loaded");