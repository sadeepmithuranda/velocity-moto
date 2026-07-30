import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const AUTO_ADVANCE_MS = 5000;

export default function HeroSlider({ slides }) {
  const [index, setIndex] = useState(0);
  const timerRef = useRef(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    if (!slides.length) return;
    timerRef.current = setInterval(() => {
      if (!pausedRef.current) {
        setIndex((i) => (i + 1) % slides.length);
      }
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(timerRef.current);
  }, [slides.length]);

  if (!slides.length) return null;

  const active = slides[index];

  function goTo(i) {
    setIndex((i + slides.length) % slides.length);
  }

  return (
    <div
      className="hero-slider"
      onMouseEnter={() => (pausedRef.current = true)}
      onMouseLeave={() => (pausedRef.current = false)}
    >
      <div className="hero-slider-frame">
        {slides.map((slide, i) => (
          <div
            key={slide.id}
            className={`hero-slide ${i === index ? "active" : ""}`}
            aria-hidden={i !== index}
          >
            <img src={slide.image} alt={slide.name} />
            <div className="hero-slide-info">
              <span className="card-tag">{slide.categoryName}</span>
              <h3>{slide.name}</h3>
              <div className="hero-slide-foot">
                <span className="price">
                  {slide.currency} {slide.price.toLocaleString("en-LK")}
                </span>
                <Link to={`/products/${slide.id}`} className="btn btn-primary btn-sm">
                  View Specs
                </Link>
              </div>
            </div>
          </div>
        ))}

        <button
          className="hero-slider-arrow prev"
          onClick={() => goTo(index - 1)}
          aria-label="Previous model"
        >
          ‹
        </button>
        <button
          className="hero-slider-arrow next"
          onClick={() => goTo(index + 1)}
          aria-label="Next model"
        >
          ›
        </button>
      </div>

      <div className="hero-slider-dots" role="tablist" aria-label="Slideshow navigation">
        {slides.map((slide, i) => (
          <button
            key={slide.id}
            role="tab"
            aria-selected={i === index}
            aria-label={`Show ${slide.name}`}
            className={i === index ? "active" : ""}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </div>
  );
}
