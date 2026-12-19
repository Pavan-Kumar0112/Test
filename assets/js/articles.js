// Resources page: loads article data (fetch with inline fallback for
// file://), renders the featured slot + grid, search, category filter,
// and "Load more" paging.

const FALLBACK_ARTICLES = [
  { "id": "article-1", "title": "PLACEHOLDER — Article title to be supplied by client", "date": "2026-01-01", "category": "Data Science", "excerpt": "PLACEHOLDER excerpt. Client to supply the real article list from bostoninstituteofanalytics.org/blogs/.", "url": "https://bostoninstituteofanalytics.org/blogs/", "featured": true },
  { "id": "article-2", "title": "PLACEHOLDER — Article title to be supplied by client", "date": "2026-01-02", "category": "Artificial Intelligence", "excerpt": "PLACEHOLDER excerpt. Client to supply the real article list from bostoninstituteofanalytics.org/blogs/.", "url": "https://bostoninstituteofanalytics.org/blogs/", "featured": false },
  { "id": "article-3", "title": "PLACEHOLDER — Article title to be supplied by client", "date": "2026-01-03", "category": "Career Guidance", "excerpt": "PLACEHOLDER excerpt. Client to supply the real article list from bostoninstituteofanalytics.org/blogs/.", "url": "https://bostoninstituteofanalytics.org/blogs/", "featured": false },
  { "id": "article-4", "title": "PLACEHOLDER — Article title to be supplied by client", "date": "2026-01-04", "category": "Cybersecurity", "excerpt": "PLACEHOLDER excerpt. Client to supply the real article list from bostoninstituteofanalytics.org/blogs/.", "url": "https://bostoninstituteofanalytics.org/blogs/", "featured": false },
  { "id": "article-5", "title": "PLACEHOLDER — Article title to be supplied by client", "date": "2026-01-05", "category": "Data Science", "excerpt": "PLACEHOLDER excerpt. Client to supply the real article list from bostoninstituteofanalytics.org/blogs/.", "url": "https://bostoninstituteofanalytics.org/blogs/", "featured": false },
  { "id": "article-6", "title": "PLACEHOLDER — Article title to be supplied by client", "date": "2026-01-06", "category": "Artificial Intelligence", "excerpt": "PLACEHOLDER excerpt. Client to supply the real article list from bostoninstituteofanalytics.org/blogs/.", "url": "https://bostoninstituteofanalytics.org/blogs/", "featured": false },
  { "id": "article-7", "title": "PLACEHOLDER — Article title to be supplied by client", "date": "2026-01-07", "category": "Career Guidance", "excerpt": "PLACEHOLDER excerpt. Client to supply the real article list from bostoninstituteofanalytics.org/blogs/.", "url": "https://bostoninstituteofanalytics.org/blogs/", "featured": false },
  { "id": "article-8", "title": "PLACEHOLDER — Article title to be supplied by client", "date": "2026-01-08", "category": "Cloud & Infrastructure", "excerpt": "PLACEHOLDER excerpt. Client to supply the real article list from bostoninstituteofanalytics.org/blogs/.", "url": "https://bostoninstituteofanalytics.org/blogs/", "featured": false },
  { "id": "article-9", "title": "PLACEHOLDER — Article title to be supplied by client", "date": "2026-01-09", "category": "Data Science", "excerpt": "PLACEHOLDER excerpt. Client to supply the real article list from bostoninstituteofanalytics.org/blogs/.", "url": "https://bostoninstituteofanalytics.org/blogs/", "featured": false },
  { "id": "article-10", "title": "PLACEHOLDER — Article title to be supplied by client", "date": "2026-01-10", "category": "Cybersecurity", "excerpt": "PLACEHOLDER excerpt. Client to supply the real article list from bostoninstituteofanalytics.org/blogs/.", "url": "https://bostoninstituteofanalytics.org/blogs/", "featured": false },
  { "id": "article-11", "title": "PLACEHOLDER — Article title to be supplied by client", "date": "2026-01-11", "category": "Artificial Intelligence", "excerpt": "PLACEHOLDER excerpt. Client to supply the real article list from bostoninstituteofanalytics.org/blogs/.", "url": "https://bostoninstituteofanalytics.org/blogs/", "featured": false },
  { "id": "article-12", "title": "PLACEHOLDER — Article title to be supplied by client", "date": "2026-01-12", "category": "Career Guidance", "excerpt": "PLACEHOLDER excerpt. Client to supply the real article list from bostoninstituteofanalytics.org/blogs/.", "url": "https://bostoninstituteofanalytics.org/blogs/", "featured": false },
  { "id": "article-13", "title": "PLACEHOLDER — Article title to be supplied by client", "date": "2026-01-13", "category": "Data Science", "excerpt": "PLACEHOLDER excerpt. Client to supply the real article list from bostoninstituteofanalytics.org/blogs/.", "url": "https://bostoninstituteofanalytics.org/blogs/", "featured": false }
];

