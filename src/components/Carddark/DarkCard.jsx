import React from 'react'
import './DarkCard.css'


function DarkCard({icon, title, color}) {
  return (

        <div className='dark-card-container text-center mt-2 mr-2 ml-2 mb-2'>
            <div className='dark-card-icon-div' style={{color}}> 
                {icon}

            </div>
            <div className='dark-card-detail-section mt-2'>
                <h2 className='dark-card-heading'>{title}</h2>
            </div>
        
        </div>

  )
}

export default DarkCard
