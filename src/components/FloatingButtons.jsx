import React from 'react';
import { FaWhatsapp, FaShoppingCart } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const FloatingButtons = () => {
    const { getCartCount } = useCart();
    const navigate = useNavigate();
    const count = getCartCount();

    return (
        <div style={{ position: 'fixed', bottom: '2rem', left: '2rem', zIndex: 1000, display: 'flex', flexDirection: 'column', gap: '1rem' }}>

            {/* WhatsApp Float */}
            <a
                href="https://wa.me/94773122555"
                target="_blank"
                rel="noreferrer"
                className="glass"
                style={{
                    width: '60px', height: '60px', borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: '#25D366', color: 'white', fontSize: '1.8rem',
                    boxShadow: '0 10px 25px rgba(37, 211, 102, 0.4)',
                    cursor: 'pointer', transition: 'transform 0.2s',
                    border: 'none',
                    animation: 'float 3s ease-in-out infinite'
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            >
                <FaWhatsapp />
            </a>

            {/* Cart Float (Only if items exist) */}
            {count > 0 && (
                <button
                    onClick={() => navigate('/cart')}
                    className="glass"
                    style={{
                        width: '60px', height: '60px', borderRadius: '50%',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        background: 'var(--primary)', color: 'white', fontSize: '1.5rem',
                        boxShadow: '0 10px 25px rgba(79, 70, 229, 0.4)',
                        cursor: 'pointer', position: 'relative', border: '1px solid var(--glass-border)'
                    }}
                >
                    <FaShoppingCart />
                    <span style={{
                        position: 'absolute', top: '-5px', right: '-5px',
                        background: 'red', color: 'white', fontSize: '0.75rem', fontWeight: 'bold',
                        width: '24px', height: '24px', borderRadius: '50%',
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                        {count}
                    </span>
                </button>
            )}
        </div>
    );
};

export default FloatingButtons;
