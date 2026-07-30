import { Link } from "react-router-dom";
import { useWishlist } from "../state/WishlistContext.jsx";
import { useCompare } from "../state/CompareContext.jsx";
import { useToast } from "../state/ToastContext.jsx";

function formatPrice(price, currency) {
  return `${currency} ${price.toLocaleString("en-LK")}`;
}

export default function ProductCard({ product }) {
  const { has: isSaved, toggle: toggleWishlist } = useWishlist();
  const { has: isComparing, toggle: toggleCompare, ids: compareIds, max } = useCompare();
  const { showToast } = useToast();

  const saved = isSaved(product.id);
  const comparing = isComparing(product.id);
  const compareDisabled = !comparing && compareIds.length >= max;

  function handleWishlist() {
    toggleWishlist(product.id);
    showToast(
      saved ? `Removed ${product.name} from wishlist` : `Saved ${product.name} to wishlist`,
      "success"
    );
  }

  function handleCompare() {
    if (compareDisabled) {
      showToast(`You can compare up to ${max} models at once`, "info");
      return;
    }
    toggleCompare(product.id);
  }

  return (
    <article className="card">
      <div className="card-media">
        <img src={product.image} alt={product.name} loading="lazy" />
        <button
          className={`wishlist-btn ${saved ? "active" : ""}`}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          onClick={handleWishlist}
        >
          {saved ? "♥" : "♡"}
        </button>
      </div>
      <div className="card-body">
        <span className="card-tag">{product.categoryName}</span>
        <h3>{product.name}</h3>
        <p>{product.tagline}</p>
        <label className={`compare-check ${compareDisabled ? "disabled" : ""}`}>
          <input
            type="checkbox"
            checked={comparing}
            onChange={handleCompare}
            disabled={compareDisabled}
          />
          Add to compare
        </label>
        <div className="card-foot">
          <span className="price">{formatPrice(product.price, product.currency)}</span>
          <Link to={`/products/${product.id}`} className="card-link">
            View →
          </Link>
        </div>
      </div>
    </article>
  );
}
