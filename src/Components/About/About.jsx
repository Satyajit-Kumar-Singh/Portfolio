import React from 'react'
import './About.css'
import  Profile  from '../../assets/Profile.jpg'

const About = () => {
  return (
    <div id='about' className='about'>
        <div className="about-title">
            <h1>About me</h1>
            <div className="about-section">
                <div className="about-left">
                    <img src={Profile} alt="" />
                </div>
                <div className="about-right">
                    <div className="about-para">
                         <p>I am passinate frontend Developerwith a strong foundation in HTML,CSS,JavaScript, and modern frameworks like react.</p>

                         <p> Currently exploring advanced frontend technologies such as Tailwind CSS TypeScripts and Next Js</p>
                    </div>
                    <div className="about-skills">
                        <div className="about-skill">
                            <p>HTML & CSS</p> <hr style={{width: "50%"}}/>
                        </div>

                        <div className="about-skill">
                            <p>JavaScript</p> <hr style={{width: "50%"}}/>
                        </div>

                        <div className="about-skill">
                            <p>React Js</p> <hr style={{width: "50%"}}/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default About;
