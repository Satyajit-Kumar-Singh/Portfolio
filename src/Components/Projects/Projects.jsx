import React from 'react'
import './Projects.css'

const projects_Data = [
    {
        id: 1,
        pn: "project 1",
        title: "Portfolio Website",
        disc: "Build with React Js"
    },

    {
        id: 2,
        pn: "project 2",
        title: "Wether App",
        disc: "Build with HTML CSS and JavaScript"
    }
]

export const Projects = () => {
  return (
    <div id='projects' className='projects'>
        <div className="project-title">
            <h1>My Projects</h1>
        </div>
        <div className="project-container">
            {projects_Data.map( (project)=>{
                return <div key={project.id} className="projects-formate">
                    <h3>{project.pn}</h3>
                    <h2>{project.title}</h2>
                    <p>{project.disc}</p>
                    <div className="projects-readmore">
                        {/* <p>Read More</p> */}
                    </div>
                </div>
            })}
        </div>
    </div>
  )
}
