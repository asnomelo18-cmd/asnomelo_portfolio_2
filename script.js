// Sélectionne toutes les sections
const sections = document.querySelectorAll('section');

// Animation au scroll
window.addEventListener('scroll', () => {
    sections.forEach(sec => {
        const top = window.scrollY + window.innerHeight;
        if(top > sec.offsetTop + 100) {
            sec.classList.add('active');
        }
    });

    // Navbar shadow
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.style.boxShadow = "0 10px 30px rgba(0,0,0,0.05)";
    } else {
        nav.style.boxShadow = "none";
    }
});

// Active les sections visibles au chargement
window.addEventListener('load', () => {
    sections.forEach(sec => {
        const top = window.scrollY + window.innerHeight;
        if(top > sec.offsetTop + 100) {
            sec.classList.add('active');
        }
    });
});

const text = "informaticien polyvalent et passionné";
let i = 0;

function typing() {
    if (i < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typing, 60);
    }
}

typing();

const cards = document.querySelectorAll(".about-card, .act-card, .project-card");

cards.forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = -(y - centerY) / 10;
        const rotateY = (x - centerX) / 10;

        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "rotateX(0) rotateY(0) scale(1)";

    });

});
const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {

    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";

});
const circles = document.querySelectorAll('.circle-progress');

circles.forEach(circle => {
    const percent = circle.getAttribute('data-percent');
    let i = 0;
    const interval = setInterval(() => {
        if(i <= percent){
            circle.style.background = `conic-gradient(var(--accent-turkois) 0% ${i}%, rgba(255,255,255,0.1) ${i}% 100%)`;
            circle.setAttribute('data-percent', i);
            i++;
        } else {
            clearInterval(interval);
        }
    }, 15);
});
document.addEventListener("DOMContentLoaded", () => {

    const cards = document.querySelectorAll(".project-card");

    if(cards.length > 0){

        cards.forEach(card => {
            card.addEventListener("click", () => {

                cards.forEach(c => c.classList.remove("active"));
                card.classList.add("active");

            });
        });

    }

});