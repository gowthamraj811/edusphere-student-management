
import React, { useState } from "react";

function Settings() {
  const [name, setName] = useState("Admin");
  const [email, setEmail] = useState("admin@edusphere.com");
  const [message, setMessage] = useState("");

  const handleSave = (e) => {
    e.preventDefault();
    setMessage("Settings saved successfully!");
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Settings</h1>
      <p>Manage your EduSphere account settings.</p>

      <div style={{
        maxWidth: "600px",
        padding: "25px",
        background: "#fff",
        borderRadius: "12px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)"
      }}>
        <h2>Admin Profile</h2>

        <form onSubmit={handleSave}>
          <label>Admin Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ display: "block", width: "100%", padding: "12px", margin: "10px 0 20px" }}
          />

          <label>Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ display: "block", width: "100%", padding: "12px", margin: "10px 0 20px" }}
          />

          <button type="submit" style={{ padding: "12px 25px", cursor: "pointer" }}>
            Save Settings
          </button>
        </form>

        {message && <p style={{ color: "green" }}>{message}</p>}
      </div>
    </div>
  );
}

export default Settings;
