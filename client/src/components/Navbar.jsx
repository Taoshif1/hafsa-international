import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  Menu,
  X,
  UserRound,
  LogOut,
  CalendarDays,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getWhatsAppUrl } from "../lib/api";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Clients", href: "#clients" },
  { label: "Destinations", href: "#destinations" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const accountRef = useRef(null);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    function closeOnOutsideClick(event) {
      if (accountRef.current && !accountRef.current.contains(event.target))
        setAccountOpen(false);
    }
    document.addEventListener("mousedown", closeOnOutsideClick);
    return () => document.removeEventListener("mousedown", closeOnOutsideClick);
  }, []);

  function goToSection(href) {
    setMobileOpen(false);
    if (window.location.pathname !== "/") {
      navigate("/");
      window.setTimeout(
        () => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" }),
        100,
      );
      return;
    }
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  }

  function handleLogout() {
    logout();
    setAccountOpen(false);
    navigate("/");
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link
          to="/"
          className="brand"
          aria-label="Hafsa International Travels Link home"
          onClick={() => setMobileOpen(false)}
        >
          <span className="brand-logo-wrap"><img className="brand-logo" src="/hafsa-logo.webp" alt="" /></span>
          <span className="brand-copy">
            <strong>HAFSA</strong>
            <small>INTERNATIONAL TRAVELS LINK</small>
          </span>
        </Link>

        <nav
          className={`main-nav ${mobileOpen ? "is-open" : ""}`}
          aria-label="Main navigation"
        >
          {navLinks.map((item) => (
            <button
              key={item.label}
              className="nav-link"
              onClick={() => goToSection(item.href)}
            >
              {item.label}
            </button>
          ))}
          <a
            className="mobile-contact"
            href={getWhatsAppUrl("Hello, I would like a free travel consultation.")}
            target="_blank"
            rel="noreferrer"
          >
            Free Consultation
          </a>
        </nav>

        <div className="header-actions">
          <a
            className="header-cta"
            href={getWhatsAppUrl("Hello, I would like a free travel consultation.")}
            target="_blank"
            rel="noreferrer"
          >
            Free Consultation <span>↗</span>
          </a>
          {user ? (
            <div className="account-wrap" ref={accountRef}>
              <button
                className="account-trigger"
                onClick={() => setAccountOpen((open) => !open)}
                aria-expanded={accountOpen}
                aria-label="Open account menu"
              >
                <span className="account-avatar">
                  {user.name?.charAt(0)?.toUpperCase() || "U"}
                </span>
                <ChevronDown size={15} />
              </button>
              {accountOpen && (
                <div className="account-menu">
                  <div className="account-menu-user">
                    <strong>{user.name}</strong>
                    <small>{user.email}</small>
                  </div>
                  <Link to="/account" onClick={() => setAccountOpen(false)}>
                    <UserRound size={16} /> My Account
                  </Link>
                  <button
                    onClick={() => {
                      setAccountOpen(false);
                      goToSection("#contact");
                    }}
                  >
                    <CalendarDays size={16} /> Booking Enquiry
                  </button>
                  <button onClick={handleLogout}>
                    <LogOut size={16} /> Log Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link className="login-link" to="/login">
              Login <span>↗</span>
            </Link>
          )}
          <button
            className="mobile-menu-toggle"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>
    </header>
  );
}
