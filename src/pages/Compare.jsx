import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiFetch } from "../api/config.js";
import { useCompare } from "../state/CompareContext.jsx";
import Loader from "../components/Loader.jsx";

export default function Compare() {
  const { ids, remove, clear } = useCompare();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (ids.length === 0) {
      setItems([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    Promise.all(ids.map((id) => apiFetch(`/api/products/${id}`).then((r) => r.json()))).then(
      (results) => {
        setItems(results);
        setLoading(false);
      }
    );
  }, [ids]);

  if (loading) return <Loader label="Loading comparison" />;

  if (items.length === 0) {
    return (
      <div className="page-shell">
        <div className="container empty-state">
          <span className="eyebrow">Compare</span>
          <h3>Nothing selected yet</h3>
          <p style={{ marginBottom: 20 }}>
            Add up to 3 models to compare from the products page, then come back here.
          </p>
          <Link to="/products" className="btn btn-primary">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  const specKeys = Array.from(
    new Set(items.flatMap((item) => Object.keys(item.specs || {})))
  );

  return (
    <div className="page-shell">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Side By Side</span>
            <h2>Compare Models</h2>
          </div>
          <button className="btn btn-ghost" onClick={clear}>
            Clear All
          </button>
        </div>

        <div className="table-wrap">
          <table className="data-table compare-table">
            <thead>
              <tr>
                <th></th>
                {items.map((item) => (
                  <th key={item.id}>
                    <div className="compare-col-head">
                      <img src={item.image} alt={item.name} />
                      <strong>{item.name}</strong>
                      <span className="price">
                        {item.currency} {item.price.toLocaleString("en-LK")}
                      </span>
                      <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                        <Link to={`/products/${item.id}`} className="card-link">
                          View →
                        </Link>
                        <button className="icon-btn danger" onClick={() => remove(item.id)}>
                          Remove
                        </button>
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Category</td>
                {items.map((item) => (
                  <td key={item.id}>{item.categoryName}</td>
                ))}
              </tr>
              <tr>
                <td>Stock Status</td>
                {items.map((item) => (
                  <td key={item.id}>
                    <span className={`badge ${item.stock}`}>{item.stock.replace("-", " ")}</span>
                  </td>
                ))}
              </tr>
              {specKeys.map((key) => (
                <tr key={key}>
                  <td>{key}</td>
                  {items.map((item) => (
                    <td key={item.id}>{item.specs?.[key] ?? "—"}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
