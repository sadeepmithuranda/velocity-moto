import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiFetch } from "../api/config.js";
import { useCompare } from "../state/CompareContext.jsx";

export default function CompareBar() {
  const { ids, remove, clear, max } = useCompare();
  const [items, setItems] = useState([]);

  useEffect(() => {
    document.body.classList.toggle("has-compare-bar", ids.length > 0);
    return () => document.body.classList.remove("has-compare-bar");
  }, [ids.length]);

  useEffect(() => {
    if (ids.length === 0) {
      setItems([]);
      return;
    }
    let active = true;
    Promise.all(ids.map((id) => apiFetch(`/api/products/${id}`).then((r) => r.json()))).then(
      (results) => {
        if (active) setItems(results);
      }
    );
    return () => {
      active = false;
    };
  }, [ids]);

  if (ids.length === 0) return null;

  return (
    <div className="compare-bar">
      <div className="container compare-bar-inner">
        <div className="compare-bar-items">
          <span className="eyebrow" style={{ marginRight: 4 }}>
            Compare ({ids.length}/{max})
          </span>
          {items.map((item) => (
            <span key={item.id} className="compare-chip">
              <img src={item.image} alt="" />
              {item.name}
              <button aria-label={`Remove ${item.name} from compare`} onClick={() => remove(item.id)}>
                ✕
              </button>
            </span>
          ))}
        </div>
        <div className="compare-bar-actions">
          <button className="btn btn-ghost btn-sm" onClick={clear}>
            Clear
          </button>
          <Link
            to="/compare"
            className={`btn btn-primary btn-sm ${ids.length < 2 ? "disabled" : ""}`}
            onClick={(e) => ids.length < 2 && e.preventDefault()}
            aria-disabled={ids.length < 2}
          >
            Compare Now
          </Link>
        </div>
      </div>
    </div>
  );
}
