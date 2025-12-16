import React, { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'aos/dist/aos.css';
import AOS from 'aos';
import '../assets/style/style.css';
import { Link } from 'react-router-dom';

const imageUrls = {
    spiderman: "https://cdn1.epicgames.com/offer/b2818b59c0bb420e9647983dfd254931/EGS_Octopus_InsomniacGamesNixxesSoftware_S1_2560x1440-f27da78f484626718d1e22e7d6950ca5",
    godofwar: "https://upload.wikimedia.org/wikipedia/en/e/ee/God_of_War_Ragnar%C3%B6k_cover.jpg",
    gta5: "https://upload.wikimedia.org/wikipedia/en/a/a5/Grand_Theft_Auto_V.png",
    gt7: "https://upload.wikimedia.org/wikipedia/en/2/2b/Gran_Turismo_7_cover_art.jpg",
    tlou: "https://upload.wikimedia.org/wikipedia/en/b/b6/The_Last_of_Us_Part_I_cover.jpg",
    elden: "https://image.api.playstation.com/vulcan/img/rnd/202111/0506/hcFeWRVGHYK72uOw6Mn6f4Ms.jpg",
    cyberpunk: "https://upload.wikimedia.org/wikipedia/en/9/9f/Cyberpunk_2077_box_art.jpg",
    minecraft: "https://img-eshop.cdn.nintendo.net/i/0a33bcaba879403460afe2ff2aafaaefeede964e0fc11a430f71077867cc87f1.jpg"
};

const Library = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
            easing: 'ease-out-cubic'
        });
    }, []);

    // Mock data for owned games
    const myGames = [
        { id: 1, title: "Marvel's Spider-Man 2", status: "Installed", image: imageUrls.spiderman, hours: "45h played" },
        { id: 3, title: "Grand Theft Auto V", status: "Ready to Install", image: imageUrls.gta5, hours: "120h played" },
        { id: 11, title: "Elden Ring", status: "Installed", image: imageUrls.elden, hours: "89h played" },
        { id: 13, title: "Cyberpunk 2077", status: "Update Available", image: imageUrls.cyberpunk, hours: "60h played" },
        { id: 14, title: "Minecraft", status: "Installed", image: imageUrls.minecraft, hours: "300h played" }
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
                                <Link className="nav-link active" to="/library">Library</Link>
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

            {/* Main Library Content */}
            <div className="container page-content-wrapper">
                <h1 className="section-title text-center mb-5" data-aos="fade-down">My <span>Library</span></h1>

                <div className="row g-4">
                    {myGames.map((game, index) => (
                        <div className="col-md-3 col-sm-6" key={game.id} data-aos="fade-up" data-aos-delay={index * 50}>
                            <div className="game-card h-100">
                                <div className="card-img-wrapper">
                                    <img src={game.image} alt={game.title} />
                                    {game.status === "Installed" && (
                                        <div className="position-absolute top-0 end-0 m-2 badge bg-success">Installed</div>
                                    )}
                                </div>
                                <div className="game-info">
                                    <h3 className="game-title" style={{ fontSize: '1rem' }}>{game.title}</h3>
                                    <div className="game-meta mb-2">
                                        <span className="text-muted">{game.hours}</span>
                                    </div>

                                    <div className="d-grid gap-2">
                                        {game.status === "Installed" ? (
                                            <button className="btn btn-primary-custom btn-sm">Play</button>
                                        ) : game.status === "Update Available" ? (
                                            <button className="btn btn-warning btn-sm text-dark fw-bold">Update</button>
                                        ) : (
                                            <button className="btn btn-outline-light btn-sm">Install</button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* Add Game Card */}
                    <div className="col-md-3 col-sm-6" data-aos="fade-up" data-aos-delay="300">
                        <Link to="/store" className="text-decoration-none">
                            <div className="game-card h-100 d-flex flex-column justify-content-center align-items-center p-4" style={{ border: '2px dashed var(--glass-border)', background: 'transparent' }}>
                                <div className="display-1 text-muted mb-3">+</div>
                                <h4 className="text-muted">Add Games</h4>
                            </div>
                        </Link>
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

export default Library;
