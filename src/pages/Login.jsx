import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "/styles/Auth.css";

function Login() {
  const location = useLocation();
  const navigate = useNavigate();
  const [message, setMessage] = useState(
    location.state?.registrationComplete ? "Account created. Log in to continue." : ""
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const credentials = Object.fromEntries(formData.entries());

    try {
      await axios.post("http://localhost:8080/api/auth/login", credentials, {
        withCredentials: true,
      });
      navigate("/", { replace: true });
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Unable to log in. Check that the backend and database are running."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-intro">
        <span className="auth-kicker">Education IMS</span>
        <h1>Welcome back.</h1>
        <p>Pick up where you left off and keep moving toward your learning goals.</p>
        <div className="auth-mark" aria-hidden="true">E</div>
      </section>

      <section className="auth-panel" aria-labelledby="login-title">
        <span className="auth-eyebrow">Your learning space</span>
        <h2 id="login-title">Log in</h2>
        <p className="auth-description">Enter your account details to continue.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="login-email">Email address</label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            defaultValue={location.state?.email || ""}
            required
          />

          <label htmlFor="login-password">Password</label>
          <input id="login-password" name="password" type="password" autoComplete="current-password" required />

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Logging in..." : "Log in"}
          </button>
        </form>

        {message && <p className="auth-message" role="status">{message}</p>}
        <p className="auth-switch">New to Education IMS? <Link to="/register">Create an account</Link></p>
      </section>
    </main>
  );
}

export default Login;