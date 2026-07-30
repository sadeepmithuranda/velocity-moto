import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiFetch } from "../api/config.js";
import ProductCard from "../components/ProductCard.jsx";
import SpeedStripes from "../components/SpeedStripes.jsx";
import Loader from "../components/Loader.jsx";
import HeroSlider from "../components/HeroSlider.jsx";
import Reveal from "../components/Reveal.jsx";
import NewsletterSignup from "../components/NewsletterSignup.jsx";

export default function Landing() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [slides, setSlides] = useState([]);
  const [news, setNews] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      const [catRes, prodRes, newsRes, galRes] = await Promise.all([
        apiFetch("/api/categories"),
        apiFetch("/api/products"),
        apiFetch("/api/news"),
        apiFetch("/api/gallery"),
      ]);
      if (!active) return;
      const allProducts = await prodRes.json();
      setCategories(await catRes.json());
      setProducts(allProducts.slice(0, 3));
      setSlides(allProducts.slice(0, 4));
      setNews(await newsRes.json());
      setGallery(await galRes.json());
      setLoading(false);
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  if (loading) return <Loader label="Fetching lineup" />;

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Ride And Live Today</span>
            <h1>We Ride Together</h1>
            <p>
              Street bikes, sport machines, scooters and adventure models —
              browse the full lineup and find the ride that matches how you
              actually move.
            </p>
            <div className="hero-actions">
              <Link to="/products" className="btn btn-primary">
                View All Products
              </Link>
              <Link to="/products?category=cat-sport" className="btn btn-ghost">
                Sport Series
              </Link>
            </div>
          </div>
          <div className="hero-visual">
            <HeroSlider slides={slides} />
          </div>
        </div>
      </section>

      <SpeedStripes />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Find Your Ride</span>
              <h2>Shop By Category</h2>
            </div>
          </div>
          <div className="grid">
            {categories.map((cat, i) => (
              <Reveal key={cat.id} delay={i * 80}>
                <Link
                  to={`/products?category=${cat.id}`}
                  className="category-tile"
                >
                  <img src={cat.image} alt={cat.name} />
                  <div className="tile-label">
                    <h3>{cat.name}</h3>
                    <p>{cat.tagline}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--charcoal)" }}>
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Just Arrived</span>
              <h2>Featured Models</h2>
            </div>
            <Link to="/products" className="btn btn-ghost">
              View More Products
            </Link>
          </div>
          <div className="grid">
            {products.map((p, i) => (
              <Reveal key={p.id} delay={i * 80}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <Reveal className="container split" as="div">
          <div>
            <span className="eyebrow">Why It Matters</span>
            <h2>Built To Ride, Not Just Own</h2>
          </div>
          <div>
            <p>
              A ride should fit how you actually get through your day — the
              commute, the weekend detour, the errand run. We built this
              lineup around real riding patterns rather than spec sheets
              alone, so every category here solves a different kind of trip.
            </p>
            <div className="stat-row">
              <div className="stat">
                <b>6</b>
                <span>Models In Lineup</span>
              </div>
              <div className="stat">
                <b>4</b>
                <span>Categories</span>
              </div>
              <div className="stat">
                <b>24/7</b>
                <span>Online Browsing</span>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <SpeedStripes />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Taking Rides To A Newer Level</span>
              <h2>Latest News</h2>
            </div>
          </div>
          <div className="grid">
            {news.map((item, i) => (
              <Reveal key={item.id} delay={i * 80}>
                <article className="card news-card">
                  <div className="card-media">
                    <img src={item.image} alt="" />
                  </div>
                  <div className="card-body">
                    <span className="news-meta">
                      {new Date(item.date).toLocaleDateString("en-GB", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                    <h3 style={{ fontSize: "1.15rem" }}>{item.title}</h3>
                    <p>{item.excerpt}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Community</span>
              <h2>Our Gallery</h2>
            </div>
          </div>
          <div className="gallery-grid">
            {gallery.map((src, i) => (
              <img key={i} src={src} alt="" />
            ))}
          </div>
        </div>
      </section>

      <NewsletterSignup />
    </>
  );
}
