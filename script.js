const TARGET_DATE_STR = "2026-05-25T00:00:00"; 
const TIMEZONE_OFFSET_PERU = -5;

function updateCountdown() {
    const now = new Date();
    const utcNow = now.getTime() + (now.getTimezoneOffset() * 60000);
    const peruNow = new Date(utcNow + (3600000 * TIMEZONE_OFFSET_PERU));
    const targetDate = new Date(TARGET_DATE_STR);

    let difference = targetDate - peruNow;

    if (difference <= 0) {
        document.getElementById("countdown-screen").classList.add("hidden");
        document.getElementById("surprise-screen").classList.remove("hidden");
        document.getElementById("menu-btn").style.display = "block"; 
        
        document.body.classList.remove("locked");
        document.body.classList.add("unlocked");
        
        clearInterval(timerInterval);
        return;
    }

    document.body.classList.add("locked");

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = String(days).padStart(2, '0');
    document.getElementById("hours").innerText = String(hours).padStart(2, '0');
    document.getElementById("minutes").innerText = String(minutes).padStart(2, '0');
    document.getElementById("seconds").innerText = String(seconds).padStart(2, '0');
}

const timerInterval = setInterval(updateCountdown, 1000);
updateCountdown();

window.addEventListener('scroll', () => {
    if (document.body.classList.contains('unlocked')) {
        const bg = document.getElementById('hero-bg');
        const content = document.querySelector('.hero-content');
        const scrollPos = window.scrollY;
        const windowHeight = window.innerHeight;
        
        let opacity = 1 - (scrollPos / (windowHeight * 0.8));
        if (opacity < 0) opacity = 0;
        
        if (bg) bg.style.opacity = opacity;
        if (content) content.style.opacity = opacity;
    }
});

const menuBtn = document.getElementById("menu-btn");
const sideMenu = document.getElementById("side-menu");
const closeBtn = document.getElementById("close-btn");

menuBtn.addEventListener("click", () => { sideMenu.style.width = "250px"; });
closeBtn.addEventListener("click", () => { sideMenu.style.width = "0"; });

document.addEventListener("DOMContentLoaded", function() {
    
    function createSurprisePetal() {
        if (!document.body.classList.contains('unlocked')) return;

        const petal = document.createElement("div");
        petal.classList.add("surprise-petal");
        
        const petalIcons = ['🌸', '✨', '🤍', '💫']; 
        petal.innerText = petalIcons[Math.floor(Math.random() * petalIcons.length)];
        
        petal.style.left = `${Math.random() * 100}vw`;
        
        petal.style.animationDuration = `${Math.random() * 7 + 5}s`;
        
        document.body.appendChild(petal);

        setTimeout(() => {
            petal.remove();
        }, 12000); 
    }

    setInterval(createSurprisePetal, 500); 
});