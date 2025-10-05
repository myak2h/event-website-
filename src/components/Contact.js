import React, { useState } from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import emailjs from "@emailjs/browser";
import "./Contact.css";

function Contact() {
  // State for inputs
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  // Handle changes in input fields
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .send(
        "YOUR_SERVICE_ID",    // Replace with EmailJS service ID
        "YOUR_TEMPLATE_ID",   // Replace with your template ID
        formData,
        "YOUR_PUBLIC_KEY"     // Replace with your public key
      )
      .then(
        (result) => {
          console.log("Message Sent: ", result.text);
          alert("Message sent successfully!");

          // Clear inputs after sending
          setFormData({ name: "", email: "", message: "" });
        },
        (error) => {
          console.log("Error: ", error.text);
        }
      );
  };

  return (
    <div className="contact">
      <section>
        <h1>Contact Us</h1>
        <form className="form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your Name"
            required
          />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your Email"
            required
          />
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Message"
            required
          ></textarea>
          <button type="submit" className="send-btn">
            Send
          </button>
        </form>
      </section>
    </div>
  );
}

export default Contact;
