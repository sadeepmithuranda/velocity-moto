import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { apiFetch } from "../api/config.js";
import ProductCard from "../components/ProductCard.jsx";
import Loader from "../components/Loader.jsx";

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get("category") || "all";

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    apiFetch("/api/categories").then(async (res) => {
      setCategories(await res.json());
    });
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    const params = new URLSearchParams();
    if (activeCategory !== "all") params.set("category", activeCategory);
    if (query) params.set("q", query);

    apiFetch(`/api/products?${params.toString()}`).then(async (res) => {
      if (!active) return;
      setProducts(await res.json());
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [activeCategory, query]);

  function selectCategory(id) {
    if (id === "all") {
      searchParams.delete("category");
    } else {
      searchParams.set("category", id);
    }
    setSearchParams(searchParams);
  }

  return (
    <div className="page-shell">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Full Lineup</span>
            <h2>Products</h2>
          </div>
        </div>

        <div className="filter-bar">
          <input
            type="search"
            placeholder="Search models…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search products"
          />
        </div>

        <div className="tabs" role="tablist" aria-label="Filter by category">
          <button
            className={`tab ${activeCategory === "all" ? "active" : ""}`}
            onClick={() => selectCategory("all")}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`tab ${activeCategory === cat.id ? "active" : ""}`}
              onClick={() => selectCategory(cat.id)}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {loading ? (
          <Loader label="Loading products" />
        ) : products.length === 0 ? (
          <div className="empty-state">
            <h3>No models match that search</h3>
            <p>Try a different keyword or clear the category filter.</p>
          </div>
        ) : (
          <div className="grid">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
