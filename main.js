const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const navMobile = document.getElementById('nav-mobile');
const navLinks = navMobile.querySelectorAll('a');


const showMenu = () => {
    if (navMobile) {
        navMobile.classList.add('is-open');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
};


const hideMenu = () => {
    if (navMobile) {
        navMobile.classList.remove('is-open');
        document.body.style.overflow = ''; 
    }
};


if (navToggle) {
    navToggle.addEventListener('click', showMenu);
}

if (navClose) {
    navClose.addEventListener('click', hideMenu);
}


navLinks.forEach(link => {
    link.addEventListener('click', hideMenu);
});