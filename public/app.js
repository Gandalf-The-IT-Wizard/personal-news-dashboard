const dashboard = document.querySelector("#dashboard");
const statusEl = document.querySelector("#status");
const refreshBtn = document.querySelector("#refresh");
const template = document.querySelector("#category-template");

function formatAge(iso) {
  if (!iso) return "unknown date";
  const diff = Date.now() - Date.parse(iso);
  const hours = Math.max(1, Math.round(diff / 36e5));
  if (hours < 48) return `${hours}h ago`;
  return `${Math.round(hours / 24)}d ago`;
}

function render(data) {
  dashboard.innerHTML = "";
  for (const category of data.categories) {
    const node = template.content.cloneNode(true);
    const section = node.querySelector(".category");
    section.style.borderTop = `4px solid ${category.accent}`;
    node.querySelector("h2").textContent = category.name;
    node.querySelector(".count").textContent = `${category.items.length} stories`;
    const rationale = node.querySelector(".rationale");
    rationale.textContent = category.rationale || "";
    rationale.hidden = !category.rationale;
    const items = node.querySelector(".items");
    for (const item of category.items) {
      const card = document.createElement("a");
      card.href = item.link;
      card.target = "_blank";
      card.rel = "noreferrer";
      card.className = "card";
      card.innerHTML = `<div class="source"><span>${item.source}</span><time>${formatAge(item.published)}</time></div><div class="title"></div><p class="summary"></p>`;
      card.querySelector(".title").textContent = item.title;
      card.querySelector(".summary").textContent = item.summary || "";
      items.append(card);
    }
    const errors = node.querySelector(".errors");
    errors.textContent = category.errors.length ? `Some runes were smudged: ${category.errors.map(e => e.source).join(", ")}` : "";
    dashboard.append(node);
  }
  statusEl.textContent = `Updated ${new Date(data.generatedAt).toLocaleString()}`;
}

async function load() {
  statusEl.textContent = "Gathering runes…";
  refreshBtn.disabled = true;
  try {
    const response = await fetch(`/api/news?ts=${Date.now()}`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    render(await response.json());
  } catch (error) {
    statusEl.textContent = `The seeing stone is cloudy: ${error.message}`;
  } finally {
    refreshBtn.disabled = false;
  }
}

refreshBtn.addEventListener("click", load);
load();
