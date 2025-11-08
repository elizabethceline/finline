gsap.registerPlugin(ScrollTrigger);

// Hero Section Animation
const heroTimeline = gsap.timeline();

heroTimeline
    .from('.hero-image', {
        opacity: 0,
        x: -100,
        duration: 1,
        ease: 'power3.out'
    })
    .from('.hero-text h1', {
        x: 100,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
    }, '-=0.5')
    .from('.hero-text h2', {
        x: 100,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
    }, '-=0.6')
    .from('.hero-text button', {
        x: 100,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
    }, '-=0.5');

gsap.to('.hero-bg', {
    scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 2,
    },
    y: 150,
    scale: 1.15,
    ease: 'none',
});

gsap.to('.hero-content', {
    scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1.5,
    },
    opacity: 0,
    x: -350,
    y: -50,
    scale: 0.9,
    ease: 'power2.out'
});

gsap.to('.hero-text', {
    scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
    },
    opacity: 0,
    x: 650,
    y: 30,
    scale: 0.95,
    ease: 'power2.out'
});

// Intro Animation
const introTexts = [
    "Hi there! I'm Finley.",
    "Lately, it's hard for me to go out and fish so I can eat.",
    "I'm not lazy, I just… kinda lose focus sometimes..",
    "So I need a friend to focus together!",
    "And it's YOU."
];

const introContent = document.querySelector("#intro .intro-content");
const introPenguinContainer = document.querySelector(".intro-penguin-container");
const introPenguin = document.querySelector(".intro-penguin");
const introTextEl = document.querySelector("#intro .scroll");

gsap.set(introPenguinContainer, {
    position: 'absolute',
    left: '50%',
    top: '50%',
    xPercent: -50,
    yPercent: -50,
    width: 'auto',
});

gsap.set(introPenguin, {
    height: '60vh',
    width: 'auto',
    maxHeight: '60vh'
});

introTextEl.textContent = introTexts[0];
gsap.set(introTextEl, {
    position: 'absolute',
    left: '75%',
    top: '50%',
    xPercent: -50,
    yPercent: -50,
    width: '45%',
    opacity: 0,
});

let tl = gsap.timeline({
    scrollTrigger: {
        trigger: "#intro",
        start: "top top",
        end: () => "+=" + (introTexts.length * 1000 + 3000),
        scrub: 1,
        pin: true,
        anticipatePin: 1
    }
});

tl.to({}, { duration: 1.5 });

tl.to(introPenguinContainer, {
    left: '25%',
    width: '40%',
    duration: 3,
    ease: "power2.inOut"
})
    .to(introPenguin, {
        height: 'auto',
        duration: 3,
        ease: "power2.inOut"
    }, "<")
    .to(introTextEl, {
        opacity: 1,
        duration: 2,
        ease: "power2.inOut"
    }, "<1");

tl.to({}, { duration: 1.5 });

for (let i = 1; i < introTexts.length; i++) {
    tl.to(introTextEl, {
        opacity: 0,
        y: -15,
        duration: 0.5,
    })
        .set(introTextEl, {
            textContent: introTexts[i],
            y: 15,
        })
        .to(introTextEl, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out"
        })
        .to({}, { duration: 1.5 });
}

// features animation
const featureCards = document.querySelectorAll('.feature-card');
const featuresTitle = document.querySelector('#features h2');

gsap.set(featureCards, {
    x: 0,
    y: 0,
    opacity: 0,
    scale: 0.3
});

gsap.set(featuresTitle, {
    opacity: 0,
    y: -50,
    scale: 0.8
});

const featuresTimeline = gsap.timeline({
    scrollTrigger: {
        trigger: "#features",
        start: "top 60%",
        end: "top 20%",
        scrub: 1,
    }
});

featuresTimeline.to(featuresTitle, {
    opacity: 1,
    y: 0,
    scale: 1,
    duration: 0.5,
    ease: "power2.out"
})
    .to(featureCards, {
        x: 0,
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1,
        stagger: 0.1,
        ease: "power2.out"
    }, "-=0.2");

// FAQ Animation
gsap.set('#faq h2', {
    opacity: 0,
    y: -30,
    scale: 0.9
});

gsap.set('.faq-tab', {
    opacity: 0,
    y: 20
});

gsap.set('#accordionGeneral > div', {
    opacity: 0,
    y: 30,
    scale: 0.95
});

gsap.set('#accordionPrivacy > div', {
    opacity: 0,
    y: 30,
    scale: 0.95
});

const faqTimeline = gsap.timeline({
    scrollTrigger: {
        trigger: "#faq",
        start: "top 70%",
        end: "top 30%",
        scrub: 1,
    }
});

faqTimeline.to('#faq h2', {
    opacity: 1,
    y: 0,
    scale: 1,
    duration: 0.6,
    ease: "power2.out"
})
    .to('.faq-tab', {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: "power2.out"
    }, "-=0.3")
    .to('#accordionGeneral > div', {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        stagger: 0.15,
        ease: "power2.out"
    }, "-=0.2");

function animatePrivacyAccordion() {
    gsap.to('#accordionPrivacy > div', {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.5,
        stagger: 0.1,
        ease: "power2.out"
    });
}

// FAQ Tab Switching
function switchTab(tabName, button) {
    document.querySelectorAll('.faq-tab').forEach(tab => {
        tab.classList.remove('text-[var(--primary-blue)]', 'bg-white');
        tab.classList.add('text-gray-500');
        const underline = tab.querySelector('span:last-child');
        underline.classList.remove('w-full');
        underline.classList.add('w-0');
    });

    button.classList.remove('text-gray-500');
    button.classList.add('text-[var(--primary-blue)]', 'bg-white');
    const underline = button.querySelector('span:last-child');
    underline.classList.remove('w-0');
    underline.classList.add('w-full');

    const currentContent = document.querySelector('.tab-content.active');
    if (currentContent) {
        currentContent.classList.remove('opacity-100', 'pointer-events-auto');
        currentContent.classList.add('opacity-0', 'pointer-events-none');

        setTimeout(() => {
            currentContent.classList.remove('active', 'relative');
            currentContent.classList.add('absolute');

            const newContent = document.getElementById('tab-' + tabName);
            newContent.classList.remove('absolute', 'opacity-0', 'pointer-events-none');
            newContent.classList.add('relative', 'active');

            setTimeout(() => {
                newContent.classList.add('opacity-100', 'pointer-events-auto');

                if (tabName === 'privacy' && typeof animatePrivacyAccordion === 'function') {
                    animatePrivacyAccordion();
                }
            }, 50);
        }, 300);
    } else {
        const newContent = document.getElementById('tab-' + tabName);
        newContent.classList.remove('absolute', 'opacity-0', 'pointer-events-none');
        newContent.classList.add('relative', 'active', 'opacity-100', 'pointer-events-auto');
    }
}

document.addEventListener('DOMContentLoaded', function () {
    const firstTab = document.querySelector('.faq-tab');
    switchTab('general', firstTab);
});