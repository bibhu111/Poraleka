import React from 'react'
import Hero from '../components/Hero'
import FeaturedDestination from '../components/FeaturedDestination'
import ExclusiveOffer from '../components/ExclusiveOffer' 
import Testimonial from '../components/Testimonial'
import Newsletter from '../components/Newsletter'
import Footer from '../components/Footer'
const Home = () => {
  return (
    <>
      <Hero/>
      <FeaturedDestination/>
      {/* <ExclusiveOffer/> */}
      <Testimonial/>
      <Newsletter/>
      {/* <Footer/> */}
    </>
  )
}

export default Home