import React, { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'aos/dist/aos.css';
import AOS from 'aos';
import '../assets/style/style.css';
import { Link } from 'react-router-dom';

// Image Configuration - UPDATE THESE URLS
const imageUrls = {
    heroBg: "https://media.wired.com/photos/5fc597f0a0c817edec9eeaf8/3:2/w_2560%2Cc_limit/games_streaming.jpg", // Hero Background
    spiderman: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbYdSTSAIk36QZK1c_YyUHphPN7F5lWIVfXA&s", // Spider-Man 2
    godofwar: "https://upload.wikimedia.org/wikipedia/en/e/ee/God_of_War_Ragnar%C3%B6k_cover.jpg", // God of War
    gta5: "https://upload.wikimedia.org/wikipedia/en/a/a5/Grand_Theft_Auto_V.png", // GTA V
    gt7: "https://image.api.playstation.com/vulcan/ap/rnd/202202/2806/xreKEb65CYM6LKfzgiNLFKlV.png", // Gran Turismo 7 (was game3)
    generic1: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=500", // Generic Gaming Image 1
    generic2: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=500", // Generic Gaming Image 2
    consolePs: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/PlayStation_logo.svg/2560px-PlayStation_logo.svg.png", // PlayStation Logo
    consoleXbox: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Xbox_one_logo.svg/1024px-Xbox_one_logo.svg.png", // Xbox Logo
    bladesOfChaos: "https://freepngimg.com/thumb/god_of_war/28609-8-god-of-war-blades-of-chaos-file.png", // Blades of Chaos
    freeGame1: "https://cdn1.epicgames.com/spt-assets/5dcd88f4e2094a698ebffa43438edc33/apex-legends-1mf51.jpg", // Free Game 1
    freeGame2: "https://m.media-amazon.com/images/M/MV5BMTZlMmIxM2EtN2Y4Zi00M2ZhLTk3NzgtNjJmZTU0MTQ3YjcwXkEyXkFqcGc@._V1_.jpg", // Free Game 2
    freeGame3: "https://upload.wikimedia.org/wikipedia/en/4/49/Call_of_Duty_Warzone_2.0_Cover.png", // Free Game 3
    freeGame4: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Rocket_League_coverart.jpg", // Free Game 4
    winterSale1: "https://cdn1.epicgames.com/offer/fda0f2b4047f46ffb4e94d5595c1468e/EGS_MortalKombat1_NetherRealmStudios_S3_2560x1440-bea2296b499ceecfc1dc1a91ab0d9a36", // Winter Sale Image 1
    winterSale2: "https://image.api.playstation.com/vulcan/ap/rnd/202401/2906/df8c296e89570961418f21078c1f2a347e1919c334f38ace.jpg"  // Winter Sale Image 2
};

const Index = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
            easing: 'ease-out-cubic'
        });
    }, []);

    const games = [
        {
            id: 1,
            title: "Marvel's Spider-Man 2",
            price: "$69.99",
            image: imageUrls.spiderman,
            genre: "Action Adventure",
            rating: "4.9"
        },
        {
            id: 2,
            title: "God of War Ragnarök",
            price: "$59.99",
            image: imageUrls.godofwar,
            genre: "Action Adventure",
            rating: "5.0"
        },
        {
            id: 3,
            title: "Grand Theft Auto V",
            price: "$29.99",
            image: imageUrls.gta5,
            genre: "Open World",
            rating: "4.8"
        }
    ];

    return (
        <div className="game-store-home">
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
                                <Link className="nav-link active" to="/">Home</Link>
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

            {/* Hero Section */}
            <header className="hero-section" style={{ backgroundImage: `url(${imageUrls.heroBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <div className="loot-crate-scene">
                    <div className="loot-crate">
                        <div className="crate-face front"></div>
                        <div className="crate-face back"></div>
                        <div className="crate-face right"></div>
                        <div className="crate-face left"></div>
                        <div className="crate-face top"></div>
                        <div className="crate-face bottom"></div>
                    </div>
                </div>
                <div className="christmas-star"></div>
                <div className="hero-content" data-aos="fade-up">
                    <h1 className="hero-title">Winter Gaming<br />Wonderland</h1>
                    <p className="hero-subtitle">Unleash the holiday spirit with epic deals, exclusive winter events, and the season's hottest releases.</p>
                    <div className="d-flex justify-content-center gap-3">
                        <Link to="/store" className="btn btn-primary-custom btn-lg">Explore Holiday Sale</Link>
                        <Link to="/about" className="btn btn-outline-light btn-lg rounded-pill px-4">Join Event</Link>
                    </div>
                </div>
            </header>

            {/* Featured Games Section */}
            <section className="featured-games py-5">
                <div className="container">
                    <h2 className="section-title" data-aos="fade-up">Featured <span>Titles</span></h2>
                    <div className="row g-5">
                        {games.map((game, index) => (
                            <div className="col-md-4" key={game.id} data-aos="fade-up" data-aos-delay={index * 100}>
                                <div className="game-card">
                                    <div className="card-img-wrapper">
                                        <img src={game.image} alt={game.title} />
                                    </div>
                                    <div className="game-info">
                                        <h3 className="game-title">{game.title}</h3>
                                        <div className="game-meta">
                                            <span>{game.genre}</span>
                                            <span>⭐ {game.rating}</span>
                                        </div>
                                        <div className="d-flex justify-content-between align-items-center">
                                            <span className="game-price">{game.price}</span>
                                            <button className="btn btn-sm btn-primary-custom">Add to Cart</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Console Categories */}
            <section className="consoles-section py-5">
                <div className="container">
                    <h2 className="section-title" data-aos="fade-up">Browse by <span>Console</span></h2>
                    <div className="row g-4 justify-content-center">
                        <div className="col-6 col-md-3" data-aos="zoom-in" data-aos-delay="100">
                            <div className="console-card ps-card">
                                <img src={imageUrls.consolePs} alt="PlayStation" className="console-icon" />
                                <h3>PlayStation</h3>
                            </div>
                        </div>
                        <div className="col-6 col-md-3" data-aos="zoom-in" data-aos-delay="200">
                            <div className="console-card xbox-card">
                                <img src={imageUrls.consoleXbox} alt="Xbox" className="console-icon" />
                                <h3>Xbox</h3>
                            </div>
                        </div>
                        <div className="col-6 col-md-3" data-aos="zoom-in" data-aos-delay="300">
                            <div className="console-card pc-card">
                                {/* Placeholder for PC */}
                                <div className="console-icon-placeholder pc-icon">PC</div>
                                <h3>PC Gaming</h3>
                            </div>
                        </div>
                        <div className="col-6 col-md-3" data-aos="zoom-in" data-aos-delay="400">
                            <div className="console-card nintendo-card">
                                {/* Placeholder for Nintendo */}
                                <div className="console-icon-placeholder nintendo-icon">Switch</div>
                                <h3>Nintendo</h3>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* PlayStation Exclusives */}
            <section className="exclusives-section py-5">
                <div className="container">
                    <div className="d-flex justify-content-between align-items-end mb-5">
                        <h2 className="section-title mb-0 text-start" data-aos="fade-right">PlayStation <span>Exclusives</span></h2>
                        <Link to="/store/ps5" className="btn btn-outline-light rounded-pill">View All</Link>
                    </div>

                    <div className="row g-4">
                        {/* Reusing game images for demo purposes */}
                        <div className="col-md-6" data-aos="fade-right">
                            <div className="exclusive-card large">
                                <img src={imageUrls.godofwar} alt="Exclusive 1" />
                                <div className="exclusive-content">
                                    <span className="badge bg-primary mb-2">PS5 Exclusive</span>
                                    <h3>God of War Ragnarök</h3>
                                    <p>Embark on an epic and heartfelt journey as Kratos and Atreus struggle with holding on and letting go.</p>
                                    <button className="btn btn-primary-custom mt-3">Buy Now</button>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="row g-4">
                                <div className="col-12" data-aos="fade-left">
                                    <div className="exclusive-card small">
                                        <img src={imageUrls.spiderman} alt="Exclusive 2" />
                                        <div className="exclusive-content">
                                            <h3>Marvel's Spider-Man 2</h3>
                                            <button className="btn btn-sm btn-outline-light mt-2">Buy Now</button>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-12" data-aos="fade-left" data-aos-delay="100">
                                    <div className="exclusive-card small">
                                        <img src={imageUrls.gt7} alt="Exclusive 3" />
                                        <div className="exclusive-content">
                                            <h3>Gran Turismo 7</h3>
                                            <button className="btn btn-sm btn-outline-light mt-2">Buy Now</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Winter Sale */}
            <section className="winter-sale-section py-5 my-5">
                <div className="container">
                    <div className="sale-banner" data-aos="flip-up">
                        <div className="row align-items-center">
                            <div className="col-md-6">
                                <h2 className="sale-title">WINTER <br /><span className="text-stroke">SALE</span></h2>
                                <p className="sale-subtitle">Up to 70% OFF on top titles</p>
                                <div className="timer-box mb-4">
                                    <span>02</span>d : <span>14</span>h : <span>35</span>m
                                </div>
                                <button className="btn btn-light btn-lg rounded-pill fw-bold text-dark">Shop Sale</button>
                            </div>
                            <div className="col-md-6 text-center position-relative">
                                {/* Using hero bg as abstract shapes for now */}
                                <img src={imageUrls.winterSale1} className="sale-floating-img img-1" alt="Sale Game" />
                                <img src={imageUrls.winterSale2} className="sale-floating-img img-2" alt="Sale Game" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Free Games */}
            <section className="free-games-section py-5">
                <div className="container">
                    <h2 className="section-title text-center" data-aos="fade-up">Free to <span>Play</span></h2>
                    <div className="row g-4">
                        {[
                            { id: 1, name: "Apex Legends", img: imageUrls.freeGame1 },
                            { id: 2, name: "Fortnite", img: imageUrls.freeGame2 },
                            { id: 3, name: "Warzone 2.0", img: imageUrls.freeGame3 },
                            { id: 4, name: "Rocket League", img: imageUrls.freeGame4 }
                        ].map((item, index) => (
                            <div className="col-12 col-sm-6 col-md-3" key={item.id} data-aos="fade-up" data-aos-delay={index * 100}>
                                <div className="free-game-card">
                                    <div className="free-game-img">
                                        <img src={item.img} alt={item.name} />
                                        <div className="overlay">
                                            <button className="btn btn-primary-custom btn-sm">Play for Free</button>
                                        </div>
                                    </div>
                                    <div className="p-3">
                                        <h5 className="mb-1 text-truncate">{item.name}</h5>
                                        <span className="badge bg-success">FREE</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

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

export default Index;
