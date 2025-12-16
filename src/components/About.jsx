import React, { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'aos/dist/aos.css';
import AOS from 'aos';
import '../assets/style/style.css';
import { Link } from 'react-router-dom';

const About = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
            easing: 'ease-out-cubic'
        });
    }, []);

    const stats = [
        { id: 1, label: "Active Players", value: "10M+", icon: "👥" },
        { id: 2, label: "Games Available", value: "5000+", icon: "🎮" },
        { id: 3, label: "Countries", value: "150+", icon: "🌍" },
        { id: 4, label: "Satisfaction", value: "99%", icon: "⭐" },
    ];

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

            {/* Main About Content */}
            <div className="container page-content-wrapper">
                <div className="text-center mb-5" data-aos="fade-down">
                    <h1 className="section-title">About <span>GameStore</span></h1>
                    <p className="text-white-50 mt-2">Leveling up the way you discover and play games.</p>
                </div>

                {/* Mission Section */}
                <div className="row justify-content-center mb-5">
                    <div className="col-lg-8 text-center" data-aos="zoom-in">
                        <div className="p-5 rounded" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)' }}>
                            <h3 className="mb-4">Our Mission</h3>
                            <p className="lead text-white-50">
                                GameStore was built by gamers, for gamers. We believe in a world where access to the best digital entertainment is instant, secure, and community-driven.
                                Our mission is to provide a seamless platform where you can find your next adventure, connect with friends, and support the developers you love.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="row g-4 mb-5">
                    {stats.map((stat, index) => (
                        <div className="col-6 col-md-3" key={stat.id} data-aos="fade-up" data-aos-delay={index * 100}>
                            <div className="text-center p-4 rounded h-100" style={{ background: 'var(--darker-bg)', border: '1px solid var(--glass-border)' }}>
                                <div className="display-4 mb-2">{stat.icon}</div>
                                <h2 className="fw-bold text-primary">{stat.value}</h2>
                                <p className="text-white-50 mb-0">{stat.label}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Story/Timeline */}
                <div className="row justify-content-center">
                    <div className="col-lg-10" data-aos="fade-up">
                        <h3 className="text-center mb-4">Our Journey</h3>
                        <div className="p-4 rounded" style={{ background: 'linear-gradient(45deg, #1a1a1a, #2a2a2a)' }}>
                            <div className="d-flex flex-column gap-4">
                                <div className="d-flex">
                                    <div className="me-4 text-primary fw-bold" style={{ minWidth: '80px' }}>2020</div>
                                    <div>
                                        <h5 className="mb-1">The Beginning</h5>
                                        <p className="text-white-50 mb-0">GameStore launched with a curated library of 50 indie titles.</p>
                                    </div>
                                </div>
                                <div className="d-flex">
                                    <div className="me-4 text-primary fw-bold" style={{ minWidth: '80px' }}>2022</div>
                                    <div>
                                        <h5 className="mb-1">Going Global</h5>
                                        <p className="text-white-50 mb-0">Expanded to 50 countries and introduced regional pricing.</p>
                                    </div>
                                </div>
                                <div className="d-flex">
                                    <div className="me-4 text-primary fw-bold" style={{ minWidth: '80px' }}>2024</div>
                                    <div>
                                        <h5 className="mb-1">Next Gen</h5>
                                        <p className="text-white-50 mb-0">Integrating cloud gaming and community tournament features.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Join Team Call to Action */}
                <div className="text-center mt-5 mb-4" data-aos="zoom-in" data-aos-delay="200">
                    <h4 className="mb-3">Want to join our quest?</h4>
                    <Link to="/contact" className="btn btn-primary-custom rounded-pill px-4">Work With Us</Link>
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

export default About;
