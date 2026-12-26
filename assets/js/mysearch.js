import * as params from "@params";

let clientPromise;
let request = 0;
const resList = document.getElementById("searchResults");
const sInput = document.getElementById("searchInput");
const searchBox = document.getElementById("searchbox");

function reset() {
  sInput.value = "";
  renderSearch();
  sInput.focus();
}

// Derive the highlight from actual focus, including mouse and Tab navigation.
searchBox.addEventListener("focusin", () => {
  for (const item of resList.children) {
    item.classList.toggle("focus", item.contains(document.activeElement));
  }
});
searchBox.addEventListener("focusout", (event) => {
  if (!searchBox.contains(event.relatedTarget)) {
    resList
      .querySelectorAll(".focus")
      .forEach((item) => item.classList.remove("focus"));
  }
});

async function renderSearch() {
  const id = ++request;
  resList.replaceChildren();
  const searchTerm = sInput.value.trim();
  if (!searchTerm) return;
  let results;
  try {
    clientPromise ??= import(params.clientURL).then(({ createSearch }) =>
      createSearch(),
    );
    const client = await clientPromise;
    if (id !== request) return;
    ({ results } = await client.search(searchTerm, { limit: params.limit }));
    if (id !== request) return;
  } catch (error) {
    if (id !== request) return;
    clientPromise = undefined;
    console.error("Search failed:", error);
    resList.textContent = "Search unavailable";
    return;
  }
  if (!results.length) {
    resList.textContent = "No results";
    return;
  }
  for (const item of results) {
    const listItem = document.createElement("li");
    listItem.className = "side-entry";
    const link = document.createElement("a");
    link.className = "pagelink";
    link.href = item.url;
    link.textContent = item.anchor
      ? [...item.pageCrumbs, item.title].join(" › ")
      : item.title;
    const content = document.createElement("p");
    content.className = "search-result-content";
    content.textContent = item.snippet || "";
    listItem.append(link, content);
    resList.append(listItem);
    if (content.textContent) {
      new Mark(content).mark(searchTerm, {
        element: "strong",
        separateWordSearch: true,
      });
    }
  }
}

sInput.addEventListener("input", renderSearch);
sInput.addEventListener("search", renderSearch);

searchBox.addEventListener("keydown", (event) => {
  if (event.isComposing) return;
  const active = document.activeElement;
  const links = Array.from(resList.querySelectorAll("a"));
  const index = links.indexOf(active);
  if (active !== sInput && index < 0) return;
  if (event.key === "Escape") {
    event.preventDefault();
    reset();
  } else if (links.length && event.key === "ArrowDown") {
    event.preventDefault();
    links[Math.min(index + 1, links.length - 1)].focus();
  } else if (links.length && event.key === "ArrowUp") {
    event.preventDefault();
    (index <= 0 ? sInput : links[index - 1]).focus();
  } else if (links.length && event.key === "Enter" && active === sInput) {
    event.preventDefault();
    links[0].click();
  }
});
