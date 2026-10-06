
import React from "react";
import axios from "axios";
import { useForm } from "react-hook-form";
import "/styles/Contact.css";

function Contact() {
  const {
    register,
    handleSubmit,
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await axios.post(
        "http://localhost:8080/api/contact",
        data
      );

      console.log(response.data);

      alert("Contact submitted successfully!");

      reset();
    } catch (error) {
      console.error("Contact submission error:", error);

      if (error.response) {
        alert(
          `Server Error: ${error.response.status} - ${
            error.response.data?.message || "Something went wrong"
          }`
        );
      } else {
        alert(
          "Unable to connect to the backend. Please check whether Spring Boot is running."
        );
      }
    }
  };

  return (
    <div className="contact-page">

      <section className="contact-hero">
        <span>📩 Education IMS</span>

        <h1>Contact Us</h1>

        <p>
          Have questions about our courses or learning resources?
          Send us a message and our team will get back to you.
        </p>
      </section>

      <section className="contact-container">

        <div className="contact-info">

          <h2>Get in Touch</h2>

          <p>
            We are here to help you with courses, education programs,
            projects, and learning resources.
          </p>

          <div className="contact-item">
            <span>📧</span>
            <div>
              <h3>Email</h3>
              <p>support@educationims.com</p>
            </div>
          </div>

          <div className="contact-item">
            <span>📞</span>
            <div>
              <h3>Phone</h3>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="contact-item">
            <span>📍</span>
            <div>
              <h3>Location</h3>
              <p>India</p>
            </div>
          </div>

        </div>

        <div className="contact-form-container">

          <h2>Send Us a Message</h2>

          <form onSubmit={handleSubmit(onSubmit)}>

            <input
              type="text"
              placeholder="Your Name"
              {...register("name", {
                required: true,
              })}
            />

            <input
              type="email"
              placeholder="Your Email"
              {...register("email", {
                required: true,
              })}
            />

            <input
              type="tel"
              placeholder="Phone Number"
              {...register("phone", {
                required: true,
              })}
            />

            <input
              type="text"
              placeholder="Subject"
              {...register("subject", {
                required: true,
              })}
            />

            <textarea
              placeholder="Your Message"
              rows="6"
              {...register("message", {
                required: true,
              })}
            />

            <button type="submit">
              Send Message
            </button>

          </form>

        </div>

      </section>

    </div>
  );
}

export default Contact;
