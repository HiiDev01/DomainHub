import React from 'react'
import "../styles/HowItWorks.css"



const HowItWorks = () => {
    const steps = [
        {number: "1", text: "Select Verification Type", content: "Choose whether you want to verify your NIN, BVN, or CAC."},
        {number: "2", text: "Enter Your Details", content: "Receive your verification results in seconds, securely and accurately."},
        {number: "3", text: "Get Instant Results", content: "Receive your verification results in seconds, securely and accurately."}
    ]
  return (
    <div className='howContainer'>
      <div className="heading">
        <p className='step_header'>How It Works</p>
        <h2>Simple, Fast, and Secure</h2>
        <p className='step_para'>Follow these 3 easy steps to verify your identity:</p>
      </div>
      <div className="step">
        {steps.map((step, i) => (
            <div key={i} className='stepCon'>
                <div className="number">{step.number}</div>
                <h4>{step.text}</h4>
                <p>{step.content}</p>
            </div>
        ))}
      </div>
    </div>
  )
}

export default HowItWorks
