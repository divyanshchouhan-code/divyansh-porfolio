import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import TestimonialCard from '../components/Testimonial/TestimonialCard';
import bugsbonImg from '../assets/bugsbon-logo.jpg'
import ayushImg from '../assets/ayush-img.jpeg'
import harshImg from '../assets/harsh-img.jpeg'
import './TestimonialPage.css';

const testimonials = [
  {
    image: bugsbonImg,
    name: "Kundan Singh Panwar",
    designation: "CEO & Founder - Bugsbon",
    description: "Divyansh Chouhan is a dedicated and quick learner with a strong ability to adapt to new technologies. He consistently shows curiosity toward understanding concepts deeply and applies his learning effectively in practical scenarios. His work ethic is commendable—he is focused, disciplined, and approaches tasks with a sense of responsibility.Divyansh is hardworking and committed to continuous improvement. He takes feedback positively and shows clear progress over time. With his learning mindset, adaptability, and workaholic nature, he has strong potential for growth in the technology field."
  },
    {
    image: ayushImg,
    name: "Ayush Patidar",
    designation: "SDE-Bugsbon",
    description: "Working alongside Divyansh Chouhan has been a great experience. He is not just a skilled developer but also a very reliable teammate who knows how to get the job done right. I’ve seen him handle tough coding challenges and tight deadlines with a very calm and focused approach, which really helps the whole team stay on track.What I appreciate most is his willingness to help; whenever I’m stuck or need a second opinion on logic, he’s always there to brainstorm and find a solution.He’s a fast learner and a true professional who I really enjoy working with every day."
  },
    {
    image: harshImg,
    name: "Harsh Mangal",
    designation: "Friend",
    description: "Having been college friends and project partners for years, I can confidently say that Divyansh Chouhan is one of the most reliable people I know. In our technical projects, he is the go-to person for problem-solving. As my partner in the TPO cell, his communication and coordination skills have been vital to our success. He doesn’t just finish tasks; he ensures they are done with excellence."
  }

]

function TestimonialPage() {
  return (
    <>
      <div className="testimonial-container">
       <h2 className="testimonial-heading text-white text-center">What people say about me</h2>
        <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        loop={true}
        breakpoints={{
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        style={{ padding: "20px" }}
      >
        {
          testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <TestimonialCard image={item.image} name={item.name} designation={item.designation} description={item.description} />
            </SwiperSlide>
          ))
        }




      </Swiper>
      </div>
    </>
  );
}

export default TestimonialPage;
