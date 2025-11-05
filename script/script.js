const hamburguer = document.querySelector(".mobile-btn");
const nav = document.querySelector(".nav");

hamburguer.addEventListener("click", () => nav.classList.toggle("active"));