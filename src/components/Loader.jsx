export default function Loader({ label = "Loading" }) {
  return (
    <div className="loader-wrap" role="status" aria-live="polite">
      <div style={{ width: 220 }}>
        <div className="speed-stripes">
          {Array.from({ length: 9 }).map((_, i) => (
            <span key={i} />
          ))}
        </div>
        <p style={{ textAlign: "center", marginTop: 14, fontFamily: "var(--font-mono)", fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase" }}>
          {label}
        </p>
      </div>
    </div>
  );
}
