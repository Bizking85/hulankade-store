import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiSearch, FiShoppingBag, FiMenu, FiX } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { useCart } from '../context/CartContext';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { getCartCount } = useCart();
    const cartCount = getCartCount();

    return (
        <nav className="glass" style={{ position: 'fixed', top: '34px', left: 0, right: 0, zIndex: 1000, height: '80px', display: 'flex', alignItems: 'center' }}>
            <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>

                {/* Logo */}
                <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', zIndex: 1001 }}>
                    Hulankade<span style={{ color: 'var(--primary)' }}>.</span>
                </Link>

                {/* Desktop Menu */}
                <div className="desktop-menu" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    <Link to="/">Home</Link>
                    <Link to="/shop">Shop</Link>
                    <Link to="/contact">Contact</Link>
                </div>

                {/* Actions & Mobile Menu Toggle */}
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <button className="btn-icon">
                        <FiSearch size={20} />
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

                    {/* Mobile Menu Button */}
                    <button className="btn-icon mobile-menu-btn" onClick={() => setIsOpen(!isOpen)} style={{ marginLeft: '0.5rem' }}>
                        {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isOpen && (
                <div className="mobile-nav-overlay">
                    <Link to="/" onClick={() => setIsOpen(false)} style={{ fontSize: '1.25rem' }}>Home</Link>
                    <Link to="/shop" onClick={() => setIsOpen(false)} style={{ fontSize: '1.25rem' }}>Shop</Link>
                    <Link to="/contact" onClick={() => setIsOpen(false)} style={{ fontSize: '1.25rem' }}>Contact</Link>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
