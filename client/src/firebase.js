import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// TODO: Replace the following with your app's Firebase project configuration
// See: https://firebase.google.com/docs/web/learn-more#config-object

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyC1gZGtNDfdqAoi1OlGKqMEBVBGkNJouwI",
    authDomain: "final-year-project-8dba4.firebaseapp.com",
    databaseURL: "https://final-year-project-8dba4-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "final-year-project-8dba4",
    storageBucket: "final-year-project-8dba4.appspot.com",
    messagingSenderId: "713726104727",
    appId: "1:713726104727:web:398ad4841d73c4d7e405d2",
    measurementId: "G-HKYP153YN6",
    databaseURL: "https://final-year-project-8dba4-default-rtdb.europe-west1.firebasedatabase.app/",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);


// Initialize Realtime Database and get a reference to the service
const database = getDatabase(app);

export default app;