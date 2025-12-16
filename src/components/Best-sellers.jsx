import React, { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'aos/dist/aos.css';
import AOS from 'aos';
import '../assets/style/style.css';
import { Link } from 'react-router-dom';

const imageUrls = {
    spiderman: "https://image.api.playstation.com/vulcan/ap/rnd/202306/1219/60eca3ac155247e21850c7d075d01ebf0f3f5dbf19ccd2a1.jpg",
    godofwar: "https://upload.wikimedia.org/wikipedia/en/e/ee/God_of_War_Ragnar%C3%B6k_cover.jpg",
    gta5: "https://upload.wikimedia.org/wikipedia/en/a/a5/Grand_Theft_Auto_V.png",
    gt7: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRd0X3NOrAioG4t1ucOu5NIa7MqAKnrY_yNjQ&s",
    tlou: "https://cdn1.epicgames.com/offer/0c40923dd1174a768f732a3b013dcff2/EGS_TheLastofUsPartI_NaughtyDogLLC_S2_1200x1600-41d1b88814bea2ee8cb7986ec24713e0",
    elden: "https://m.media-amazon.com/images/M/MV5BMWNlMDBiYzYtMWMyMC00Zjc5LTlhMjItMjRlMzBmYmVkOGM0XkEyXkFqcGc@._V1_QL75_UY281_CR4,0,190,281_.jpg",
    cyberpunk: "https://upload.wikimedia.org/wikipedia/en/9/9f/Cyberpunk_2077_box_art.jpg",
    minecraft: "https://upload.wikimedia.org/wikipedia/en/b/b6/Minecraft_2024_cover_art.png"
};

const BestSellers = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
            easing: 'ease-out-cubic'
        });
    }, []);

    const bestSellers = [
        { id: 1, rank: 1, title: "Grand Theft Auto V", sales: "185M+", image: imageUrls.gta5, trend: "up" },
        { id: 2, rank: 2, title: "Minecraft", sales: "300M+", image: imageUrls.minecraft, trend: "stable" },
        { id: 3, rank: 3, title: "God of War Ragnarök", sales: "15M+", image: imageUrls.godofwar, trend: "up" },
        { id: 4, rank: 4, title: "Elden Ring", sales: "20M+", image: imageUrls.elden, trend: "up" },
        { id: 5, rank: 5, title: "Marvel's Spider-Man 2", sales: "5M+", image: imageUrls.spiderman, trend: "up" },
        { id: 6, rank: 6, title: "Cyberpunk 2077", sales: "25M+", image: imageUrls.cyberpunk, trend: "up" },
        { id: 7, rank: 7, title: "Gran Turismo 7", sales: "8M+", image: imageUrls.gt7, trend: "down" },
        { id: 8, rank: 8, title: "The Last of Us Part I", sales: "10M+", image: imageUrls.tlou, trend: "stable" },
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

            {/* Main Best Sellers Content */}
            <div className="container page-content-wrapper">
                <h1 className="section-title text-center mb-5" data-aos="fade-down">Global <span>Best Sellers</span></h1>

                <div className="row g-4">
                    {bestSellers.map((game, index) => (
                        <div className="col-12" key={game.id} data-aos="fade-up" data-aos-delay={index * 50}>
                            <div className="d-flex flex-column flex-md-row align-items-center p-3 rounded" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)' }}>
                                <div className="display-4 fw-bold mb-3 mb-md-0 me-md-4 text-white-50 text-center text-md-start" style={{ minWidth: '60px' }}>#{game.rank}</div>
                                <div className="mb-3 mb-md-0 me-md-4" style={{ width: '80px', height: '100px', overflow: 'hidden', borderRadius: '8px' }}>
                                    <img src={game.image} alt={game.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>
                                <div className="flex-grow-1 text-center text-md-start mb-3 mb-md-0">
                                    <h3 className="mb-1">{game.title}</h3>
                                    <div className="text-white-50">Total Sales: <span className="text-white fw-bold">{game.sales}</span></div>
                                    <div className="d-block d-md-none mt-2">
                                        {game.trend === 'up' && <span className="text-success small">📈 Trending Up</span>}
                                        {game.trend === 'down' && <span className="text-danger small">📉 Trending Down</span>}
                                        {game.trend === 'stable' && <span className="text-white-50 small">➖ Stable</span>}
                                    </div>
                                </div>
                                <div className="text-end d-none d-md-block">
                                    {game.trend === 'up' && <span className="text-success fs-4">📈 Trending Up</span>}
                                    {game.trend === 'down' && <span className="text-danger fs-4">📉 Trending Down</span>}
                                    {game.trend === 'stable' && <span className="text-white-50 fs-4">➖ Stable</span>}
                                </div>
                                <div className="ms-md-4 w-100 w-md-auto text-center">
                                    <button className="btn btn-primary-custom rounded-pill w-100 w-md-auto">View Details</button>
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

export default BestSellers;
