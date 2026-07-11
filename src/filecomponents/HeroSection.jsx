import React from 'react'
import { FiArrowDownCircle} from 'react-icons/fi';
import Navbar from '../components/Navbar/Navbar'
import './HeroSection.css'
import Button from '../components/Button/Button'
import { useState } from 'react'
import personImg from '../assets/demoimg.jpeg'
import { FaLinkedin } from 'react-icons/fa';
import { FaGithub } from 'react-icons/fa';
import { motion } from "framer-motion";

function HeroSection() {
  const handleClick = () => {
    window.open("./public/Divyansh_Chouhan_Resume_2026_june.pdf")
  }

  const[open, setOpen] = useState(false)


  const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const imageVariant = {
  hidden: {
    opacity: 0,
    x: 80,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

  return (
    <div>
        <Navbar></Navbar>
        <div className='fluid-container  mt-3'>
            <div className='row'>
                <div className='col-12 col-md-6 bg side1 p-5'>
                  <div className='mt-3'>
                  <h1 className='name-heading mt-5'>Hi, I'm <span className='highlighted-word mb-3'>Divyansh Chouhan</span></h1>
                  <p className='tagline mb-3'><span className='highlighted-word'>MERN</span> Stack Developer</p>
                  <p className='about-description mb-3'>Passionate about building scalable digital products, I work with modern stacks like React, Node.js, and cloud platforms. 
                    With hands-on industry experience, I strive to solve real-world challenges through code and design.</p>
                </div>
                <div className='d-flex w-100'>
                  <Button><a href="#projects" className="view-project-link">View Projects</a></Button>
                  <Button id = "resume-button" onClick = {handleClick}>
                    <span className='d-flex align-items-center gap-2'>
                      <FiArrowDownCircle role='presentation'></FiArrowDownCircle>
                      Resume
                    </span>
                  </Button>
                  
                </div>

                <div className='social-media d-flex '>
                  <div className='icon-container'>
                      <p onClick={() => window.open("https://www.linkedin.com/in/contact-divyansh", "_blank")}><FaLinkedin /></p> 
                  </div>
                  <div className='icon-container'>
                      <p onClick={() => window.open("https://github.com/divyanshchouhan-code", "_blank")}><FaGithub /></p> 
                  </div>
                     
                      
                </div>
               </div> 
                <div className='col-12 col-md-6 bg side2'>
                  <div className='d-flex justify-content-center align-items-center'>
                      <img src= {personImg} alt="Profile" className='profile-img'></img>
                  </div>
                </div>
            </div>

        </div>
      
    </div>
  )
}

export default HeroSection
