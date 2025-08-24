import React from 'react'
import Header from '../component/Header'
import Hero from '../component/Hero'
import Banner from '../component/Banner'
import { Link } from 'react-router-dom'
import Services from '../component/Services'
import FeatureRooms from '../component/FeatureRooms'

const Home = () => {
  return (
    <div>
        <Header/>
        <Hero >

        <Banner title="Luxurious rooms" subtitle="deluxe rooms starting at $299">
          <Link to="/rooms" className='btn-primary'>
          our rooms</Link>
        </Banner>
        </Hero>
        <Services/>

        
        <FeatureRooms/>
      
    </div>
  )
}

export default Home
