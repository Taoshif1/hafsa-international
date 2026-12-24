import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Eye, EyeOff, LockKeyhole, ShieldAlert } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  function update(event) {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await login(form);
      navigate("/account");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-image-panel">
        <div className="auth-image-overlay" />
        <Link to="/" className="brand auth-brand">
          <span className="brand-mark">H</span>
          <span className="brand-copy">
            <strong>HAFSA</strong>
            <small>INTERNATIONAL TRAVELS LINK</small>
          </span>
        </Link>
        <div className="auth-image-copy">
          <span className="eyebrow">
            <i /> WELCOME BACK
          </span>
          <h1>
            Your next journey
            <br />
            <em>starts here.</em>
          </h1>
          <p>
            Sign in to access your account and continue your conversation with
            our team.
          </p>
        </div>
        <span className="auth-image-credit">
          TRAVEL · VISA · UMRAH · MANPOWER
        </span>
      </div>
      <div className="auth-form-panel">
        <Link to="/" className="back-home">
          <ArrowLeft size={16} /> Back to website
        </Link>
        <div className="auth-form-wrap">
          <span className="auth-icon">
            <LockKeyhole size={21} />
          </span>
          <span className="eyebrow">
            <i /> ACCOUNT ACCESS
          </span>
          <h2>Welcome back</h2>
          <p className="auth-subtitle">
            Enter the demo credentials configured by the site owner.
          </p>
          <form onSubmit={handleSubmit} className="auth-form">
            <label>
              Email address
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                autoComplete="email"
                value={form.email}
                onChange={update}
                required
              />
            </label>
            <label>
              Password
              <div className="password-input">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  value={form.password}
                  onChange={update}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((show) => !show)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </label>
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            <button
              className="button button-primary auth-submit"
              type="submit"
              disabled={submitting}
            >
              {submitting ? "Signing in..." : "Log in"} <span>↗</span>
            </button>
          </form>
          <p className="auth-demo-warning">
            <ShieldAlert size={16} /> Demo-only login. Credentials are stored in
            frontend code, so this does not protect private information.
          </p>
        </div>
      </div>
    </main>
  );
}
