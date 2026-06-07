import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const BASE_URL = import.meta.env.VITE_BASE_URL;

const Signin = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const signin = async () => {
        if (!name || !email || !password) {
            
            toast.success("Please fill details");
            return;
        }

        try {
            const response = await axios.post(`${BASE_URL}/signin`,
                { name, email, password }
            );

            const data = response.data;

            if (data?.userdata) {
                
                toast.success("Account Created Successfully");
                navigate("/");
                return;
            }

            
            toast.warning(data?.message || "Enter correct email or password");

        } catch (error) {
            const msg =
                error.response?.data?.message ||
                error.response?.data ||
                error.message;

            
            toast.error("Error: " + msg);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h1>Create Account</h1>
                <br />
                <p className="auth-subtitle">Welcome to Trends</p>

                <div className="auth-form-group">
                    <label>Full Name : </label>
                    <input
                        type="text"
                        className="auth-input"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>
                <br />
                <br />

                <div className="auth-form-group">
                    <label>Email : </label>
                    <input
                        type="email"
                        className="auth-input"
                        placeholder="Enter your email"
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
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
                <br />
                <br />
                <button className="auth-button" onClick={signin}>
                    Signin
                </button>

                <p className="auth-footer">
                    Already have an account?{" "}
                    <Link to="/">Login</Link>
                </p>
            </div>
        </div>
    );
};

export default Signin;