const PAGE_SIZE = 6; // smaller page size — articles corner is a section on About, not a full page

async function loadArticles() {
  try {
    const res = await fetch("data/articles.json");
    if (!res.ok) throw new Error("bad response");
    return await res.json();
  } catch {
    return FALLBACK_ARTICLES;
  }
}

function formatDate(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" });
}

function articleCardHTML(a) {
  return `
    <article class="card article-card">
      <div class="article-media" role="img" aria-label="${a.title} — placeholder image"></div>
      <div class="article-meta">
        <span>${formatDate(a.date)}</span>
        <span>·</span>
        <span>${a.category}</span>
      </div>
      <h3>${a.title}</h3>
      <p>${a.excerpt}</p>
      <a class="btn btn-outline" href="${a.url}" target="_blank" rel="noopener">Read article</a>
    </article>
  `;
}

function uniqueCategories(articles) {
  return [...new Set(articles.map((a) => a.category))].sort();
}

async function initResourcesPage() {
  const grid = document.getElementById("articleGrid");
  const featuredSlot = document.getElementById("featuredArticle");
  const chipsWrap = document.getElementById("categoryChips");
  const searchInput = document.getElementById("articleSearch");
  const loadMoreBtn = document.getElementById("loadMoreBtn");
  const noResults = document.getElementById("noResults");
  if (!grid) return;

  const articles = await loadArticles();
  const featured = articles.find((a) => a.featured) || articles[0];

  if (featuredSlot && featured) {
    featuredSlot.innerHTML = `
      <div class="article-media" role="img" aria-label="${featured.title} — placeholder image"></div>
      <div>
        <p class="eyebrow">Featured</p>
        <h3>${featured.title}</h3>
        <p>${featured.excerpt}</p>
        <a class="btn btn-primary" href="${featured.url}" target="_blank" rel="noopener">Read article</a>
      </div>
    `;
  }

  const categories = uniqueCategories(articles);
  let activeCategory = "All";
  let searchTerm = "";
  let visibleCount = PAGE_SIZE;

  if (chipsWrap) {
    chipsWrap.innerHTML = "";
    ["All", ...categories].forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-chip";
      btn.textContent = cat;
      btn.setAttribute("aria-pressed", cat === "All" ? "true" : "false");
      btn.addEventListener("click", () => {
        activeCategory = cat;
        visibleCount = PAGE_SIZE;
        chipsWrap.querySelectorAll(".filter-chip").forEach((c) => c.setAttribute("aria-pressed", "false"));
        btn.setAttribute("aria-pressed", "true");
        render();
      });
      chipsWrap.appendChild(btn);
    });
  }

  function filtered() {
    return articles.filter((a) => {
      const matchesCategory = activeCategory === "All" || a.category === activeCategory;
      const matchesSearch =
        !searchTerm ||
        a.title.toLowerCase().includes(searchTerm) ||
        a.excerpt.toLowerCase().includes(searchTerm);
      return matchesCategory && matchesSearch;
    });
  }

  function render() {
    const results = filtered();
    const toShow = results.slice(0, visibleCount);
    grid.innerHTML = toShow.map(articleCardHTML).join("");
    noResults?.classList.toggle("show", results.length === 0);
    if (loadMoreBtn) loadMoreBtn.style.display = results.length > visibleCount ? "inline-flex" : "none";
  }

  searchInput?.addEventListener("input", (e) => {
    searchTerm = e.target.value.trim().toLowerCase();
    visibleCount = PAGE_SIZE;
    render();
  });

  loadMoreBtn?.addEventListener("click", () => {
    visibleCount += PAGE_SIZE;
    render();
  });

  render();
}

document.addEventListener("DOMContentLoaded", initResourcesPage);
