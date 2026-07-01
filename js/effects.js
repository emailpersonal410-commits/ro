/*==================================================
STORY WORLD
EFFECTS.JS
==================================================*/

"use strict";

/*==================================================
INITIALIZE
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    initializeEffects();

});

/*==================================================
INITIALIZE EFFECTS
==================================================*/

function initializeEffects() {

    initializeLoader();

    initializeRevealAnimations();

    initializeCardHover();

    initializeSmoothScrolling();

    initializeHeaderEffect();

}

/*==================================================
PAGE LOADER
==================================================*/

function initializeLoader() {

    window.addEventListener("load", () => {

        const loader = document.querySelector(".loader");

        if (!loader) return;

        loader.classList.add("hide");

        setTimeout(() => {

            loader.remove();

        }, 500);

    });

}

/*==================================================
REVEAL ANIMATION
==================================================*/

function initializeRevealAnimations() {

    const elements = document.querySelectorAll(

        ".reveal, .story-card, section"

    );

    if (!elements.length) return;

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    }, {

        threshold: 0.15

    });

    elements.forEach(element => {

        observer.observe(element);

    });

}

/*==================================================
CARD HOVER
==================================================*/

function initializeCardHover() {

    const cards = document.querySelectorAll(".story-card");

    cards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.classList.add("hover");

        });

        card.addEventListener("mouseleave", () => {

            card.classList.remove("hover");

        });

    });

}

/*==================================================
SMOOTH SCROLL
==================================================*/

function initializeSmoothScrolling() {

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function (e) {

            const target = document.querySelector(

                this.getAttribute("href")

            );

            if (!target) return;

            e.preventDefault();

            target.scrollIntoView({

                behavior: "smooth"

            });

        });

    });

}

/*==================================================
HEADER EFFECT
==================================================*/

function initializeHeaderEffect() {

    const header = document.querySelector("header");

    if (!header) return;

    window.addEventListener("scroll", () => {

        if (window.scrollY > 40) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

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
PARALLAX HERO
==================================================*/

window.addEventListener("scroll", () => {

    const hero = document.querySelector(".hero");

    if (!hero) return;

    hero.style.backgroundPositionY =

        window.scrollY * 0.35 + "px";

});

/*==================================================
READY
==================================================*/

console.log("Effects Loaded Successfully");