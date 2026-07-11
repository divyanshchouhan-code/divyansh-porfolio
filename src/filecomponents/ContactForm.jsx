import React from 'react'
import { useState } from 'react';
import Button from '../components/Button/Button.jsx'
import './ContactForm.css';

function ContactForm() {
    const[name, setName] = useState('');
    const[email, setEmail] = useState('');
    const[message, setMessage] = useState('')
    const[submitMessage, setSubmitMessage] = useState('')
    const[nameErrorMessage, setNameErrorMessage] = useState(null);
    const[emailErrorMessage, setEmailErrorMessage] = useState(null);


    const validateName = (name) => {
        if(name.trim() === ''){
            return "Name is required"
        }
        else {
            return null;
        }
    }


    const validateEmail = () => {
        const re = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;

        if(!re.test(String(email).toLowerCase())){
            return "Invalid Email Format"
        }else {

            return null;
        }
    }


    const handleNameChange = (e) => {
      setName(e.target.value);
      const error = validateName(e.target.value);
      setNameErrorMessage(error);
    }

    const handleEmailChange = (e) => {
        setEmail(e.target.value);
        const err = validateEmail(e.target.value);
        setEmailErrorMessage(err);

    }

    const handleSubmit = async (e) => {
    e.preventDefault();

    const nameErr = validateName(name);
    const emailErr = validateEmail(email);

    setNameErrorMessage(nameErr);
    setEmailErrorMessage(emailErr);

    if (nameErr || emailErr) {
        setSubmitMessage("");
        return;
    }

    try {
        const response = await fetch("http://localhost:5000/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email, message })
        });

        if (!response.ok) {
            throw new Error("Failed");
        }

        setSubmitMessage("Form Submitted Successfully!");
        setName("");
        setEmail("");
        setMessage("");

        setTimeout(() => setSubmitMessage(""), 3000);
    } catch (err) {
        setSubmitMessage("Submission Failed");
    }
};


  return (
    
    <div className='mt-5 mb-5 p-5'>
        <h1 className='text text-center any-query'>Any Query</h1>
        <div className = "contact-form-container container  d-flex justify-content-center mt-5">
            
            <div className='row'>
                
                <div className='col-12 mt-5'>
                    <h1 className='contact-form-heading mt-5'>Contact Me</h1>
                    <div>
                       {submitMessage &&  <p className='submit-message'>{submitMessage}</p>}
                    </div>
                    <form onSubmit={handleSubmit}>
                        
                        <div className='form-group mt-3'>
                            <label>Name</label>
                            <input type='text' name='name' value={name} className='mt-2 input-box' onChange={handleNameChange}></input>
                            {nameErrorMessage && <span className='error-message'>{nameErrorMessage}</span>}
                        </div>
                        <div className='form-group mt-3'>
                            <label>Email</label>
                            <input type='email' name='email' value={email} className='mt-2 input-box' onChange={handleEmailChange}></input>
                            {emailErrorMessage && <span className='error-message'>{emailErrorMessage}</span>}
                        </div>
                        <div className='form-group mt-3'>
                            <label>Message</label>
                            <textarea type='text' name='message' value={message} className='mt-2 input-box' onChange={(e) => setMessage(e.target.value)} required></textarea>
                        </div>
                        <div className='mt-4'>
                             <Button type = 'submit'>Submit</Button>
                        </div>
                       
                    </form>


                </div>
            </div>
        </div>
    </div>
  )
}

export default ContactForm
