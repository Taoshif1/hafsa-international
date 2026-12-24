import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import { getWhatsAppUrl } from "../lib/api";

const slides = [
  {
    eyebrow: "A JOURNEY OF FAITH",
    title: (
      <>
        Your sacred journey
        <br />
        <em>starts with care.</em>
      </>
    ),
    description:
      "Plan your Umrah with thoughtful guidance, clear arrangements and support at every step.",
    image:
      "https://images.unsplash.com/photo-1565552645632-d725f8bfc19a?auto=format&fit=crop&w=2200&q=88",
    alt: "Holy mosque in Makkah",
    action: "Explore Umrah Packages",
    message: "Hello, I would like details about your Umrah packages.",
  },
  {
    eyebrow: "YOUR NEXT DESTINATION",
    title: (
      <>
        Go further.
        <br />
        <em>Travel with confidence.</em>
      </>
    ),
    description:
      "From visa processing to air tickets, get practical travel support for your next trip.",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=2200&q=88",
    alt: "Passenger airplane flying above the clouds",
    action: "Plan Your Travel",
    message:
      "Hello, I need help planning an international trip. Please share your services.",
  },
  {
    eyebrow: "CAREER WITHOUT BORDERS",
    title: (
      <>
        Opportunity awaits.
        <br />
        <em>Take the next step.</em>
      </>
    ),
    description:
      "Explore overseas manpower services with a team that values proper guidance and documentation.",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=2200&q=88",
    alt: "Professionals collaborating in a meeting",
    action: "Manpower Enquiry",
    message:
      "Hello, I would like to know more about your overseas manpower services.",
  },
];

export default function HeroSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(
      () => setActive((current) => (current + 1) % slides.length),
      6500,
    );
    return () => window.clearInterval(timer);
  }, []);

  const slide = slides[active];
  const previous = () =>
    setActive((current) => (current - 1 + slides.length) % slides.length);
  const next = () => setActive((current) => (current + 1) % slides.length);

  return (
    <section className="hero" id="home" aria-label="Featured services">
      <div
        className="hero-image"
        style={{ backgroundImage: `url('${slide.image}')` }}
        key={slide.image}
        role="img"
        aria-label={slide.alt}
      />
      <div className="hero-shade" />
      <div className="hero-content" key={active}>
        <span className="eyebrow hero-eyebrow">
          <i /> {slide.eyebrow}
        </span>
        <h1>{slide.title}</h1>
        <p>{slide.description}</p>
        <div className="hero-actions">
          <a
            className="button button-primary"
            href={getWhatsAppUrl(slide.message)}
            target="_blank"
            rel="noreferrer"
          >
            {slide.action} <ChevronRight size={18} />
          </a>
          <button
            className="hero-text-link"
            onClick={() =>
              document
                .querySelector("#services")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Discover our services <span>↓</span>
          </button>
        </div>
      </div>
      <div className="hero-bottom">
        <div
          className="hero-progress"
          aria-label={`Slide ${active + 1} of ${slides.length}`}
        >
          {slides.map((item, index) => (
            <button
              key={item.eyebrow}
              className={index === active ? "active" : ""}
              onClick={() => setActive(index)}
              aria-label={`Show slide ${index + 1}`}
            >
              <span />
            </button>
          ))}
        </div>
        <div className="hero-controls">
          <span>
            0{active + 1} <i>/</i> 0{slides.length}
          </span>
          <button onClick={previous} aria-label="Previous slide">
            <ArrowLeft size={18} />
          </button>
          <button onClick={next} aria-label="Next slide">
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
      <div className="hero-side-note">TRAVEL · VISA · UMRAH · MANPOWER</div>
    </section>
  );
}
