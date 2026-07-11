import React from 'react'
import { DiJavascript } from 'react-icons/di';
import { FaReact } from 'react-icons/fa';
import { FaNodeJs } from 'react-icons/fa6';
import { SiMongodb } from 'react-icons/si';
import Card from '../components/Card/Card.jsx'
import DarkCard from '../components/Carddark/DarkCard.jsx'
import './Skills.css'

function Skills() {
  return (
    <div>
        <div className='skill-container fluid-container p-5'>
            <div className='row'>
                <div className='col-12 col-md-6 photo-section mt-3'>
                    <h2 className='skills-heading'>Skills</h2>
                    <div className='box1 d-flex justify-content-center align-item-center mb-4 '>
                        <Card icon = {<DiJavascript />} title={"JavaScript"} color={"yellow"}/>
                        <DarkCard icon = {<FaReact />} title={"React JS"} color={"#0bc7c0"}/>
                    </div>
                    <div className='box2  d-flex justify-content-center align-item-center'>
                        <DarkCard icon = {<FaNodeJs />} title={"Node JS"} color = {"green"} />
                        <Card icon = {<SiMongodb />} title={"Mongo DB"} color = {"green"} />
                    </div>
                </div>
                <div className='col-12 col-md-6 about-me-description mt-3 p-3'>
                    <h2 className='about-me-heading'>About me</h2>
                    <p className='who-am-i'>Who Am I</p>
                    <p className='About-me-description'>I’m <span className='highlighted-word'>Divyansh Chouhan</span> a <span className='bold-heading'>MERN Stack Developer</span> passionate about building scalable, secure, 
                        and user-centric web applications. With hands-on experience from my internship, 
                        I’ve developed REST APIs, integrated real-time features, and optimized performance across the stack. 
                        I aim to create solutions that not only work efficiently but also deliver meaningful impact to users and businesses.</p>
                </div>
            </div>

        </div>
      
    </div>
  )
}

export default Skills
