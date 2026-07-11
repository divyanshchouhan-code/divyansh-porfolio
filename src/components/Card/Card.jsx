import React from 'react'
import './Card.css'


function Card({ icon, title, color }) {
  return (
    <div className="card-container text-center">
      <div className="icon-div" style={{ color }}>
        {icon}
      </div>
      <h2 className="card-heading">{title}</h2>
    </div>
  );
}


export default Card
