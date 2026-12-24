import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import { getWhatsAppUrl } from "../lib/api";

const slides = [
  {
    eyebrow: "TRAVEL, TOURISM & RECRUITMENT SOLUTIONS",
    title: (
      <>
        Your journey.
        <br />
        <em>Our assistance.</em>
      </>
    ),
    description:
      "Visa processing, manpower, Umrah, tourism and air ticketing information from Hafsa International Travels Link.",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=2200&q=88",
    position: "center 48%",
    alt: "Passenger aircraft ready for an international journey",
    action: "Explore Our Services",
    message:
      "Hello, I would like more information about your travel and recruitment services.",
  },
  {
    eyebrow: "OVERSEAS MANPOWER",
    title: (
      <>
        Building careers.
        <br />
        <em>Creating opportunities.</em>
      </>
    ),
    description:
      "Enquire about overseas manpower services and get information about the recruitment process and required documentation.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Dubai_constr_workers.jpg/1920px-Dubai_constr_workers.jpg",
    position: "center 48%",
    alt: "Construction workers in Dubai",
    action: "Manpower Enquiry",
    message:
      "Hello, I would like to know more about your overseas manpower services.",
  },
  {
    eyebrow: "UMRAH & HAJJ",
    title: (
      <>
        A sacred journey.
        <br />
        <em>Handled with care.</em>
      </>
    ),
    description:
      "Speak with our team about Umrah and Hajj travel arrangements, package information and the next steps.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/The_Ka%27ba%2C_Great_Mosque_of_Mecca%2C_Saudi_Arabia_%284%29.jpg/1920px-The_Ka%27ba%2C_Great_Mosque_of_Mecca%2C_Saudi_Arabia_%284%29.jpg",
    position: "center 50%",
    alt: "The Kaaba at Masjid al-Haram in Makkah",
    action: "Umrah Enquiry",
    message:
      "Assalamu Alaikum. I would like information about your Umrah and Hajj services.",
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
        style={{
          backgroundImage: `url('${slide.image}')`,
          backgroundPosition: slide.position,
        }}
        key={slide.image}
        role="img"
        aria-label={slide.alt}
      />
      <div className="hero-shade" />
      <div className="hero-content" key={active}>
        <span className="eyebrow hero-eyebrow"><i /> {slide.eyebrow}</span>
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
              document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Discover our services <span>↓</span>
          </button>
        </div>
      </div>
      <div className="hero-bottom">
        <div className="hero-progress" aria-label={`Slide ${active + 1} of ${slides.length}`}>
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
          <span>0{active + 1} <i>/</i> 0{slides.length}</span>
          <button onClick={previous} aria-label="Previous slide"><ArrowLeft size={18} /></button>
          <button onClick={next} aria-label="Next slide"><ArrowRight size={18} /></button>
        </div>
      </div>
      <div className="hero-side-note">TRAVEL · TOURISM · UMRAH · MANPOWER</div>
    </section>
  );
}
