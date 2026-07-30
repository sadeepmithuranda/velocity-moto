import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="page-shell">
      <div className="container empty-state">
        <span className="eyebrow">404</span>
        <h3>This road doesn't go anywhere</h3>
        <p style={{ marginBottom: 20 }}>
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/" className="btn btn-primary">
          Back To Home
        </Link>
      </div>
    </div>
  );
}
