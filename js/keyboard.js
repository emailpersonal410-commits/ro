/*==================================================
STORY WORLD
KEYBOARD.JS
==================================================*/

"use strict";

/*==================================================
INITIALIZE
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    initializeKeyboard();

});

/*==================================================
KEYBOARD SHORTCUTS
==================================================*/

function initializeKeyboard() {

    document.addEventListener("keydown", handleKeyboard);

}

/*==================================================
HANDLE KEYS
==================================================*/

function handleKeyboard(event) {

    const key = event.key.toLowerCase();

    switch (key) {

        case "arrowright":

            if (typeof nextChapter === "function") {

                nextChapter();

            }

            break;

        case "arrowleft":

            if (typeof previousChapter === "function") {

                previousChapter();

            }

            break;

        case "home":

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

            break;

        case "end":

            window.scrollTo({

                top: document.body.scrollHeight,

                behavior: "smooth"

            });

            break;

        case "f":

            if (

                event.target.tagName !== "INPUT" &&

                event.target.tagName !== "TEXTAREA"

            ) {

                event.preventDefault();

                const button = document.querySelector(".favorite-btn");

                if (button) {

                    button.click();

                }

            }

            break;

        case "s":

            if (

                event.ctrlKey ||

                event.metaKey

            ) {

                event.preventDefault();

            }

            break;

        case "escape":

            closeMenus();

            break;

    }

}

/*==================================================
CLOSE MENUS
==================================================*/

function closeMenus() {

    const sidebar = document.querySelector(".sidebar");

    if (sidebar) {

        sidebar.classList.remove("open");

    }

}

/*==================================================
OPEN MENU
==================================================*/

function openMenu() {

    const sidebar = document.querySelector(".sidebar");

    if (sidebar) {

        sidebar.classList.add("open");

    }

}

/*==================================================
TOGGLE MENU
==================================================*/

function toggleMenu() {

    const sidebar = document.querySelector(".sidebar");

    if (!sidebar) return;

    sidebar.classList.toggle("open");

}

/*==================================================
SHORTCUT HELP
==================================================*/

function showKeyboardHelp() {

    console.table({

        "→": "Next Chapter",

        "←": "Previous Chapter",

        "Home": "Top Of Page",

        "End": "Bottom Of Page",

        "F": "Favorite Story",

        "Esc": "Close Menu"

    });

}

/*==================================================
READY
==================================================*/

console.log("Keyboard Shortcuts Loaded");