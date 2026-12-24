import {
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  Globe2,
  Headset,
  Plane,
  ShieldCheck,
  Ticket,
  MoonStar,
  FileCheck2,
  MapPinned,
} from "lucide-react";
import HeroSlider from "../components/HeroSlider";
import { getWhatsAppUrl } from "../lib/api";

const services = [
  {
    number: "01",
    icon: FileCheck2,
    title: "Visa Processing",
    copy: "Guidance with visa requirements, documentation and application preparation for your travel plans.",
    message:
      "Hello, I need help with visa processing. Please share the details.",
  },
  {
    number: "02",
    icon: BriefcaseBusiness,
    title: "Overseas Manpower",
    copy: "Recruitment support and overseas employment guidance with attention to documentation and process.",
    message: "Hello, I am interested in your overseas manpower services.",
  },
  {
    number: "03",
    icon: MoonStar,
    title: "Umrah Packages",
    copy: "Plan your pilgrimage with package guidance and travel arrangements from an experienced support team.",
    message: "Hello, please send me information about your Umrah packages.",
  },
  {
    number: "04",
    icon: Globe2,
    title: "Tourism & Holidays",
    copy: "Explore international destinations with travel planning support built around your preferences.",
    message:
      "Hello, I would like to plan a holiday. Can you share your tourism packages?",
  },
  {
    number: "05",
    icon: Plane,
    title: "Air Ticketing",
    copy: "Get assistance with flight options and ticketing for domestic and international journeys.",
    message: "Hello, I need assistance with air ticket booking.",
  },
  {
    number: "06",
    icon: Headset,
    title: "Free Consultancy",
    copy: "Talk to our team about your travel, visa or manpower enquiry before taking the next step.",
    message: "Hello, I would like to get a free consultation.",
  },
];

const destinations = [
  {
    name: "Asia",
    note: "Explore the region",
    image:
      "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Middle East",
    note: "Travel & opportunities",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Europe",
    note: "Discover new places",
    image:
      "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Australia",
    note: "Plan your next trip",
    image:
      "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "USA",
    note: "Make the journey",
    image:
      "https://images.unsplash.com/photo-1490718720478-364a07a997cd?auto=format&fit=crop&w=900&q=85",
  },
];

