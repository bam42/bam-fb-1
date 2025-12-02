import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
    apiKey: "AIzaSyCN6qXGwL6L4bWDWL-7kZmbQUaxodjTiSU",
    authDomain: "bam-94cd7.firebaseapp.com",
    projectId: "bam-94cd7",
    storageBucket: "bam-94cd7.firebasestorage.app",
    messagingSenderId: "334823816038",
    appId: "1:334823816038:web:a41481395d062a15c466a7",
};

initializeApp(firebaseConfig);

const db = getFirestore();
export default db;
