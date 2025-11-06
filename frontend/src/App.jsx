import { useState } from "react";
import axios from "axios";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Send data to backend
      await axios.post("http://localhost:5000/contact", formData); 

      // Success message
      setStatus("✅ Message sent successfully!");
      setFormData({ name: "", email: "", mobile: "", message: "" });
    } catch (error) {
      console.error("Error sending message:", error);
      setStatus("❌ Error sending message. Please try again.");
    }
  };

  return (
    <div
      style={{
        maxWidth: "420px",
        margin: "60px auto",
        padding: "20px",
        textAlign: "center",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        borderRadius: "10px",
        background: "#fff",
      }}
    >
      <h2 style={{ color: "#18a13c", marginBottom: "20px" }}>Contact Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <input
          type="tel"
          name="mobile"
          placeholder="Your Mobile Number"
          value={formData.mobile}
          onChange={handleChange}
          required
          pattern="[0-9]{10}"
          title="Enter 10 digit mobile number"
          style={inputStyle}
        />

        <textarea
          name="message"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
          required
          rows="4"
          style={inputStyle}
        ></textarea>

        <button type="submit" style={buttonStyle}>
          Send
        </button>
      </form>

      {status && (
        <p
          style={{
            marginTop: "15px",
            color: status.includes("✅") ? "green" : "red",
          }}
        >
          {status}
        </p>
      )}
    </div>
  );
}

// ✅ Reusable inline styles
const inputStyle = {
  width: "100%",
  margin: "10px 0",
  padding: "10px",
  borderRadius: "5px",
  border: "1px solid #ccc",
  fontSize: "14px",
};

const buttonStyle = {
  background: "#18a13c",
  color: "#fff",
  border: "none",
  padding: "10px 20px",
  cursor: "pointer",
  borderRadius: "5px",
  marginTop: "10px",
  fontWeight: "bold",
};

export default App;
