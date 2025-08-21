import { useState } from 'react'

import './App.css'
import Navber from './components/Navber'
import Banner from './components/Banner'
import OurServices from './components/OurServices'
import YourBenefits from './components/YourBenefits'
import OurTips from './components/OurTips'
import Testimonial from './components/Testimonial'
import GetStarted from './components/GetStarted'
import Footer from './components/Footer'

function App() {

  return (
    <>
     <Navber/>
     <Banner/>
     <OurServices/>
     <YourBenefits/>
     <OurTips/>
     <Testimonial/>
     <GetStarted/>
     <Footer/>
    </>
  )
}

export default App
