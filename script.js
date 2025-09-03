function switchTab(tabName) {
  document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
  document.getElementById(tabName).classList.add('active');
}

import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.5.2/firebase-auth.js";
import { app } from './firebase.js';

const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const loginScreen = document.getElementById("login-screen");
const mainApp = document.getElementById("main-app");

document.getElementById("google-login").onclick = async () => {
  try {
    await signInWithPopup(auth, provider);
  } catch (err) {
    console.error("Login failed", err);
  }
};

document.getElementById("logout").onclick = () => {
  signOut(auth);
};

onAuthStateChanged(auth, user => {
  if (user) {
    loginScreen.classList.add("hidden");
    mainApp.classList.remove("hidden");
  } else {
    loginScreen.classList.remove("hidden");
    mainApp.classList.add("hidden");
  }
});