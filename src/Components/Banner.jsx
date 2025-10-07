import React from 'react'
import Hero from '../assets/hero.png'
import Banner_content from './Banner_content'
const Banner = () => {
  return (
    <div  className="relative h-screen w-full bg-cover bg-center"
      style={{ backgroundImage: `url(${Hero})` }}>
     <Banner_content></Banner_content>
    </div>
  )
}

export default Banner