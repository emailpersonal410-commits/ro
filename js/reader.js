/*==================================================
STORY WORLD
READER.JS
==================================================*/

"use strict";

let currentStory = null;
let currentChapter = 0;

/*==================================================
START
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    loadReader();

});

/*==================================================
LOAD READER
==================================================*/

function loadReader() {

    const params = new URLSearchParams(window.location.search);

    const id = Number(params.get("id"));

    currentStory = STORY_DATABASE.find(story => story.id === id);

    if (!currentStory) {

        showNotFound();

        return;

    }

    loadChapter(0);

}

/*==================================================
LOAD CHAPTER
==================================================*/

function loadChapter(index) {

    currentChapter = index;

    const chapter = currentStory.chapters[index];

    if (!chapter) return;

    const title = document.getElementById("storyTitle");

    const image = document.getElementById("storyBanner");

    const category = document.getElementById("storyCategory");

    const reading = document.getElementById("storyReadingTime");

    const chapterTitle = document.getElementById("chapterTitle");

    const chapterSubtitle = document.getElementById("chapterSubtitle");

    const chapterContent = document.getElementById("chapterContent");

    if (title) title.textContent = currentStory.title;

    if (image) image.src = chapter.image || currentStory.banner;

    if (category) category.textContent = currentStory.category;

    if (reading) reading.textContent = currentStory.readingTime;

    if (chapterTitle) chapterTitle.textContent = chapter.title;

    if (chapterSubtitle) chapterSubtitle.textContent = chapter.subtitle;

    if (chapterContent) chapterContent.innerHTML = chapter.content;

    updateButtons();

    saveReadingProgress();

}
/*==================================================
NEXT CHAPTER
==================================================*/

function nextChapter() {

    if (!currentStory) return;

    if (currentChapter < currentStory.chapters.length - 1) {

        loadChapter(currentChapter + 1);

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    }

}

/*==================================================
PREVIOUS CHAPTER
==================================================*/

function previousChapter() {

    if (!currentStory) return;

    if (currentChapter > 0) {

        loadChapter(currentChapter - 1);

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    }

}

/*==================================================
UPDATE BUTTONS
==================================================*/

function updateButtons() {

    const previous = document.getElementById("previousChapter");

    const next = document.getElementById("nextChapter");

    if (previous) {

        previous.disabled = currentChapter === 0;

    }

    if (next) {

        next.disabled = currentChapter === currentStory.chapters.length - 1;

    }

}

/*==================================================
BACK TO STORIES
==================================================*/

function backToStories() {

    window.location.href = "stories.html";

}
/*==================================================
SAVE READING PROGRESS
==================================================*/

function saveReadingProgress() {

    if (!currentStory) return;

    const progress = {

        storyId: currentStory.id,

        chapter: currentChapter,

        completed: currentChapter === currentStory.chapters.length - 1,

        lastRead: new Date().toISOString()

    };

    localStorage.setItem(

        `story-progress-${currentStory.id}`,

        JSON.stringify(progress)

    );

    updateProgressBar();

}

/*==================================================
LOAD SAVED PROGRESS
==================================================*/

function loadSavedProgress(storyId) {

    const saved = localStorage.getItem(`story-progress-${storyId}`);

    if (!saved) return null;

    return JSON.parse(saved);

}

/*==================================================
PROGRESS BAR
==================================================*/

function updateProgressBar() {

    const progressBar = document.getElementById("readingProgress");

    if (!progressBar) return;

    const percentage =

        ((currentChapter + 1) / currentStory.chapters.length) * 100;

    progressBar.style.width = percentage + "%";

}

/*==================================================
MARK STORY COMPLETE
==================================================*/

function markStoryComplete() {

    if (!currentStory) return;

    let completed = JSON.parse(

        localStorage.getItem("completedStories")

    ) || [];

    if (!completed.includes(currentStory.id)) {

        completed.push(currentStory.id);

    }

    localStorage.setItem(

        "completedStories",

        JSON.stringify(completed)

    );

}