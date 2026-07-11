import React from 'react'
import MusicPlayer from '../assets/musicplayer.jpg'
import Emergency from '../assets/emergency.jpg'
import Browser from '../assets/browser.png'
import ProjectCard from '../components/ProjectCard/ProjectCard'
import './ProjectSection.css';

function ProjectSection() {

    const projects = [
        {
            image: MusicPlayer,
            title: "Web Music Player",
            url: "https://divimusicplayer.netlify.app",
            description: "A sleek and responsive web-based music player built with modern web technologies. It allows users to play, pause, and manage their favorite tracks with an intuitive interface and smooth animations."
        },
         {
            image: Emergency,
            title: "Emergency Communication",
            url: "https://emergencycommunication.netlify.app",
            description: "A multilingual emergency communication app enabling quick alerts through pictogram icons, voice messages, and real-time location sharing for effective response during crises."
        },
         {
            image: Browser,
            title: "Browser Monitor System",
            url: "https://browser-based-monitor-system.netlify.app/",
            description: "A browser-based performance monitoring dashboard that tracks Event Loop Lag, FPS, and Memory Usage in real time. It features interactive graphs and stress-testing tools to help understand JavaScript runtime behavior and browser performance."
        }
    ]
  return (
    <div>
        <div className='project-container fluid-container'>
            <h1 className='project-section-heading text text-center text-white'>Projects & Solutions</h1>
            <div className='row g-4 justify-content-center'>
              {
                projects.map((project, index) => (
                    <div className='col-12 col-md-6 col-lg-4' key={index}>
                        <ProjectCard 
                            image={project.image}
                            title={project.title}
                            description={project.description}
                            url = {project.url}
                        />    
                    </div>
                ))
              }
            </div>
        </div>
      
    </div>
  )
}

export default ProjectSection
