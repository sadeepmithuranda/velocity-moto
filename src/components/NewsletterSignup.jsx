import { useState } from "react";
import { apiFetch } from "../api/config.js";
import { useToast } from "../state/ToastContext.jsx";

export default function NewsletterSignup() {
  const { showToast } = useToast();
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await apiFetch("/api/newsletter", {
        method: "POST",
        body: JSON.stringify({ email }),
      });
      if (!res.ok) {
        const data = await res.json();
        showToast(data.message || "Something went wrong", "error");
        return;
      }
      showToast("You're subscribed — watch your inbox for new arrivals.", "success");
      setEmail("");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="newsletter-band">
      <div className="container newsletter-inner">
        <div>
          <span className="eyebrow">Stay In The Loop</span>
          <h2 style={{ fontSize: "2rem" }}>Get New Arrivals First</h2>
        </div>
        <form onSubmit={handleSubmit} className="newsletter-form">
          <input
            type="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-label="Email address"
          />
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? "Joining…" : "Subscribe"}
          </button>
        </form>
      </div>
    </section>
  );
}
