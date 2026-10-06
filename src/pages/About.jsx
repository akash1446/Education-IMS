import React from "react";
import "/styles/About.css";
function About() {
  return (
    <div className="about-page">

      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-badge">🎓 About Education IMS</span>

          <h1>
            Empowering Students Through
            <span> Better Education</span>
          </h1>

          <p>
            Education IMS is a student-focused platform designed to provide
            organized educational information, courses, subjects, projects,
            and learning resources in one place.
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="about-content">

        <div className="about-intro">
          <h2>What is Education IMS?</h2>

          <p>
            Education Information Management System (Education IMS) is a
            centralized educational platform that helps students easily
            discover and access learning resources based on their education
            level.
          </p>

          <p>
            The platform covers learning from <strong>1st Standard to
            Engineering</strong>, including school education, Diploma,
            Degree, and Engineering programs.
          </p>
        </div>

        {/* Education Levels */}
        <div className="about-levels">
          <h2>Our Education Levels</h2>

          <div className="level-cards">

            <div className="level-card">
              <span>📚</span>
              <h3>1st – 5th Standard</h3>
              <p>
                Foundation-level learning with essential subjects,
                activities, and educational resources.
              </p>
            </div>

            <div className="level-card">
              <span>📖</span>
              <h3>6th – 10th Standard</h3>
              <p>
                Academic learning resources designed to strengthen
                concepts and prepare students for higher education.
              </p>
            </div>

            <div className="level-card">
              <span>🎓</span>
              <h3>Diploma</h3>
              <p>
                Technical and practical learning resources for
                diploma-level students.
              </p>
            </div>

            <div className="level-card">
              <span>🏫</span>
              <h3>Degree</h3>
              <p>
                Subject information, projects, and learning resources
                for degree students.
              </p>
            </div>

            <div className="level-card">
              <span>💻</span>
              <h3>Engineering</h3>
              <p>
                Technology-focused learning, programming, projects,
                and industry-oriented skills.
              </p>
            </div>

          </div>
        </div>

        {/* Mission and Vision */}
        <div className="mission-section">

          <div className="mission-card">
            <div className="mission-icon">🎯</div>
            <h2>Our Mission</h2>
            <p>
              To make educational information simple, organized, and
              accessible so students can focus on learning and achieving
              their academic goals.
            </p>
          </div>

          <div className="mission-card">
            <div className="mission-icon">🌟</div>
            <h2>Our Vision</h2>
            <p>
              To build a reliable digital education platform that supports
              students throughout their academic journey and helps them
              develop skills for their future careers.
            </p>
          </div>

        </div>

        {/* Why Education IMS */}
        <section className="about-why">
          <h2>Why Education IMS?</h2>

          <div className="why-grid">

            <div>
              <span>📘</span>
              <h3>Organized Learning</h3>
              <p>
                Educational content is organized according to learning
                levels and subjects.
              </p>
            </div>

            <div>
              <span>🚀</span>
              <h3>Career Development</h3>
              <p>
                Students can develop technical and practical skills
                for future opportunities.
              </p>
            </div>

            <div>
              <span>💡</span>
              <h3>Easy Access</h3>
              <p>
                Find important educational information and resources
                from one platform.
              </p>
            </div>

            <div>
              <span>🤝</span>
              <h3>Student Focused</h3>
              <p>
                Designed with students and their learning journey
                at the center.
              </p>
            </div>

          </div>
        </section>

      </section>
    </div>
  );
}

export default About;

