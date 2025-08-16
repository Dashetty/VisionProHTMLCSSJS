// script.js

// 1. Show a welcome message when the page loads
window.addEventListener("DOMContentLoaded", () => {
  console.log("Page loaded successfully!");
  alert("👋 Welcome to Tech Review: Vision Pro!");
});

// 2. Smooth scroll for navigation links
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// 3. Dark / Light mode toggle
const toggleBtn = document.createElement("button");
toggleBtn.textContent = "🌙 Toggle Dark Mode";
toggleBtn.style.position = "fixed";
toggleBtn.style.bottom = "20px";
toggleBtn.style.right = "20px";
toggleBtn.style.padding = "10px 15px";
toggleBtn.style.cursor = "pointer";
document.body.appendChild(toggleBtn);

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// 4. Simple back-to-top button
const backToTop = document.createElement("button");
backToTop.textContent = "⬆ Top";
backToTop.style.position = "fixed";
backToTop.style.bottom = "60px";
backToTop.style.right = "20px";
backToTop.style.display = "none";
backToTop.style.padding = "10px 15px";
document.body.appendChild(backToTop);

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.style.display = "block";
  } else {
    backToTop.style.display = "none";
  }
});
