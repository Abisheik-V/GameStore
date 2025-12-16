import React, { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'aos/dist/aos.css';
import AOS from 'aos';
import '../assets/style/style.css';
import { Link } from 'react-router-dom';

const Help = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
            easing: 'ease-out-cubic'
        });
    }, []);

    const categories = [
        { id: 1, title: "Getting Started", icon: "🚀", desc: "New to GameStore? Start here." },
        { id: 2, title: "Account & Security", icon: "🔒", desc: "Manage your account settings." },
        { id: 3, title: "Purchases & Refunds", icon: "💳", desc: "Billing, invoices, and refund policy." },
        { id: 4, title: "Technical Support", icon: "🔧", desc: "Fix crashes, errors, and install issues." },
    ];

    const popularArticles = [
        { id: 1, title: "How to redeem a game code", category: "Purchases" },
        { id: 2, title: "Two-Factor Authentication setup", category: "Security" },
        { id: 3, title: "Troubleshooting download speeds", category: "Technical" },
        { id: 4, title: "Can I run this game? (System Req)", category: "Getting Started" },
        { id: 5, title: "Understanding regional restrictions", category: "Purchases" },
        { id: 6, title: "Recovering a hacked account", category: "Security" },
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

            {/* Main Help Content */}
            <div className="container page-content-wrapper">
                <div className="text-center mb-5" data-aos="fade-down">
                    <h1 className="section-title">Knowledge <span>Base</span></h1>
                    <p className="text-white-50 mt-2">Find answers to common questions and learn how to use GameStore.</p>
                    <div className="row justify-content-center mt-4">
                        <div className="col-md-8">
                            <div className="input-group input-group-lg">
                                <span className="input-group-text bg-dark border-secondary text-white-50"><i className="bi bi-search"></i></span>
                                <input type="text" className="form-control bg-dark border-secondary text-light" placeholder="Search for articles, guides, and troubleshooting..." />
                                <button className="btn btn-primary-custom">Search</button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="row g-4 mb-5">
                    {categories.map((cat, index) => (
                        <div className="col-md-3 col-sm-6" key={cat.id} data-aos="zoom-in" data-aos-delay={index * 100}>
                            <div className="card h-100 bg-transparent border-secondary text-center p-4 hover-glass">
                                <div className="display-4 mb-3">{cat.icon}</div>
                                <h4 className="text-white">{cat.title}</h4>
                                <p className="text-white-50 small">{cat.desc}</p>
                                <a href="#" className="stretched-link"></a>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="row justify-content-center" data-aos="fade-up">
                    <div className="col-md-10">
                        <div className="p-4 rounded" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)' }}>
                            <h3 className="mb-4 text-primary">Popular Articles</h3>
                            <div className="row">
                                {popularArticles.map((article, index) => (
                                    <div className="col-md-6 mb-3" key={article.id}>
                                        <a href="#" className="d-flex align-items-center text-decoration-none p-3 rounded bg-dark border border-secondary text-white hover-bg-primary transition-all">
                                            <i className="bi bi-file-text me-3 text-info"></i>
                                            <div>
                                                <div className="fw-bold">{article.title}</div>
                                                <div className="small text-white-50">{article.category}</div>
                                            </div>
                                        </a>
                                    </div>
                                ))}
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

export default Help;
