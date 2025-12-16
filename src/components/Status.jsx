import React, { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'aos/dist/aos.css';
import AOS from 'aos';
import '../assets/style/style.css';
import { Link } from 'react-router-dom';

const Status = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
            easing: 'ease-out-cubic'
        });
    }, []);

    const services = [
        { id: 1, name: "Store Frontend", status: "Operational", color: "text-success", icon: "bi-check-circle-fill" },
        { id: 2, name: "Authentication API", status: "Operational", color: "text-success", icon: "bi-check-circle-fill" },
        { id: 3, name: "Download Servers (NA)", status: "Operational", color: "text-success", icon: "bi-check-circle-fill" },
        { id: 4, name: "Download Servers (EU)", status: "Operational", color: "text-success", icon: "bi-check-circle-fill" },
        { id: 5, name: "Download Servers (ASIA)", status: "Maintenance", color: "text-warning", icon: "bi-tools" },
        { id: 6, name: "Multiplayer Matchmaking", status: "Operational", color: "text-success", icon: "bi-check-circle-fill" },
        { id: 7, name: "User Profiles", status: "Operational", color: "text-success", icon: "bi-check-circle-fill" },
        { id: 8, name: "Payment Gateway", status: "Operational", color: "text-success", icon: "bi-check-circle-fill" },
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

            {/* Main Status Content */}
            <div className="container page-content-wrapper">
                <div className="text-center mb-5" data-aos="fade-down">
                    <h1 className="section-title">Server <span>Status</span></h1>
                    <p className="text-white-50 mt-2">Real-time performance and availability monitoring.</p>
                </div>

                <div className="row justify-content-center">
                    <div className="col-lg-8" data-aos="zoom-in">
                        {/* Overall Status Card */}
                        <div className="p-4 rounded mb-5 text-center bg-success bg-opacity-10 border border-success">
                            <div className="display-1 text-success mb-3"><i className="bi bi-shield-check"></i></div>
                            <h2 className="text-white">All Systems Operational</h2>
                            <p className="text-white-50 mb-0">No major incidents reported in the last 24 hours.</p>
                        </div>

                        {/* Detailed Services List */}
                        <div className="p-4 rounded" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)' }}>
                            <h4 className="mb-4">Service Details</h4>
                            <div className="list-group list-group-flush">
                                {services.map((service, index) => (
                                    <div className="list-group-item bg-transparent text-white border-secondary d-flex justify-content-between align-items-center px-0 py-3" key={service.id}>
                                        <div className="d-flex align-items-center">
                                            <span className="fs-5 me-3 text-white-50">{index + 1}.</span>
                                            <span className="fw-medium">{service.name}</span>
                                        </div>
                                        <div className={`d-flex align-items-center ${service.color}`}>
                                            <span className="me-2">{service.status}</span>
                                            <i className={`bi ${service.icon}`}></i>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Incident History (Static Mock) */}
                        <div className="mt-5">
                            <h4 className="mb-3">Recent Incidents</h4>
                            <div className="alert alert-dark border-secondary d-flex align-items-start">
                                <i className="bi bi-info-circle-fill text-info fs-4 me-3 mt-1"></i>
                                <div>
                                    <h6 className="alert-heading text-info">Scheduled Maintenance - Dec 10, 2024</h6>
                                    <p className="mb-0 text-dark small">Completed: We performed scheduled database upgrades. All services are back to normal.</p>
                                </div>
                            </div>
                        </div>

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

export default Status;
