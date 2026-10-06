import React from "react";
import { useNavigate } from "react-router-dom";
import "/styles/Home.css";

function Home() {
  const navigate = useNavigate();

  // Explore Courses button
  const handleExploreCourses = () => {
    navigate("/courses");
  };

  // Start Learning button
  const handleStartLearning = () => {
    navigate("/education");
  };

  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">

          <span className="hero-badge">
            🎓 Learn • Grow • Succeed
          </span>

          <h1>
            Welcome to <span>Education IMS</span>
          </h1>

          <p>
            One platform for students to explore courses, subjects,
            learning resources, projects, and career-focused education
            from school level to engineering.
          </p>

          <div className="hero-buttons">

            <button
              type="button"
              onClick={handleExploreCourses}
            >
              Explore Courses
            </button>

            <button
              type="button"
              className="secondary-btn"
              onClick={handleStartLearning}
            >
              Start Learning
            </button>

          </div>
        </div>
      </section>

      {/* Education Categories */}
      <section className="education-section">

        <h2>Explore Your Learning Journey</h2>

        <p className="section-description">
          Choose your education level and discover subjects, courses,
          projects, and learning resources designed for your journey.
        </p>

        <div className="education-cards">

          <div className="education-card">
            <div className="card-icon">📚</div>
            <h3>1st – 5th Standard</h3>
            <p>
              Build strong foundations with engaging subjects,
              activities, and learning resources.
            </p>
            <button
              type="button"
              onClick={() => navigate("/education")}
            >
              Explore
            </button>
          </div>

          <div className="education-card">
            <div className="card-icon">📖</div>
            <h3>6th – 10th Standard</h3>
            <p>
              Strengthen academic knowledge with subjects,
              practice materials, and useful resources.
            </p>
            <button
              type="button"
              onClick={() => navigate("/education")}
            >
              Explore
            </button>
          </div>

          <div className="education-card">
            <div className="card-icon">🎓</div>
            <h3>Diploma</h3>
            <p>
              Develop technical knowledge and practical skills
              for higher education and career opportunities.
            </p>
            <button
              type="button"
              onClick={() => navigate("/education")}
            >
              Explore
            </button>
          </div>

          <div className="education-card">
            <div className="card-icon">🏫</div>
            <h3>Degree</h3>
            <p>
              Explore degree-level subjects, projects,
              technologies, and career-oriented resources.
            </p>
            <button
              type="button"
              onClick={() => navigate("/education")}
            >
              Explore
            </button>
          </div>

          <div className="education-card">
            <div className="card-icon">💻</div>
            <h3>Engineering</h3>
            <p>
              Learn programming, software technologies,
              projects, and industry-relevant skills.
            </p>
            <button
              type="button"
              onClick={() => navigate("/education")}
            >
              Explore
            </button>
          </div>

        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-section">

        <h2>Why Choose Education IMS?</h2>

        <div className="features">

          <div className="feature">
            <span>📘</span>
            <h3>Quality Learning</h3>
            <p>
              Organized educational content that makes learning
              simple and effective.
            </p>
          </div>

          <div className="feature">
            <span>🚀</span>
            <h3>Career Focused</h3>
            <p>
              Learn practical skills and technologies that support
              future career growth.
            </p>
          </div>

          <div className="feature">
            <span>💡</span>
            <h3>Practical Knowledge</h3>
            <p>
              Improve your knowledge through projects,
              activities, and practical learning.
            </p>
          </div>

          <div className="feature">
            <span>🌟</span>
            <h3>Student Friendly</h3>
            <p>
              Simple navigation and organized resources
              designed for students.
            </p>
          </div>

        </div>
      </section>

      {/* Call To Action */}
      <section className="cta-section">

        <h2>Ready to Start Learning?</h2>

        <p>
          Explore our educational resources and take the next
          step toward achieving your academic and career goals.
        </p>

        <button
          type="button"
          onClick={handleExploreCourses}
        >
          Get Started Today
        </button>

      </section>

    </div>
  );
}

export default Home;

