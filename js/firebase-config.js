// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyBSu4R4hQcLtySiY27U3RqQtmKj4_1bcY8",
    authDomain: "anylead-affiliate-2025.firebaseapp.com",
    projectId: "anylead-affiliate-2025",
    storageBucket: "anylead-affiliate-2025.firebasestorage.app",
    messagingSenderId: "67317970456",
    appId: "1:67317970456:web:62aeb897f3441e6a92356d"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Export auth and firestore
const auth = firebase.auth();
const db = firebase.firestore();
