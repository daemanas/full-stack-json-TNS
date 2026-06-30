
import React, { useState } from 'react';
import { redirect, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';

const Form = () => {

    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        number: '',
        discription: '',
        date: ''
    })
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }
    const handleFormSubmit =  (e) => {
        e.preventDefault();
        // Handle form submission logic here
        console.log("submit button")
        fetch('http://localhost:5000/api/form', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        })
        .then(response => response.json())
        .then(data => {
            setFormData({
                name: "",
                number: "",
                discription: "",
                date: "",
            });
            navigate('/'); // Redirect to the home page after successful submission
        })
        .catch(error => {
            console.error('Error submitting form:', error);

        });
         
    };
    return (
        <div>
            <h1>Form</h1>
            <center>
                <form method="POST" onSubmit={handleFormSubmit} >
                    <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name" required />
                    <br />
                    <br />
                    <input 
                    type="number" 
                    name="number" 
                    value={formData.number}
                    onChange={handleChange}
                    placeholder="Enter your number" 
                    required />
                    <br />
                    <br />
                    <input 
                    
                    type="text" 
                    name="discription" 
                    value={formData.discription}
                    onChange={handleChange}
                    placeholder="Enter your discription" 
                    required />
                    <br /><br />
                    <input 
                    type="date" 
                    name="date" 
                    value={formData.date}
                    onChange={handleChange}
                    required />
                    <br /><br />

                    <button type="submit">Submit</button>   
                </form>
            </center>
        </div>
    )
}

export default Form