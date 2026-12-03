document.documentElement.classList.add("js");

const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector("#navigation");
menuButton.hidden = false;

function closeMenu() {
  menuButton.setAttribute("aria-expanded", "false");
  navigation.classList.remove("is-open");
}

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  navigation.classList.toggle("is-open", !isOpen);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menuButton.focus();
  }
});

const sectionLinks = Array.from(navigation.querySelectorAll("a"));
const sections = sectionLinks.map((link) => document.querySelector(link.hash));

function updateCurrentSection() {
  let currentId = "";
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= 180) currentId = section.id;
  }
  for (const link of sectionLinks) {
    if (link.hash === `#${currentId}`) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

window.addEventListener("scroll", updateCurrentSection, { passive: true });
window.addEventListener("resize", () => {
  if (window.innerWidth > 760) closeMenu();
  updateCurrentSection();
});
updateCurrentSection();
