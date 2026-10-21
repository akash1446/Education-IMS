import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "/styles/Auth.css";

function Register() {
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const registration = Object.fromEntries(formData.entries());

    try {
      await axios.post("http://localhost:8080/api/auth/register", registration);
      navigate("/login", {
        state: { registrationComplete: true, email: registration.email },
      });
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Unable to create your account. Check that the backend and database are running."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-intro">
        <span className="auth-kicker">Education IMS</span>
        <h1>Make room to grow.</h1>
        <p>Build your learning journey with courses and resources in one place.</p>
        <div className="auth-mark" aria-hidden="true">E</div>
      </section>

      <section className="auth-panel" aria-labelledby="register-title">
        <span className="auth-eyebrow">Get started</span>
        <h2 id="register-title">Create your account</h2>
        <p className="auth-description">A few details, then you’re ready to learn.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="register-name">Full name</label>
          <input id="register-name" name="name" type="text" autoComplete="name" required />

          <label htmlFor="register-email">Email address</label>
          <input id="register-email" name="email" type="email" autoComplete="email" required />

          <label htmlFor="register-password">Password</label>
          <input id="register-password" name="password" type="password" autoComplete="new-password" minLength="8" required />

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Creating account..." : "Create account"}
          </button>
        </form>

        {message && <p className="auth-message" role="status">{message}</p>}
        <p className="auth-switch">Already have an account? <Link to="/login">Log in</Link></p>
      </section>
    </main>
  );
}

export default Register;