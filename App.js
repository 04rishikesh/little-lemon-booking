import React, { useState } from "react";

export default function App() {
  return (
    <div style={styles.container}>
      <header style={styles.header}>Little Lemon 🍋</header>

      <main style={styles.main}>
        <BookingForm />
      </main>

      <footer style={styles.footer}>
        © 2026 Little Lemon Restaurant
      </footer>
    </div>
  );
}

function BookingForm() {
  const [formData, setFormData] = useState({
    name: "",
    date: "",
    time: "",
    guests: "",
    occasion: ""
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    let err = {};
    if (!formData.name) err.name = "Name is required";
    if (!formData.date) err.date = "Date is required";
    if (!formData.time) err.time = "Time is required";
    if (!formData.guests || formData.guests < 1)
      err.guests = "Guests must be at least 1";
    return err;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
    } else {
      setErrors({});
      setSubmitted(true);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section style={styles.card}>
      <h2 style={styles.title}>Book a Table</h2>

      <form onSubmit={handleSubmit}>
        <div style={styles.field}>
          <label>Name</label>
          <input name="name" value={formData.name} onChange={handleChange} />
          {errors.name && <p style={styles.error}>{errors.name}</p>}
        </div>

        <div style={styles.field}>
          <label>Date</label>
          <input type="date" name="date" value={formData.date} onChange={handleChange}/>
          {errors.date && <p style={styles.error}>{errors.date}</p>}
        </div>

        <div style={styles.field}>
          <label>Time</label>
          <input type="time" name="time" value={formData.time} onChange={handleChange}/>
          {errors.time && <p style={styles.error}>{errors.time}</p>}
        </div>

        <div style={styles.field}>
          <label>Guests</label>
          <input type="number" name="guests" value={formData.guests} onChange={handleChange}/>
          {errors.guests && <p style={styles.error}>{errors.guests}</p>}
        </div>

        <div style={styles.field}>
          <label>Occasion</label>
          <select name="occasion" value={formData.occasion} onChange={handleChange}>
            <option value="">Select</option>
            <option>Birthday</option>
            <option>Anniversary</option>
          </select>
        </div>

        <button type="submit" style={styles.button}>
          Book Now
        </button>
      </form>

      {submitted && <p style={styles.success}>Booking Successful!</p>}
    </section>
  );
}

const styles = {
  container: { fontFamily: "Arial", minHeight: "100vh", display: "flex", flexDirection: "column" },
  header: { background: "green", color: "white", padding: "15px", textAlign: "center", fontSize: "24px" },
  main: { flex: 1, display: "flex", justifyContent: "center", alignItems: "center" },
  footer: { background: "#333", color: "white", textAlign: "center", padding: "10px" },
  card: { background: "white", padding: "20px", borderRadius: "10px", boxShadow: "0 0 10px rgba(0,0,0,0.2)", width: "300px" },
  title: { textAlign: "center" },
  field: { marginBottom: "10px", display: "flex", flexDirection: "column" },
  button: { width: "100%", padding: "10px", background: "green", color: "white", border: "none", cursor: "pointer" },
  error: { color: "red", fontSize: "12px" },
  success: { color: "green", textAlign: "center", marginTop: "10px" }
};
