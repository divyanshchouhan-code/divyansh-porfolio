import React from 'react'
import useLenis from './hooks/useLenis';
import Cursor from "./components/Cursor/Cursor";
import Navbar from './components/Navbar/Navbar.jsx'
import Button from './components/Button/Button.jsx'
import Card from './components/Card/Card.jsx'
import { FaDatabase } from 'react-icons/fa';
import DarkCard from './components/Carddark/DarkCard.jsx'
import TestimonialCard from './components/Testimonial/TestimonialCard.jsx';
// import ProjectCard from './components/ProjectCard/ProjectCard.jsx';
import HeroSection from './filecomponents/HeroSection.jsx'
import Skills from './filecomponents/Skills.jsx'
import ProjectSection from './filecomponents/ProjectSection.jsx';
import ContactForm from './filecomponents/ContactForm.jsx';
import TestimonialPage from './filecomponents/TestimonialPage.jsx';
import Footer from './filecomponents/Footer.jsx';
import './App.css'

function App() {
  useLenis();
  return (
    <div>
      <Cursor />
      <section id="home">
        <HeroSection />
      </section>

      <section id='skills'>
        <Skills />
      </section>
      
      <section id="projects">
        <ProjectSection />
      </section>

      <section id='testimonial'>
        <TestimonialPage />
      </section>
      
      <section id="contact">
        <ContactForm />
      </section>

      <section id='footer'>
        <Footer />
      </section>
      
      
      
    </div>
  )
}

export default App
