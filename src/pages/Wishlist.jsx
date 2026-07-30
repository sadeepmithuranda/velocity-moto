import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiFetch } from "../api/config.js";
import { useWishlist } from "../state/WishlistContext.jsx";
import ProductCard from "../components/ProductCard.jsx";
import Loader from "../components/Loader.jsx";

export default function Wishlist() {
  const { ids } = useWishlist();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (ids.length === 0) {
      setItems([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    apiFetch("/api/products").then(async (res) => {
      const all = await res.json();
      setItems(all.filter((p) => ids.includes(p.id)));
      setLoading(false);
    });
  }, [ids]);

  return (
    <div className="page-shell">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Saved Models</span>
            <h2>Your Wishlist</h2>
          </div>
        </div>

        {loading ? (
          <Loader label="Loading wishlist" />
        ) : items.length === 0 ? (
          <div className="empty-state">
            <h3>Your wishlist is empty</h3>
            <p style={{ marginBottom: 20 }}>
              Tap the heart icon on any model to save it here for later.
            </p>
            <Link to="/products" className="btn btn-primary">
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid">
            {items.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
