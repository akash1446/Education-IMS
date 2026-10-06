import React from "react";
import { useNavigate } from "react-router-dom";
import "/styles/Education.css";

function Education() {
  const navigate = useNavigate();

  const educationLevels = [
    {
      icon: "📚",
      title: "1st – 5th Standard",
      description:
        "Foundation learning with subjects, activities, and educational resources.",
    },
    {
      icon: "📖",
      title: "6th – 10th Standard",
      description:
        "School-level subjects, study materials, practice resources, and exam preparation.",
    },
    {
      icon: "🎓",
      title: "Diploma",
      description:
        "Technical subjects, practical learning, projects, and career-oriented resources.",
    },
    {
      icon: "🏫",
      title: "Degree",
      description:
        "Degree subjects, projects, technologies, and academic learning resources.",
    },
    {
      icon: "💻",
      title: "B.Tech / Engineering",
      description:
        "Engineering branches, programming, technologies, projects, and industry skills.",
    },
  ];

  const handleExploreCourses = () => {
    navigate("/courses");
  };

  return (
    <div className="education-page">
      {/* Hero Section */}
      <section className="education-hero">
        <span className="education-badge">🎓 Education IMS</span>

        <h1>
          Explore Your <span>Education</span>
        </h1>

        <p>
          Choose your education level and discover subjects, courses, projects,
          and learning resources designed for your academic journey.
        </p>
      </section>

      {/* Education Levels */}
      <section className="education-content">
        <div className="education-heading">
          <h2>Choose Your Education Level</h2>

          <p>
            Select your current level to explore relevant educational
            information and learning resources.
          </p>
        </div>

        <div className="education-level-grid">
          {educationLevels.map((level) => (
            <div className="education-level-card" key={level.title}>
              <div className="education-icon">{level.icon}</div>

              <h3>{level.title}</h3>

              <p>{level.description}</p>

              <button type="button" onClick={handleExploreCourses}>
                Explore Courses →
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Learning Resources */}
      <section className="resources-section">
        <h2>Learning Resources</h2>

        <p>
          Education IMS brings different types of learning resources together in
          one platform.
        </p>

        <div className="resource-grid">
          {/* Courses */}
          <div className="resource-card">
            <span>📚</span>

            <h3>Courses</h3>

            <p>
              Explore courses according to your education level and interests.
            </p>

            <button type="button" onClick={handleExploreCourses}>
              View Courses
            </button>
          </div>

          {/* Study Materials */}
          <div className="resource-card">
            <span>📝</span>

            <h3>Study Materials</h3>

            <p>Access organized study materials and useful learning content.</p>
          </div>

          {/* Projects */}
          <div className="resource-card">
            <span>💻</span>

            <h3>Projects</h3>

            <p>
              Develop practical knowledge through academic and technical
              projects.
            </p>
          </div>

          {/* Career Skills */}
          <div className="resource-card">
            <span>🚀</span>

            <h3>Career Skills</h3>

            <p>
              Build technical and professional skills for future opportunities.
            </p>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="education-cta">
        <h2>Start Your Learning Journey Today</h2>

        <p>
          Choose your education level and take the next step toward achieving
          your academic and career goals.
        </p>

        <button type="button" onClick={handleExploreCourses}>
          Start Learning →
        </button>
      </section>
    </div>
  );
}

export default Education;
