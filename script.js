// Firebase imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.9.0/firebase-firestore.js";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBVDsstBNt8p3DJAygQIIA1E2FX3Dut6UU",
  authDomain: "portfolio-a037e.firebaseapp.com",
  projectId: "portfolio-a037e",
  storageBucket: "portfolio-a037e.appspot.com",
  messagingSenderId: "706187214106",
  appId: "1:706187214106:web:30384cca419f18aa5e40a3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Wait for DOM
document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Contact Form ---------- */
  const form = document.getElementById("contact-form");
  const messageBox = document.getElementById("form-message");

  // Grab input elements
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      messageBox.textContent = "Sending...";
      messageBox.className = "";

      try {
        await addDoc(collection(db, "contact_messages"), {
          name: nameInput.value.trim(),
          email: emailInput.value.trim(),
          message: messageInput.value.trim(),
          createdAt: serverTimestamp()
        });

        messageBox.textContent = "Message sent successfully!";
        messageBox.classList.add("success");
        form.reset();
      } catch (err) {
        console.error(err);
        messageBox.textContent = "Error sending message.";
        messageBox.classList.add("error");
      }
    });
  }

  /* ---------- Section Reveal ---------- */
  const sections = document.querySelectorAll(".section");
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  sections.forEach(section => observer.observe(section));

  /* ---------- Smooth Scroll ---------- */
  document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", e => {
      const id = link.getAttribute("href");
      if (id.startsWith("#")) {
        e.preventDefault();
        document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
});