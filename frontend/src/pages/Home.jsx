import React from 'react'

import HeroSection from '../components/HeroSection.jsx'
import  Features  from '../components/Features.jsx'
import WorkFlow from '../components/WorkFlow.jsx'
import Testimonials from '../components/Testimonials.jsx'
import Footer from '../components/Footer.jsx'
import { Routes,Route } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'

 const Home = () => {
   return (
     <div>
      <Navbar />
      <HeroSection />
      <Features />
      <WorkFlow />
      <Testimonials />
      <Footer />
     </div>
   )
 }
 
 export default Home
 