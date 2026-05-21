const TARGET_DATE_STR = "2026-05-25T00:00:00"; 
const TIMEZONE_OFFSET_PERU = -5; 

function updateCountdown() {
    const now = new Date();
    const utcNow = now.getTime() + (now.getTimezoneOffset() * 60000);
    const peruNow = new Date(utcNow + (3600000 * TIMEZONE_OFFSET_PERU));

    const targetDate = new Date(TARGET_DATE_STR);

    const difference = targetDate - peruNow;

    if (difference <= 0) {
        document.getElementById("countdown-screen").classList.remove("active");
        document.getElementById("countdown-screen").classList.add("hidden");
        document.getElementById("surprise-screen").classList.remove("hidden");
        document.getElementById("surprise-screen").classList.add("active");
        clearInterval(timerInterval);
        return;
    }

    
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



const petalContainer = document.getElementById("canvas-petals");
const colors = [
    'rgba(216, 180, 248, 0.6)', 
    'rgba(42, 111, 151, 0.4)', 
    'rgba(162, 210, 255, 0.5)'  
];

function createPetal() {
    const petal = document.createElement("div");
    petal.classList.add("petal");
    
    const size = Math.random() * 12 + 8; 
    petal.style.width = `${size}px`;
    petal.style.height = `${size}px`;
    
    petal.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    
   
    const startX = Math.random() * 100;
    const endX = startX + (Math.random() * 20 - 10); 
    
    petal.style.setProperty('--start-x', `${startX}vw`);
    petal.style.setProperty('--end-x', `${endX}vw`);
    
    
    petal.style.animationDuration = `${Math.random() * 4 + 5}s`; 
    
    petalContainer.appendChild(petal);
    
    
    setTimeout(() => {
        petal.remove();
    }, 9000);
}

setInterval(createPetal, 300);