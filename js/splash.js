/* ============================================
   SPLASH SCREEN LOGIC
   Menangani input kode rahasia dan transisi
   ============================================ */

// Kode rahasia yang benar
const CORRECT_CODE = '050808';

// DOM Elements
const splashScreen = document.getElementById('splashScreen');
const mainSection = document.getElementById('mainSection');
const secretCodeInput = document.getElementById('secretCode');
const submitBtn = document.getElementById('submitCode');
const errorMessage = document.getElementById('errorMessage');

// Event listener untuk tombol submit
submitBtn.addEventListener('click', checkSecretCode);

// Event listener untuk Enter key
secretCodeInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        checkSecretCode();
    }
});

// Fungsi untuk mengecek kode rahasia
function checkSecretCode() {
    const inputCode = secretCodeInput.value.trim();

    // Hapus error message jika ada
    errorMessage.classList.remove('show');

    // Cek apakah kode kosong
    if (inputCode === '') {
        showError();
        return;
    }

    // Cek apakah kode benar
    if (inputCode === CORRECT_CODE) {
        // Kode benar! Transisi ke halaman utama
        transitionToMain();
    } else {
        // Kode salah, tampilkan error
        showError();
        // Kosongkan input
        secretCodeInput.value = '';
        // Shake effect pada input
        secretCodeInput.style.animation = 'none';
        setTimeout(() => {
            secretCodeInput.style.animation = '';
        }, 10);
    }
}

// Fungsi untuk menampilkan error message
function showError() {
    errorMessage.classList.add('show');

    // Auto hide error setelah 3 detik
    setTimeout(() => {
        errorMessage.classList.remove('show');
    }, 3000);
}

// Fungsi transisi dari splash ke main
function transitionToMain() {
    // Animasi fade out splash screen
    splashScreen.classList.add('hidden');

    // Setelah animasi selesai (600ms), sembunyikan splash dan tampilkan main
    setTimeout(() => {
        splashScreen.classList.remove('active');
        splashScreen.style.display = 'none';
        mainSection.classList.add('active');

        // Trigger audio play (dari audio.js)
        // Audio akan diplay setelah user interaction (klik tombol)
        if (typeof playBackgroundMusic === 'function') {
            playBackgroundMusic();
        }
    }, 600);
}

// Auto focus pada input saat halaman load
window.addEventListener('load', () => {
    secretCodeInput.focus();
});
