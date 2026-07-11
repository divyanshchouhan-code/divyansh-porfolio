import React from 'react'
import {useState, useEffect} from 'react';
import { Menu, X } from 'lucide-react';
import './Navbar.css'

function Navbar() {

  const[isOpen, setIsOpen] = useState(false);
  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <div>
        <nav className='navbar navbar-css mt-3 p-3'>
            <h1 className="navbar-logo">
                <span>DC</span>
            </h1>
            <ul className= {`ul-elements ${isOpen? 'active': ''}`}>
                <li>
                    <a href="#home" onClick={closeMenu}>Home</a>
                </li>
                 <li>
                    <a href="#skills" onClick={closeMenu}>Skills</a>
                </li>
                <li>
                    <a href="#projects" onClick={closeMenu}>Projects</a>
                </li>
                
                 <li>
                    <a href="#contact" onClick={closeMenu}>Contact</a>
                </li>
                <li>
                    <a href="#footer" onClick={closeMenu}>About</a>
                </li>
            </ul>
            <button className='hamburger' onClick={() => setIsOpen(!isOpen)} aria-label='toggle-menu'>{isOpen?(
                <X size={40} className='close-icon'/>):(<Menu size={40}  className='three-bars'/>)
                }
            </button>

        </nav>

       
    </div>
  )
}

export default Navbar
