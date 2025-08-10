import React from 'react'
import './Hero.css'
import profile from '../../assets/Profile.jpg'
import AnchorLink from 'react-anchor-link-smooth-scroll'

const Hero = () => {
  return (
    <div id='home' className='hero'>
        <img src={profile} alt="" />
        <h1>Hi, I am <span>Frontend Developer</span></h1>
        <p> I am Frontend Developer with passion for creating clean and responsive user interface.
            I enjoy turning complex problems into simple, elegant solutions.</p>

        <div className="hero-action">
          <div className="hero-connect"><AnchorLink className='anchor-link' offset={50} href='#contact'>Connect With Me</AnchorLink></div>
          <div className="hero-resume">My resume</div>
        </div>
    </div>
  )
}

export default Hero;
