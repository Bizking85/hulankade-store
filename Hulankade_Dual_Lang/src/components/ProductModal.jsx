import React, { useEffect, useState } from 'react';
import { FaTimes, FaCartPlus, FaCheck, FaWhatsapp } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const ProductModal = ({ product, onClose }) => {
    const { addToCart, removeFromCart, updateQuantity, cart } = useCart();
    const { t } = useLanguage();

    if (!product) return null;

    // Find quantity in cart
    const cartItem = cart.find(item => item.id === product.id && (!item.notes || item.notes === ""));
    const quantityInCart = cartItem ? cartItem.quantity : 0;

    const discountedPrice = product.discount > 0
        ? product.price * (1 - product.discount / 100)
        : product.price;

    const handleQuickAdd = () => addToCart(product, 1);
    const handleIncrease = () => updateQuantity(product.id, "", quantityInCart + 1);
    const handleDecrease = () => {
        if (quantityInCart > 1) {
            updateQuantity(product.id, "", quantityInCart - 1);
        } else {
            removeFromCart(product.id, "");
        }
    };

    // Close on escape key
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    return (
        <div
            style={{
                position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                zIndex: 9999,
                background: 'rgba(0,0,0,0.8)',
                backdropFilter: 'blur(8px)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                padding: '1rem',
                animation: 'fadeIn 0.2s ease-out'
            }}
            onClick={onClose}
        >
            <div
                className="glass-panel"
                style={{
                    width: '100%', maxWidth: '900px', maxHeight: '90vh',
                    borderRadius: '24px', position: 'relative',
                    display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    overflow: 'hidden',
                    background: 'var(--dark-bg)',
                    animation: 'slideUp 0.3s ease-out'
                }}
                onClick={e => e.stopPropagation()}
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    style={{
                        position: 'absolute', top: '1rem', right: '1rem', zIndex: 10,
                        background: 'rgba(0,0,0,0.5)', border: 'none', color: 'white',
                        width: '36px', height: '36px', borderRadius: '50%',
                        cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}
                >
                    <FaTimes size={18} />
                </button>

                {/* Left: Image (Enlarged) */}
                <div style={{ height: '400px', background: '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                    <img
                        src={product.image}
                        alt={product.name}
                        style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '1rem' }}
                    />
                    {product.discount > 0 && (
                        <div style={{
                            position: 'absolute', top: '20px', left: '20px',
                            background: '#eab308', color: 'black',
                            padding: '4px 12px', borderRadius: '6px', fontWeight: 'bold'
                        }}>
                            {product.discount}% {t('prod_discount')}
                        </div>
                    )}
                </div>

                {/* Right: Details & Actions */}
                <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', overflowY: 'auto', maxHeight: '80vh' }}>
                    <div style={{ color: 'var(--accent)', textTransform: 'uppercase', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '1px' }}>
                        {product.category}
                    </div>
                    <h2 style={{ fontSize: '1.8rem', marginTop: '0.5rem', marginBottom: '1rem', lineHeight: 1.2 }}>
                        {product.name}
                    </h2>

                    <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '2rem', flex: 1 }}>
                        {product.description}
                    </p>

                    <div style={{ marginBottom: '2rem' }}>
                        {product.discount > 0 ? (
                            <div>
                                <span style={{ fontSize: '1.2rem', textDecoration: 'line-through', color: 'var(--text-muted)', marginRight: '1rem' }}>
                                    LKR {product.price.toLocaleString()}
                                </span>
                                <span style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ef4444' }}>
                                    LKR {discountedPrice.toLocaleString()}
                                </span>
                            </div>
                        ) : (
                            <span style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary-light)' }}>
                                LKR {product.price.toLocaleString()}
                            </span>
                        )}
                    </div>

                    {/* Actions */}
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                        {quantityInCart > 0 ? (
                            <div style={{
                                display: 'flex', alignItems: 'center', background: 'var(--glass-border)',
                                borderRadius: '12px', overflow: 'hidden', height: '50px', border: '1px solid var(--glass-border)'
                            }}>
                                <button
                                    onClick={handleDecrease}
                                    style={{
                                        width: '50px', height: '100%', border: 'none', background: 'rgba(255,255,255,0.05)',
                                        color: 'white', cursor: 'pointer', fontSize: '1.2rem'
                                    }}
                                >
                                    -
                                </button>
                                <span style={{
                                    padding: '0 1.5rem', fontSize: '1.1rem', fontWeight: 'bold', minWidth: '40px', textAlign: 'center'
                                }}>
                                    {quantityInCart}
                                </span>
                                <button
                                    onClick={handleIncrease}
                                    style={{
                                        width: '50px', height: '100%', border: 'none', background: 'rgba(255,255,255,0.05)',
                                        color: 'white', cursor: 'pointer', fontSize: '1.2rem'
                                    }}
                                >
                                    +
                                </button>
                            </div>
                        ) : (
                            <button
                                onClick={handleQuickAdd}
                                className="glass"
                                style={{
                                    height: '50px', padding: '0 2rem', borderRadius: '12px',
                                    display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.1rem',
                                    background: 'var(--glass-border)', border: '1px solid var(--glass-border)'
                                }}
                            >
                                <FaCartPlus /> {t('prod_add_cart')}
                            </button>
                        )}

                        <Link
                            to={`/product/${product.id}`}
                            className="btn-primary"
                            style={{
                                height: '50px', padding: '0 2rem', borderRadius: '12px',
                                display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1rem',
                                textDecoration: 'none', background: 'var(--primary)'
                            }}
                        >
                            {t('btn_view_details')}
                        </Link>
                    </div>
                </div>
            </div>
            <style>{`
                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
            `}</style>
        </div>
    );
};

export default ProductModal;
