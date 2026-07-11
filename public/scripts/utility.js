// Selector

const menu = document.querySelector('.small-menu');
const hamburger = document.querySelector('.hamburger-menu');
const close = document.querySelector('.close-menu');
const links = document.querySelectorAll('.small-nav-links li a');


// Events

hamburger.addEventListener('click', e => {
    e.stopPropagation();
    menu.classList.add('active');
});

close.addEventListener('click', e => {
    e.stopPropagation();
    menu.classList.remove('active');
});

links.forEach(link => {
    link.addEventListener('click', e => {
        e.stopPropagation();
        menu.classList.remove('active');
    });
});

/* Current Year */

const year = document.querySelector('#current-year');

let date = new Date();
let currentYear = date.getFullYear();

year.textContent = currentYear;