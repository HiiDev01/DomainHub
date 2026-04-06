import React, { useState } from 'react'
import "../styles/Faq.css"
import { FiMinus, FiPlus } from "react-icons/fi";

const faqData = [
  {
    question: "Is BillHub secure?",
    answer:
      "Yes, BillHub uses advanced encryption and biometric verification to ensure all data is secure and private.",
  },
  {
    question: "Can I verify multiple documents?",
    answer:
      "Yes, you can verify NIN, BVN, and CAC on the same platform. All in one place.",
  },
  {
    question: "How long does verification take?",
    answer:
      "Verification takes just a few seconds once you submit your details.",
  },
  {
    question: "Do you offer support in local languages?",
    answer:
      "Yes, our 24/7 support team is available in local languages including Yoruba, Hausa, and Igbo.",
  },
  {
    question: "Can I become an agent?",
    answer:
      "Yes, we welcome agents who want to help others verify their identities and earn money. Contact us to learn more.",
  },
];

const Faq = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const clickFaq  = (index) =>{
        setActiveIndex(activeIndex === index ? null : index);
    }
  return (
    <div className='FaqCon'>
        <div>
            <div className="Faqhead">
                <p className='step_header'>FAQ</p>
                <h2 className='faqhed'>Frequently Asked Questions</h2>
                <p className='step_para'>Got questions? We've got answers. Find the most common questions below.</p>
            </div>
        </div>

        <div className="faq">
          {faqData.map((item, index) => (
            <div className={`faq-item ${activeIndex === index ? "active" : ""}`} key={index}>
              
              <div className="faq-question" onClick={()=>clickFaq(index)}>
                <h4>{item.question}</h4>
                <span className="icon">
                  {activeIndex === index ? <FiMinus /> : <FiPlus />}
                </span>
              </div>
    
              
              <div className={`faq-answer ${activeIndex === index ? "open" : ""}`}>
                <p>{item.answer}</p>
              </div>
              
    
            </div>
          ))}
        </div>
    </div>
  )
}

export default Faq
