/* ============================================
   AUDIO CONTROL LOGIC
   Menangani musik latar dan kontrolnya
   ============================================ */

// DOM Elements
const backgroundMusic = document.getElementById('backgroundMusic');
const musicToggle = document.getElementById('musicToggle');
const musicIcon = document.getElementById('musicIcon');

// State musik
let isMusicPlaying = false;

// Event listener untuk tombol music control
if (musicToggle) {
    musicToggle.addEventListener('click', toggleMusic);
}

// Fungsi untuk play musik otomatis (dipanggil dari splash.js)
function playBackgroundMusic() {
    // Coba play musik
    const playPromise = backgroundMusic.play();

    if (playPromise !== undefined) {
        playPromise
            .then(() => {
                // Musik berhasil diputar
                isMusicPlaying = true;
                updateMusicIcon();
            })
            .catch(error => {
                // Autoplay blocked oleh browser
                // Musik akan diputar saat user klik toggle pertama kali
                console.log('Autoplay prevented. User needs to interact.');
                isMusicPlaying = false;
                updateMusicIcon();
            });
    }
}

// Fungsi toggle play/pause musik
function toggleMusic() {
    if (isMusicPlaying) {
        // Pause musik
        backgroundMusic.pause();
        isMusicPlaying = false;
        musicToggle.classList.add('paused');
    } else {
        // Play musik
        backgroundMusic.play()
            .then(() => {
                isMusicPlaying = true;
                musicToggle.classList.remove('paused');
            })
            .catch(error => {
                console.log('Error playing music:', error);
            });
    }

    updateMusicIcon();
}

// Fungsi update icon musik
function updateMusicIcon() {
    if (isMusicPlaying) {
        musicIcon.textContent = '🎵';
    } else {
        musicIcon.textContent = '🔇';
    }
}

// Handle musik saat tab browser tidak aktif
document.addEventListener('visibilitychange', () => {
    if (document.hidden && isMusicPlaying) {
        // Tab tidak terlihat, pause musik
        backgroundMusic.pause();
    } else if (!document.hidden && isMusicPlaying) {
        // Tab kembali terlihat, resume musik
        backgroundMusic.play().catch(error => {
            console.log('Error resuming music:', error);
        });
    }
});

// Set volume default (0.7 = 70%)
backgroundMusic.volume = 0.7;
