import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

const handleLogin = async (e) => {
    e.preventDefault();
    try {
        // This line checks if you are on the internet (Production) or your computer (Local)
        const API_URL = process.env.REACT_APP_API_URL || "https://investo-backend-wdji.onrender.com";
        
        const res = await axios.post(`${API_URL}/auth/login`, { email, password });
        
        // This sends the name you got from the backend to the dashboard
        const FRONTEND_URL = window.location.origin; 
        window.location.href = `${FRONTEND_URL}/?token=${res.data.token}&username=${res.data.username}`;
    } catch (err) {
        alert("Login failed! Please check your credentials.");
    }
};

    return (
        <div className="container-fluid vh-100 d-flex align-items-center justify-content-center" style={{ backgroundColor: "#f4f7f9" }}>
            <div className="card shadow border-0 p-5" style={{ width: "100%", maxWidth: "450px", borderRadius: "20px" }}>
                <div className="text-center mb-5">
                    <h1 className="fw-bolder text-primary mb-2" style={{ fontSize: "2.5rem", letterSpacing: "-1px" }}>Investo</h1>
                    <p className="text-muted fs-5">Welcome back to the terminal</p>
                </div>
                <form onSubmit={handleLogin}>
                    <div className="mb-4">
                        <label className="form-label small fw-bold text-uppercase text-muted">Email Address</label>
                        <input type="email" className="form-control form-control-lg border-0 shadow-sm" style={{ backgroundColor: "#f8f9fa", fontSize: "1rem" }} 
                            placeholder="Enter your email" onChange={e => setEmail(e.target.value)} required />
                    </div>
                    <div className="mb-5">
                        <label className="form-label small fw-bold text-uppercase text-muted">Password</label>
                        <input type="password" className="form-control form-control-lg border-0 shadow-sm" style={{ backgroundColor: "#f8f9fa", fontSize: "1rem" }} 
                            placeholder="Enter your password" onChange={e => setPassword(e.target.value)} required />
                    </div>
                    <button type="submit" className="btn btn-primary btn-lg w-100 fw-bold py-3 shadow" style={{ borderRadius: "12px", transition: "0.3s" }}>
                        Login to Investo
                    </button>
                </form>
                <div className="text-center mt-4">
                    <p className="mb-0 text-muted">New to Investo? <Link to="/signup" className="text-primary fw-bold text-decoration-none">Sign Up</Link></p>
                </div>
            </div>
        </div>
    );
}
export default Login;