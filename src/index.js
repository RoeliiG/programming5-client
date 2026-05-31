import "./css/style.scss";

// --- SPA navigation: show one section, hide the other. Our own logic, no Bootstrap JS. ---
const searchSection = document.querySelector("#section-search");
const addSection = document.querySelector("#section-add");
const searchLink = document.querySelector("#nav-search");
const addLink = document.querySelector("#nav-add");

function showSection(name) {
  const onSearch = name === "search";
  searchSection.style.display = onSearch ? "block" : "none";
  addSection.style.display = onSearch ? "none" : "block";
  searchLink.classList.toggle("active", onSearch);
  addLink.classList.toggle("active", !onSearch);
}

searchLink.addEventListener("click", e => {
  e.preventDefault();
  showSection("search");
});

addLink.addEventListener("click", e => {
  e.preventDefault();
  showSection("add");
});
