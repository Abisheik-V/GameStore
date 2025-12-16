import React, { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'aos/dist/aos.css';
import AOS from 'aos';
import '../assets/style/style.css';
import { Link } from 'react-router-dom';

const Contact = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
            easing: 'ease-out-cubic'
        });
    }, []);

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

            {/* Main Contact Content */}
            <div className="container page-content-wrapper">
                <div className="text-center mb-5" data-aos="fade-down">
                    <h1 className="section-title">Contact <span>Us</span></h1>
                    <p className="text-white-50 mt-2">Have a question or feedback? We'd love to hear from you.</p>
                </div>

                <div className="row g-5">
                    {/* Contact Form */}
                    <div className="col-lg-7" data-aos="fade-right">
                        <div className="p-4 rounded h-100" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)' }}>
                            <h3 className="mb-4">Send us a Message</h3>
                            <form>
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <div className="form-floating mb-3">
                                            <input type="text" className="form-control bg-dark border-secondary text-white" id="contactName" placeholder="Your Name" />
                                            <label htmlFor="contactName" className="text-white-50">Your Name</label>
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="form-floating mb-3">
                                            <input type="email" className="form-control bg-dark border-secondary text-white" id="contactEmail" placeholder="name@example.com" />
                                            <label htmlFor="contactEmail" className="text-white-50">Email Address</label>
                                        </div>
                                    </div>
                                    <div className="col-12">
                                        <div className="form-floating mb-3">
                                            <input type="text" className="form-control bg-dark border-secondary text-white" id="contactSubject" placeholder="Subject" />
                                            <label htmlFor="contactSubject" className="text-white-50">Subject</label>
                                        </div>
                                    </div>
                                    <div className="col-12">
                                        <div className="form-floating mb-3">
                                            <textarea className="form-control bg-dark border-secondary text-white" placeholder="Leave a comment here" id="contactMessage" style={{ height: '150px' }}></textarea>
                                            <label htmlFor="contactMessage" className="text-white-50">Message</label>
                                        </div>
                                    </div>
                                    <div className="col-12">
                                        <button type="submit" className="btn btn-primary-custom btn-lg w-100">Send Message</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div className="col-lg-5" data-aos="fade-left">
                        <div className="p-4 rounded h-100 d-flex flex-column justify-content-center" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)' }}>
                            <h3 className="mb-4">Get in Touch</h3>

                            <div className="d-flex align-items-start mb-4">
                                <div className="fs-2 text-primary me-3"><i className="bi bi-geo-alt-fill"></i>📍</div>
                                <div>
                                    <h5 className="mb-1">Headquarters</h5>
                                    <p className="text-white-50 mb-0">123 Gaming Street, Level 99<br />Cyber City, VR 54321</p>
                                </div>
                            </div>

                            <div className="d-flex align-items-start mb-4">
                                <div className="fs-2 text-primary me-3"><i className="bi bi-envelope-fill"></i>📧</div>
                                <div>
                                    <h5 className="mb-1">Email Us</h5>
                                    <p className="text-white-50 mb-0">
                                        <a href="mailto:support@gamestore.com" className="text-decoration-none text-white-50 hover-white">support@gamestore.com</a><br />
                                        <a href="mailto:business@gamestore.com" className="text-decoration-none text-white-50 hover-white">business@gamestore.com</a>
                                    </p>
                                </div>
                            </div>

                            <div className="d-flex align-items-start mb-4">
                                <div className="fs-2 text-primary me-3"><i className="bi bi-telephone-fill"></i>📞</div>
                                <div>
                                    <h5 className="mb-1">Call Us</h5>
                                    <p className="text-white-50 mb-0">+1 (555) 123-4567<br />Mon - Fri, 9am - 6pm EST</p>
                                </div>
                            </div>

                            <div className="mt-4 pt-4 border-top border-secondary">
                                <h5 className="mb-3">Follow Us</h5>
                                <div className="d-flex gap-3">
                                    <a href="#" className="btn btn-outline-light rounded-circle p-2" style={{ width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🐦</a>
                                    <a href="#" className="btn btn-outline-light rounded-circle p-2" style={{ width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>📘</a>
                                    <a href="#" className="btn btn-outline-light rounded-circle p-2" style={{ width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>📸</a>
                                    <a href="#" className="btn btn-outline-light rounded-circle p-2" style={{ width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🎥</a>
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

export default Contact;
