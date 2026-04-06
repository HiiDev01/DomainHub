import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "../styles/Login.css";
import gogleimg from "/ggl.png";
import fbimg from "/fb.png";
import illusimg from "/illus.svg"
import axios from "axios";

const Login = () => {
  const [user, setUser] = useState([]);
  const navigate = useNavigate()
  const [userDetails, setUserDetails] = useState({
    email: "",
    password: ""
  })

  const handleChange = (e) =>{
    setUserDetails({
      ...userDetails, 
      [e.target.name]: e.target.value
    })
  }
  const handleLogin = async(e) =>{
    e.preventDefault();
    const res = await axios.post("/", userDetails)
    if(res.data.success){
      setUser(res.data.user)
      navigate("/dashboard")
      setTimeout(()=>{
        toast.success("login successful")
      },3000)
    }else{
      toast.error(res.data.message || "login failed")
    }

  }

  return (
    <div className="LoginCon">
      {/* LEFT SIDE */}
      <div className="leftForm">
        <img src={illusimg} alt="illus" />
        <h1>Continue to Dashboard</h1>
        <p>Log in to manage and pay your bills easily.</p>
      </div>

      {/* RIGHT SIDE */}
      <div className="right">
        <div className="card">
          <div className="logo"><h1><span>B</span>HUB</h1></div>
          <h2>Hello! Welcome back</h2>

          <form onSubmit={handleLogin}>
            <label>Email</label>
            <input 
              type="email" 
              name="email"
              value={userDetails.email}
              onChange={handleChange}
              placeholder="Enter your email address" 
            />

            <label>Password</label>
            <input 
              type="password" 
              name="password"
              value={userDetails.password}
              onChange={handleChange}
              placeholder="Enter password" 
            />

            <div className="options">
              <div className="remember">
                <input type="checkbox" />
                 <span>Remember me</span>
              </div>
              <a href="/reset-account-password" className="link">Reset Password!</a>
            </div>

            <button type="submit" className="loginbutton">Login</button>
          </form>

          <div className="divider">or</div>

          <div className="socials">
            <a className="icon">
              <img src={gogleimg} alt="google-icon" />
            </a>
            <a className="icon">
              <img src={fbimg} alt="facebook-png" />  
            </a>
          </div>

          <p className="signup">
            Dont Have an account? 
            <span>
              <Link to="/user-signup">Create Account</Link>
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;