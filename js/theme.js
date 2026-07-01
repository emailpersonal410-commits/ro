/*==================================================
STORY WORLD
THEME.JS
==================================================*/

"use strict";

const THEME_KEY = "storyworld-theme";

/*==================================================
INITIALIZE
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    initializeTheme();

});

/*==================================================
INITIALIZE THEME
==================================================*/

function initializeTheme() {

    const savedTheme = localStorage.getItem(THEME_KEY);

    if (savedTheme === "light") {

        document.body.classList.add("light-mode");

    }

    updateThemeIcon();

    const button = document.getElementById("themeToggle");

    if (button) {

        button.addEventListener("click", toggleTheme);

    }

}

/*==================================================
TOGGLE THEME
==================================================*/

function toggleTheme() {

    document.body.classList.toggle("light-mode");

    const isLight = document.body.classList.contains("light-mode");

    localStorage.setItem(

        THEME_KEY,

        isLight ? "light" : "dark"

    );

    updateThemeIcon();

}

/*==================================================
UPDATE ICON
==================================================*/

function updateThemeIcon() {

    const icon = document.getElementById("themeIcon");

    if (!icon) return;

    if (document.body.classList.contains("light-mode")) {

        icon.textContent = "☀️";

    } else {

        icon.textContent = "🌙";

    }

}

/*==================================================
SYSTEM THEME
==================================================*/

function useSystemTheme() {

    if (

        window.matchMedia("(prefers-color-scheme: dark)").matches

    ) {

        document.body.classList.remove("light-mode");

    } else {

        document.body.classList.add("light-mode");

    }

    updateThemeIcon();

}

/*==================================================
RESET THEME
==================================================*/

function resetTheme() {

    localStorage.removeItem(THEME_KEY);

    useSystemTheme();

}

/*==================================================
READY
==================================================*/

console.log("Theme Loaded");