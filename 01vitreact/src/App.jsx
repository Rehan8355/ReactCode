import React, { useState } from "react";

function App() {
  const [role, setRole] = useState("admin");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [captcha, setCaptcha] = useState("");
  const [userCaptcha, setUserCaptcha] = useState("");

  // Generate a simple captcha code
  React.useEffect(() => {
    setCaptcha(Math.random().toString(36).substring(2, 8));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (userCaptcha !== captcha) {
      alert("Captcha does not match!");
      return;
    }
    alert(`Login as ${role}\nUsername: ${username}`);
    // Add your authentication logic here
  };

  const regenerateCaptcha = () => {
    setCaptcha(Math.random().toString(36).substring(2, 8));
    setUserCaptcha("");
  };

  return (
    <>
      {/* School animation background */}
      <div className="school-cloud"></div>
      <div className="school-cloud school-cloud2"></div>
      <div className="school-cloud school-cloud3"></div>
      <div className="school-building">
        <div className="school-building-base"></div>
        <div className="school-building-roof"></div>
        <div className="school-building-door"></div>
        <div className="school-building-window left"></div>
        <div className="school-building-window right"></div>
      </div>
      {/* Login form */}
      <div style={{ maxWidth: 350, margin: "50px auto", padding: 24, border: "1px solid #ccc", borderRadius: 8, background: "#fff", position: "relative", zIndex: 1 }}>
        <h2>Login Page</h2>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 12 }}>
            <label>
              Role:{" "}
              <select value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="admin">Admin</option>
                <option value="faculty">Faculty</option>
                <option value="student">Student</option>
              </select>
            </label>
          </div>
          <div style={{ marginBottom: 12 }}>
            <label>
              Username:{" "}
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </label>
          </div>
          <div style={{ marginBottom: 12 }}>
            <label>
              Password:{" "}
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </label>
          </div>
          <div style={{ marginBottom: 12 }}>
            <label>
              Captcha:{" "}
              <span style={{ 
                display: "inline-block", 
                background: "#e9ecef", 
                padding: "4px 12px", 
                fontWeight: "bold", 
                letterSpacing: "2px", 
                borderRadius: "4px", 
                marginRight: "8px" 
              }}>
                {captcha}
              </span>
              <button type="button" onClick={regenerateCaptcha} style={{ padding: "2px 8px", fontSize: "0.9em" }}>
                ↻
              </button>
            </label>
            <input
              type="text"
              value={userCaptcha}
              onChange={(e) => setUserCaptcha(e.target.value)}
              required
              placeholder="Enter captcha"
              style={{ marginTop: 6 }}
            />
          </div>
          <button type="submit" style={{ width: "100%" }}>Login</button>
        </form>
      </div>
    </>
  );
}

export default App;