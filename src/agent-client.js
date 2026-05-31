const API_URL = "http://localhost:8080/api/agents";

// GET /api/agents?query=...  → array of agents (possibly empty)
export async function searchAgents(query) {
  const response = await fetch(`${API_URL}?query=${encodeURIComponent(query)}`, {
    headers: { "Accept": "application/json" },
  });
  if (!response.ok) {
    throw new Error(`Search failed (status ${response.status})`);
  }
  return await response.json();
}

// POST /api/agents  → the created agent
export async function addAgent(agent) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
    },
    body: JSON.stringify(agent),
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message ?? `Failed to add agent (status ${response.status})`);
  }
  return await response.json();
}
