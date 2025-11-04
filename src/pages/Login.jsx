import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    axios.post(process.env.REACT_APP_API_BACKEND + "user/login", formData)
      .then((res) => {
        if (res.data && res.data.data && res.data.data.token) {
          login(res.data.data, res.data.data.token);
          navigate('/dashboard');
          alert("Login success");
        } else {
          throw new Error('No token received');
        }
      })
      .catch((err) => {
        alert("Login failed: " + err.message);
        console.log(err);
      })
      .finally(() => {
        setLoading(false);
      });
  };
  return (
        <div >
        <form onSubmit={handleSubmit}>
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
            Login
          </button>
        </form>

        <div className="auth-footer">
          <p>
            <Link to="/Register">Register here</Link>
          </p>
        </div>
    </div>
  )
}

export default Login