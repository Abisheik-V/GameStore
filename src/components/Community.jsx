import React, { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'aos/dist/aos.css';
import AOS from 'aos';
import '../assets/style/style.css';
import { Link } from 'react-router-dom';

const Community = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
            easing: 'ease-out-cubic'
        });
    }, []);

    const discussions = [
        { id: 1, topic: "Elden Ring: Best build for late game?", author: "TarnishedOne", replies: 342, views: "12k", tag: "Strategy" },
        { id: 2, topic: "Cyberpunk 2077 Phantom Liberty ending discussion (Spoilers)", author: "NetRunner99", replies: 890, views: "45k", tag: "Lore" },
        { id: 3, topic: "Looking for squadmates in Cyber Arena", author: "ProGamerX", replies: 12, views: "150", tag: "LFG" },
        { id: 4, topic: "Official Patch Notes v2.4 - Gran Turismo 7", author: "GameStoreBot", replies: 56, views: "5k", tag: "News" },
        { id: 5, topic: "Hidden easter eggs in God of War Ragnarök", author: "KratosFan", replies: 120, views: "8k", tag: "Secrets" },
        { id: 6, topic: "Rate my setup - Winter Edition", author: "RGBMaster", replies: 445, views: "22k", tag: "Media" }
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
                                <Link className="nav-link active" to="/community">Community</Link>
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

            {/* Main Community Content */}
            <div className="container page-content-wrapper">
                <div className="d-flex justify-content-between align-items-center mb-5" data-aos="fade-down">
                    <div>
                        <h1 className="section-title text-start mb-0">Community <span>Hub</span></h1>
                        <p className="text-white-50 mt-2">Join the conversation with millions of players worldwide.</p>
                    </div>
                    <button className="btn btn-primary-custom">Start New Topic</button>
                </div>

                <div className="row g-4">
                    <div className="col-lg-8" data-aos="fade-right">
                        <div className="list-group">
                            {discussions.map((item, index) => (
                                <a href="#" className="list-group-item list-group-item-action d-flex justify-content-between align-items-start bg-dark border-secondary text-white mb-3 rounded" key={item.id} style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
                                    <div className="ms-2 me-auto py-2">
                                        <div className="fw-bold fs-5 mb-1">{item.topic}</div>
                                        <div className="text-muted small">
                                            Posted by <span className="text-info">{item.author}</span> • <span className="badge bg-secondary">{item.tag}</span>
                                        </div>
                                    </div>
                                    <div className="text-end py-2">
                                        <span className="badge bg-primary rounded-pill mb-1">{item.replies} replies</span>
                                        <div className="text-muted small">{item.views} views</div>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="col-lg-4" data-aos="fade-left">
                        <div className="p-4 rounded mb-4" style={{ background: 'var(--darker-bg)', border: '1px solid var(--glass-border)' }}>
                            <h4 className="mb-3">Trending Now</h4>
                            <ul className="list-unstyled">
                                <li className="mb-2 text-white"><a href="#" className="text-decoration-none text-muted hover-white">#GameAwards2025</a></li>
                                <li className="mb-2 text-white"><a href="#" className="text-decoration-none text-muted hover-white">#WinterSalePicks</a></li>
                                <li className="mb-2 text-white"><a href="#" className="text-decoration-none text-muted hover-white">#Speedrunning</a></li>
                                <li className="mb-2 text-white"><a href="#" className="text-decoration-none text-muted hover-white">#CosplayContest</a></li>
                            </ul>
                        </div>

                        <div className="p-4 rounded" style={{ background: 'linear-gradient(45deg, var(--primary), var(--secondary))' }}>
                            <h4 className="text-white mb-2">Weekly Challenge</h4>
                            <p className="text-white-50 small mb-3">Share your best winter-themed screenshot to win exclusive badges!</p>
                            <button className="btn btn-light btn-sm fw-bold">Submit Entry</button>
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

export default Community;
