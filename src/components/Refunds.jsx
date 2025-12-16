import React, { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'aos/dist/aos.css';
import AOS from 'aos';
import '../assets/style/style.css';
import { Link } from 'react-router-dom';

const Refunds = () => {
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

            {/* Main Content */}
            <div className="container page-content-wrapper">
                <div className="text-center mb-5" data-aos="fade-down">
                    <h1 className="section-title">Refund <span>Policy</span></h1>
                    <p className="text-white-50 mt-2">Transparent and fair refund terms for all our players.</p>
                </div>

                <div className="row justify-content-center">
                    <div className="col-lg-10" data-aos="fade-up">
                        <div className="p-5 rounded" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)' }}>

                            <section className="mb-5">
                                <h3 className="text-primary mb-3"><i className="bi bi-shield-check me-2"></i>Eligibility for Refunds</h3>
                                <p className="text-white-50">
                                    We offer refunds for digital games and software purchased directly from the GameStore under the following conditions:
                                </p>
                                <ul className="text-white-50 list-unstyled ps-4">
                                    <li className="mb-2"><span className="text-success me-2">✔</span> The request is made within <strong>14 days</strong> of purchase.</li>
                                    <li className="mb-2"><span className="text-success me-2">✔</span> The title has been played for less than <strong>2 hours</strong>.</li>
                                    <li className="mb-2"><span className="text-success me-2">✔</span> The title has not been consumed, modified, or transferred.</li>
                                </ul>
                            </section>

                            <section className="mb-5">
                                <h3 className="text-primary mb-3"><i className="bi bi-clock-history me-2"></i>Refund Process</h3>
                                <p className="text-white-50">
                                    Refunds are typically processed within 7 business days to the original payment method used for the purchase.
                                    In some cases, it may take longer for the funds to appear on your statement depending on your bank or payment provider.
                                </p>
                                <ol className="text-white-50 ps-4">
                                    <li className="mb-2">Go to <Link to="/support" className="text-info text-decoration-none">Support</Link> or your Account Purchase History.</li>
                                    <li className="mb-2">Select the order you wish to refund.</li>
                                    <li className="mb-2">Click "Request Refund" and state your reason.</li>
                                    <li>Wait for email confirmation of your request status.</li>
                                </ol>
                            </section>

                            <section className="mb-5">
                                <h3 className="text-primary mb-3"><i className="bi bi-exclamation-triangle me-2"></i>Non-Refundable Items</h3>
                                <p className="text-white-50">
                                    The following items are generally <strong>non-refundable</strong> unless required by local law:
                                </p>
                                <ul className="text-white-50 list-unstyled ps-4">
                                    <li className="mb-2"><span className="text-danger me-2">✖</span> Downloadable Content (DLC) once accessed.</li>
                                    <li className="mb-2"><span className="text-danger me-2">✖</span> In-game currency and consumables.</li>
                                    <li className="mb-2"><span className="text-danger me-2">✖</span> Gifts that have been redeemed by the recipient.</li>
                                </ul>
                            </section>

                            <div className="mt-5 p-4 rounded bg-dark border border-secondary text-center">
                                <h4 className="mb-3">Need to request a refund now?</h4>
                                <p className="text-white-50 mb-3">If you meet the criteria above, you can start the process immediately.</p>
                                <Link to="/support" className="btn btn-primary-custom px-4 rounded-pill">Contact Support</Link>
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

export default Refunds;
