import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand" style={{ marginBottom: 14 }}>
              <span className="brand-mark" aria-hidden="true" />
              Velocity Moto
            </div>
            <p>
              A demo dealership front end built to showcase bikes, scooters
              and adventure models with a fast, mock-data-driven UI.
            </p>
          </div>

          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/products">All Products</Link></li>
              <li><Link to="/admin">Admin Dashboard</Link></li>
              <li><Link to="/login">Sign In</Link></li>
            </ul>
          </div>

          <div>
            <h4>Categories</h4>
            <ul>
              <li><Link to="/products?category=cat-street">Street Bikes</Link></li>
              <li><Link to="/products?category=cat-sport">Sport Series</Link></li>
              <li><Link to="/products?category=cat-scooter">Scooters</Link></li>
              <li><Link to="/products?category=cat-adventure">Adventure</Link></li>
            </ul>
          </div>

          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href="tel:+94117609609">0117 609 609</a></li>
              <li>
                <a href="https://wa.me/94771234567" target="_blank" rel="noopener noreferrer">
                  WhatsApp: 077 123 4567
                </a>
              </li>
              <li><a href="mailto:sales@velocitymoto.lk">sales@velocitymoto.lk</a></li>
            </ul>
            <h4 style={{ marginTop: 22 }}>Opening Hours</h4>
            <p>Monday – Friday: 8:00 AM – 5:00 PM</p>
            <p>Saturday: 9:00 AM – 1:00 PM</p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>Velocity Moto — demo project, all data is mocked locally.</span>
          <span>© {new Date().getFullYear()} Velocity Moto</span>
        </div>
      </div>
    </footer>
  );
}
