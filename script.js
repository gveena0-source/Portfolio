var typed = new Typed("#typing", {
    strings: [
        "Electronics & Communication Engineering Student",
        "Full Stack Developer",
        "VLSI Enthusiast",
        
    ],
    typeSpeed: 60,
    backSpeed: 50,
    backDelay: 1500,
    loop: true
});
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    menuToggle.classList.toggle("active");
    navLinks.classList.toggle("active");
});
const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute("id");
        }
    });

    navItems.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});
// Animated Hero Stats

function animateValue(id, start, end, duration, suffix = "") {
    const element = document.getElementById(id);
    let current = start;
    const increment = end / (duration / 20);

    const timer = setInterval(() => {
        current += increment;

        if (current >= end) {
            current = end;
            clearInterval(timer);
        }

        element.textContent = Math.floor(current) + suffix;
    }, 20);
}

const heroStats = document.querySelector(".hero-stats");

const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {

        animateValue("projects-count", 0, 4, 1200, "+");
        animateValue("certificates-count", 0, 7, 1500, "+");
        animateValue("grant-count", 0, 3, 1800, "L");

        document.getElementById("grant-count").innerHTML = "₹0";

        let grant = 0;
        const grantTimer = setInterval(() => {
            grant++;

            document.getElementById("grant-count").innerHTML = "₹" + grant + "L";

            if (grant >= 3) {
                clearInterval(grantTimer);
            }
        }, 600);

        observer.disconnect();
    }
});

observer.observe(heroStats);
// Scroll Reveal Animation

const reveals = document.querySelectorAll(".reveal");

function revealSections() {
    const windowHeight = window.innerHeight;

    reveals.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const revealPoint = 120;

        if (sectionTop < windowHeight - revealPoint) {
            section.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealSections);
window.addEventListener("load", revealSections);