function initShopPage() {
  const grid = document.getElementById("products-grid");
  if (!grid) return;

  const params = new URLSearchParams(window.location.search);
  const categoryFilter = params.get("category") || "";
  const concernFilter = params.get("concern") || "";
  const searchQuery = (params.get("q") || "").toLowerCase().trim();
  const sortBy = document.getElementById("sort-select");

  function getActiveFilters() {
    const categories = [...document.querySelectorAll("[data-filter-category]:checked")].map((i) => i.value);
    const concerns = [...document.querySelectorAll("[data-filter-concern]:checked")].map((i) => i.value);
    return { categories, concerns };
  }

  function getFilteredProducts() {
    let list = MAYSAR_DATA.products.filter((p) => !p.comingSoon);
    const { categories, concerns } = getActiveFilters();

    if (categories.length) {
      list = list.filter((p) => categories.includes(p.categorySlug));
    } else if (categoryFilter) {
      list = list.filter((p) => p.categorySlug === categoryFilter);
    }

    if (concerns.length) {
      list = list.filter((p) => concerns.includes(p.target));
    } else if (concernFilter) {
      list = list.filter((p) => p.target === concernFilter);
    }

    if (searchQuery) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery) ||
          p.category.toLowerCase().includes(searchQuery) ||
          p.description.toLowerCase().includes(searchQuery)
      );
    }

    if (sortBy && sortBy.value === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy && sortBy.value === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy && sortBy.value === "new") {
      list = [...list].sort((a, b) => b.code - a.code);
    }

    return list;
  }

  function renderGrid() {
    const products = getFilteredProducts();
    const countEl = document.getElementById("product-count");
    if (countEl) countEl.textContent = `${products.length} products`;

    if (products.length === 0) {
      grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;padding:48px;color:var(--color-muted)">No products match your filters.</p>`;
      return;
    }
    grid.innerHTML = products.map(renderProductCard).join("");
    updateCartBadge();
  }

  document.querySelectorAll("[data-filter-category]").forEach((input) => {
    if (input.value === categoryFilter) input.checked = true;
    input.addEventListener("change", renderGrid);
  });

  document.querySelectorAll("[data-filter-concern]").forEach((input) => {
    if (input.value === concernFilter) input.checked = true;
    input.addEventListener("change", renderGrid);
  });

  if (sortBy) sortBy.addEventListener("change", renderGrid);

  const searchInput = document.querySelector(".header-search input, #shop-search");
  if (searchInput && searchQuery) searchInput.value = searchQuery;

  renderGrid();
}

document.addEventListener("DOMContentLoaded", initShopPage);
