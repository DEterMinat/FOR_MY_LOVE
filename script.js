document.addEventListener('DOMContentLoaded', () => {
    const surpriseBtn = document.getElementById('surprise-btn');
    const contentArea = document.getElementById('content-area');
    const interactionArea = document.getElementById('interaction-area');
    const typedMessage = document.getElementById('typed-message');
    const musicBtn = document.getElementById('music-toggle');
    const bgMusic = document.getElementById('bg-music');
    
    // Love Note
    const message = "Every moment with you is magic. Thank you for being my valentine, my partner, and my best friend. I love you more than words can say. Happy Valentine's Day! ❤️";

    // --- Timer Logic ---
    const startDate = new Date('2023-09-11T00:00:00'); // 11 Sep 2023

    function updateTimer() {
        const now = new Date();
        const diff = now - startDate;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        document.getElementById('days').textContent = days;
        document.getElementById('hours').textContent = hours;
        document.getElementById('minutes').textContent = minutes;
        document.getElementById('seconds').textContent = seconds;
    }
    
    setInterval(updateTimer, 1000);
    updateTimer(); // Initial call

    // --- Music Control ---
    let isPlaying = false;
    
    function playMusic() {
        if (!isPlaying) {
            bgMusic.play().then(() => {
                isPlaying = true;
                musicBtn.textContent = '⏸ Pause Music';
            }).catch(e => {
                console.log("Autoplay prevented. Waiting for interaction.");
            });
        }
    }

    // Attempt Autoplay immediately
    playMusic();

    // Fallback: Play on any first interaction (click or keydown)
    function unlockAudio() {
        playMusic();
        document.removeEventListener('click', unlockAudio);
        document.removeEventListener('keydown', unlockAudio);
    }
    document.addEventListener('click', unlockAudio);
    document.addEventListener('keydown', unlockAudio);

    musicBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent ensuring audio from triggering twice
        if (isPlaying) {
            bgMusic.pause();
            musicBtn.textContent = '🎵 Play Music';
            isPlaying = false;
        } else {
            playMusic();
        }
    });


    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = Math.random() * 3 + 5 + 's';
        heart.style.opacity = Math.random() * 0.5 + 0.3;
        
        // Random size
        const size = Math.random() * 10 + 10;
        heart.style.width = size + 'px';
        heart.style.height = size + 'px';
        
        // Pseudo elements for heart shape need specific handling in JS or just simple CSS scaling
        // To keep it simple, we scaled the whole div in CSS. 
        // We can just rely on the CSS class 'heart' which works for fixed size.
        // For dynamic size, better to use transform: scale()
        const scale = Math.random() * 0.5 + 0.8;
        heart.style.transform = `scale(${scale}) rotate(45deg)`;
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 8000);
    }

    setInterval(createHeart, 300);

    // --- Quiz Logic ---
    const quizModal = document.getElementById('quiz-modal');
    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    
    // Config: Edit these questions!
    const questions = [
        {
            q: "Where did we first meet?",
            options: ["School", "Mall", "Coffee Shop", "Park"],
            correct: 0 // Index of correct answer (0 = School)
        },
        {
            q: "What is my favorite food?",
            options: ["Sushi", "Pizza", "Burgers", "Noodles"],
            correct: 1 // Index (1 = Pizza)
        },
        {
            q: "When did we start dating?",
            options: ["11/08/66", "11/09/66", "11/10/66", "11/11/66"],
            correct: 1 // Index (1 = 11/09/66)
        }
    ];

    let currentQuestion = 0;

    function showQuestion() {
        if (currentQuestion >= questions.length) {
            // Quiz finished - Success!
            quizModal.classList.remove('visible');
            quizModal.style.display = 'none';
            revealSurprise();
            return;
        }

        const q = questions[currentQuestion];
        questionText.textContent = q.q;
        optionsContainer.innerHTML = '';

        q.options.forEach((opt, index) => {
            const btn = document.createElement('button');
            btn.classList.add('option-btn');
            btn.textContent = opt;
            btn.onclick = () => checkAnswer(index, btn);
            optionsContainer.appendChild(btn);
        });
    }

    function checkAnswer(selectedIndex, btnElement) {
        if (selectedIndex === questions[currentQuestion].correct) {
            // Correct
            currentQuestion++;
            showQuestion();
        } else {
            // Wrong
            btnElement.classList.add('wrong-anim');
            setTimeout(() => btnElement.classList.remove('wrong-anim'), 500);
        }
    }

    function revealSurprise() {
        // Fire Confetti
        fireConfetti();

        // Play Music (Just in case it hasn't started)
        playMusic();
        
        // Hide button, show content
        interactionArea.style.display = 'none';
        contentArea.classList.remove('hidden');
        contentArea.classList.add('visible');
        
        // Typewriter effect
        let i = 0;
        typedMessage.innerHTML = '';
        function typeWriter() {
            if (i < message.length) {
                typedMessage.innerHTML += message.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        }
        setTimeout(typeWriter, 500);
    }

    // Interaction
    surpriseBtn.addEventListener('click', () => {
        // Start Quiz instead of revealing directly
        quizModal.classList.add('visible');
        quizModal.style.display = 'flex';
        showQuestion();
    });

    // --- 3D Tilt Effect ---
    const photos = document.querySelectorAll('.photo-item');
    
    photos.forEach(photo => {
        photo.addEventListener('mousemove', (e) => {
            const rect = photo.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -10; // Max 10deg rotation
            const rotateY = ((x - centerX) / centerX) * 10;

            photo.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        photo.addEventListener('mouseleave', () => {
             photo.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
        });
    });



    // --- Lightbox ---
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const captionText = document.getElementById('caption');
    const closeBtn = document.querySelector('.close-btn');

    document.querySelectorAll('.photo-item img').forEach(img => {
        img.addEventListener('click', () => {
            lightbox.classList.remove('hidden');
            lightboxImg.src = img.src;
            captionText.innerHTML = img.dataset.caption;
        });
    });

    closeBtn.addEventListener('click', () => {
        lightbox.classList.add('hidden');
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.classList.add('hidden');
        }
    });
});


// Simple Configurable Confetti
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confetti = [];
const colors = ['#ff4d6d', '#ff8fa3', '#fff0f3', '#ffc0cb', '#ffd700'];

let isAnimating = false;

function fireConfetti() {
    for (let i = 0; i < 200; i++) {
        confetti.push({
            x: window.innerWidth / 2,
            y: window.innerHeight / 2,
            w: Math.random() * 10 + 5,
            h: Math.random() * 10 + 5,
            color: colors[Math.floor(Math.random() * colors.length)],
            vx: Math.random() * 20 - 10,
            vy: Math.random() * 20 - 10,
            gravity: 0.5,
            rotation: Math.random() * 360,
            rotationSpeed: Math.random() * 10 - 5
        });
    }
    if (!isAnimating) {
        isAnimating = true;
        animateConfetti();
    }
}

function animateConfetti() {
    if (confetti.length === 0) {
        isAnimating = false;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        return;
    }
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    confetti.forEach((c, index) => {
        c.x += c.vx;
        c.y += c.vy;
        c.vy += c.gravity;
        c.rotation += c.rotationSpeed;
        
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rotation * Math.PI / 180);
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        ctx.restore();
        
        // Remove if out of bounds
        if (c.y > canvas.height) {
            confetti.splice(index, 1);
        }
    });
    
    requestAnimationFrame(animateConfetti);
}

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});
