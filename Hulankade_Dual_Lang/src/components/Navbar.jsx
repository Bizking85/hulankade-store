import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiSearch, FiShoppingBag, FiMenu, FiX } from 'react-icons/fi';
import { FaWhatsapp, FaGlobe } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { getCartCount } = useCart();
    const { t, language, toggleLanguage } = useLanguage();
    const cartCount = getCartCount();

    return (
        <nav className="glass" style={{ position: 'fixed', top: '34px', left: 0, right: 0, zIndex: 1000, height: '80px', display: 'flex', alignItems: 'center' }}>
            <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>

                {/* Mobile Menu Button */}
                <button className="btn-icon mobile-menu-btn" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                </button>

                {/* Logo */}
                <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                    Hulankade<span style={{ color: 'var(--primary)' }}>.</span>
                </Link>

                {/* Desktop Menu */}
                <div className="desktop-menu" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    <Link to="/">{t('nav_home')}</Link>
                    <Link to="/shop">{t('nav_shop')}</Link>
                    <Link to="/contact">{t('nav_contact')}</Link>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    {/* Language Switcher */}
                    <button
                        onClick={toggleLanguage}
                        style={{
                            background: 'rgba(255,255,255,0.1)', border: '1px solid var(--glass-border)',
                            color: 'white', padding: '0.4rem 0.8rem', borderRadius: '8px', cursor: 'pointer',
                            display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', fontWeight: 'bold'
                        }}
                    >
                        <FaGlobe /> {language === 'en' ? 'SI' : 'EN'}
                    </button>

                    <Link to="/cart" className="btn-icon" style={{ position: 'relative' }}>
                        <FiShoppingBag size={20} />
                        {cartCount > 0 && (
                            <span style={{
                                position: 'absolute', top: -5, right: -5,
                                background: 'var(--secondary)', minWidth: '18px', height: '18px',
                                borderRadius: '50%', fontSize: '0.7rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold'
                            }}>
                                {cartCount}
                            </span>
                        )}
                    </Link>
                    <a href="https://wa.me/94773122555" target="_blank" rel="noopener noreferrer" className="btn-icon" style={{ color: '#25D366' }}>
                        <FaWhatsapp size={22} />
                    </a>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isOpen && (
                <div className="mobile-nav-overlay">
                    <Link to="/" onClick={() => setIsOpen(false)} style={{ fontSize: '1.25rem' }}>{t('nav_home')}</Link>
                    <Link to="/shop" onClick={() => setIsOpen(false)} style={{ fontSize: '1.25rem' }}>{t('nav_shop')}</Link>
                    <Link to="/contact" onClick={() => setIsOpen(false)} style={{ fontSize: '1.25rem' }}>{t('nav_contact')}</Link>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
