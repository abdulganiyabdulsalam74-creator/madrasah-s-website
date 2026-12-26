  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
  import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";
  import { getStorage } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-storage.js";
    // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyAjfYnt6lspjfq527wsvZbxn-Eu5NzfDPY",
    authDomain: "al-abroor.firebaseapp.com",
    projectId: "al-abroor",
    storageBucket: "al-abroor.firebasestorage.app",
    messagingSenderId: "591181892379",
    appId: "1:591181892379:web:81131da1c608c928e061be",
    measurementId: "G-LJS2207J60"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);

 //Initialize firebase services
  const db = getFirestore(app);
  const storage = getStorage(app);

//Export Firebase services
export { app, db, storage};