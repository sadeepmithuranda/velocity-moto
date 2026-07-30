import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { apiFetch } from "../api/config.js";
import { useWishlist } from "../state/WishlistContext.jsx";
import { trackRecentlyViewed, getRecentlyViewed } from "../state/recentlyViewed.js";
import Loader from "../components/Loader.jsx";
import ProductCard from "../components/ProductCard.jsx";
import EmiCalculator from "../components/EmiCalculator.jsx";
import TestRideModal from "../components/TestRideModal.jsx";
import NotFound from "./NotFound.jsx";

export default function ProductDetail() {
  const { id } = useParams();
  const { has: isSaved, toggle: toggleWishlist } = useWishlist();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [missing, setMissing] = useState(false);
  const [activeColor, setActiveColor] = useState(0);
  const [rideModalOpen, setRideModalOpen] = useState(false);
  const [recentItems, setRecentItems] = useState([]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setMissing(false);
    apiFetch(`/api/products/${id}`).then(async (res) => {
      if (!active) return;
      if (!res.ok) {
        setMissing(true);
        setLoading(false);
        return;
      }
      const data = await res.json();
      setProduct(data);
      setActiveColor(0);
      trackRecentlyViewed(data.id);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [id]);

  useEffect(() => {
    if (!product) return;
    const recentIds = getRecentlyViewed().filter((rid) => rid !== product.id);
    if (recentIds.length === 0) {
      setRecentItems([]);
      return;
    }
    apiFetch("/api/products").then(async (res) => {
      const all = await res.json();
      const ordered = recentIds
        .map((rid) => all.find((p) => p.id === rid))
        .filter(Boolean)
        .slice(0, 4);
      setRecentItems(ordered);
    });
  }, [product]);

  if (loading) return <Loader label="Loading model" />;
  if (missing || !product) return <NotFound />;

  const saved = isSaved(product.id);

  return (
    <div className="page-shell">
      <div className="container">
        <div className="breadcrumb">
          <Link to="/products">Products</Link> / {product.name}
        </div>

        <div className="detail-grid">
          <div>
            <div className="detail-media">
              <img src={product.image} alt={product.name} />
            </div>

            {product.colors?.length > 0 && (
              <div className="color-swatches">
                <span className="eyebrow">Available Colors</span>
                <div className="swatch-row">
                  {product.colors.map((color, i) => (
                    <button
                      key={color.name}
                      className={`swatch ${activeColor === i ? "active" : ""}`}
                      style={{ background: color.hex }}
                      onClick={() => setActiveColor(i)}
                      aria-label={color.name}
                      aria-pressed={activeColor === i}
                      title={color.name}
                    />
                  ))}
                </div>
                <span className="swatch-name">{product.colors[activeColor].name}</span>
              </div>
            )}
          </div>

          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <span className="eyebrow">{product.categoryName}</span>
                <h1 style={{ marginTop: 10 }}>{product.name}</h1>
              </div>
              <button
                className={`wishlist-btn detail ${saved ? "active" : ""}`}
                aria-pressed={saved}
                aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
                onClick={() => toggleWishlist(product.id)}
              >
                {saved ? "♥" : "♡"}
              </button>
            </div>

            <p style={{ marginTop: 14, fontSize: "1.05rem" }}>{product.tagline}</p>

            <div style={{ marginTop: 24, display: "flex", alignItems: "center", gap: 16 }}>
              <span className="price" style={{ fontSize: "1.3rem" }}>
                {product.currency} {product.price.toLocaleString("en-LK")}
              </span>
              <StockBadge stock={product.stock} />
            </div>

            <div style={{ marginTop: 28, display: "flex", gap: 14, flexWrap: "wrap" }}>
              <button className="btn btn-primary" onClick={() => setRideModalOpen(true)}>
                Book A Test Ride
              </button>
              <Link to="/products" className="btn btn-ghost">
                Back To Lineup
              </Link>
            </div>

            <table className="spec-table">
              <tbody>
                {Object.entries(product.specs || {}).map(([key, value]) => (
                  <tr key={key}>
                    <td>{key}</td>
                    <td>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{ marginTop: 30 }}>
              <EmiCalculator price={product.price} currency={product.currency} />
            </div>
          </div>
        </div>

        {recentItems.length > 0 && (
          <section style={{ marginTop: 70 }}>
            <div className="section-head">
              <div>
                <span className="eyebrow">Keep Browsing</span>
                <h2 style={{ fontSize: "1.8rem" }}>Recently Viewed</h2>
              </div>
            </div>
            <div className="grid">
              {recentItems.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>

      {rideModalOpen && (
        <TestRideModal product={product} onClose={() => setRideModalOpen(false)} />
      )}
    </div>
  );
}

function StockBadge({ stock }) {
  const label =
    stock === "in-stock" ? "In Stock" : stock === "low-stock" ? "Low Stock" : "Out of Stock";
  return <span className={`badge ${stock}`}>{label}</span>;
}
