import React, { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'aos/dist/aos.css';
import AOS from 'aos';
import '../assets/style/style.css';
import { Link } from 'react-router-dom';

// Reusing Image Config or importing a shared config would be better, but for inline request we define here
const imageUrls = {
    spiderman: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSgkrYsVQkBwTJ6YQ8JtkT-VwyvKnd9xjyeQ&s",
    godofwar: "https://upload.wikimedia.org/wikipedia/en/e/ee/God_of_War_Ragnar%C3%B6k_cover.jpg",
    gta5: "https://upload.wikimedia.org/wikipedia/en/a/a5/Grand_Theft_Auto_V.png",
    gt7: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStzlV5ogWELL0Wt6FY-Anz007ddNQhTjYlzA&s",
    freeGame1: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/733230/capsule_616x353.jpg?t=1509133639",
    freeGame2: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1916880/capsule_616x353.jpg?t=1755772307",
    freeGame3: "https://upload.wikimedia.org/wikipedia/en/f/f1/Space_Odyssey_cover.jpg",
    freeGame4: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2880170/capsule_616x353.jpg?t=1729304213",
    tlou: "https://image.api.playstation.com/vulcan/ap/rnd/202206/0720/0kRqUeSBIbQzz7cen3c989c6.jpg",
    horizon: "https://upload.wikimedia.org/wikipedia/en/6/69/Horizon_Forbidden_West_cover_art.jpg",
    elden: "https://image.api.playstation.com/vulcan/img/rnd/202111/0506/hcFeWRVGHYK72uOw6Mn6f4Ms.jpg",
    rdr2: "https://upload.wikimedia.org/wikipedia/en/4/44/Red_Dead_Redemption_II.jpg",
    cyberpunk: "https://upload.wikimedia.org/wikipedia/en/9/9f/Cyberpunk_2077_box_art.jpg",
    minecraft: "https://img-eshop.cdn.nintendo.net/i/0a33bcaba879403460afe2ff2aafaaefeede964e0fc11a430f71077867cc87f1.jpg"
};

const Store = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
            easing: 'ease-out-cubic'
        });
    }, []);

    const allGames = [
        { id: 1, title: "Marvel's Spider-Man 2", price: "$69.99", image: imageUrls.spiderman, genre: "Action", rating: "4.9" },
        { id: 2, title: "God of War Ragnarök", price: "$59.99", image: imageUrls.godofwar, genre: "Action", rating: "5.0" },
        { id: 3, title: "Grand Theft Auto V", price: "$29.99", image: imageUrls.gta5, genre: "Open World", rating: "4.8" },
        { id: 4, title: "Gran Turismo 7", price: "$49.99", image: imageUrls.gt7, genre: "Racing", rating: "4.7" },
        { id: 9, title: "The Last of Us Part I", price: "$69.99", image: imageUrls.tlou, genre: "Action", rating: "4.9" },
        { id: 10, title: "Horizon Forbidden West", price: "$59.99", image: imageUrls.horizon, genre: "RPG", rating: "4.8" },
        { id: 11, title: "Elden Ring", price: "$59.99", image: imageUrls.elden, genre: "RPG", rating: "4.9" },
        { id: 12, title: "Red Dead Redemption 2", price: "$39.99", image: imageUrls.rdr2, genre: "Open World", rating: "4.9" },
        { id: 13, title: "Cyberpunk 2077", price: "$49.99", image: imageUrls.cyberpunk, genre: "RPG", rating: "4.6" },
        { id: 14, title: "Minecraft", price: "$29.99", image: imageUrls.minecraft, genre: "Sandbox", rating: "4.8" },
        { id: 5, title: "Cyber Arena", price: "Free", image: imageUrls.freeGame1, genre: "Shooter", rating: "4.2" },
        { id: 6, title: "Neon Racer", price: "Free", image: imageUrls.freeGame2, genre: "Racing", rating: "4.0" },
        { id: 7, title: "Space Odyssey", price: "Free", image: imageUrls.freeGame3, genre: "Sci-Fi", rating: "4.5" },
        { id: 8, title: "Pixel Quest", price: "Free", image: imageUrls.freeGame4, genre: "Arcade", rating: "4.3" }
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
                                <Link className="nav-link active" to="/store">Store</Link>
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

            {/* Main Store Content */}
            <div className="container page-content-wrapper">
                <h1 className="section-title text-center mb-5" data-aos="fade-down">Game <span>Catalog</span></h1>

                <div className="row g-4">
                    {allGames.map((game, index) => (
                        <div className="col-md-3 col-sm-6" key={game.id} data-aos="fade-up" data-aos-delay={index * 50}>
                            <div className="game-card">
                                <div className="card-img-wrapper">
                                    <img src={game.image} alt={game.title} />
                                </div>
                                <div className="game-info">
                                    <h3 className="game-title" style={{ fontSize: '1rem' }}>{game.title}</h3>
                                    <div className="game-meta">
                                        <span>{game.genre}</span>
                                        <span>⭐ {game.rating}</span>
                                    </div>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <span className="game-price">{game.price}</span>
                                        <button className="btn btn-sm btn-primary-custom">Add</button>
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

export default Store;
