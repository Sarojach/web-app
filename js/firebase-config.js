// Placeholder Firebase configuration.
// Replace the values below with your Firebase project's config object
// (from Firebase Console -> Project settings -> Add app -> Firebase SDK snippet).

const FIREBASE_CONFIG = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Internal flag to indicate whether Firebase was initialized
let firebaseEnabled = false;

function initFirebaseIfConfigured() {
  try {
    if (!FIREBASE_CONFIG || FIREBASE_CONFIG.projectId === "YOUR_PROJECT_ID") {
      console.warn('Firebase config placeholder detected. Firestore is disabled until you paste your project config into js/firebase-config.js.');
      firebaseEnabled = false;
      return;
    }
    if (typeof firebase === 'undefined') {
      console.error('Firebase SDK not loaded. Make sure you included firebase-app-compat.js and firebase-firestore-compat.js in your HTML.');
      firebaseEnabled = false;
      return;
    }
    firebase.initializeApp(FIREBASE_CONFIG);
    firebaseEnabled = true;
    console.log('Firebase initialized');
  } catch (err) {
    console.error('Failed to initialize Firebase:', err);
    firebaseEnabled = false;
  }
}

// Initialize on load
initFirebaseIfConfigured();

// Expose to other scripts
window.FIREBASE_CONFIG = FIREBASE_CONFIG;
window.firebaseEnabled = () => firebaseEnabled;