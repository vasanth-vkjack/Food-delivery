import React from 'react'
import Navbar from '../../Components/Navbar/Navbar'
import Banner from '../../Components/Banner/Banner'
import SpecialOffer from '../../Components/SpecialOffer/SpecialOffer'
import AboutHome from '../../Components/AboutHome/AboutHome'
import OurHomeMenu from '../../Components/OurHomeMenu/OurHomeMenu'
import Footer from '../../Components/Footer/Footer'

const Home = () => {
  return (
    <>
    <Navbar />
    <Banner />
    <SpecialOffer />
    <AboutHome />
    <OurHomeMenu />
    <Footer />
    </>
  )
}

export default Home
