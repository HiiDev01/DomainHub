import React from 'react'
import Navbar from '../component/Navbar'
import Hero from '../component/Hero'
import HowItWorks from '../component/HowItWorks'
import Services from '../component/Features'
import Faq from '../component/Faq'
import Footer from '../component/Footer'
import "../styles/Home.css"

const Home = () => {
  return (
    <div className='home'>
      <Navbar/>
      <Hero/>
      <HowItWorks/>
      <Services/>
      <div className='footerContainer'>
        <Faq/>
        <Footer/>
      </div>
    </div>
  )
}

export default Home
