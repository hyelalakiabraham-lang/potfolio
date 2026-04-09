// Tailwind script already loaded via CDN
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    const icon = document.getElementById('menu-icon');
    
    if (menu.classList.contains('hidden')) {
        menu.classList.remove('hidden');
        icon.classList.replace('fa-bars', 'fa-times');
    } else {
        menu.classList.add('hidden');
        icon.classList.replace('fa-times', 'fa-bars');
    }
}

// Fake form submission
function handleSubmit(e) {
    e.preventDefault();
    alert("✅ Thank you! Your message has been received.\n\nJohnlaw will call you back within 5 minutes.\n📞 080-1234-5678");
    e.target.reset();
}

// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        if (this.getAttribute('href') === '#') return;
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

console.log('%c✅ Johnlaw Tech Portfolio Website Ready!', 'color: #00d4ff; font-size: 18px; font-family: monospace');

if (window.AOS) {
    AOS.init();
}

// Typing effect for hero title
new Typed('.typed', {
    strings: ['JOHNLAW<br>TECH HUB'],
    typeSpeed: 100,
    showCursor: false,
    startDelay: 500
});

// Counter animation
const counters = document.querySelectorAll('.counter');
const speed = 200;

const animateCounters = () => {
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        const inc = target / speed;

        if (count < target) {
            counter.innerText = Math.ceil(count + inc);
            setTimeout(animateCounters, 1);
        } else {
            counter.innerText = target;
        }
    });
};

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

counters.forEach(counter => {
    counterObserver.observe(counter);
});
