import React from 'react'
import './Hero.css'
import profile_ing from '../../assets/profile_ing.svg'
import AnchorLink from 'react-anchor-link-smooth-scroll'
const Hero = () => {
  return (
    <div  id='home' className='hero'>
      <img src={profile_ing} alt="" />
      <h1> <span>I'm Meenakshi Sharma ,</span> Full Stack developer. </h1>
      <p> A passionate <strong>Web Developer</strong> crafting modern, responsive, and user-friendly websites.
  I love turning ideas into interactive digital experiences.</p>
  <div className="hero-action">
    <div className="hero-connect"><AnchorLink 
    className='anchor-link' 
    offset={50} 
    href='#contact' 
    onClick={() => setMenu("contact")}
  >
    Connect with me
  </AnchorLink>  </div>
    <div className="hero-resume">My resume </div>
  </div>

    </div>
  )
}

export default Hero
