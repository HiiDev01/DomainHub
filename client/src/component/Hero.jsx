import React from 'react'
import { Link } from 'react-router-dom'
import { FiArrowUpRight } from "react-icons/fi";

import "../styles/Hero.css"

const Hero = () => {
  return (
    <div className='hero'>
      <div className='hero_det'>
        <div className="hero_det_head">
            <div className='hero_cha'>
                <span>Verify NIN </span>
                <span>BVN </span>
                <span>CAC Instantly</span>
            </div>
            <h1>Fast, Secure & Reliable Identity Verification in Nigeria</h1>
            <p>Verify your NIN, BVN, or CAC in seconds with our secure platform. Trusted by individuals and businesses nationwide.</p>
        </div>
        <div className="CTA">
            <Link to='/'>How it works</Link>
            <Link to='/' className='register-link'>Register <FiArrowUpRight className='icon' size={20}/></Link>
        </div>
      </div>
      <div className='hero_img'>
        <img src="/card-expenses.png" alt="card-expenses" />
      </div>
    </div>
  )
}

export default Hero
