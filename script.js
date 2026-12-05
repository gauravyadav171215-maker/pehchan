/* =========================================
   1. PAGE LOADING
========================================= */

window.addEventListener("load", () => {
    document.body.classList.add("loaded");
});


/* =========================================
   2. ANIMATED PARTICLES
========================================= */

const particleContainer = document.querySelector(".particles");

if (particleContainer) {

    const particleCount = 45;

    for (let i = 0; i < particleCount; i++) {

        const particle = document.createElement("span");

        particle.classList.add("particle");

        const size = Math.random() * 3 + 1;

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;

        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;

        particle.style.animationDuration =
            `${Math.random() * 10 + 5}s`;

        particle.style.animationDelay =
            `${Math.random() * 8}s`;

        particleContainer.appendChild(particle);
    }
}


/* =========================================
   3. MOUSE FOLLOWING GLOW
========================================= */

document.addEventListener("mousemove", (e) => {

    const background = document.querySelector(".background");

    if (!background) return;

    background.style.setProperty(
        "--mouse-x",
        `${e.clientX}px`
    );

    background.style.setProperty(
        "--mouse-y",
        `${e.clientY}px`
    );

});


/* =========================================
   4. MOBILE NAVIGATION
========================================= */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        menuToggle.classList.toggle("active");

    });


    // Close menu after clicking a link

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");
            menuToggle.classList.remove("active");

        });

    });


    // Close menu when clicking outside

    document.addEventListener("click", (e) => {

        if (
            !menuToggle.contains(e.target) &&
            !navLinks.contains(e.target)
        ) {

            navLinks.classList.remove("active");
            menuToggle.classList.remove("active");

        }

    });

}


/* =========================================
   5. SCROLL REVEAL ANIMATION
========================================= */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(

    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);


revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* =========================================
   6. NAVBAR SCROLL EFFECT
========================================= */

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (!header) return;

    if (window.scrollY > 50) {

        header.style.background = "rgba(16,13,24,0.95)";

        header.style.boxShadow =
            "0 5px 30px rgba(0,0,0,0.2)";

    } else {

        header.style.background = "rgba(16,13,24,0.65)";

        header.style.boxShadow = "none";

    }

});


/* =========================================
   7. ACTIVE NAVIGATION LINK
========================================= */

const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 180) {

            currentSection = section.getAttribute("id");

        }

    });


    document.querySelectorAll(".nav-links a").forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === `#${currentSection}`
        ) {

            link.classList.add("active");

        }

    });

});


/* =========================================
   8. PACKAGE SELECTION
========================================= */

const packageButtons = document.querySelectorAll(".package-btn");

packageButtons.forEach(button => {

    button.addEventListener("click", () => {

        const packageCard = button.closest(".package-card");

        const packageName =
            packageCard?.querySelector("h3")?.textContent.trim();

        const contactSection = document.querySelector("#contact");

        const packageInput = document.querySelector(
            "#package, [name='package']"
        );

        if (packageInput && packageName) {

            packageInput.value = packageName;

        }

        if (contactSection) {

            contactSection.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


/* =========================================
   9. CONTACT FORM - WHATSAPP
========================================= */

// IMPORTANT:
// Replace this number with your business WhatsApp number.
// Include country code without + or spaces.

const WHATSAPP_NUMBER = "91XXXXXXXXXX";

const contactForm = document.querySelector(".contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", (e) => {

        e.preventDefault();

        const name =
            contactForm.querySelector("[name='name']")?.value.trim() ||
            contactForm.querySelector("#name")?.value.trim();

        const email =
            contactForm.querySelector("[name='email']")?.value.trim() ||
            contactForm.querySelector("#email")?.value.trim();

        const phone =
            contactForm.querySelector("[name='phone']")?.value.trim() ||
            contactForm.querySelector("#phone")?.value.trim();

        const service =
            contactForm.querySelector("[name='service']")?.value ||
            contactForm.querySelector("#service")?.value;

        const message =
            contactForm.querySelector("[name='message']")?.value.trim() ||
            contactForm.querySelector("#message")?.value.trim();

        if (!name || !phone || !message) {

            alert("Please fill in all required fields.");

            return;

        }

        if (!/^\d{10}$/.test(phone)) {

            alert("Please enter a valid 10-digit phone number.");

            return;

        }

        if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER)) {

            alert("Please configure your business WhatsApp number in script.js.");

            return;

        }

        const whatsappMessage =

            `Hello PEHCHAAN SOLUTIONS! 👋

I am interested in your services.

Name: ${name}

Email: ${email || "Not provided"}

Phone: ${phone}

Service: ${service || "Not specified"}

Message: ${message}

Looking forward to hearing from you.

Thank you!`;

        const whatsappURL =
            `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

        window.open(whatsappURL, "_blank");

    });

}


/* =========================================
   10. FAQ INTERACTION
========================================= */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    item.addEventListener("toggle", () => {

        if (item.open) {

            faqItems.forEach(otherItem => {

                if (otherItem !== item) {

                    otherItem.open = false;

                }

            });

        }

    });

});


/* =========================================
   11. SMOOTH SCROLL
========================================= */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e) {

        const targetId = this.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);

        if (target) {

            e.preventDefault();

            target.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        }

    });

});


/* =========================================
   12. BUTTON HOVER EFFECT
========================================= */

const interactiveButtons = document.querySelectorAll(
    ".primary-btn, .secondary-btn, .package-btn"
);

interactiveButtons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transition = "0.3s ease";

    });

});


/* =========================================
   13. FOOTER YEAR
========================================= */

const yearElement = document.querySelector("#year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


/* =========================================
   14. BACK TO TOP
========================================= */

const backToTop = document.querySelector(".back-to-top");

if (backToTop) {

    window.addEventListener("scroll", () => {

        backToTop.style.display =
            window.scrollY > 500 ? "flex" : "none";

    });

    backToTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}


/* =========================================
   15. CONSOLE BRANDING
========================================= */

console.log(
    "%c PEHCHAAN SOLUTIONS ",
    "background: #7544B6; color: white; padding: 12px; font-size: 18px; font-weight: bold;"
);

console.log(
    "Welcome to our digital experience."
);