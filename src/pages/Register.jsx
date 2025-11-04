import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Register = () => {
    const navigate = useNavigate();
    const [formData, setFormData]= useState({
        email: '',
        password: '',
        fullname: '',
    })
    const handleChange=(e)=>{
        const { name, value } = e.target;
        setFormData((prev) => ({
        ...prev,
        [name]: value,
        }));    
    }    
    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post(process.env.REACT_APP_API_BACKEND + "user/register", formData)
            .then(() => {
                alert("register success");
                navigate('/login');
            })
            .catch((err) => {
                alert("register failed: " + err.message);
            });
    };
  return (
        <div >
        <form onSubmit={handleSubmit}>
            <div className="form-group">
            <label htmlFor="fullname">Full Name</label>
            <input
              type="text"
              id="fullname"
              name="fullname"
              value={formData.fullname}
              onChange={handleChange}
              required
              className="form-control"
              placeholder="Enter your full name"
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="form-control"
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="form-control"
              placeholder="Enter your password"
            />
          </div>
          
          <button type="submit" className="btn btn-primary">
            Register
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Don't have an account?{' '}
            <Link to="/login">Login here</Link>
          </p>
        </div>
    </div>
  )
}

export default Register