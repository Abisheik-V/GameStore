import React, { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'aos/dist/aos.css';
import AOS from 'aos';
import '../assets/style/style.css';
import { Link } from 'react-router-dom';

const imageUrls = {
    acmirage: "https://image.api.playstation.com/vulcan/ap/rnd/202310/1616/7dfe05cc56bbe68b29038194fe09cff0b2218cc186496a8f.jpg",
    re4: "https://image.api.playstation.com/vulcan/ap/rnd/202401/2906/df8c296e89570961418f21078c1f2a347e1919c334f38ace.jpg",
    hogwarts: "https://image.api.playstation.com/vulcan/ap/rnd/202503/2716/9d691701d881f2d5cd2275b5b3cbebca3c82046a7ba2a77b.jpg",
    starfield: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1716740/header.jpg?t=1749757928",
    fc24: "https://s25.q4cdn.com/103200307/files/doc_multimedia/FC24_standardkeyart_16x9.jpg",
    mk1: "https://cdn2.unrealengine.com/egs-mortalkombat1defintiveedition-netherrealmstudiosqloc-editions-g1a-00-1920x1080-4de805dffaf7.jpg"
};

const Deals = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
            easing: 'ease-out-cubic'
        });
    }, []);

    const deals = [
        { id: 1, title: "Assassin's Creed Mirage", oldPrice: "$49.99", newPrice: "$34.99", discount: "-30%", image: imageUrls.acmirage, endsIn: "2 days" },
        { id: 2, title: "Resident Evil 4", oldPrice: "$59.99", newPrice: "$29.99", discount: "-50%", image: imageUrls.re4, endsIn: "12 hours" },
        { id: 3, title: "Hogwarts Legacy", oldPrice: "$69.99", newPrice: "$41.99", discount: "-40%", image: imageUrls.hogwarts, endsIn: "5 days" },
        { id: 4, title: "Starfield", oldPrice: "$69.99", newPrice: "$48.99", discount: "-30%", image: imageUrls.starfield, endsIn: "24 hours" },
        { id: 5, title: "EA Sports FC 24", oldPrice: "$69.99", newPrice: "$34.99", discount: "-50%", image: imageUrls.fc24, endsIn: "3 days" },
        { id: 6, title: "Mortal Kombat 1", oldPrice: "$69.99", newPrice: "$41.99", discount: "-40%", image: imageUrls.mk1, endsIn: "1 week" },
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

            {/* Main Deals Content */}
            <div className="container page-content-wrapper">
                <div className="text-center mb-5" data-aos="fade-down">
                    <h1 className="section-title">Special <span>Offers</span></h1>
                    <p className="text-white-50 mt-2">Limited time deals on top rated games. Don't miss out!</p>
                </div>

                <div className="row g-4">
                    {deals.map((game, index) => (
                        <div className="col-md-4 col-sm-6" key={game.id} data-aos="flip-left" data-aos-delay={index * 100}>
                            <div className="game-card h-100 d-flex flex-column position-relative">
                                <div className="position-absolute top-0 start-0 m-2 badge bg-danger fs-5 shadow z-1">{game.discount}</div>
                                <div className="card-img-wrapper">
                                    <img src={game.image} alt={game.title} style={{ height: '250px', objectFit: 'cover' }} />
                                </div>
                                <div className="game-info d-flex flex-column flex-grow-1 p-3">
                                    <h3 className="game-title mb-2">{game.title}</h3>
                                    <div className="mb-3">
                                        <span className="text-decoration-line-through text-white-50 me-2">{game.oldPrice}</span>
                                        <span className="fw-bold text-success fs-4">{game.newPrice}</span>
                                    </div>
                                    <div className="d-flex justify-content-between align-items-center mt-auto">
                                        <div className="text-warning small"><i className="bi bi-clock-history me-1"></i>Ends in {game.endsIn}</div>
                                        <button className="btn btn-sm btn-outline-light">Add to Cart</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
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

export default Deals;
