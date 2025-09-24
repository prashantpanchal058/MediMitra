import React from "react";
import { useNavigate } from "react-router-dom";

const SignupPage = () => {
    const navigate = useNavigate();

    return (
        <div
            className="d-flex justify-content-center align-items-center"
            style={{ height: "100vh", background: "linear-gradient(135deg, #43cea2, #185a9d)" }}
        >
            <div
                className="card shadow-lg"
                style={{ maxWidth: "950px", borderRadius: "20px", overflow: "hidden" }}
            >
                <div className="row g-0">

                    {/* Left side info */}
                    <div
                        className="col-md-6 d-flex flex-column justify-content-center text-white p-5"
                        style={{ background: "linear-gradient(135deg, #00b09b, #96c93d)" }}
                    >
                        <h2 className="mb-4 fw-bold">Join HealthMitra</h2>
                        <p className="lead">
                            Be part of a trusted health assistant platform that empowers
                            you with the right knowledge at the right time.
                        </p>
                        <ul className="mt-3">
                            <li>🤖 24/7 AI health guidance</li>
                            <li>🌍 Multilingual support for everyone</li>
                            <li>📊 Personalized prevention & reminders</li>
                            <li>🏥 Quick access to nearby health facilities</li>
                        </ul>
                        <p className="small mt-4 opacity-75">
                            Together, let’s make healthcare accessible for all.
                        </p>
                    </div>

                    {/* Right side signup form */}
                    <div className="col-md-6 bg-light d-flex flex-column justify-content-center p-5">
                        <h3 className="mb-4 fw-semibold text-center">Create Account</h3>
                        <form>
                            <div className="mb-3">
                                <label className="form-label">Full Name</label>
                                <input type="text" className="form-control" placeholder="Enter your name" required />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Email address</label>
                                <input type="email" className="form-control" placeholder="Enter your email" required />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Password</label>
                                <input type="password" className="form-control" placeholder="Enter your password" required />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Confirm Password</label>
                                <input type="password" className="form-control" placeholder="Re-enter password" required />
                            </div>
                            <button
                                type="submit"
                                className="btn btn-success w-100 mt-3"
                                onClick={(e) => {
                                    e.preventDefault();
                                    navigate("/"); // After signup redirect to home/login
                                }}
                            >
                                Sign Up
                            </button>
                            <p className="text-center mt-3">
                                Already have an account?{" "}
                                <a href="/" className="text-decoration-none">Login</a>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignupPage;
