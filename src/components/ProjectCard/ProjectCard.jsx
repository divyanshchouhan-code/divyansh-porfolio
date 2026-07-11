import React from 'react'
import projectImg from '../../assets/project.jpg'
import { FaLongArrowAltRight } from 'react-icons/fa';
import './ProjectCard.css';


function ProjectCard({image = projectImg, 
    description = "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptatum facilis earum quia aperiam, doloribus ea. Itaque debitis corporis magnam animi, culpa doloribus recusandae, architecto a maxime suscipit tempora nobis natus?", 
    title = "Web Dev Music Player", 
    url = "https://divilandingpage.netlify.app",
    icon = <FaLongArrowAltRight />}) {
  return (
    <div>
        <div className = "project-card-container">
            <div className='project-card-image'>
                <img src = {image} alt='img' className='project-card-img'></img>
            </div>
            <div className='text-container'>
                <h2 className = "project-card-title mt-2">{title}</h2>
                <p className='project-card-description'>{description}</p>
                
            </div>
            <p onClick={() => window.open(url , "_blank")}  className='visit-site'>Visit site
                {icon}

            </p>

        </div>
      
    </div>
  )
}

export default ProjectCard
