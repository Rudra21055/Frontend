import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Signup() {
    const [values, setValues] = useState({ username: "", email: "", password: "" });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post("https://investo-backend-wdji.onrender.com/auth/signup", values);
            alert("Welcome to Investo! Account created successfully.");
            window.location.href = "/login";
        } catch (err) {
            alert("Signup failed! Try a different email.");
        }
    };

    return (
        <div className="container-fluid vh-100 d-flex align-items-center justify-content-center" style={{ backgroundColor: "#f4f7f9" }}>
            <div className="card shadow border-0 p-5" style={{ width: "100%", maxWidth: "450px", borderRadius: "20px" }}>
                <div className="text-center mb-5">
                    <h1 className="fw-bolder text-primary mb-2" style={{ fontSize: "2.5rem", letterSpacing: "-1px" }}>Investo</h1>
                    <p className="text-muted fs-5">Start your journey today</p>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="form-label small fw-bold text-uppercase text-muted">Username</label>
                        <input type="text" className="form-control form-control-lg border-0 shadow-sm" style={{ backgroundColor: "#f8f9fa", fontSize: "1rem" }} 
                            placeholder="Enter UserName " onChange={e => setValues({...values, username: e.target.value})} required />
                    </div>
                    <div className="mb-4">
                        <label className="form-label small fw-bold text-uppercase text-muted">Email Address</label>
                        <input type="email" className="form-control form-control-lg border-0 shadow-sm" style={{ backgroundColor: "#f8f9fa", fontSize: "1rem" }} 
                            placeholder="name@investo.com" onChange={e => setValues({...values, email: e.target.value})} required />
                    </div>
                    <div className="mb-5">
                        <label className="form-label small fw-bold text-uppercase text-muted">Password</label>
                        <input type="password" className="form-control form-control-lg border-0 shadow-sm" style={{ backgroundColor: "#f8f9fa", fontSize: "1rem" }} 
                            placeholder="••••••••" onChange={e => setValues({...values, password: e.target.value})} required />
                    </div>
                    <button type="submit" className="btn btn-primary btn-lg w-100 fw-bold py-3 shadow" style={{ borderRadius: "12px", transition: "0.3s" }}>
                        Create My Account
                    </button>
                </form>
                <div className="text-center mt-4">
                    <p className="mb-0 text-muted">Already have an account? <Link to="/login" className="text-primary fw-bold text-decoration-none">Log In</Link></p>
                </div>
            </div>
        </div>
    );
}
export default Signup;