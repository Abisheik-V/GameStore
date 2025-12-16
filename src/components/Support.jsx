import React, { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'aos/dist/aos.css';
import AOS from 'aos';
import '../assets/style/style.css';
import { Link } from 'react-router-dom';

const Support = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
            easing: 'ease-out-cubic'
        });
    }, []);

    const faqs = [
        { id: 1, question: "How do I request a refund?", answer: "You can request a refund within 14 days of purchase if the game has been played for less than 2 hours. Go to your Account > Purchase History." },
        { id: 2, question: "Where is my activation key?", answer: "Activation keys are sent to your registered email address immediately after purchase. You can also view them in your Library." },
        { id: 3, question: "System Requirements for Cyberpunk 2077?", answer: "Minimum: Core i5-3570K, 8GB RAM, GTX 780. Recommended: Core i7-4790, 12GB RAM, GTX 1060." }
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
                                <Link className="nav-link active" to="/support">Support</Link>
                            </li>
                            <li className="nav-item ms-lg-3">
                                <Link className="btn btn-primary-custom" to="/login">Login</Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>

            {/* Main Support Content */}
            <div className="container page-content-wrapper">
                <div className="text-center mb-5" data-aos="fade-down">
                    <h1 className="section-title">Support <span>Center</span></h1>
                    <p className="text-white-50 mt-2">How can we help you today?</p>
                    <div className="row justify-content-center mt-4">
                        <div className="col-md-6">
                            <div className="input-group input-group-lg">
                                <input type="text" className="form-control bg-dark border-secondary text-light" placeholder="Search for help..." />
                                <button className="btn btn-primary-custom">Search</button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="row g-4 mb-5">
                    <div className="col-md-3" data-aos="fade-up" data-aos-delay="100">
                        <div className="p-4 rounded text-center h-100" style={{ background: 'var(--darker-bg)', border: '1px solid var(--glass-border)' }}>
                            <div className="display-4 text-primary mb-3">
                                <i className="bi bi-person-circle"></i> {/* Bootstrap Icons need to be included or just use text/emoji */}
                                👤
                            </div>
                            <h4>My Account</h4>
                            <p className="text-white-50 small">Manage account details, security, and preferences.</p>
                        </div>
                    </div>
                    <div className="col-md-3" data-aos="fade-up" data-aos-delay="200">
                        <div className="p-4 rounded text-center h-100" style={{ background: 'var(--darker-bg)', border: '1px solid var(--glass-border)' }}>
                            <div className="display-4 text-primary mb-3">💳</div>
                            <h4>Payments</h4>
                            <p className="text-white-50 small">Billing history, payment methods, and refunds.</p>
                        </div>
                    </div>
                    <div className="col-md-3" data-aos="fade-up" data-aos-delay="300">
                        <div className="p-4 rounded text-center h-100" style={{ background: 'var(--darker-bg)', border: '1px solid var(--glass-border)' }}>
                            <div className="display-4 text-primary mb-3">⚙️</div>
                            <h4>Technical</h4>
                            <p className="text-white-50 small">Installation, crashing, and performance issues.</p>
                        </div>
                    </div>
                    <div className="col-md-3" data-aos="fade-up" data-aos-delay="400">
                        <div className="p-4 rounded text-center h-100" style={{ background: 'var(--darker-bg)', border: '1px solid var(--glass-border)' }}>
                            <div className="display-4 text-primary mb-3">🎮</div>
                            <h4>Games</h4>
                            <p className="text-white-50 small">Gameplay questions, DLCs, and patch notes.</p>
                        </div>
                    </div>
                </div>

                <div className="mb-5" data-aos="fade-up">
                    <h3 className="mb-4">Frequently Asked Questions</h3>
                    <div className="accordion" id="faqAccordion">
                        {faqs.map((faq, index) => (
                            <div className="accordion-item bg-transparent border-secondary mb-3" key={faq.id}>
                                <h2 className="accordion-header">
                                    <button className="accordion-button collapsed bg-dark text-white fw-bold shadow-none" type="button" data-bs-toggle="collapse" data-bs-target={`#collapse${faq.id}`}>
                                        {faq.question}
                                    </button>
                                </h2>
                                <div id={`collapse${faq.id}`} className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                                    <div className="accordion-body text-white-50 bg-darker">
                                        {faq.answer}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="text-center p-5 rounded position-relative overflow-hidden" data-aos="zoom-in" style={{ background: 'linear-gradient(45deg, #1a1a1a, #2a2a2a)' }}>
                    <div className="position-relative z-1">
                        <h3>Still need help?</h3>
                        <p className="text-white-50">Our agent team is available 24/7 to assist you.</p>
                        <button className="btn btn-outline-light mt-2 px-4 rounded-pill">Contact Support</button>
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

export default Support;
