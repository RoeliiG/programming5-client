import "./css/style.scss";
import { addAgent, searchAgents } from "./agent-client.js";

// Escape user-controlled text before putting it into innerHTML (prevents XSS).
function escapeHtml(value) {
  return String(value).replace(
    /[&<>"']/g,
    ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" })[ch],
  );
}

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

// --- Search: call the backend, render a table (or a "no results" message) ---
const searchForm = document.querySelector("#search-form");
const searchResults = document.querySelector("#search-results");

searchForm.addEventListener("submit", async e => {
  e.preventDefault();
  const query = document.querySelector("#search-query").value.trim();
  searchResults.innerHTML = "";

  try {
    const agents = await searchAgents(query);
    if (agents.length === 0) {
      searchResults.innerHTML = "<p class=\"empty\">No agents match that name.</p>";
      return;
    }
    const rows = agents
      .map(a => `
        <li class="agent-row">
          <span class="agent-row__main">
            <span class="agent-row__name">${escapeHtml(a.name)}</span>
            <span class="chip">${escapeHtml(a.agentType)}</span>
          </span>
          <span class="agent-row__rating">${escapeHtml(a.rating)}</span>
        </li>`)
      .join("");
    searchResults.innerHTML = `<ul class="agent-list">${rows}</ul>`;
  } catch (err) {
    searchResults.innerHTML = `<p class="error">${escapeHtml(err.message)}</p>`;
  }
});

// --- Add: call the backend, show success (and clear) or error (and keep the input) ---
const addForm = document.querySelector("#add-form");
const addMessage = document.querySelector("#add-message");

addForm.addEventListener("submit", async e => {
  e.preventDefault();
  addMessage.innerHTML = "";

  const agent = {
    name: document.querySelector("#agent-name").value.trim(),
    yearsExperience: Number(document.querySelector("#agent-experience").value),
    rating: Number(document.querySelector("#agent-rating").value),
    agentType: document.querySelector("#agent-type").value,
    active: document.querySelector("#agent-active").checked,
    photoUrl: document.querySelector("#agent-photo").value.trim(),
  };

  try {
    const created = await addAgent(agent);
    addMessage.innerHTML = `<div class="note note--ok">Agent “${escapeHtml(created.name)}” added.</div>`;
    addForm.reset();
  } catch (err) {
    // Leave the form filled in so the user can fix and resubmit.
    addMessage.innerHTML = `<div class="note note--error">${escapeHtml(err.message)}</div>`;
  }
});
