import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginPage.css";

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/projects"); 
  };

  return (
    <div className="login-container">
      <div className="login-left">
        <h1>Welcome!</h1>

        <form className="login-form" onSubmit={handleLogin}>
          <input type="text" placeholder="Username" className="login-input" required />

          <div className="password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="login-input"
              required
            />
            <span
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword}
            </span>
          </div>

          <button className="login-btn" type="submit">Login</button>
        </form>
      </div>

      <div className="login-right">
        <img
          src="https://i.pinimg.com/originals/cf/77/f6/cf77f6087f6d41463b8f98e29e18eda8.jpg"
          alt="Illustration"
          style={{ width: "80%", margin: "auto" }}
        />
      </div>
    </div>
  );
};

export default LoginPage;