export default function Home() {
  return (
    <main>
      <HeroSlider />

      <section className="trust-strip" aria-label="Agency highlights">
        <div>
          <span className="trust-icon">
            <BadgeCheck size={18} />
          </span>
          <span>
            <strong>Personal guidance</strong>
            <small>Support for every enquiry</small>
          </span>
        </div>
        <div>
          <span className="trust-icon">
            <Globe2 size={18} />
          </span>
          <span>
            <strong>Multiple destinations</strong>
            <small>Travel across five regions</small>
          </span>
        </div>
        <div>
          <span className="trust-icon">
            <Headset size={18} />
          </span>
          <span>
            <strong>Direct support</strong>
            <small>Talk to our team on WhatsApp</small>
          </span>
        </div>
      </section>

      <section className="section about-section" id="about">
        <div className="about-visual">
          <img
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=85"
            alt="Travel planning with a world map and passport"
          />
          <div className="about-stamp">
            <strong>HTL</strong>
            <span>
              YOUR TRAVEL
              <br />
              PARTNER
            </span>
          </div>
          <div className="about-caption">
            <span className="caption-dot" /> YOUR JOURNEY, OUR COMMITMENT
          </div>
        </div>
        <div className="about-copy">
          <span className="eyebrow">
            <i /> ABOUT HAFSA TRAVELS
          </span>
          <h2>
            Make every journey
            <br />
            <em>feel well planned.</em>
          </h2>
          <p className="section-lead">
            Hafsa International Travels Link supports individuals and families
            with travel-related services, from visa processing and air tickets
            to Umrah and overseas manpower enquiries.
          </p>
          <p>
            Our focus is to make the process easier to understand. Speak with
            our team, explain what you need, and get guidance on the next steps
            and required information.
          </p>
          <a
            className="text-link"
            href={getWhatsAppUrl(
              "Hello, I would like to know more about Hafsa International Travels Link.",
            )}
            target="_blank"
            rel="noreferrer"
          >
            Talk to our team <ArrowUpRight size={17} />
          </a>
          <div className="about-stats">
            <div>
              <strong>06</strong>
              <span>Core service areas</span>
            </div>
            <div>
              <strong>05</strong>
              <span>Destination regions</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section services-section" id="services">
        <div className="section-heading">
          <div>
            <span className="eyebrow">
              <i /> WHAT WE DO
            </span>
            <h2>
              Services for your
              <br />
              <em>next step.</em>
            </h2>
          </div>
          <p>
            Whether you are preparing for a trip, pilgrimage or overseas work
            opportunity, start with a conversation about what you need.
          </p>
        </div>
        <div className="service-grid">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article className="service-card" key={service.number}>
                <div className="service-card-top">
                  <span className="service-icon">
                    <Icon size={21} />
                  </span>
                  <span className="service-number">{service.number}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
                <a
                  href={getWhatsAppUrl(service.message)}
                  target="_blank"
                  rel="noreferrer"
                  className="service-link"
                >
                  Learn more <ArrowUpRight size={16} />
                </a>
              </article>
            );
          })}
        </div>
      </section>

      <section className="destination-section" id="destinations">
        <div className="destination-inner">
          <div className="section-heading destination-heading">
            <div>
              <span className="eyebrow">
                <i /> WHERE TO NEXT?
              </span>
              <h2>
                Opportunities across
                <br />
                <em>the world.</em>
              </h2>
            </div>
            <p>
              Tell us where you want to go. Our team can help you understand the
              available travel support and next steps.
            </p>
          </div>
          <div className="destination-grid">
            {destinations.map((destination, index) => (
              <a
                className="destination-card"
                href={getWhatsAppUrl(
                  `Hello, I am interested in travelling to ${destination.name}. Please share the available services.`,
                )}
                target="_blank"
                rel="noreferrer"
                key={destination.name}
              >
                <img
                  src={destination.image}
                  alt={`${destination.name} destination`}
                  loading="lazy"
                />
                <span className="destination-shade" />
                <span className="destination-index">0{index + 1}</span>
                <span className="destination-title">
                  <strong>{destination.name}</strong>
                  <small>{destination.note}</small>
                </span>
                <span className="destination-arrow">
                  <ArrowUpRight size={18} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section why-section">
        <div className="why-intro">
          <span className="eyebrow">
            <i /> WHY CHOOSE US
          </span>
          <h2>
            A clear process.
            <br />
            <em>A supported journey.</em>
          </h2>
          <p>
            Good travel planning begins with accurate information. We help you
            understand the service, the documents involved and the next step
            before you proceed.
          </p>
        </div>
        <div className="why-list">
          <div>
            <span className="why-icon">
              <ShieldCheck size={20} />
            </span>
            <div>
              <h3>Guidance you can discuss</h3>
              <p>
                Speak directly with the team about your requirements and
                questions.
              </p>
            </div>
          </div>
          <div>
            <span className="why-icon">
              <FileCheck2 size={20} />
            </span>
            <div>
              <h3>Documentation support</h3>
              <p>
                Understand the documents and information needed for your
                enquiry.
              </p>
            </div>
          </div>
          <div>
            <span className="why-icon">
              <Ticket size={20} />
            </span>
            <div>
              <h3>Multiple services in one place</h3>
              <p>
                Ask about visa, Umrah, tourism, air ticketing and manpower
                services.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-banner" id="contact">
        <div className="contact-banner-glow" />
        <div className="contact-banner-content">
          <span className="eyebrow">
            <i /> LET'S GET STARTED
          </span>
          <h2>
            Where would you like
            <br />
            <em>your journey to lead?</em>
          </h2>
          <p>
            Contact our team for service details and a free initial
            consultation.
          </p>
          <a
            className="button button-light"
            href={getWhatsAppUrl(
              "Hello Hafsa Travels, I would like a free consultation.",
            )}
            target="_blank"
            rel="noreferrer"
          >
            Contact us on WhatsApp <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="contact-banner-orbit" aria-hidden="true">
          <MapPinned size={72} strokeWidth={1} />
        </div>
      </section>
    </main>
  );
}
