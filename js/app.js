/*==================================================
STORY WORLD
APP.JS
==================================================*/

"use strict";

/*==================================================
CONFIG
==================================================*/

let visibleStories = 8;

/*==================================================
START APPLICATION
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    loadFeaturedStories();

    loadAllStories();

    initializeSearch();

    initializeFilters();

    initializeLoadMore();

});

/*==================================================
FEATURED STORIES
==================================================*/

function loadFeaturedStories() {

    const container = document.getElementById("featuredStories");

    if (!container) return;

    container.innerHTML = "";

    const featured = STORY_DATABASE.filter(story => story.featured);

    featured.forEach(story => {

        container.innerHTML += createStoryCard(story);

    });

}

/*==================================================
ALL STORIES
==================================================*/

function loadAllStories() {

    const container = document.getElementById("storiesGrid");

    if (!container) return;

    container.innerHTML = "";

    STORY_DATABASE
        .slice(0, visibleStories)
        .forEach(story => {

            container.innerHTML += createStoryCard(story);

        });

    if (typeof updateFavoriteButtons === "function") {

        updateFavoriteButtons();

    }

}

/*==================================================
CREATE STORY CARD
==================================================*/

function createStoryCard(story) {

    const favorite =

        typeof isFavorite === "function"

        ? isFavorite(story.id)

        : false;

    return `

<article class="story-card">

<div class="story-image">

<img
src="${story.cover}"
alt="${story.title}"
loading="lazy">

<button
class="favorite-btn ${favorite ? "active" : ""}"
data-id="${story.id}"
onclick="toggleFavorite(${story.id})">

${favorite ? "❤" : "♡"}

</button>

</div>

<div class="story-content">

<span class="story-category">

${story.category}

</span>

<h3>

${story.title}

</h3>

<p>

${story.description}

</p>

<div class="story-footer">

<span>

📖 ${story.readingTime}

</span>

<span>

⭐ ${story.rating}

</span>

</div>

<a
href="reader.html?id=${story.id}"
class="read-btn">

Read Story →

</a>

</div>

</article>

`;

}
/*==================================================
SEARCH STORIES
==================================================*/

function searchStories(keyword) {

    const value = keyword.toLowerCase().trim();

    const results = STORY_DATABASE.filter(story => {

        return (

            story.title.toLowerCase().includes(value) ||

            story.category.toLowerCase().includes(value) ||

            story.description.toLowerCase().includes(value)

        );

    });

    renderStories(results);

}

/*==================================================
CATEGORY FILTER
==================================================*/

function filterStories(category) {

    if (category === "All") {

        renderStories(STORY_DATABASE);

        return;

    }

    const filtered = STORY_DATABASE.filter(story => {

        return story.category === category;

    });

    renderStories(filtered);

}

/*==================================================
RENDER STORIES
==================================================*/

function renderStories(stories) {

    const container = document.getElementById("storiesGrid");

    if (!container) return;

    container.innerHTML = "";

    if (stories.length === 0) {

        container.innerHTML = `

        <div class="empty-state">

            <h2>No Stories Found</h2>

            <p>Try another search.</p>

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
SEARCH INPUT
==================================================*/

function initializeSearch() {

    const input = document.getElementById("searchInput");

    if (!input) return;

    input.addEventListener("input", function () {

        searchStories(this.value);

    });

}

/*==================================================
CATEGORY BUTTONS
==================================================*/

function initializeFilters() {

    const buttons = document.querySelectorAll(".filter-btn");

    if (!buttons.length) return;

    buttons.forEach(button => {

        button.addEventListener("click", function () {

            buttons.forEach(btn => {

                btn.classList.remove("active");

            });

            this.classList.add("active");

            filterStories(this.dataset.category);

        });

    });

}
/*==================================================
LOAD MORE STORIES
==================================================*/

function loadMoreStories() {

    const container = document.getElementById("storiesGrid");

    if (!container) return;

    container.innerHTML = "";

    STORY_DATABASE
        .slice(0, visibleStories)
        .forEach(story => {

            container.innerHTML += createStoryCard(story);

        });

    if (typeof updateFavoriteButtons === "function") {

        updateFavoriteButtons();

    }

}

/*==================================================
LOAD MORE BUTTON
==================================================*/

function initializeLoadMore() {

    const button = document.getElementById("loadMore");

    if (!button) return;

    button.addEventListener("click", () => {

        visibleStories += 4;

        loadMoreStories();

    });

}

/*==================================================
GET STORY BY ID
==================================================*/

function getStoryById(id) {

    return STORY_DATABASE.find(story => story.id === Number(id));

}

/*==================================================
GET STORY BY SLUG
==================================================*/

function getStoryBySlug(slug) {

    return STORY_DATABASE.find(story => story.slug === slug);

}

/*==================================================
OPEN STORY
==================================================*/

function openStory(id) {

    window.location.href = `reader.html?id=${id}`;

}

/*==================================================
FEATURED STORY
==================================================*/

function getFeaturedStories() {

    return STORY_DATABASE.filter(story => story.featured);

}

/*==================================================
LATEST STORIES
==================================================*/

function getLatestStories(limit = 4) {

    return STORY_DATABASE.slice(0, limit);

}

/*==================================================
TOTAL STORIES
==================================================*/

function totalStories() {

    return STORY_DATABASE.length;

}

/*==================================================
TOTAL READING TIME
==================================================*/

function totalReadingMinutes() {

    let total = 0;

    STORY_DATABASE.forEach(story => {

        total += parseInt(story.readingTime);

    });

    return total;

}

/*==================================================
END OF PART 3
==================================================*/
/*==================================================
POPULAR STORIES
==================================================*/

function getPopularStories(limit = 4) {

    return [...STORY_DATABASE]
        .sort((a, b) => b.readers - a.readers)
        .slice(0, limit);

}

/*==================================================
TOP RATED STORIES
==================================================*/

function getTopRatedStories(limit = 4) {

    return [...STORY_DATABASE]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, limit);

}

/*==================================================
GET STORIES BY CATEGORY
==================================================*/

function getStoriesByCategory(category) {

    return STORY_DATABASE.filter(story => {

        return story.category === category;

    });

}

/*==================================================
SCROLL TO TOP
==================================================*/

function scrollToTop() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}

/*==================================================
PAGE LOADER
==================================================*/

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader");

    if (!loader) return;

    loader.classList.add("hide");

    setTimeout(() => {

        loader.remove();

    }, 500);

});

/*==================================================
SMOOTH ANCHOR LINKS
==================================================*/

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (!target) return;

        e.preventDefault();

        target.scrollIntoView({

            behavior: "smooth"

        });

    });

});

/*==================================================
WINDOW SCROLL EFFECT
==================================================*/

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if (!header) return;

    if (window.scrollY > 60) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});

/*==================================================
APP READY
==================================================*/

console.log("===================================");

console.log(" Story World Loaded Successfully ");

console.log(" Stories :", totalStories());

console.log(" Reading Minutes :", totalReadingMinutes());

console.log("===================================");
