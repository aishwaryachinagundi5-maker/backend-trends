import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify';

const BASE_URL = import.meta.env.VITE_BASE_URL;

const Login = () => {
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("")
    const navigate = useNavigate();

    const login = async () => {
    if (!email || !password) {
        toast.warning("Please fill all details");
        return;
    }

    try {
        const response = await axios.post(
            `${BASE_URL}/login`,
            { email, password }
        );

        if (typeof response.data === 'string') {
            toast.error(response.data);
        } 
        else if (response.data && response.data.token) {
            localStorage.setItem("token", response.data.token);
            localStorage.setItem("email", email);

            toast.success("Login Successfully!");

            setTimeout(() => {
                navigate("/home");
            }, 1500);
        } 
        else {
            toast.error(response.data?.message || "Login failed");
        }
    } catch (e) {
        toast.error("Error logging in: " + e.message);
    }
};

  return (
    <div className="auth-container">
        <div className="auth-card">
                  <br />
            <p className="auth-subtitle">Login to your Trends account</p>
             <br />
            <div className="auth-form-group">
                <label>Email : </label>
                <input 
                    type="email" 
                    className="auth-input" 
                    placeholder='email@gmail.com' 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </div>
            <br />
            <br />

            <div className="auth-form-group">
                <label>Password : </label>
                <input 
                    type="password" 
                    className="auth-input" 
                    placeholder='Enter your password' 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </div>
             <br />
             <br />


            <button className="auth-button" onClick={login}>Login</button>

            <p className="auth-footer">
                Don't have an account? 
                <Link to="/signin">Sign in</Link>
            </p>
        </div>
    </div>
  )
}

export default Login