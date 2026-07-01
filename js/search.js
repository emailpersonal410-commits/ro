/*==================================================
STORY WORLD
SEARCH.JS
==================================================*/

"use strict";

/*==================================================
INITIALIZE SEARCH
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    initializeSearchEngine();

});

/*==================================================
SEARCH ENGINE
==================================================*/

function initializeSearchEngine() {

    const input = document.getElementById("searchInput");

    if (!input) return;

    input.addEventListener("input", function () {

        search(this.value);

    });

}

/*==================================================
SEARCH
==================================================*/

function search(keyword) {

    keyword = keyword.toLowerCase().trim();

    if (keyword === "") {

        renderSearch(STORY_DATABASE);

        return;

    }

    const results = STORY_DATABASE.filter(story => {

        return (

            story.title.toLowerCase().includes(keyword) ||

            story.category.toLowerCase().includes(keyword) ||

            story.description.toLowerCase().includes(keyword)

        );

    });

    renderSearch(results);

}

/*==================================================
RENDER SEARCH
==================================================*/

function renderSearch(stories) {

    const container = document.getElementById("storiesGrid");

    if (!container) return;

    container.innerHTML = "";

    if (stories.length === 0) {

        container.innerHTML = `

        <div class="empty-state">

            <h2>No Stories Found</h2>

            <p>Try another keyword.</p>

        </div>

        `;

        return;

    }

    stories.forEach(story => {

        container.innerHTML += createStoryCard(story);

    });

    if (typeof updateFavoriteButtons === "function") {

        updateFavoriteButtons();

    }

}

/*==================================================
CLEAR SEARCH
==================================================*/

function clearSearch() {

    const input = document.getElementById("searchInput");

    if (input) {

        input.value = "";

    }

    renderSearch(STORY_DATABASE);

}

/*==================================================
SEARCH BY CATEGORY
==================================================*/

function searchCategory(category) {

    if (category === "All") {

        renderSearch(STORY_DATABASE);

        return;

    }

    const filtered = STORY_DATABASE.filter(story => {

        return story.category === category;

    });

    renderSearch(filtered);

}

/*==================================================
READY
==================================================*/

console.log("Search Engine Loaded");