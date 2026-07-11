import React from 'react'
import './Hamburger.css'

function Hamburger({isOpen, toggleMenu}) {
  return (
    <div>
        <button className = {`hamburger-icon ${isOpen? 'open': ''}`} onClick={toggleMenu} aria-label='Toggle-menu'>
            <div className='bar1'></div>
            <div className='bar2'></div>
            <div className='bar3'></div>
        </button>
      
    </div>
  )
}

export default Hamburger
