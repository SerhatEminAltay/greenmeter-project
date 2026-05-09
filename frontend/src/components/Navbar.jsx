import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { isLoggedIn, logout } from "../utils/auth";

export default function Navbar() {
    const user = isLoggedIn();
    const [showCalcMenu, setShowCalcMenu] = useState(false);
    const [showInfoMenu, setShowInfoMenu] = useState(false);
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [showMobileMenu, setShowMobileMenu] = useState(false);
    const [openMobileDropdown, setOpenMobileDropdown] = useState(""); // "calc" | "info"
    const location = useLocation();
    const toggleMobileMenu = () => setShowMobileMenu(!showMobileMenu);

    // Scroll efekti için
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Menüleri kapatma fonksiyonu
    const closeAllMenus = () => {
        setShowCalcMenu(false);
        setShowInfoMenu(false);
        setShowProfileMenu(false);
    };

    const toggleCalcMenu = () => {
        setShowCalcMenu(!showCalcMenu);
        setShowInfoMenu(false);
        setShowProfileMenu(false);
    };

    const toggleInfoMenu = () => {
        setShowInfoMenu(!showInfoMenu);
        setShowCalcMenu(false);
        setShowProfileMenu(false);
    };

    const toggleProfileMenu = () => {
        setShowProfileMenu(!showProfileMenu);
        setShowCalcMenu(false);
        setShowInfoMenu(false);
    };

    const handleLogout = () => {
        logout();
        closeAllMenus();
    };

    const isActivePage = (path) => location.pathname === path;

    return (
        <>
            <style jsx>{`
                .navbar {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    z-index: 1000;
                    background: ${isScrolled 
                        ? 'rgba(255, 255, 255, 0.95)' 
                        : 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)'
                    };
                    backdrop-filter: blur(20px);
                    border-bottom: ${isScrolled ? '1px solid rgba(16, 185, 129, 0.1)' : '1px solid #e5e7eb'};
                    transition: all 0.3s ease;
                    box-shadow: ${isScrolled 
                        ? '0 4px 20px rgba(0, 0, 0, 0.1)' 
                        : '0 2px 10px rgba(0, 0, 0, 0.05)'
                    };
                }

                .navbar-container {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 0 20px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    height: 70px;
                }

                .logo {
                    font-weight: 800;
                    font-size: 1.5rem;
                    background: linear-gradient(135deg, #10b981 0%, #059669 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    text-decoration: none;
                    transition: all 0.3s ease;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }

                .logo:hover {
                    transform: scale(1.05);
                }

                .logo-icon {
                    font-size: 1.8rem;
                    filter: drop-shadow(0 2px 4px rgba(16, 185, 129, 0.3));
                }

                .nav-menu {
                    display: flex;
                    align-items: center;
                    gap: 2rem;
                    list-style: none;
                    margin: 0;
                    padding: 0;
                }

                .nav-item {
                    position: relative;
                }

                .nav-link {
                    color: #374151;
                    text-decoration: none;
                    font-weight: 500;
                    padding: 12px 16px;
                    border-radius: 25px;
                    transition: all 0.3s ease;
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    position: relative;
                    overflow: hidden;
                }

                .nav-link::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: -100%;
                    width: 100%;
                    height: 100%;
                    background: linear-gradient(135deg, #10b981, #059669);
                    transition: left 0.3s ease;
                    z-index: -1;
                }

                .nav-link:hover::before {
                    left: 0;
                }

                .nav-link:hover {
                    color: white;
                    transform: translateY(-2px);
                    box-shadow: 0 8px 20px rgba(16, 185, 129, 0.3);
                }

                .nav-link.active {
                    background: linear-gradient(135deg, #10b981, #059669);
                    color: white;
                    box-shadow: 0 4px 15px rgba(16, 185, 129, 0.3);
                }

                .dropdown-button {
                    background: none;
                    border: none;
                    color: #374151;
                    font-weight: 500;
                    padding: 12px 16px;
                    border-radius: 25px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    position: relative;
                    overflow: hidden;
                }

                .dropdown-button::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: -100%;
                    width: 100%;
                    height: 100%;
                    background: linear-gradient(135deg, #10b981, #059669);
                    transition: left 0.3s ease;
                    z-index: -1;
                }

                .dropdown-button:hover::before,
                .dropdown-button.active::before {
                    left: 0;
                }

                .dropdown-button:hover,
                .dropdown-button.active {
                    color: white;
                    transform: translateY(-2px);
                    box-shadow: 0 8px 20px rgba(16, 185, 129, 0.3);
                }

                .dropdown-arrow {
                    transition: transform 0.3s ease;
                }

                .dropdown-button.active .dropdown-arrow {
                    transform: rotate(180deg);
                }

                .dropdown-menu {
                    position: absolute;
                    top: calc(100% + 10px);
                    left: 0;
                    background: white;
                    border-radius: 15px;
                    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
                    padding: 10px;
                    min-width: 220px;
                    border: 1px solid #f1f5f9;
                    opacity: 0;
                    visibility: hidden;
                    transform: translateY(-10px);
                    transition: all 0.3s ease;
                    z-index: 1000;
                }

                .dropdown-menu.show {
                    opacity: 1;
                    visibility: visible;
                    transform: translateY(0);
                }

                .dropdown-menu::before {
                    content: '';
                    position: absolute;
                    top: -6px;
                    left: 20px;
                    width: 12px;
                    height: 12px;
                    background: white;
                    border: 1px solid #f1f5f9;
                    border-bottom: none;
                    border-right: none;
                    transform: rotate(45deg);
                }

                .dropdown-item {
                    list-style: none;
                }

                .dropdown-link {
                    color: #374151;
                    text-decoration: none;
                    padding: 12px 16px;
                    border-radius: 10px;
                    display: block;
                    transition: all 0.3s ease;
                    position: relative;
                    overflow: hidden;
                }

                .dropdown-link::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: -100%;
                    width: 100%;
                    height: 100%;
                    background: linear-gradient(135deg, #f0fdf4, #dcfce7);
                    transition: left 0.3s ease;
                    z-index: -1;
                }

                .dropdown-link:hover::before {
                    left: 0;
                }

                .dropdown-link:hover {
                    color: #059669;
                    transform: translateX(5px);
                }

                .auth-buttons {
                    display: flex;
                    gap: 12px;
                    align-items: center;
                }

                .btn-login {
                    color: #059669;
                    text-decoration: none;
                    padding: 10px 20px;
                    border-radius: 25px;
                    font-weight: 500;
                    transition: all 0.3s ease;
                    border: 2px solid #059669;
                    background: transparent;
                }

                .btn-login:hover {
                    background: #059669;
                    color: white;
                    transform: translateY(-2px);
                    box-shadow: 0 8px 20px rgba(5, 150, 105, 0.3);
                }

                .btn-register {
                    background: linear-gradient(135deg, #10b981, #059669);
                    color: white;
                    text-decoration: none;
                    padding: 10px 20px;
                    border-radius: 25px;
                    font-weight: 500;
                    transition: all 0.3s ease;
                    border: none;
                    cursor: pointer;
                }

                .btn-register:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 8px 20px rgba(16, 185, 129, 0.4);
                    background: linear-gradient(135deg, #059669, #047857);
                }

                .profile-menu {
                    right: 0;
                    left: auto;
                }

                .mobile-menu-button {
                    display: none;
                    background: none;
                    border: none;
                    font-size: 1.5rem;
                    cursor: pointer;
                    color: #374151;
                    padding: 8px;
                }

                @media (max-width: 768px) {
                    .navbar-container {
                        padding: 0 16px;
                    }

                    .nav-menu {
                        display: none;
                    }

                    .mobile-menu-button {
                        display: block;
                    }
                }

                /* Overlay menüyü kapatmak için */
                .menu-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    z-index: 999;
                    background: transparent;
                }

                .mobile-menu-button {
                display: none;
                background: none;
                font-size: 1.8rem;
                border: none;
                cursor: pointer;
                color: #374151;
                }

                .mobile-menu {
                position: fixed;
                top: 0;
                right: 0;
                width: 260px;
                height: 100vh;
                background: white;
                box-shadow: -4px 0 12px rgba(0,0,0,0.1);
                z-index: 1500;
                padding: 40px 20px;
                display: flex;
                flex-direction: column;
                gap: 20px;
                animation: slideIn 0.3s ease forwards;
                }

                @keyframes slideIn {
                from { transform: translateX(100%); }
                to { transform: translateX(0); }
                }

                .mobile-overlay {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0,0,0,0.3);
                z-index: 1400;
                }

                @media (max-width: 768px) {
                .mobile-menu-button {
                    display: block;
                }

                .mobile-slideout {
                position: fixed;
                inset: 0;
                z-index: 9999;
                display: flex;
                }

                .mobile-slideout-overlay {
                background: rgba(0, 0, 0, 0.5);
                flex: 1;
                }

                .mobile-slideout-menu {
                background: white;
                width: 270px;
                padding: 20px;
                overflow-y: auto;
                animation: slideIn 0.3s ease forwards;
                display: flex;
                flex-direction: column;
                gap: 12px;
                }

                .mobile-slideout-menu a,
                .mobile-slideout-menu button {
                font-size: 1rem;
                color: #1f2937;
                text-align: left;
                background: none;
                border: none;
                padding: 10px 0;
                }

                .mobile-dropdown {
                font-weight: 600;
                color: #059669;
                cursor: pointer;
                }

                .mobile-close {
                background: none;
                border: none;
                font-size: 1.5rem;
                align-self: flex-end;
                margin-bottom: 10px;
                cursor: pointer;
                }

                @keyframes slideIn {
                from {
                    transform: translateX(100%);
                }
                to {
                    transform: translateX(0);
                }
                }

                .mobile-slideout-menu ul {
                list-style: none;
                padding-left: 0;
                margin: 0;
                }

                .nav-menu {
                display: none;
                }
            `}</style>

            {/* Menü overlay */}
            {(showCalcMenu || showInfoMenu || showProfileMenu) && (
                <div className="menu-overlay" onClick={closeAllMenus}></div>
            )}

            <nav className="navbar">
                <div className="navbar-container">
                    {/* Logo */}
                    <Link to="/" className="logo" onClick={closeAllMenus}>
                        <span className="logo-icon">🍃</span>
                        GreenMeter
                    </Link>

                    {/* Desktop Navigation */}
                    <ul className="nav-menu">
                        {/* Hesaplamalar Dropdown */}
                        <li className="nav-item">
                            <button 
                                className={`dropdown-button ${showCalcMenu ? 'active' : ''}`}
                                onClick={toggleCalcMenu}
                            >
                                Hesaplamalar
                                <span className="dropdown-arrow">▼</span>
                            </button>
                            <ul className={`dropdown-menu ${showCalcMenu ? 'show' : ''}`}>
                                <li className="dropdown-item">
                                    <Link to="/info/carbon" className="dropdown-link" onClick={closeAllMenus}>
                                        🌿 Karbon Ayak İzi
                                    </Link>
                                </li>
                                <li className="dropdown-item">
                                    <Link to="/info/greenmetric" className="dropdown-link" onClick={closeAllMenus}>
                                        📊 GreenMetric
                                    </Link>
                                </li>
                                <li className="dropdown-item">
                                    <Link to="/info/leed" className="dropdown-link" onClick={closeAllMenus}>
                                        🏢 LEED
                                    </Link>
                                </li>
                                <li className="dropdown-item">
                                    <Link to="/info/sustainability" className="dropdown-link" onClick={closeAllMenus}>
                                        ♻️ Sürdürülebilirlik Testi
                                    </Link>
                                </li>
                            </ul>
                        </li>

                        {/* Bilgilendirme Dropdown */}
                        <li className="nav-item">
                            <button 
                                className={`dropdown-button ${showInfoMenu ? 'active' : ''}`}
                                onClick={toggleInfoMenu}
                            >
                                Bilgilendirme
                                <span className="dropdown-arrow">▼</span>
                            </button>
                            <ul className={`dropdown-menu ${showInfoMenu ? 'show' : ''}`}>
                                <li className="dropdown-item">
                                    <Link to="/info/water" className="dropdown-link" onClick={closeAllMenus}>
                                        💧 Su Tasarrufu
                                    </Link>
                                </li>
                                <li className="dropdown-item">
                                    <Link to="/info/climate" className="dropdown-link" onClick={closeAllMenus}>
                                        🌡️ İklim Değişikliği
                                    </Link>
                                </li>
                                <li className="dropdown-item">
                                    <Link to="/info/transport" className="dropdown-link" onClick={closeAllMenus}>
                                        🚌 Sürdürülebilir Ulaşım
                                    </Link>
                                </li>
                                <li className="dropdown-item">
                                    <Link to="/info/efficiency" className="dropdown-link" onClick={closeAllMenus}>
                                        ⚡ Enerji Verimliliği
                                    </Link>
                                </li>
                                <li className="dropdown-item">
                                    <Link to="/info/buildings" className="dropdown-link" onClick={closeAllMenus}>
                                        🏗️ Yeşil Binalar
                                    </Link>
                                </li>
                                <li className="dropdown-item">
                                    <Link to="/info/zerowaste" className="dropdown-link" onClick={closeAllMenus}>
                                        🗂️ Sıfır Atık
                                    </Link>
                                </li>
                            </ul>
                        </li>

                        {/* Dünya Sayaçları */}
                        <li className="nav-item">
                            <Link 
                                to="/counters" 
                                className={`nav-link ${isActivePage('/counters') ? 'active' : ''}`}
                                onClick={closeAllMenus}
                            >
                                🌍 Dünya Sayaçları
                            </Link>
                        </li>

                        {/* SSS */}
                        <li className="nav-item">
                            <Link 
                                to="/faq" 
                                className={`nav-link ${isActivePage('/faq') ? 'active' : ''}`}
                                onClick={closeAllMenus}
                            >
                                ❓ SSS
                            </Link>
                        </li>

                        {/* Auth Buttons veya Profil */}
                        {!user ? (
                            <li className="nav-item auth-buttons">
                                <Link to="/login" className="btn-login" onClick={closeAllMenus}>
                                    Giriş
                                </Link>
                                <Link to="/register" className="btn-register" onClick={closeAllMenus}>
                                    Kayıt Ol
                                </Link>
                            </li>
                        ) : (
                            <li className="nav-item">
                                <button 
                                    className={`dropdown-button ${showProfileMenu ? 'active' : ''}`}
                                    onClick={toggleProfileMenu}
                                >
                                    👤 Profil
                                    <span className="dropdown-arrow">▼</span>
                                </button>
                                <ul className={`dropdown-menu profile-menu ${showProfileMenu ? 'show' : ''}`}>
                                    <li className="dropdown-item">
                                        <Link to="/profile" className="dropdown-link" onClick={closeAllMenus}>
                                            👤 Profilim
                                        </Link>
                                    </li>
                                    <li className="dropdown-item">
                                        <Link to="/history" className="dropdown-link" onClick={closeAllMenus}>
                                            📋 Geçmiş Testler
                                        </Link>
                                    </li>
                                    <li className="dropdown-item">
                                        <button 
                                            className="dropdown-link" 
                                            onClick={handleLogout}
                                            style={{
                                                background: 'none',
                                                border: 'none',
                                                width: '100%',
                                                textAlign: 'left',
                                                cursor: 'pointer'
                                            }}
                                        >
                                            🚪 Çıkış Yap
                                        </button>
                                    </li>
                                </ul>
                            </li>
                        )}
                    </ul>

                    {/* Mobile Menu Button */}
                    <button className="mobile-menu-button" onClick={toggleMobileMenu}>
                        ☰
                    </button>
                </div>
            </nav>

            {showMobileMenu && (
            <div className="mobile-slideout">
                <div className="mobile-slideout-overlay" onClick={() => setShowMobileMenu(false)}></div>
                <div className="mobile-slideout-menu">
                {/* Menü Kapat */}
                <button onClick={() => setShowMobileMenu(false)} className="mobile-close">✕</button>

                {/* Hesaplamalar */}
                <div>
                    <button className="mobile-dropdown" onClick={() => setOpenMobileDropdown(openMobileDropdown === "calc" ? "" : "calc")}>
                    Hesaplamalar ▼
                    </button>
                    {openMobileDropdown === "calc" && (
                    <ul>
                        <li><Link to="/info/carbon" onClick={() => setShowMobileMenu(false)}>🌿 Karbon Ayak İzi</Link></li>
                        <li><Link to="/info/greenmetric" onClick={() => setShowMobileMenu(false)}>📊 GreenMetric</Link></li>
                        <li><Link to="/info/leed" onClick={() => setShowMobileMenu(false)}>🏢 LEED</Link></li>
                        <li><Link to="/info/sustainability" onClick={() => setShowMobileMenu(false)}>♻️ Sürdürülebilirlik</Link></li>
                    </ul>
                    )}
                </div>

                {/* Bilgilendirme */}
                <div>
                    <button className="mobile-dropdown" onClick={() => setOpenMobileDropdown(openMobileDropdown === "info" ? "" : "info")}>
                    Bilgilendirme ▼
                    </button>
                    {openMobileDropdown === "info" && (
                    <ul>
                        <li><Link to="/info/water" onClick={() => setShowMobileMenu(false)}>💧 Su Tasarrufu</Link></li>
                        <li><Link to="/info/climate" onClick={() => setShowMobileMenu(false)}>🌡️ İklim Değişikliği</Link></li>
                        <li><Link to="/info/transport" onClick={() => setShowMobileMenu(false)}>🚌 Sürdürülebilir Ulaşım</Link></li>
                        <li><Link to="/info/efficiency" onClick={() => setShowMobileMenu(false)}>⚡ Enerji Verimliliği</Link></li>
                        <li><Link to="/info/buildings" onClick={() => setShowMobileMenu(false)}>🏗️ Yeşil Binalar</Link></li>
                        <li><Link to="/info/zerowaste" onClick={() => setShowMobileMenu(false)}>🗂️ Sıfır Atık</Link></li>
                    </ul>
                    )}
                </div>

                <Link to="/counters" onClick={() => setShowMobileMenu(false)}>🌍 Dünya Sayaçları</Link>
                <Link to="/faq" onClick={() => setShowMobileMenu(false)}>❓ SSS</Link>

                {!user ? (
                    <>
                    <Link to="/login" onClick={() => setShowMobileMenu(false)}>🔐 Giriş</Link>
                    <Link to="/register" onClick={() => setShowMobileMenu(false)}>📝 Kayıt Ol</Link>
                    </>
                ) : (
                    <>
                    <Link to="/profile" onClick={() => setShowMobileMenu(false)}>👤 Profil</Link>
                    <Link to="/history" onClick={() => setShowMobileMenu(false)}>📋 Geçmiş Testler</Link>
                    <button onClick={() => { handleLogout(); setShowMobileMenu(false); }} style={{ background: "none", border: "none", marginTop: "10px" }}>
                        🚪 Çıkış Yap
                    </button>
                    </>
                )}
                </div>
            </div>
            )}


            {/* Body margin için spacer */}
            <div style={{ height: '70px' }}></div>
        </>
    );
}