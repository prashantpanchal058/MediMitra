import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/AuthPage.css";

const AuthPage = () => {
    const [isSignUp, setIsSignUp] = useState(true);
    const navigate = useNavigate();


    const [logcredentials, logincredentials] = useState({ email: "", password: "" });
    const [credentials, setcredentials] = useState({ name: "", email: "", password: "", cpassword: "" });

    // for signup
    const handleSubmit = async (e) => {
        e.preventDefault();
        const { name, email, password, cpassword } = credentials;
        if(password !== cpassword){
            return alert("password does not match.")
        }
        
        const response = await fetch("http://localhost:8008/auth/createuser", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, email, password })
        });

        const json = await response.json()
        console.log(json)

        if (json.success) {
            //redirect
            localStorage.setItem('token', json.authtoken);
            navigate("/dashboard");// give the path for navigate
            alert("Account open cussessfully.")
        }
        else {
            alert("Invalid creadentials.")
        }
    }

    // for login
    const handlelogin = async (e) => {
        e.preventDefault();
        const response = await fetch("http://localhost:8007/auth/login", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email: logcredentials.email, password: logcredentials.password })
        });
        const json = await response.json()
        console.log(json)

        if (json.success) {
            //redirect
            localStorage.setItem('token', json.authtoken);// save token in local storage
            navigate("/dashboard");// give the path for navigate
            alert("Account open cussessfully.")
        }
        else {
            alert("Invalid creadentials.")
        }
    }

    const onChange = (e) => {
        logincredentials({ ...logcredentials, [e.target.name]: e.target.value })
    }

    const signuponChange = (e) => {
        setcredentials({ ...credentials, [e.target.name]: e.target.value })
    }


    return (
        <div className="d-flex justify-content-center align-items-center" style={{ height: "100vh", background: "linear-gradient(135deg, #43cea2, #185a9d)" }}>
            <div className={`auth-container d-flex ${isSignUp ? "signup-mode" : ""}`}>
                <div className="forms-container">
                    {/* Login form */}
                    <div className="signin-signup">
                        <form className="sign-in-form" onSubmit={handlelogin}>
                            <h2 className="title">Login</h2>
                            <input type="email" placeholder="Email" onChange={onChange} value={logcredentials.email} name="email" />
                            <input type="password" placeholder="Password" onChange={onChange} value={logcredentials.password} name="password" />
                            <button type="submit" className="btn btn-success">Login</button>
                            <p
                                className="text-center mt-3"
                                onClick={() => setIsSignUp(true)}
                                style={{ cursor: "pointer" }}
                            >
                                New user?{" "}
                                <a className="text-decoration-none">Sign up</a>
                            </p>
                        </form>
                    </div>
                </div>
                <div className="forms-container-left">
                    <div className="signin-signup">
                        <form className="sign-in-form" onSubmit={handleSubmit}>
                            <h2 className="title">Sign up</h2>
                            <input type="text" placeholder="Enter your name" name="name" id="name" onChange={signuponChange}/>
                            <input type="email" placeholder="Email" name="email" id="email" onChange={signuponChange}/>
                            <input type="password" placeholder="Password" name="password" onChange={signuponChange} id="password" minLength={5}/>
                            <input type="password" placeholder="Confirm Password" name="cpassword" onChange={signuponChange} id="cpassword" minLength={5}/>
                            <button type="submit" className="button btn" >Sign Up</button>
                            <p
                                className="text-center mt-3"
                                onClick={() => setIsSignUp(false)}
                                style={{ cursor: "pointer" }}
                            >
                                Already have an account?{" "}
                                <a className="text-decoration-none">Login</a>
                            </p>
                        </form>
                    </div>
                </div>

                <div className="overlay-container">
                    <div className="overlay col-md-6 d-flex flex-column justify-content-center text-white"
                        style={{ background: "linear-gradient(135deg, #11998e, #38ef7d)" }}>
                        <div className="overlay-panel overlay-left">
                            <h2 className="mb-4 fw-bold">HealthMitra Chatbot</h2>
                            <p className="lead">
                                Your AI-powered health assistant for quick guidance on
                                common diseases, preventive care, vaccination reminders,
                                and nearby health facilities.
                            </p>
                            <p className="small mt-4 opacity-75">
                                Secure • Reliable • Available 24/7
                            </p>
                        </div>
                        <div className="overlay-panel overlay-right object-fit-fill">
                            <h2 className="mb-4 fw-bold">HealthMitra Chatbot</h2>
                            <p className="lead">
                                Your AI-powered health assistant for quick guidance on
                                common diseases, preventive care, vaccination reminders,
                                and nearby health facilities.
                            </p>
                            <p className="small mt-4 opacity-75">
                                Secure • Reliable • Available 24/7
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthPage;
