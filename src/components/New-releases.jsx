import React, { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'aos/dist/aos.css';
import AOS from 'aos';
import '../assets/style/style.css';
import { Link } from 'react-router-dom';

const imageUrls = {
    ff7: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2909400/c4e617a13d511a72b2787c91e0e08fbe57c99191/capsule_616x353.jpg?t=1762274642",
    tekken8: "https://image.api.playstation.com/vulcan/ap/rnd/202308/0312/c7c8d6fcc443743f7e9a704319fc2e2c7883b95673ca4a5e.jpg",
    persona3: "https://clan.fastly.steamstatic.com/images/44538637/1302262ec58498c50aa5108b190c30c518496f8e_400x225.jpg",
    skullbones: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2853730/57473570430f487d6dda6e447f8f533a208fc19a/header.jpg?t=1756495636",
    homeworld3: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc0QzNB8llbcNG2c6BM24ahVs6v-Ik7UZtGA&s",
    dragonsdogma2: "https://image.api.playstation.com/vulcan/ap/rnd/202311/1309/11cc96ad365cb9644d52030ae69d615a651170647ec10bdd.jpg"
};

const NewReleases = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
            easing: 'ease-out-cubic'
        });
    }, []);

    const newReleases = [
        { id: 1, title: "Final Fantasy VII Rebirth", date: "Feb 29, 2024", price: "$69.99", image: imageUrls.ff7, status: "Just Launched", badgeColor: "bg-success" },
        { id: 2, title: "Tekken 8", date: "Jan 26, 2024", price: "$69.99", image: imageUrls.tekken8, status: "Just Launched", badgeColor: "bg-success" },
        { id: 3, title: "Persona 3 Reload", date: "Feb 2, 2024", price: "$69.99", image: imageUrls.persona3, status: "Trending", badgeColor: "bg-danger" },
        { id: 4, title: "Skull and Bones", date: "Feb 16, 2024", price: "$59.99", image: imageUrls.skullbones, status: "New", badgeColor: "bg-primary" },
        { id: 5, title: "Homeworld 3", date: "Mar 8, 2024", price: "$59.99", image: imageUrls.homeworld3, status: "Pre-Order", badgeColor: "bg-warning text-dark" },
        { id: 6, title: "Dragon's Dogma 2", date: "Mar 22, 2024", price: "$69.99", image: imageUrls.dragonsdogma2, status: "Pre-Order", badgeColor: "bg-warning text-dark" },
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

            {/* Main New Releases Content */}
            <div className="container page-content-wrapper">
                <div className="text-center mb-5" data-aos="fade-down">
                    <h1 className="section-title">New <span>Releases</span></h1>
                    <p className="text-white-50 mt-2">Discover the latest blockbusters and hidden gems.</p>
                </div>

                <div className="row g-4">
                    {newReleases.map((game, index) => (
                        <div className="col-md-4 col-sm-6" key={game.id} data-aos="fade-up" data-aos-delay={index * 100}>
                            <div className="game-card h-100 d-flex flex-column">
                                <div className="card-img-wrapper position-relative">
                                    <img src={game.image} alt={game.title} style={{ height: '300px', objectFit: 'cover' }} />
                                    <span className={`position-absolute top-0 end-0 m-2 badge ${game.badgeColor} px-3 py-2 rounded-pill shadow`}>
                                        {game.status}
                                    </span>
                                </div>
                                <div className="game-info d-flex flex-column flex-grow-1 p-3">
                                    <h3 className="game-title mb-2">{game.title}</h3>
                                    <div className="d-flex justify-content-between align-items-center mb-3">
                                        <span className="text-white-50"><i className="bi bi-calendar-event me-2"></i>{game.date}</span>
                                        <span className="fw-bold text-white fs-5">{game.price}</span>
                                    </div>
                                    <div className="mt-auto">
                                        <button className="btn btn-primary-custom w-100">{game.status.includes('Pre-Order') ? 'Pre-Order Now' : 'Buy Now'}</button>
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

export default NewReleases;
