import React, { useState } from "react";
import "../styles/ResetPassword.css";
import { Link } from "react-router-dom";

const ResetPassword = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(email);
  };

  return (
    <div className="ResetCon">
      {/* LEFT */}
      <div className="Resetleft">
        <h1>Reset Your Password</h1>
        <p>Enter your email and we’ll send you reset instructions</p>
      </div>

      {/* RIGHT */}
      <div className="Resetright">
        <div className="Resetcard">
          <div className="logo"><h1><span>B</span>HUB</h1></div>
          <h2>Forgot Password?</h2>

          <form onSubmit={handleSubmit}>
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />

            <button type="submit" className="resetbutton">Send Reset Link</button>
          </form>

          <p className="back">
            Remember your password?
            <span>
                <Link to="/user-signin">Login</Link>
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;