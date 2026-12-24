import {
  ArrowUpRight,
  BriefcaseBusiness,
  Globe2,
  Headset,
  Plane,
  MoonStar,
  FileCheck2,
  MapPinned,
  CalendarDays,
} from "lucide-react";
import HeroSlider from "../components/HeroSlider";
import { SITE_INFO } from "../data/siteData";
import { getWhatsAppUrl } from "../lib/api";

const services = [
  {
    number: "01",
    icon: FileCheck2,
    title: "Visa Processing",
    copy: "Information and assistance with visa requirements, documentation and application preparation.",
    image: "/services/visa-processing.webp",
    alt: "Passport page with international visa and entry stamps",
    message: "Hello, I need information about visa processing. Please contact me.",
  },
  {
    number: "02",
    icon: BriefcaseBusiness,
    title: "Manpower",
    copy: "Enquire about overseas recruitment and manpower services, including the information and documents required.",
    image: "/services/serbia-work.webp",
    alt: "Serbian flag and landmark building representing overseas work destinations",
    message: "Hello, I would like to enquire about your manpower services.",
  },
  {
    number: "03",
    icon: MoonStar,
    title: "Umrah",
    copy: "Ask about Umrah travel arrangements and available package details for your pilgrimage.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/The_Ka%27ba%2C_Great_Mosque_of_Mecca,_Saudi_Arabia_%284%29.jpg/1920px-The_Ka%27ba%2C_Great_Mosque_of_Mecca,_Saudi_Arabia_%284%29.jpg",
    alt: "The Kaaba at Masjid al-Haram in Makkah",
    message: "Hello, please share information about your Umrah services.",
  },
  {
    number: "04",
    icon: Globe2,
    title: "Tourism",
    copy: "Discuss destination options and travel arrangements for your next holiday or trip.",
    image: "/services/tourism.webp",
    alt: "World landmarks and international tourism destinations",
    message: "Hello, I would like information about your tourism services.",
  },
  {
    number: "05",
    icon: Plane,
    title: "Air Ticket",
    copy: "Get in touch for flight information and assistance with air ticket enquiries.",
    image: "/services/air-ticket.webp",
    alt: "Passenger aircraft flying above the clouds",
    message: "Hello, I need information about air ticketing.",
  },
  {
    number: "06",
    icon: Headset,
    title: "Free Consultancy",
    copy: "Contact the team to discuss your travel, visa, Umrah or manpower requirements.",
    image: "/services/free-consultancy.webp",
    alt: "Travel and service consultation in an office",
    message: "Hello, I would like to request a free consultation.",
  },
];

const destinations = [
  {
    name: "Asia",
    note: "Tour, travel and work",
    image: "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Middle East",
    note: "Tour, travel and work",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Europe",
    note: "Tour, travel and work",
    image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Umrah & Hajj",
    note: "A sacred journey",
    image: "https://images.unsplash.com/photo-1565552645632-d725f8bfc19a?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Australia",
    note: "Tour, travel and work",
    image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "USA",
    note: "Tour, travel and work",
    image: "https://images.unsplash.com/photo-1490718720478-364a07a997cd?auto=format&fit=crop&w=900&q=85",
  },
];

