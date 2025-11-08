
const hamburger = document.querySelector('#hamburger');
const hamsvg = document.querySelector('#hamsvg');

function closeNav() {
    hamburger.click();
    hamsvg.classList.toggle('active');
}

let lastScrollTop = 0;
var navbar = document.querySelector('.navbar-main');

function navbarBackground() {
    if (window.pageYOffset >= 150) {
        navbar.classList.add('nav-blur');
        navbar.classList.remove('nav-unblur');
    } else {
        navbar.classList.remove('nav-blur');
        navbar.classList.add('nav-unblur');
    }
}

window.addEventListener('scroll', navbarBackground);

window.addEventListener('scroll', function () {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop) {
        navbar.style.transform = 'translateY(-100px)';
    } else {
        navbar.style.transform = 'translateY(0px)';
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});
