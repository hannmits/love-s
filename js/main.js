/* ============================================
   MAIN SECTION LOGIC
   Menangani modal dan video
   ============================================ */

// DOM Elements - Modal
const openModalBtn = document.getElementById('openModal');
const closeModalBtn = document.getElementById('closeModal');
const modalOverlay = document.getElementById('modalOverlay');

// DOM Elements - Video
const videoBtnOpen = document.getElementById('videoBtn');
const videoModalClose = document.getElementById('closeVideo');
const videoModal = document.getElementById('videoModal');
const romanticVideo = document.getElementById('romanticVideo');

// ============================================
// MODAL LANJUTAN LOGIC
// ============================================

// Buka modal saat tombol diklik
if (openModalBtn) {
    openModalBtn.addEventListener('click', openModal);
}

// Tutup modal saat tombol close diklik
if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
}

// Tutup modal saat klik di luar content
if (modalOverlay) {
    modalOverlay.addEventListener('click', function(e) {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });
}

// Fungsi buka modal
function openModal() {
    modalOverlay.classList.add('active');
    // Prevent body scroll saat modal aktif
    document.body.style.overflow = 'hidden';
}

// Fungsi tutup modal
function closeModal() {
    modalOverlay.classList.remove('active');
    // Kembalikan body scroll
    document.body.style.overflow = 'auto';
}

// ============================================
// VIDEO MODAL LOGIC
// ============================================

// Buka video modal saat tombol diklik
if (videoBtnOpen) {
    videoBtnOpen.addEventListener('click', openVideoModal);
}

// Tutup video modal saat tombol close diklik
if (videoModalClose) {
    videoModalClose.addEventListener('click', closeVideoModal);
}

// Tutup video saat klik di luar video
if (videoModal) {
    videoModal.addEventListener('click', function(e) {
        if (e.target === videoModal) {
            closeVideoModal();
        }
    });
}

// Fungsi buka video modal
function openVideoModal() {
    videoModal.classList.add('active');
    // Prevent body scroll
    document.body.style.overflow = 'hidden';

    // Auto play video saat modal dibuka
    if (romanticVideo) {
        romanticVideo.play().catch(error => {
            console.log('Error playing video:', error);
        });
    }
}

// Fungsi tutup video modal
function closeVideoModal() {
    videoModal.classList.remove('active');
    // Kembalikan body scroll
    document.body.style.overflow = 'auto';

    // Pause dan reset video
    if (romanticVideo) {
        romanticVideo.pause();
        romanticVideo.currentTime = 0;
    }
}

// ============================================
// KEYBOARD SHORTCUTS
// ============================================

// ESC key untuk tutup modal
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        // Tutup modal lanjutan jika aktif
        if (modalOverlay.classList.contains('active')) {
            closeModal();
        }

        // Tutup video modal jika aktif
        if (videoModal.classList.contains('active')) {
            closeVideoModal();
        }
    }
});

// ============================================
// SMOOTH SCROLL (jika ada anchor links)
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
