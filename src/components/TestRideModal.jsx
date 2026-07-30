import { useState } from "react";
import { apiFetch } from "../api/config.js";
import { useToast } from "../state/ToastContext.jsx";

export default function TestRideModal({ product, onClose }) {
  const { showToast } = useToast();
  const [form, setForm] = useState({ name: "", phone: "", preferredDate: "", branch: "" });
  const [submitting, setSubmitting] = useState(false);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await apiFetch("/api/test-rides", {
        method: "POST",
        body: JSON.stringify({ productId: product.id, productName: product.name, ...form }),
      });
      showToast(`Test ride requested for the ${product.name} — we'll call you to confirm.`, "success");
      onClose();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h3>Book A Test Ride</h3>
          <button onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>
        <p style={{ marginBottom: 18 }}>
          For the <strong style={{ color: "var(--offwhite)" }}>{product.name}</strong>. Leave your
          details and a member of the team will confirm a time.
        </p>
        <form onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="tr-name">Full Name</label>
            <input
              id="tr-name"
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="tr-phone">Phone Number</label>
            <input
              id="tr-phone"
              type="tel"
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="tr-date">Preferred Date</label>
            <input
              id="tr-date"
              type="date"
              value={form.preferredDate}
              onChange={(e) => update("preferredDate", e.target.value)}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="tr-branch">Preferred Branch (optional)</label>
            <input
              id="tr-branch"
              placeholder="e.g. Negombo showroom"
              value={form.branch}
              onChange={(e) => update("branch", e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
            {submitting ? "Booking…" : "Request Test Ride"}
          </button>
        </form>
      </div>
    </div>
  );
}
