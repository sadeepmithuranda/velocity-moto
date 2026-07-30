import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../api/AuthContext.jsx";

export default function Login() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("admin@velocitymoto.lk");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      await login(email, password);
      navigate("/admin");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="page-shell">
      <div className="container">
        <div className="auth-shell">
          <span className="eyebrow">Staff Access</span>
          <h2>Sign In</h2>
          <p style={{ marginTop: 8, marginBottom: 24 }}>
            Manage products and categories from the admin dashboard.
          </p>

          {error && <div className="form-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="form-field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
              {loading ? "Signing In…" : "Sign In"}
            </button>
          </form>

          <p className="form-hint">
            Demo credentials are pre-filled — this form is backed entirely by
            the mock API router.
          </p>
        </div>
      </div>
    </div>
  );
}
