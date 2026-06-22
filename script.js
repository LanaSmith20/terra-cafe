const navbar = document.querySelector(".navbar");
const menutoggle = document.querySelector(".menu-toggle");
const navlinks = document.querySelector(".nav-links");

window.addEventListener("scroll", function () {
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});

menutoggle.addEventListener("click", function () {
  navlinks.classList.toggle("active");
});

const fullMenuBtn = document.querySelector("#fullMenuBtn");
const fullMenu = document.querySelector("#fullMenu");

fullMenuBtn.addEventListener("click", function () {
  fullMenu.classList.toggle("show");

  if (fullMenu.classList.contains("show")) {
    fullMenuBtn.textContent = "Hide Full Menu";
  } else {
    fullMenuBtn.textContent = "See Full Menu";
  }
});