export default function Home() {
  const handleConsultationSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const message = [
      "Hello Hafsa International Travels Link, I would like to request a free consultation.",
      "",
      `Name: ${formData.get("firstName")} ${formData.get("lastName")}`,
      `Email: ${formData.get("email")}`,
      `Phone / WhatsApp: ${formData.get("phone")}`,
      `Subject: ${formData.get("subject") || "Not specified"}`,
      `Service: ${formData.get("service")}`,
      `Preferred contact: ${formData.get("contactMethod")}`,
      `Preferred appointment date: ${formData.get("appointmentDate")}`,
      `Preferred time: ${formData.get("appointmentTime")}`,
      `Message: ${formData.get("message")}`,
    ].join("\n");

    window.open(getWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  const getTodayLocalDate = () => {
    const now = new Date();
    const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
    return localDate.toISOString().slice(0, 10);
  };

  return (
    <main>
      <HeroSlider />

      <section className="section wix-intro" aria-labelledby="intro-title">
        <span className="eyebrow"><i /> HAFSA INTERNATIONAL TRAVELS LINK</span>
        <h2 id="intro-title">TRAVEL, TOURISM &amp; RECRUITMENT SOLUTIONS</h2>
        <p>
          At Hafsa International Travels Link, we provide information and
          assistance for visa processing, manpower, Umrah, tourism and air
          ticketing. Contact our team to discuss your requirements and get
          information about the next steps.
        </p>
      </section>

      <section className="contact-info-strip" aria-label="Contact information">
        <div className="contact-info-copy">
          <h2>Reach out via Email or WhatsApp for more information</h2>
          <p>
            <a href={`mailto:${SITE_INFO.email}`}>{SITE_INFO.email}</a>
            <span aria-hidden="true"> / </span>
            <a href={`tel:${SITE_INFO.phoneLink}`}>{SITE_INFO.phoneDisplay}</a>
          </p>
        </div>
        <a
          className="button button-gold"
          href={getWhatsAppUrl("Hello, I would like more information about Hafsa International Travels Link.")}
          target="_blank"
          rel="noreferrer"
        >
          WhatsApp us <ArrowUpRight size={17} />
        </a>
      </section>

      <section className="section services-section" id="services">
        <div className="section-heading">
          <div>
            <span className="eyebrow"><i /> WHAT WE OFFER</span>
            <h2>Our <em>Services</em></h2>
          </div>
          <p>
            Explore our travel, tourism and recruitment-related services.
            Select a service to contact us directly on WhatsApp.
          </p>
        </div>
        <div className="service-grid">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article className="service-card" key={service.number}>
                <div className="service-card-image">
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                  />
                  <span className="service-number">{service.number}</span>
                  <span className="service-icon"><Icon size={21} /></span>
                </div>
                <div className="service-card-body">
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
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="wix-overview-section" aria-label="Company information">
        <div className="wix-overview-heading">
          <span className="eyebrow"><i /> MORE FROM HAFSA</span>
          <h2>Information &amp; <em>Updates</em></h2>
          <p>Stay connected with our team for service information and announcements.</p>
        </div>
        <div className="wix-overview-grid">
          <article className="wix-overview-card">
            <span className="eyebrow"><i /> HAFSA TRAVELS</span>
            <h2>Our <em>Services</em></h2>
            <p>
              Visa Processing, Manpower, Umrah, Tourism, Air Ticket and Free
              Consultancy. Contact us for more information about any service.
            </p>
            <a className="text-link" href="#services">
              View services <ArrowUpRight size={16} />
            </a>
          </article>
          <article className="wix-overview-card" id="projects">
            <span className="eyebrow"><i /> LATEST INFORMATION</span>
            <h2>Latest <em>Updates</em></h2>
            <p>
              Ask our team for current visa guidance, travel information,
              Umrah package details and overseas recruitment announcements.
            </p>
            <a
              className="text-link"
              href={getWhatsAppUrl("Hello, please share your latest service information and updates.")}
              target="_blank"
              rel="noreferrer"
            >
              Get updates <ArrowUpRight size={16} />
            </a>
          </article>
          <article className="wix-overview-card" id="clients">
            <span className="eyebrow"><i /> GET IN TOUCH</span>
            <h2>For <em>Clients</em></h2>
            <p>
              For service details, requirements or a free consultation, contact
              Hafsa International Travels Link by email or WhatsApp.
            </p>
            <a
              className="text-link"
              href={getWhatsAppUrl("Hello, I would like to enquire about your services.")}
              target="_blank"
              rel="noreferrer"
            >
              Contact us <ArrowUpRight size={16} />
            </a>
          </article>
        </div>
      </section>

      <section className="destination-section" id="destinations">
        <div className="destination-inner">
          <div className="section-heading destination-heading">
            <div>
              <span className="eyebrow"><i /> EXPLORE WITH HAFSA</span>
              <h2>Top Destinations for Tour, Travel and Work Opportunities</h2>
            </div>
            <p>
              Explore the regions shown below and contact us for information
              about your destination and travel requirements.
            </p>
          </div>
          <div className="destination-grid">
            {destinations.map((destination, index) => (
              <a
                className="destination-card"
                href={getWhatsAppUrl(
                  `Hello, I am interested in ${destination.name}. Please share the available travel and service information.`,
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
                <span className="destination-arrow"><ArrowUpRight size={18} /></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-section" id="about">
        <div className="about-visual">
          <img
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=85"
            alt="Travel planning with a world map and passport"
            loading="lazy"
          />
          <div className="about-stamp">
            <strong>HTL</strong>
            <span>YOUR TRAVEL<br />PARTNER</span>
          </div>
          <div className="about-caption">
            <span className="caption-dot" /> HAFSA INTERNATIONAL TRAVELS LINK
          </div>
        </div>
        <div className="about-copy">
          <span className="eyebrow"><i /> ABOUT OUR COMPANY</span>
          <h2>About <em>Us</em></h2>
          <p className="section-lead">
            Hafsa International Travels Link is here to assist with travel,
            tourism and overseas manpower enquiries.
          </p>
          <p>
            Our services include visa processing, manpower, Umrah, tourism,
            air ticketing and free consultancy. Our team works with clients to
            understand their requirements and share the relevant service
            information, documentation guidance and next steps.
          </p>
          <a
            className="text-link"
            href={getWhatsAppUrl("Hello, I would like to know more about Hafsa International Travels Link.")}
            target="_blank"
            rel="noreferrer"
          >
            Contact our team <ArrowUpRight size={17} />
          </a>
          <div className="about-stats">
            <div><strong>06</strong><span>Service areas</span></div>
            <div><strong>08</strong><span>Team profiles</span></div>
          </div>
        </div>
      </section>

      <section className="team-section" aria-labelledby="team-title">
        <div className="team-section-inner">
          <div className="team-section-heading">
            <span className="eyebrow"><i /> THE PEOPLE BEHIND HAFSA</span>
            <h2 id="team-title">Meet Our <em>Team</em></h2>
            <p>
              Our leadership, operations team and international associates
              supporting travel, visa and overseas manpower enquiries.
            </p>
          </div>

          <div className="team-featured-list">
            <article className="team-featured-row">
              <div className="team-featured-photo">
                <img src="/team/mohammed-hossain.webp" alt="Mohammed Hossain" loading="lazy" />
              </div>
              <div className="team-featured-info">
                <span className="team-category">LEADERSHIP</span>
                <h3>MOHAMMED HOSSAIN</h3>
                <span className="team-role">PROPRIETOR</span>
              </div>
            </article>

            <article className="team-featured-row is-reversed">
              <div className="team-featured-photo">
                <img src="/team/sanjida-akter.webp" alt="Sanjida Akter" loading="lazy" />
              </div>
              <div className="team-featured-info">
                <span className="team-category">LEADERSHIP</span>
                <h3>Sanjida Akter</h3>
                <span className="team-role">Chief Executive Officer (CEO)</span>
              </div>
            </article>

            <article className="team-featured-row">
              <div className="team-featured-photo">
                <img src="/team/ratul-hasan-rafi.webp" alt="Ratul Hasan Rafi" loading="lazy" />
              </div>
              <div className="team-featured-info">
                <span className="team-category">LEADERSHIP</span>
                <h3>RATUL HASAN RAFI</h3>
                <span className="team-role">GENERAL MANAGER</span>
              </div>
            </article>

            <article className="team-featured-row is-reversed">
              <div className="team-featured-photo">
                <img src="/team/sharmin-akhter.webp" alt="Sharmin Akhter" loading="lazy" />
              </div>
              <div className="team-featured-info">
                <span className="team-category">LEADERSHIP</span>
                <h3>Sharmin Akhter</h3>
                <span className="team-role">Deputy General Manager (DGM)</span>
              </div>
            </article>
          </div>

          <div className="team-subsection-heading">
            <span className="eyebrow"><i /> OPERATIONS TEAM</span>
            <h3>Our Service <em>Specialists</em></h3>
          </div>
          <div className="team-compact-grid">
            <article className="team-compact-card">
              <div className="team-compact-photo">
                <img src="/team/mamun-hossain.webp" alt="Mamun Hossain" loading="lazy" />
              </div>
              <div className="team-compact-info">
                <h4>MAMUN HOSSAIN</h4>
                <span className="team-role">VISA PROCESSING OFFICER</span>
              </div>
            </article>

            <article className="team-compact-card">
              <div className="team-compact-photo team-photo-placeholder" role="img" aria-label="Koushik Ahmed profile photo placeholder">
                <span className="team-initials">KA</span>
              </div>
              <div className="team-compact-info">
                <h4>Koushik Ahmed</h4>
                <span className="team-role">Air Ticketing Officer</span>
              </div>
            </article>
          </div>

          <div className="team-subsection-heading team-associates-heading">
            <span className="eyebrow"><i /> INTERNATIONAL ASSOCIATES</span>
            <h3>Global <em>Support Network</em></h3>
          </div>
          <div className="team-compact-grid">
            <article className="team-compact-card team-associate-card">
              <div className="team-compact-photo">
                <img src="/team/azimul-haque-khan.webp" alt="Azimul Haque Khan" loading="lazy" />
              </div>
              <div className="team-compact-info">
                <h4>Azimul Haque Khan</h4>
                <span className="team-role">Senior International Visa Consultant</span>
                <p>Europe – International Visa Support</p>
                <small>Based in France, Europe</small>
                <small className="team-company">HAFSA INTERNATIONAL TRAVELS LINK</small>
              </div>
            </article>

            <article className="team-compact-card team-associate-card">
              <div className="team-compact-photo team-photo-placeholder" role="img" aria-label="Cyprus associate profile placeholder">
                <span className="team-initials">CY</span>
              </div>
              <div className="team-compact-info">
                <h4>Cyprus Associate</h4>
                <span className="team-role">PROFILE DETAILS PENDING</span>
                <p>Name, designation and contact details will be added once confirmed.</p>
                <small>Cyprus</small>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="contact-banner" id="contact">
        <div className="contact-banner-glow" />
        <div className="contact-banner-content">
          <span className="eyebrow"><i /> CONTACT HAFSA TRAVELS</span>
          <h2>Request a <em>Free Consultation</em></h2>
          <p>
            Reach out via email or WhatsApp for more information about our
            travel, tourism and recruitment services.
          </p>
          <a
            className="button button-gold"
            href={getWhatsAppUrl("Hello Hafsa Travels, I would like to request a free consultation.")}
            target="_blank"
            rel="noreferrer"
          >
            Request a Free Consultation <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="contact-banner-orbit" aria-hidden="true">
          <MapPinned size={72} strokeWidth={1} />
        </div>
      </section>

      <section className="consultation-form-section" id="consultation">
        <div className="consultation-form-inner">
          <div className="consultation-heading">
            <span className="eyebrow"><i /> LET'S TALK ABOUT YOUR PLANS</span>
            <h2>Request a <em>Free Consultation</em></h2>
            <p>
              Tell us what you need. Our team will contact you to discuss the
              next steps and confirm your preferred appointment.
            </p>
          </div>

          <form className="consultation-form" onSubmit={handleConsultationSubmit}>
            <div className="consultation-field-grid">
              <label className="consultation-field">
                <span>First name <b>*</b></span>
                <input type="text" name="firstName" autoComplete="given-name" placeholder="Your first name" required />
              </label>
              <label className="consultation-field">
                <span>Last name <b>*</b></span>
                <input type="text" name="lastName" autoComplete="family-name" placeholder="Your last name" required />
              </label>
              <label className="consultation-field">
                <span>Email address <b>*</b></span>
                <input type="email" name="email" autoComplete="email" placeholder="you@example.com" required />
              </label>
              <label className="consultation-field">
                <span>Phone / WhatsApp <b>*</b></span>
                <input type="tel" name="phone" autoComplete="tel" placeholder="+880 1XXXXXXXXX" required />
              </label>
              <label className="consultation-field">
                <span>Subject</span>
                <input type="text" name="subject" placeholder="What would you like to discuss?" />
              </label>
              <label className="consultation-field consultation-field-full">
                <span>Service required <b>*</b></span>
                <select name="service" defaultValue="" required>
                  <option value="" disabled>Select a service</option>
                  <option>Visa Processing</option>
                  <option>Overseas Manpower</option>
                  <option>Umrah &amp; Hajj</option>
                  <option>Tourism</option>
                  <option>Air Ticket</option>
                  <option>Free Consultancy</option>
                  <option>Other</option>
                </select>
              </label>
              <label className="consultation-field consultation-field-full">
                <span>Your message</span>
                <textarea name="message" rows="4" placeholder="Share a few details about your plans or questions..." />
              </label>
            </div>

            <div className="appointment-request">
              <div className="appointment-request-heading">
                <span className="appointment-icon"><CalendarDays size={19} /></span>
                <div>
                  <h3>Request an appointment</h3>
                  <p>Choose a preferred date and time. Our team will confirm availability.</p>
                </div>
              </div>
              <div className="consultation-field-grid appointment-grid">
                <label className="consultation-field">
                  <span>Preferred date <b>*</b></span>
                  <input type="date" name="appointmentDate" min={getTodayLocalDate()} required />
                </label>
                <label className="consultation-field">
                  <span>Preferred time (Bangladesh time) <b>*</b></span>
                  <select name="appointmentTime" defaultValue="" required>
                    <option value="" disabled>Select a time slot</option>
                    <option>10:00 AM - 10:30 AM</option>
                    <option>10:30 AM - 11:00 AM</option>
                    <option>11:00 AM - 11:30 AM</option>
                    <option>11:30 AM - 12:00 PM</option>
                    <option>12:00 PM - 12:30 PM</option>
                    <option>2:00 PM - 2:30 PM</option>
                    <option>2:30 PM - 3:00 PM</option>
                    <option>3:00 PM - 3:30 PM</option>
                    <option>3:30 PM - 4:00 PM</option>
                  </select>
                </label>
                <label className="consultation-field consultation-field-full">
                  <span>Preferred contact method <b>*</b></span>
                  <select name="contactMethod" defaultValue="Phone call" required>
                    <option>Phone call</option>
                    <option>WhatsApp call</option>
                    <option>Office visit at 49/1, Paltan</option>
                  </select>
                </label>
              </div>
              <p className="appointment-note">
                All dates and time slots are appointment requests. Our team will contact you to confirm availability.
              </p>
            </div>

            <div className="consultation-submit-row">
              <span>By submitting, your details will open in WhatsApp so our team can respond directly.</span>
              <button className="button button-gold consultation-submit" type="submit">
                Send Consultation Request <ArrowUpRight size={17} />
              </button>
            </div>
          </form>
        </div>
      </section>

      <section className="location-section" id="location">
        <div className="location-section-inner">
          <div className="location-copy">
            <span className="eyebrow"><i /> VISIT OUR AREA</span>
            <h2>Find Us in <em>Dhaka</em></h2>
            <p>
              Our map is centred on Paltan, Dhaka, Bangladesh. Contact us before
              visiting to confirm the exact office address.
            </p>
            <a
              className="text-link"
              href="https://www.google.com/maps/search/?api=1&query=49%2F1%2C%20Paltan%2C%20Dhaka%2C%20Bangladesh"
              target="_blank"
              rel="noreferrer"
            >
              Open in Google Maps <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="location-map-frame">
            <iframe
              title="Map for 49/1, Paltan, Dhaka, Bangladesh"
              src="https://www.google.com/maps?q=49%2F1%2C%20Paltan%2C%20Dhaka%2C%20Bangladesh&z=17&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

    </main>
  );
}
