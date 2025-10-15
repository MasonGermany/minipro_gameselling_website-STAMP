import React from 'react'
import Nav from './Nav'
import Banner from './Banner'
import Card from './Card'
import CardSlider from './Cardslide'

import CarouselCard from './CorouselCard'
const Home = () => {
  return (
    <>
    <div>
       <div className='bg-white'>
       </div>
        <Banner/>
        <Card/>
        <CardSlider/>
        <CarouselCard/>
       
        
        </div>
    </>
   
  )
}

export default Home
