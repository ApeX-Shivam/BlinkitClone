import React from 'react';
import SlickSlider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const slides = [
  {
    title: 'Blinkit Fresh Delivered Fast',
    subtitle: 'Get groceries, snacks, and daily essentials in minutes with unbeatable convenience.',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80',
  },
  {
    title: 'Everyday essentials, zero hassle',
    subtitle: 'Choose from fresh fruits, dairy, bakery, and pantry staples for quick delivery.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1600&q=80',
  },
  {
    title: 'Shop smart with Blinkit offers',
    subtitle: 'Save on grocery favourites and discover curated deals for your household.',
    image: 'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&w=1600&q=80',
  },
];

const cards = [
  {
    title: 'Lightning delivery',
    text: 'Orders reach your door in under 30 minutes from nearby stores.',
  },
  {
    title: 'Trusted freshness',
    text: 'Fresh produce and staples selected by our quality team.',
  },
  {
    title: 'Easy reorders',
    text: 'Repeat your favourite groceries in a single tap.',
  },
];

export default function Hero() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2800,
    arrows: true,
    pauseOnHover: true,
  };
  const Slider = SlickSlider?.default || SlickSlider;

  return (
    <section className="hero-section">
      <div className="hero-slider">
        <Slider {...settings}>
          {slides.map((slide) => (
            <div key={slide.title}>
              <div
                className="hero-slide"
                style={{ backgroundImage: `linear-gradient(rgba(18, 79, 48, 0.42), rgba(12, 50, 34, 0.62)), url(${slide.image})` }}
              >
                <div className="hero-content">
                  <span className="eyebrow">Daily groceries</span>
                  <h1>{slide.title}</h1>
                  <p>{slide.subtitle}</p>
                  <div className="hero-actions">
                    <button type="button" className="primary-button">
                      Shop groceries
                    </button>
                    <button type="button" className="ghost-button">
                      View categories
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      <div className="benefit-grid">
        {cards.map((card) => (
          <div key={card.title} className="benefit-card">
            <h2>{card.title}</h2>
            <p>{card.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
