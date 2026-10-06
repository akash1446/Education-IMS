import React from "react";
import { Link } from "react-router-dom";
import "/styles/Footer.css"
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* About */}
        <div className="footer-section">
          <h2>🎓 Education IMS</h2>

          <p>
            Education IMS is a student-focused platform providing organized
            courses, subjects, projects, and learning resources from school
            education to engineering.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/education">Education</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/courses">Courses</Link>
        </div>

        {/* Education */}
        <div className="footer-section">
          <h3>Education</h3>

          <p>📚 1st – 10th Standard</p>
          <p>🎓 Diploma</p>
          <p>🏫 Degree</p>
          <p>💻 B.Tech / Engineering</p>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>Contact Us</h3>

          <p>📧 support@educationims.com</p>
          <p>📞 +91 98765 43210</p>
          <p>📍 India</p>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">
        <p>© 2026 Education IMS. All Rights Reserved.</p>

        <p>Learn • Grow • Succeed 🚀</p>
      </div>
    </footer>
  );
}

export default Footer;

