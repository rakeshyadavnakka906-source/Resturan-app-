import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithRedirect, getRedirectResult }
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyB5NIw5FvbukNEpL92LpwRDKDoE96PzJQE",
  authDomain: "foodiefinder-app.firebaseapp.com",
  projectId: "foodiefinder-app",
  storageBucket: "foodiefinder-app.appspot.com",
  messagingSenderId: "887288690018",
  appId: "1:887288690018:web:47d6017cb7d7b128aa283b"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// Button click → Redirect
document.getElementById("google-login").addEventListener("click", () => {
    signInWithRedirect(auth, provider);
});

// After redirect → Check result
getRedirectResult(auth)
  .then((result) => {
    if (result) {
      const user = result.user;
      localStorage.setItem("user", JSON.stringify(user));
      window.location.href = "dashboard.html";
    }
  })
  .catch((error) => {
    console.error(error);
  });