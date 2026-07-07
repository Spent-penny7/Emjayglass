// ========================================
// MOBILE MENU
// ========================================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
const menuIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuIcon.classList.remove("fa-bars");
        menuIcon.classList.add("fa-xmark");
    } else {
        menuIcon.classList.remove("fa-xmark");
        menuIcon.classList.add("fa-bars");
    }

});


// ========================================
// CLOSE MENU WHEN LINK IS CLICKED
// ========================================

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuIcon.classList.remove("fa-xmark");
        menuIcon.classList.add("fa-bars");

    });

});


// ========================================
// NAVBAR SCROLL EFFECT
// ========================================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 60) {

        navbar.style.height = "75px";
        navbar.style.background = "rgba(255,255,255,.98)";
        navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,.08)";

    } else {

        navbar.style.height = "90px";
        navbar.style.background = "rgba(255,255,255,.95)";
        navbar.style.boxShadow = "0 5px 20px rgba(0,0,0,.05)";

    }

});


// ========================================
// SMOOTH SCROLL
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            e.preventDefault();

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});


// ========================================
// HERO FADE IN
// ========================================

window.addEventListener("load", () => {

    const heroContent = document.querySelector(".hero-content");

    heroContent.style.opacity = "0";
    heroContent.style.transform = "translateY(40px)";
    heroContent.style.transition = "all 1s ease";

    setTimeout(() => {

        heroContent.style.opacity = "1";
        heroContent.style.transform = "translateY(0)";

    }, 300);

});


// ========================================
// SCROLL REVEAL ANIMATION
// ========================================

const revealElements = document.querySelectorAll(".feature-box");

const revealOnScroll = () => {

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {

            element.style.opacity = "1";
            element.style.transform = "translateY(0)";

        }

    });

};

revealElements.forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(50px)";
    element.style.transition = "all .8s ease";

});

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();


// ========================================
// BUTTON HOVER EFFECT
// ========================================

document.querySelectorAll(".primary-btn, .secondary-btn").forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "translateY(-4px)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "translateY(0)";

    });

});


// ========================================
// ACTIVE NAV LINK
// ========================================

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {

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
const modal = document.getElementById("productModal");
const modalTitle = document.getElementById("modalTitle");
const modalImage = document.getElementById("modalImage");
const modalDescription = document.getElementById("modalDescription");
const modalFeatures = document.getElementById("modalFeatures");
const closeModal = document.querySelector(".close-modal");

document.querySelectorAll(".product-btn").forEach(button => {

    button.addEventListener("click", function(e){

        e.preventDefault();

        modalTitle.textContent = this.dataset.title;
        modalImage.src = this.dataset.image;
        modalDescription.textContent = this.dataset.description;

        modalFeatures.innerHTML = "";

        const features = this.dataset.features.split("|");

        features.forEach(feature => {

            const li = document.createElement("li");
            li.textContent = feature;
            modalFeatures.appendChild(li);

        });

        modal.classList.add("active");
        document.body.style.overflow = "hidden";

    });

});

closeModal.addEventListener("click", closePopup);

modal.addEventListener("click", function(e){

    if(e.target === modal){

        closePopup();

    }

});

function closePopup(){

    modal.classList.remove("active");
    document.body.style.overflow = "auto";

}