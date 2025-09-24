import React from "react";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
    const navigate = useNavigate();

    return (
        <div
            className="d-flex justify-content-center align-items-center"
            style={{ height: "100vh", background: "linear-gradient(135deg, #43cea2, #185a9d)" }}
        >
            <div className="card shadow-lg" style={{ maxWidth: "950px", borderRadius: "20px", overflow: "hidden" }}>
                <div className="row g-0">

                    {/* Left side info */}
                    <div
                        className="col-md-6 d-flex flex-column justify-content-center text-white p-5"
                        style={{ background: "linear-gradient(135deg, #11998e, #38ef7d)" }}
                    >
                        <h2 className="mb-4 fw-bold">HealthMitra Chatbot</h2>
                        <p className="lead">
                            Your AI-powered health assistant for quick guidance on
                            common diseases, preventive care, vaccination reminders,
                            and nearby health facilities.
                        </p>
                        <ul className="mt-3">
                            <li>🩺 Ask health questions in your language</li>
                            <li>💉 Get vaccination & outbreak alerts</li>
                            <li>🏥 Find nearby hospitals & doctors</li>
                        </ul>
                        <p className="small mt-4 opacity-75">
                            Secure • Reliable • Available 24/7
                        </p>
                    </div>

                    {/* Right side login form */}
                    <div className="col-md-6 bg-light d-flex flex-column justify-content-center p-5">
                        <h3 className="mb-4 fw-semibold text-center">Login</h3>
                        <form>
                            <div className="mb-3">
                                <label className="form-label">Email address</label>
                                <input type="email" className="form-control" placeholder="Enter your email" required />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Password</label>
                                <input type="password" className="form-control" placeholder="Enter your password" required />
                            </div>
                            <button
                                type="submit"
                                className="btn btn-success w-100 mt-3"
                                onClick={(e) => {
                                    e.preventDefault();
                                    navigate("/");
                                }}
                            >
                                Login
                            </button>
                            <p className="text-center mt-3">
                                <a href="/signup" className="text-decoration-none">New user? Sign up</a>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
