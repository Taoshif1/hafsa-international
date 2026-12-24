import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { getWhatsAppUrl } from "../lib/api";
import { SITE_INFO } from "../data/siteData";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-col">
          <Link to="/" className="brand footer-brand">
            <span className="brand-logo-wrap"><img className="brand-logo" src="/hafsa-logo.jpg" alt="" /></span>
            <span className="brand-copy">
              <strong>HAFSA</strong>
              <small>INTERNATIONAL TRAVELS LINK</small>
            </span>
          </Link>
          <p>
            Travel, tourism and overseas manpower support. Contact our team to
            discuss your requirements and next steps.
          </p>
          <div className="footer-photo-credits">
            <span>Hero photography</span>
            <a href="https://commons.wikimedia.org/wiki/File:Dubai_constr_workers.jpg" target="_blank" rel="noreferrer">Dubai workers: Paul Keller, CC BY 2.0</a>
            <a href="https://commons.wikimedia.org/wiki/File:The_Ka%27ba,_Great_Mosque_of_Mecca,_Saudi_Arabia_(4).jpg" target="_blank" rel="noreferrer">Kaaba: Richard Mortel, CC BY 2.0</a>
          </div>
          <div className="footer-socials">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              <MessageCircle size={16} />
            </a>
          </div>
        </div>
        <div className="footer-col">
          <h4>Explore</h4>
          <a href="/#about">About Us</a>
          <a href="/#services">Our Services</a>
          <a href="/#projects">Updates</a>
          <a href="/#clients">Clients</a>
          <a href="/#destinations">Destinations</a>
          <a href="/#contact">Contact</a>
        </div>
        <div className="footer-col">
          <h4>Our Services</h4>
          <a
            href={getWhatsAppUrl("I need visa processing information.")}
            target="_blank"
            rel="noreferrer"
          >
            Visa Processing
          </a>
          <a
            href={getWhatsAppUrl("I need Umrah package information.")}
            target="_blank"
            rel="noreferrer"
          >
            Umrah Packages
          </a>
          <a
            href={getWhatsAppUrl("I need manpower service information.")}
            target="_blank"
            rel="noreferrer"
          >
            Overseas Manpower
          </a>
          <a
            href={getWhatsAppUrl("I need air ticket information.")}
            target="_blank"
            rel="noreferrer"
          >
            Air Ticketing
          </a>
        </div>
        <div className="footer-col footer-contact">
          <h4>Get in touch</h4>
          <a href={`mailto:${SITE_INFO.email}`}>
            <Mail size={15} /> {SITE_INFO.email}
          </a>
          <a href={`tel:${SITE_INFO.phoneLink}`}>
            <Phone size={15} /> {SITE_INFO.phoneDisplay}
          </a>
          <a href={getWhatsAppUrl()} target="_blank" rel="noreferrer">
            <ArrowUpRight size={15} /> Message us on WhatsApp
          </a>
          <span>
            <MapPin size={15} /> 49/1, Paltan, Dhaka, Bangladesh
          </span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} {SITE_INFO.name}. All rights reserved.
        </span>
        <span>Designed for confident journeys.</span>
      </div>
    </footer>
  );
}
