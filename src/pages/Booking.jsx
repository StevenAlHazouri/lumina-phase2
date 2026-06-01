import { useState } from "react";

function Booking() {
  const [booking, setBooking] = useState({
    name: "",
    service: "Editorial Portrait",
    date: "",
    notes: "",
  });

  const [confirmed, setConfirmed] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setBooking({
      ...booking,
      [name]: value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    setConfirmed(true);
  }

  return (
    <div className="page-container">
      <h1>Book a Session</h1>
      <p>Select a photography service and request a preferred date.</p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={booking.name}
          onChange={handleChange}
          required
        />

        <label>Photography Service</label>
        <select name="service" value={booking.service} onChange={handleChange}>
          <option>Editorial Portrait</option>
          <option>Wedding Cinematic</option>
          <option>Commercial Project</option>
          <option>Urban Lifestyle Shoot</option>
        </select>

        <label>Preferred Date</label>
        <input
          type="date"
          name="date"
          value={booking.date}
          onChange={handleChange}
          required
        />

        <label>Extra Notes</label>
        <textarea
          name="notes"
          rows="5"
          placeholder="Describe your session idea"
          value={booking.notes}
          onChange={handleChange}
        />

        <button type="submit">Request Booking</button>
      </form>

      {confirmed && (
        <p className="success-message">
          Thank you, {booking.name}. Your {booking.service} request has been
          submitted.
        </p>
      )}
    </div>
  );
}

export default Booking;