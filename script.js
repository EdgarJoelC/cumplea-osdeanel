// CONFIGURACIÓN: Fecha objetivo en hora de Perú (25 de Mayo)
const TARGET_DATE_STR = "2026-05-25T00:00:00"; 
const TIMEZONE_OFFSET_PERU = -5; // Perú es UTC-5

function updateCountdown() {
    // 1. Obtener la hora actual del dispositivo en formato UTC
    const now = new Date();
    const utcNow = now.getTime() + (now.getTimezoneOffset() * 60000);
    
    // 2. Convertir esa hora UTC exacta a la hora correspondiente de Perú
    const peruNow = new Date(utcNow + (3600000 * TIMEZONE_OFFSET_PERU));

    // 3. Crear el objeto de la fecha objetivo
    const targetDate = new Date(TARGET_DATE_STR);

    // 4. Calcular la diferencia en milisegundos
    const difference = targetDate - peruNow;

    // Si ya llegó o pasó la fecha del cumpleaños
    if (difference <= 0) {
        document.getElementById("countdown-screen").classList.remove("active");
        document.getElementById("countdown-screen").classList.add("hidden");
        document.getElementById("surprise-screen").classList.remove("hidden");
        document.getElementById("surprise-screen").classList.add("active");
        clearInterval(timerInterval);
        return;
    }

    // 5. Cálculos de tiempo matemático convencional
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    // 6. Actualizar los bloques visuales agregando un cero a la izquierda si es < 10
    document.getElementById("days").innerText = String(days).padStart(2, '0');
    document.getElementById("hours").innerText = String(hours).padStart(2, '0');
    document.getElementById("minutes").innerText = String(minutes).padStart(2, '0');
    document.getElementById("seconds").innerText = String(seconds).padStart(2, '0');
}

// Ejecutar cada segundo
const timerInterval = setInterval(updateCountdown, 1000);
updateCountdown(); // Ejecución inicial inmediata


// --- SISTEMA DINÁMICO DE PÉTALOS ---
const petalContainer = document.getElementById("canvas-petals");
const colors = [
    'rgba(216, 180, 248, 0.6)', // Lila acento
    'rgba(42, 111, 151, 0.4)',  // Azul translúcido
    'rgba(162, 210, 255, 0.5)'  // Celeste suave
];

function createPetal() {
    const petal = document.createElement("div");
    petal.classList.add("petal");
    
    // Tamaños y formas orgánicas aleatorias
    const size = Math.random() * 12 + 8; // Entre 8px y 20px
    petal.style.width = `${size}px`;
    petal.style.height = `${size}px`;
    
    // Color aleatorio del juego de paleta
    petal.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    
    // Posiciones de inicio y fin en eje X para dar efecto de viento diagonal suave
    const startX = Math.random() * 100;
    const endX = startX + (Math.random() * 20 - 10); // Desviación ligera
    
    petal.style.setProperty('--start-x', `${startX}vw`);
    petal.style.setProperty('--end-x', `${endX}vw`);
    
    // Duración de la caída aleatoria para evitar patrones rígidos
    petal.style.animationDuration = `${Math.random() * 4 + 5}s`; // Entre 5 y 9 segundos
    
    petalContainer.appendChild(petal);
    
    // Limpieza automática del DOM una vez termine la animación
    setTimeout(() => {
        petal.remove();
    }, 9000);
}

// Genera un pétalo nuevo cada 300 milisegundos de forma infinita
setInterval(createPetal, 300);