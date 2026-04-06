import React, { useState } from "react";
import { toast } from "react-toastify";
import "../styles/Register.css"
import illusimg from "/illus.svg"
import { Link } from "react-router-dom";
import axios from "axios";


const Register = () => {
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [error, setError] = useState("")

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;


  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true)
    if(formData.email === ""){
      setError("input your email")
      return;
    }

    if(!emailRegex.test(formData.email)){
      setError("Wrong email format");
      return;
    }

    if (formData.password === "" || formData.confirmPassword === "") {
      setError("input password")
      return;
    } else if (formData.password !== formData.confirmPassword) {
      setError("passwords do not match")
      return;
    } else if (!passwordRegex.test(formData.password)) {
      setError("password is too weak")
      return;
    }


    try {
      const response = await axios.post("/",  formData)
      console.log(response)
      toast.success("User registered sucessfully")
    } catch (error) {
      if(error.response){
        toast.error(error.response.data.message || "something ent wrong")
      }else if(error.request){
        toast.error("Network error. check your connection")
      }else {
        toast.error("server error")
      }
    } finally{
      setLoading(false)
    }
  };

  return (
    <div className="RegisterCon">
      {/* LEFT */}
      <div className="Registerleft">
        <img src={illusimg} alt="illus" />
        <h1>Join Our Platform</h1>
        <p>Create an account to start managing your bills easily</p>
      </div>

      {/* RIGHT */}
      <div className="Registerright">
        <div className="Registercard">
          <div className="logo"><h1><span>B</span>HUB</h1></div>
          <h2>Create an account</h2>

          <form onSubmit={handleSubmit}>
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter name"
            />

            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />

            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="enter password"
            />

            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="confirm password"
            />
            {error && (
              <p style={{ color: "red", textAlign: "center" }}>{error}</p>
            )}

            <button type="submit"className="registerbutton" >{"Create Account"}</button>
          </form>

          <p className="login">
            Already have an account? 
            <span>
                <Link to="/user-signin">Login</Link>
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;