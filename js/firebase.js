import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";

import {
    getFirestore,
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyCk8rFBeOwrduPWKQM5MR0LoYAomI4d9tM",
    authDomain: "joel-fund.firebaseapp.com",
    projectId: "joel-fund",
    storageBucket: "joel-fund.firebasestorage.app",
    messagingSenderId: "1000299206598",
    appId: "1:1000299206598:web:b8a50d653f30a765bb84c7"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

export { db, collection, getDocs };