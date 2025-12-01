// Target arrival time: Dec 30, 2025 09:40 IST (UTC+05:30)
const targetDate = new Date('2025-12-30T09:40:00+05:30').getTime();

// Rotating subtexts
const subtexts = [
    "Silpooo, bring chocolates 🍫",
    "monky solder kond vaa",

    "Vannitt venam sivede adth pokan 🛬",
    "Get ready for the best hugs! 💕",
    "chocleatess 🍫✈️",
    "meta bois umbatte 🎉",
    "kichu nte nd "
];

let currentSubtextIndex = 0;

// Update countdown timer
function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
        // Countdown finished - trigger celebration!
        triggerCelebration();
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

// Rotate subtext
function rotateSubtext() {
    const subtextElement = document.getElementById('subtext');
    subtextElement.style.animation = 'none';

    setTimeout(() => {
        currentSubtextIndex = (currentSubtextIndex + 1) % subtexts.length;
        subtextElement.textContent = subtexts[currentSubtextIndex];
        subtextElement.style.animation = 'fadeIn 0.5s ease-in';
    }, 50);
}

// Confetti animation
function createConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const confettiColors = ['#FF6B9D', '#C371F5', '#4ECDC4', '#FFE66D', '#FF6B6B'];
    const confettiPieces = [];

    class ConfettiPiece {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height - canvas.height;
            this.size = Math.random() * 10 + 5;
            this.speedY = Math.random() * 3 + 2;
            this.speedX = Math.random() * 2 - 1;
            this.color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
            this.rotation = Math.random() * 360;
            this.rotationSpeed = Math.random() * 10 - 5;
        }

        update() {
            this.y += this.speedY;
            this.x += this.speedX;
            this.rotation += this.rotationSpeed;

            if (this.y > canvas.height) {
                this.y = -10;
                this.x = Math.random() * canvas.width;
            }
        }

        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation * Math.PI / 180);
            ctx.fillStyle = this.color;
            ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
            ctx.restore();
        }
    }

    // Create confetti pieces
    for (let i = 0; i < 150; i++) {
        confettiPieces.push(new ConfettiPiece());
    }

    function animateConfetti() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        confettiPieces.forEach(piece => {
            piece.update();
            piece.draw();
        });

        requestAnimationFrame(animateConfetti);
    }

    animateConfetti();
}

// Fireworks effect
function createFireworks() {
    const canvas = document.getElementById('confettiCanvas');
    const ctx = canvas.getContext('2d');

    class Firework {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            this.particles = [];

            for (let i = 0; i < 30; i++) {
                this.particles.push({
                    x: x,
                    y: y,
                    vx: (Math.random() - 0.5) * 8,
                    vy: (Math.random() - 0.5) * 8,
                    alpha: 1,
                    color: `hsl(${Math.random() * 360}, 100%, 60%)`
                });
            }
        }

        update() {
            this.particles.forEach(p => {
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.1; // gravity
                p.alpha -= 0.02;
            });

            this.particles = this.particles.filter(p => p.alpha > 0);
        }

        draw() {
            this.particles.forEach(p => {
                ctx.beginPath();
                ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.globalAlpha = p.alpha;
                ctx.fill();
                ctx.globalAlpha = 1;
            });
        }

        isDead() {
            return this.particles.length === 0;
        }
    }

    const fireworks = [];

    function launchFirework() {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height * 0.5;
        fireworks.push(new Firework(x, y));
    }

    // Launch multiple fireworks
    for (let i = 0; i < 5; i++) {
        setTimeout(launchFirework, i * 300);
    }

    function animateFireworks() {
        fireworks.forEach((fw, index) => {
            fw.update();
            fw.draw();

            if (fw.isDead()) {
                fireworks.splice(index, 1);
            }
        });

        if (fireworks.length > 0) {
            requestAnimationFrame(animateFireworks);
        }
    }

    animateFireworks();
}

// Play celebration sound (using Web Audio API)
function playCelebrationSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();

    function playNote(frequency, startTime, duration) {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = 'sine';

        gainNode.gain.setValueAtTime(0.3, startTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + duration);

        oscillator.start(startTime);
        oscillator.stop(startTime + duration);
    }

    // Play a celebratory melody
    const now = audioContext.currentTime;
    playNote(523.25, now, 0.2); // C5
    playNote(659.25, now + 0.2, 0.2); // E5
    playNote(783.99, now + 0.4, 0.2); // G5
    playNote(1046.50, now + 0.6, 0.4); // C6
}

// Trigger celebration
function triggerCelebration() {
    // Stop countdown updates
    clearInterval(countdownInterval);
    clearInterval(subtextInterval);

    // Show celebration modal
    const modal = document.getElementById('celebrationModal');
    modal.classList.add('active');

    // Create confetti
    createConfetti();

    // Create fireworks
    setTimeout(createFireworks, 500);

    // Play sound
    playCelebrationSound();

    // Update countdown to show zeros
    document.getElementById('days').textContent = '00';
    document.getElementById('hours').textContent = '00';
    document.getElementById('minutes').textContent = '00';
    document.getElementById('seconds').textContent = '00';
}

// Modal controls
const modal = document.getElementById('celebrationModal');
const closeModalBtn = document.getElementById('closeModal');
const copyBtn = document.getElementById('copyBtn');
const prankToggle = document.getElementById('prankToggle');
const delayedBanner = document.getElementById('delayedBanner');

closeModalBtn.addEventListener('click', () => {
    modal.classList.remove('active');
});

// Close modal when clicking outside
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
    }
});

// Copy share text
copyBtn.addEventListener('click', () => {
    const shareText = document.getElementById('shareText');
    shareText.select();
    document.execCommand('copy');

    copyBtn.textContent = '✅ Copied!';
    setTimeout(() => {
        copyBtn.textContent = '📋 Copy';
    }, 2000);
});

// Prank toggle
prankToggle.addEventListener('change', (e) => {
    if (e.target.checked) {
        delayedBanner.classList.add('show');
        setTimeout(() => {
            delayedBanner.classList.remove('show');
            prankToggle.checked = false;
        }, 3000);
    }
});

// Hug button
const hugBtn = document.getElementById('hugBtn');
hugBtn.addEventListener('click', () => {
    hugBtn.style.animation = 'none';
    setTimeout(() => {
        hugBtn.style.animation = 'bounce 2s infinite';
    }, 10);

    // Create a heart animation
    const heart = document.createElement('div');
    heart.textContent = '❤️';
    heart.style.position = 'fixed';
    heart.style.bottom = '2rem';
    heart.style.right = '2rem';
    heart.style.fontSize = '3rem';
    heart.style.pointerEvents = 'none';
    heart.style.animation = 'floatUp 2s ease-out forwards';
    heart.style.zIndex = '1000';

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 2000);
});

// Add float up animation for hearts
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        0% {
            transform: translateY(0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translateY(-200px) scale(1.5);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Keyboard accessibility for modal
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        modal.classList.remove('active');
    }
});

// Initialize
const countdownInterval = setInterval(updateCountdown, 1000);
const subtextInterval = setInterval(rotateSubtext, 10000); // Rotate every 10 seconds

// Initial update
updateCountdown();

// Handle window resize for canvas
window.addEventListener('resize', () => {
    const canvas = document.getElementById('confettiCanvas');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Check if we should show celebration immediately (for testing or if already past date)
const now = new Date().getTime();
if (targetDate - now < 0) {
    setTimeout(triggerCelebration, 1000);
}
