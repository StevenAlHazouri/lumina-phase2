import { useState } from "react";

function Booking() {
  const [booking, setBooking] = useState({
    name: "",
    email: "",
    package: "Portrait Session",
    date: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setBooking({
      ...booking,
      [name]: value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="page-container">
      <h1>Book a Session</h1>
      <p>Reserve your cinematic photography experience.</p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input
          type="text"
          name="name"
          value={booking.name}
          onChange={handleChange}
          required
        />

        <label>Email Address</label>
        <input
          type="email"
          name="email"
          value={booking.email}
          onChange={handleChange}
          required
        />

        <label>Photography Package</label>
        <select
          name="package"
          value={booking.package}
          onChange={handleChange}
        >
          <option>Portrait Session</option>
          <option>Editorial Shoot</option>
          <option>Wedding Package</option>
          <option>Commercial Project</option>
        </select>

        <label>Preferred Date</label>
        <input
          type="date"
          name="date"
          value={booking.date}
          onChange={handleChange}
          required
        />

        <button type="submit">Book Now</button>
      </form>

      {submitted && (
        <p className="success-message">
          Booking request submitted successfully.
        </p>
      )}
    </div>
  );
}

export default Booking;