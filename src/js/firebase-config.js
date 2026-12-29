// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyDypQG5fo-U8B59gtPLqNwlmIop6G4zEBQ",
    authDomain: "coffee-management-8e09d.firebaseapp.com",
    projectId: "coffee-management-8e09d",
    storageBucket: "coffee-management-8e09d.firebasestorage.app",
    messagingSenderId: "180581697744",
    appId: "1:180581697744:web:9bbcbcdb7fcbafa259f6d5",
    measurementId: "G-LG8K9F1NXY"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
const auth = firebase.auth();

// Initialize Cloud Firestore and get a reference to the service
const db = firebase.firestore();

// Initialize Cloud Storage and get a reference to the service
const storage = firebase.storage();
