import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    inquiry: "General Inquiry",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="page-container">
      <h1>Contact</h1>
      <p>Have a project in mind? Let's discuss your cinematic vision.</p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>Email Address</label>
        <input
          type="email"
          name="email"
          placeholder="email@example.com"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label>Inquiry Type</label>
        <select name="inquiry" value={formData.inquiry} onChange={handleChange}>
          <option>General Inquiry</option>
          <option>Editorial Shoot</option>
          <option>Wedding Cinematic</option>
          <option>Commercial Project</option>
        </select>

        <label>Message</label>
        <textarea
          name="message"
          rows="5"
          placeholder="Tell me about your project"
          value={formData.message}
          onChange={handleChange}
          required
        />

        <button type="submit">Submit Inquiry</button>
      </form>

      {submitted && (
        <p className="success-message">
          Thank you, {formData.name}. Your inquiry has been received.
        </p>
      )}
    </div>
  );
}

export default Contact;