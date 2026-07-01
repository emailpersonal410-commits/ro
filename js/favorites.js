/*==================================================
STORY WORLD
FAVORITES SYSTEM
==================================================*/

const FAVORITES_KEY = "storyworld-favorites";

/*==================================================
GET FAVORITES
==================================================*/

function getFavorites() {

    return JSON.parse(

        localStorage.getItem(FAVORITES_KEY)

    ) || [];

}

/*==================================================
SAVE FAVORITES
==================================================*/

function saveFavorites(favorites) {

    localStorage.setItem(

        FAVORITES_KEY,

        JSON.stringify(favorites)

    );

}

/*==================================================
CHECK FAVORITE
==================================================*/

function isFavorite(id) {

    return getFavorites().includes(id);

}

/*==================================================
TOGGLE FAVORITE
==================================================*/

function toggleFavorite(id) {

    let favorites = getFavorites();

    if (favorites.includes(id)) {

        favorites = favorites.filter(item => item !== id);

    } else {

        favorites.push(id);

    }

    saveFavorites(favorites);

    updateFavoriteButtons();

    loadFavoritesPage();

}

/*==================================================
UPDATE BUTTONS
==================================================*/

function updateFavoriteButtons() {

    document.querySelectorAll(".favorite-btn")

    .forEach(button => {

        const id = Number(button.dataset.id);

        if (isFavorite(id)) {

            button.classList.add("active");

            button.innerHTML = "❤";

        } else {

            button.classList.remove("active");

            button.innerHTML = "♡";

        }

    });

}

/*==================================================
LOAD FAVORITES PAGE
==================================================*/

function loadFavoritesPage() {

    const container = document.getElementById("favoritesGrid");

    if (!container) return;

    const favorites = getFavorites();

    container.innerHTML = "";

    if (favorites.length === 0) {

        container.innerHTML = `

        <div class="empty-favorites">

            <h2>No Favorites Yet</h2>

            <p>Save stories to read later.</p>

        </div>

        `;

        return;

    }

    favorites.forEach(id => {

        const story = STORY_DATABASE.find(

            item => item.id === id

        );

        if (story) {

            container.innerHTML += createStoryCard(story);

        }

    });

    updateFavoriteButtons();

}

/*==================================================
INITIALIZE
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    loadFavoritesPage();

    updateFavoriteButtons();

});