import { Link, Navigate } from "react-router-dom";
import { ArrowUpRight, CalendarDays, Mail, UserRound } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { getWhatsAppUrl } from "../lib/api";

export default function Account() {
  const { user, loading } = useAuth();
  if (loading)
    return (
      <main className="account-page">
        <p>Loading your account...</p>
      </main>
    );
  if (!user) return <Navigate to="/login" replace />;

  return (
    <main className="account-page">
      <div className="account-page-inner">
        <span className="eyebrow">
          <i /> YOUR ACCOUNT
        </span>
        <h1>
          Good to see you, <em>{user.name.split(" ")[0]}.</em>
        </h1>
        <p className="account-intro">
          Your account details are shown below. For a booking or service
          enquiry, contact our team directly.
        </p>
        <div className="account-detail-card">
          <div className="account-detail-heading">
            <span className="account-avatar large">
              {user.name.charAt(0).toUpperCase()}
            </span>
            <div>
              <h2>{user.name}</h2>
              <span>Customer account</span>
            </div>
          </div>
          <div className="account-detail-row">
            <UserRound size={17} />
            <span>{user.name}</span>
          </div>
          <div className="account-detail-row">
            <Mail size={17} />
            <span>{user.email}</span>
          </div>
          <div className="account-detail-row">
            <CalendarDays size={17} />
            <span>Booking enquiries are handled by our team.</span>
          </div>
        </div>
        <div className="account-actions">
          <a
            className="button button-primary"
            href={getWhatsAppUrl(
              "Hello, I am logged into my Hafsa Travels account and would like to make a booking enquiry.",
            )}
            target="_blank"
            rel="noreferrer"
          >
            Make a booking enquiry <ArrowUpRight size={17} />
          </a>
          <Link className="text-link" to="/">
            Return to homepage
          </Link>
        </div>
        <p className="account-note">
          Online booking history and profile editing can be added as a later
          development stage.
        </p>
      </div>
    </main>
  );
}
