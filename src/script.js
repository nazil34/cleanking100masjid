// hamburger button
const navbar = document.querySelector(".nav-container nav ul");
document
  .querySelector("#hamburger-menu")
  .addEventListener("click", function (event) {
    event.preventDefault();
    navbar.classList.toggle("active");
  });

// hilangkan nav sidebar
const hamburger = document.querySelector("#hamburger-menu");

document.addEventListener("click", function (e) {
  if (!hamburger.contains(e.target) && !navbar.contains(e.target)) {
    navbar.classList.remove("active");
  }
});

// tutup menu otomatis saat salah satu link navigasi diklik
navbar.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    navbar.classList.remove("active");
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const header = document.querySelector(".nav-container");
  const homeSection = document.querySelector("#home");

  window.addEventListener("scroll", function () {
    if (window.scrollY > homeSection.clientHeight) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
});
