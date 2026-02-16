// Floating Music Player Logic
document.addEventListener('DOMContentLoaded', function () {
    // Check if music player already exists
    if (document.getElementById('music-player-container')) return;

    // Create Audio Element
    const audio = new Audio('assets/audio/music.mp3');
    audio.loop = true;
    audio.volume = 0.5;

    // Create UI
    const container = document.createElement('div');
    container.id = 'music-player-container';
    container.className = 'fixed bottom-6 left-6 z-50 flex items-center gap-2 group';

    container.innerHTML = `
        <button id="music-toggle" class="bg-brand-pink text-white w-12 h-12 rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform cursor-pointer animate-pulse">
            <svg id="icon-play" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
            <svg id="icon-pause" class="hidden" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>
        </button>
        <div class="bg-white px-4 py-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none text-xs font-bold text-brand-dark">
            Music
        </div>
    `;

    document.body.appendChild(container);

    const toggleBtn = document.getElementById('music-toggle');
    const iconPlay = document.getElementById('icon-play');
    const iconPause = document.getElementById('icon-pause');
    let isPlaying = false;

    // Try to restore state if navigating (a bit tricky without SPA but let's try localStorage)
    const storedState = localStorage.getItem('musicPlaying');
    if (storedState === 'true') {
        // Auto-play might be blocked by browser policy without interaction, so we might need user click first always.
        // We will default to paused to be safe and avoid "Autoplay failed" errors in console.
    }

    // Enter Site Interaction
    const enterBtn = document.getElementById('enter-site-btn');
    const enterScreen = document.getElementById('enter-screen');

    if (enterBtn) {
        enterBtn.addEventListener('click', function () {
            // Play Audio
            audio.play().then(() => {
                iconPlay.classList.add('hidden');
                iconPause.classList.remove('hidden');
                toggleBtn.classList.remove('animate-pulse');
                localStorage.setItem('musicPlaying', 'true');
            }).catch(e => {
                console.log("Audio play failed:", e);
            });
            isPlaying = true;

            // Hide Screen with Animation
            enterScreen.style.opacity = '0';
            setTimeout(() => {
                enterScreen.style.display = 'none';
            }, 500);
        });
    }

    // Toggle Button Logic (Same as before)
    toggleBtn.addEventListener('click', function () {
        if (isPlaying) {
            audio.pause();
            iconPlay.classList.remove('hidden');
            iconPause.classList.add('hidden');
            toggleBtn.classList.add('animate-pulse');
            localStorage.setItem('musicPlaying', 'false');
        } else {
            audio.play();
            iconPlay.classList.add('hidden');
            iconPause.classList.remove('hidden');
            toggleBtn.classList.remove('animate-pulse');
            localStorage.setItem('musicPlaying', 'true');
        }
        isPlaying = !isPlaying;
    });
});

// Helper: Add fallback to all images
document.addEventListener('DOMContentLoaded', function () {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.onerror = function () {
            this.onerror = null; // Prevent infinite loop
            // Use a nice placeholder
            this.src = 'https://placehold.co/600x400/FF6B6B/FFFFFF?text=Jessvie+Style';
            this.alt = 'Image not available';
        };
    });
});
