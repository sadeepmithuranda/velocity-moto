import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import TopBar from "./TopBar.jsx";
import { useWishlist } from "../state/WishlistContext.jsx";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/admin", label: "Admin" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { ids } = useWishlist();

  return (
    <>
    <TopBar />
    <header className="site-header">
      <div className="container">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true" />
          Velocity Moto
        </Link>

        <nav className={`nav ${open ? "open" : ""}`}>
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
          <NavLink to="/wishlist" onClick={() => setOpen(false)} className="nav-wishlist-link">
            Wishlist
            {ids.length > 0 && <span className="nav-badge">{ids.length}</span>}
          </NavLink>
        </nav>

        <button
          className="nav-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>
    </header>
    </>
  );
}
