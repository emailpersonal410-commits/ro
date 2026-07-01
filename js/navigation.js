/*==================================================
STORY WORLD
NAVIGATION.JS
==================================================*/

"use strict";

/*==================================================
INITIALIZE
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    highlightCurrentPage();

    initializeMobileMenu();

});

/*==================================================
ACTIVE LINK
==================================================*/

function highlightCurrentPage() {

    const page = window.location.pathname.split("/").pop();

    const links = document.querySelectorAll(".nav-link");

    links.forEach(link => {

        link.classList.remove("active");

        const href = link.getAttribute("href");

        if (href === page) {

            link.classList.add("active");

        }

    });

}

/*==================================================
MOBILE MENU
==================================================*/

function initializeMobileMenu() {

    const menuButton = document.getElementById("menuToggle");

    const sidebar = document.querySelector(".sidebar");

    if (!menuButton || !sidebar) return;

    menuButton.addEventListener("click", () => {

        sidebar.classList.toggle("open");

    });

}

/*==================================================
CLOSE MENU
==================================================*/

function closeMenu() {

    const sidebar = document.querySelector(".sidebar");

    if (!sidebar) return;

    sidebar.classList.remove("open");

}

/*==================================================
WINDOW RESIZE
==================================================*/

window.addEventListener("resize", () => {

    if (window.innerWidth > 992) {

        closeMenu();

    }

});

/*==================================================
READY
==================================================*/

console.log("Navigation Loaded");