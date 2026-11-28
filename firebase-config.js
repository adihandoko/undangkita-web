/**
 * Konfigurasi Opsional Firebase Authentication (100% Gratis - Spark Plan)
 *
 * Cara mengaktifkan Firebase Auth:
 * 1. Buka Firebase Console: https://console.firebase.google.com/
 * 2. Pilih project Anda (misalnya: friendlychat-9ce0a)
 * 3. Buka menu Authentication -> Sign-in method -> aktifkan "Email/Password"
 * 4. Tambahkan akun admin di tab Users -> Add user
 * 5. Buka Project Settings -> Your apps -> salin firebaseConfig ke bawah ini
 * 6. Ubah `enabled: false` menjadi `enabled: true`
 *
 * Selama `enabled: false`, admin.html otomatis memakai Mode Lokal (Gratis tanpa setup).
 */
window.UNDANGKITA_FIREBASE_CONFIG = {
  enabled: false,
  apiKey: "",
  authDomain: "friendlychat-9ce0a.firebaseapp.com",
  projectId: "friendlychat-9ce0a",
  storageBucket: "friendlychat-9ce0a.firebasestorage.app",
  messagingSenderId: "",
  appId: ""
};
