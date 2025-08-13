const firebaseConfig = {
    apiKey: "AIzaSyBjgtsgweQNBkPwQwkGVYsk-7EdatlE2_4",
    authDomain: "test-71703.firebaseapp.com",
    projectId: "test-71703",
    storageBucket: "test-71703.firebasestorage.app",
    messagingSenderId: "1071107281166",
    appId: "1:1071107281166:web:19f00f14e906721275475f",
    measurementId: "G-M93R1S9671"
  };
  
firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db = firebase.firestore();