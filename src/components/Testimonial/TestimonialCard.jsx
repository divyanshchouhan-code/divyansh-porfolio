import React from 'react'
import personImg from '../../assets/demoimg.jpg'
import './TestimonialCard.css'

function TestimonialCard({
    image = personImg,
    name =  "John Doe",
    designation = "CEO",
    description = "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Deleniti quis totam delectus soluta ex et distinctio eius, aut explicabo dolorum suscipit repellendus harum laborum amet sequi libero perspiciatis, consectetur blanditiis."

}) {
  return (
   
     
            <div className='testimonial-card text-center'>
                <div className='img-section'>
                    <img src= {image} alt='img' className='testimonial-card-img'></img>
                </div>
                <div className='text-description'>
                    <h2 className='testimonial-card-name-heading'>{name}</h2>
                    <h4 className='testimonial-card-designation'>{designation}</h4>
                    <p className='testimonial-card-description'>{description}</p>
                </div>

            </div>

  )
}

export default TestimonialCard
