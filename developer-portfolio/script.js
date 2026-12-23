const navbarLinks = document.querySelectorAll(".navbar a");

navbarLinks.forEach((link) => {
  link.addEventListener("click", () => {
    console.log("Navigating to:", link.textContent);
  });
});

const currentYear = new Date().getFullYear();

document.querySelector("footer p").textContent =
  `© ${currentYear} Developer Portfolio. All rights reserved.`;