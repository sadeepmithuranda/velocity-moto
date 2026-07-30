import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { apiFetch } from "../api/config.js";
import { useAuth } from "../api/AuthContext.jsx";
import Loader from "../components/Loader.jsx";

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "products", label: "Products" },
  { id: "categories", label: "Categories" },
];

const EMPTY_FORM = {
  name: "",
  category: "",
  price: "",
  tagline: "",
  stock: "in-stock",
};

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState("overview");
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => {
    if (!user) return;
    loadAll();
  }, [user]);

  async function loadAll() {
    setLoading(true);
    const [prodRes, catRes] = await Promise.all([
      apiFetch("/api/products"),
      apiFetch("/api/categories"),
    ]);
    setProducts(await prodRes.json());
    setCategories(await catRes.json());
    setLoading(false);
  }

  if (!user) return <Navigate to="/login" replace />;

  function openCreate() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  }

  function openEdit(product) {
    setEditingId(product.id);
    setForm({
      name: product.name,
      category: product.category,
      price: product.price,
      tagline: product.tagline,
      stock: product.stock,
    });
    setModalOpen(true);
  }

  async function handleDelete(id) {
    if (!confirm("Remove this product from the mock catalog?")) return;
    await apiFetch(`/api/products/${id}`, { method: "DELETE" });
    loadAll();
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const categoryObj = categories.find((c) => c.id === form.category);
    const payload = {
      ...form,
      price: Number(form.price),
      categoryName: categoryObj?.name || "Uncategorized",
    };

    if (editingId) {
      await apiFetch(`/api/products/${editingId}`, {
        method: "PUT",
        body: JSON.stringify(payload),
      });
    } else {
      await apiFetch("/api/products", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    }
    setModalOpen(false);
    loadAll();
  }

  async function handleLogout() {
    await logout();
    navigate("/");
  }

  return (
    <div className="page-shell">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Signed in as {user.email}</span>
            <h2>Admin Dashboard</h2>
          </div>
          <button className="btn btn-ghost" onClick={handleLogout}>
            Sign Out
          </button>
        </div>

        <div className="admin-shell">
          <aside className="admin-side">
            <span className="eyebrow">Manage</span>
            <nav>
              {TABS.map((t) => (
                <button
                  key={t.id}
                  className={tab === t.id ? "active" : ""}
                  onClick={() => setTab(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </nav>
          </aside>

          <div className="admin-main">
            {loading ? (
              <Loader label="Loading dashboard" />
            ) : tab === "overview" ? (
              <Overview products={products} categories={categories} />
            ) : tab === "categories" ? (
              <CategoriesTab categories={categories} />
            ) : (
              <ProductsTab
                products={products}
                onCreate={openCreate}
                onEdit={openEdit}
                onDelete={handleDelete}
              />
            )}
          </div>
        </div>
      </div>

      {modalOpen && (
        <ProductModal
          form={form}
          setForm={setForm}
          categories={categories}
          editingId={editingId}
          onClose={() => setModalOpen(false)}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
}

function Overview({ products, categories }) {
  const inStock = products.filter((p) => p.stock === "in-stock").length;
  const lowStock = products.filter((p) => p.stock === "low-stock").length;

  return (
    <div>
      <div className="stat-cards">
        <div className="stat-card">
          <span>Total Products</span>
          <b>{products.length}</b>
        </div>
        <div className="stat-card">
          <span>Categories</span>
          <b>{categories.length}</b>
        </div>
        <div className="stat-card">
          <span>In Stock</span>
          <b>{inStock}</b>
        </div>
        <div className="stat-card">
          <span>Low Stock</span>
          <b>{lowStock}</b>
        </div>
      </div>
      <p>
        This overview is generated from the same mock product data shown on
        the public site — edit or add products in the Products tab and the
        counts here update immediately.
      </p>
    </div>
  );
}

function CategoriesTab({ categories }) {
  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Tagline</th>
            <th>ID</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((cat) => (
            <tr key={cat.id}>
              <td>
                <img src={cat.image} alt="" className="row-thumb" />
              </td>
              <td>{cat.name}</td>
              <td>{cat.tagline}</td>
              <td style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--ash)" }}>
                {cat.id}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ProductsTab({ products, onCreate, onEdit, onDelete }) {
  return (
    <div>
      <div className="admin-toolbar">
        <span className="eyebrow">{products.length} Products</span>
        <button className="btn btn-primary" onClick={onCreate}>
          + Add Product
        </button>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>
                  <img src={p.image} alt="" className="row-thumb" />
                </td>
                <td>{p.name}</td>
                <td>{p.categoryName}</td>
                <td style={{ fontFamily: "var(--font-mono)" }}>
                  {p.currency} {p.price.toLocaleString("en-LK")}
                </td>
                <td>
                  <span className={`badge ${p.stock}`}>{p.stock.replace("-", " ")}</span>
                </td>
                <td>
                  <button className="icon-btn" onClick={() => onEdit(p)}>
                    Edit
                  </button>
                  <button className="icon-btn danger" onClick={() => onDelete(p.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ProductModal({ form, setForm, categories, editingId, onClose, onSubmit }) {
  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h3>{editingId ? "Edit Product" : "Add Product"}</h3>
          <button onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>
        <form onSubmit={onSubmit}>
          <div className="form-field">
            <label htmlFor="pname">Name</label>
            <input
              id="pname"
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="pcategory">Category</label>
            <select
              id="pcategory"
              value={form.category}
              onChange={(e) => update("category", e.target.value)}
              required
            >
              <option value="" disabled>
                Select a category
              </option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div className="form-field">
            <label htmlFor="pprice">Price (LKR)</label>
            <input
              id="pprice"
              type="number"
              min="0"
              value={form.price}
              onChange={(e) => update("price", e.target.value)}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="ptagline">Tagline</label>
            <textarea
              id="ptagline"
              rows={3}
              value={form.tagline}
              onChange={(e) => update("tagline", e.target.value)}
            />
          </div>
          <div className="form-field">
            <label htmlFor="pstock">Stock Status</label>
            <select
              id="pstock"
              value={form.stock}
              onChange={(e) => update("stock", e.target.value)}
            >
              <option value="in-stock">In Stock</option>
              <option value="low-stock">Low Stock</option>
              <option value="out-stock">Out of Stock</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary btn-block">
            {editingId ? "Save Changes" : "Create Product"}
          </button>
        </form>
      </div>
    </div>
  );
}
