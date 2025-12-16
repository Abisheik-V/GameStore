import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'aos/dist/aos.css';
import AOS from 'aos';
import '../assets/style/style.css';
import { Link } from 'react-router-dom';

const Login = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
            easing: 'ease-out-cubic'
        });
    }, []);

    const [isFlipped, setIsFlipped] = useState(false);

    const handleFlip = () => {
        setIsFlipped(!isFlipped);
    };

    return (
        <div className="game-store-page">
            {/* Snowfall Effect */}
            <div className="snow-container">
                {[...Array(50)].map((_, i) => (
                    <div key={i} className="snow"></div>
                ))}
            </div>

            {/* Navbar */}
            <nav className="navbar navbar-expand-lg fixed-top">
                <div className="container">
                    <Link className="navbar-brand" to="/">
                        Game<span>Store</span>
                    </Link>
                    <button className="navbar-toggler navbar-dark" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav ms-auto align-items-center">
                            <li className="nav-item">
                                <Link className="nav-link" to="/">Home</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/store">Store</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/library">Library</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/community">Community</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/support">Support</Link>
                            </li>
                            <li className="nav-item ms-lg-3">
                                <Link className="btn btn-primary-custom" to="/login">Login</Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>

            {/* 3D Cube Login/Signup Form */}
            <div className="login-page">
                <div className={`cube-container ${isFlipped ? 'show-signup' : ''}`}>

                    {/* Front Face: Login */}
                    <div className="cube-face face-front">
                        <h2 className="login-title text-center">Welcome Back</h2>
                        <form>
                            <div className="form-floating mb-3">
                                <input type="email" className="form-control" id="loginEmail" placeholder="name@example.com" />
                                <label htmlFor="loginEmail">Email address</label>
                            </div>
                            <div className="form-floating mb-4">
                                <input type="password" className="form-control" id="loginPassword" placeholder="Password" />
                                <label htmlFor="loginPassword">Password</label>
                            </div>
                            <button type="button" className="btn btn-primary-custom w-100 btn-lg mb-3">Login</button>
                            <div className="text-center">
                                <span className="text-white-50">Don't have an account? </span>
                                <button type="button" className="btn btn-link text-primary text-decoration-none fw-bold" onClick={() => setIsFlipped(true)}>Sign Up</button>
                            </div>
                        </form>
                    </div>

                    {/* Right Face: Signup */}
                    <div className="cube-face face-right">
                        <h2 className="login-title text-center">Join the Squad</h2>
                        <form>
                            <div className="form-floating mb-3">
                                <input type="text" className="form-control" id="signupName" placeholder="Username" />
                                <label htmlFor="signupName">Username</label>
                            </div>
                            <div className="form-floating mb-3">
                                <input type="email" className="form-control" id="signupEmail" placeholder="name@example.com" />
                                <label htmlFor="signupEmail">Email address</label>
                            </div>
                            <div className="form-floating mb-4">
                                <input type="password" className="form-control" id="signupPassword" placeholder="Password" />
                                <label htmlFor="signupPassword">Password</label>
                            </div>
                            <button type="button" className="btn btn-outline-light w-100 btn-lg mb-3">Create Account</button>
                            <div className="text-center">
                                <span className="text-white-50">Already have an account? </span>
                                <button type="button" className="btn btn-link text-primary text-decoration-none fw-bold" onClick={() => setIsFlipped(false)}>Login</button>
                            </div>
                        </form>
                    </div>

                </div>
            </div>

            {/* Footer */}
            <footer className="footer">
                <div className="container">
                    <div className="row">
                        <div className="col-md-4 mb-4">
                            <h5>GameStore</h5>
                            <p className="text-white-50">Your ultimate destination for digital games. Join our community and level up your gaming experience.</p>
                        </div>
                        <div className="col-md-2 mb-4">
                            <h5>Shop</h5>
                            <ul>
                                <li><Link to="/store">All Games</Link></li>
                                <li><Link to="/best-sellers">Best Sellers</Link></li>
                                <li><Link to="/new-releases">New Releases</Link></li>
                                <li><Link to="/deals">Deals</Link></li>
                            </ul>
                        </div>
                        <div className="col-md-2 mb-4">
                            <h5>Support</h5>
                            <ul>
                                <li><Link to="/help">Help Center</Link></li>
                                <li><Link to="/contact">Contact Us</Link></li>
                                <li><Link to="/refunds">Refund Policy</Link></li>
                                <li><Link to="/status">Server Status</Link></li>
                            </ul>
                        </div>
                        <div className="col-md-4 mb-4">
                            <h5>Newsletter</h5>
                            <p className="text-white-50">Subscribe to get specific updates.</p>
                            <div className="input-group mb-3">
                                <input type="text" className="form-control bg-dark border-secondary text-light" placeholder="Enter your email" aria-label="Recipient's username" />
                                <button className="btn btn-primary-custom" type="button">Subscribe</button>
                            </div>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>&copy; {new Date().getFullYear()} GameStore. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Login;
