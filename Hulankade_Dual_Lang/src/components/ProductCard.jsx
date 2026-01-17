import React from 'react';
import { FaWhatsapp, FaCartPlus } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';

const ProductCard = ({ product, onImageClick }) => {
    const { addToCart, removeFromCart, updateQuantity, cart } = useCart();
    const { t } = useLanguage();

    // Find quantity in cart (specifically for the default item with no notes)
    const cartItem = cart.find(item => item.id === product.id && (!item.notes || item.notes === ""));
    const quantityInCart = cartItem ? cartItem.quantity : 0;

    // Direct WhatsApp Link Generation
    const whatsappMessage = `Hi, I want to order ${product.name} (Price: LKR ${product.price})`;
    const whatsappLink = `https://wa.me/94773122555?text=${encodeURIComponent(whatsappMessage)}`;

    const handleQuickAdd = () => {
        addToCart(product, 1);
    };

    const handleIncrease = () => {
        updateQuantity(product.id, "", quantityInCart + 1);
    };

    const handleDecrease = () => {
        if (quantityInCart > 1) {
            updateQuantity(product.id, "", quantityInCart - 1);
        } else {
            removeFromCart(product.id, "");
        }
    };

    const discountedPrice = product.discount > 0
        ? product.price * (1 - product.discount / 100)
        : product.price;

    return (
        <div className="glass-panel" style={{
            borderRadius: '16px', overflow: 'hidden', display: 'flex', flexDirection: 'column',
            transition: 'transform 0.3s ease'
        }}>
            <div
                style={{ height: '200px', overflow: 'hidden', position: 'relative', cursor: 'pointer' }}
                onClick={() => onImageClick && onImageClick(product)}
            >
                <img
                    src={product.image}
                    alt={product.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />

                {/* Discount Badge */}
                {product.discount > 0 && (
                    <div style={{
                        position: 'absolute', top: '10px', left: '10px',
                        background: '#eab308', color: 'black', // Yellow/Gold
                        padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold',
                        boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
                    }}>
                        {product.discount}% {t('prod_discount')}
                    </div>
                )}

                {!product.inStock && (
                    <div style={{
                        position: 'absolute', top: '10px', right: '10px',
                        background: 'rgba(239, 68, 68, 0.9)', color: 'white',
                        padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold'
                    }}>
                        {t('prod_out_stock')}
                    </div>
                )}
            </div>

            <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <div style={{ fontSize: '0.9rem', color: 'var(--accent)', marginBottom: '0.5rem' }}>
                    {product.category}
                </div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', lineHeight: '1.3' }}>
                    <Link to={`/product/${product.id}`} style={{ color: 'inherit' }}>
                        {product.name}
                    </Link>
                </h3>

                {/* Price Display */}
                <div style={{ marginBottom: '1rem' }}>
                    {product.discount > 0 ? (
                        <>
                            <span style={{ fontSize: '0.9rem', textDecoration: 'line-through', color: 'var(--text-muted)', marginRight: '0.5rem' }}>
                                LKR {product.price.toLocaleString()}
                            </span>
                            <span style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#ef4444' }}>
                                LKR {discountedPrice.toLocaleString()}
                            </span>
                        </>
                    ) : (
                        <span style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--text-main)' }}>
                            LKR {product.price.toLocaleString()}
                        </span>
                    )}
                </div>

                <div style={{ marginTop: 'auto', display: 'flex', gap: '0.75rem' }}>

                    {/* Quantity Controls or Add to Cart */}
                    {quantityInCart > 0 ? (
                        <div style={{
                            display: 'flex', alignItems: 'center', background: 'var(--glass-border)',
                            borderRadius: '8px', overflow: 'hidden', height: '40px'
                        }}>
                            <button
                                onClick={handleDecrease}
                                className="glass-hover"
                                style={{
                                    width: '32px', height: '100%', border: 'none', background: 'transparent',
                                    color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    cursor: 'pointer'
                                }}
                            >
                                -
                            </button>
                            <span style={{
                                padding: '0 8px', fontSize: '0.9rem', fontWeight: 'bold', minWidth: '24px', textAlign: 'center'
                            }}>
                                {quantityInCart}
                            </span>
                            <button
                                onClick={handleIncrease}
                                className="glass-hover"
                                style={{
                                    width: '32px', height: '100%', border: 'none', background: 'transparent',
                                    color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    cursor: 'pointer'
                                }}
                            >
                                +
                            </button>
                        </div>
                    ) : (
                        <button
                            onClick={handleQuickAdd}
                            className="btn-icon"
                            style={{
                                background: 'var(--glass-border)',
                                color: 'var(--text-main)',
                                width: '40px', height: '40px', display: 'flex',
                                alignItems: 'center', justifyContent: 'center',
                                cursor: 'pointer',
                                borderRadius: '8px'
                            }}
                            title={t('prod_add_cart')}
                        >
                            <FaCartPlus size={18} />
                        </button>
                    )}

                    {/* WhatsApp Order Button */}
                    <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary"
                        style={{
                            flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                            background: '#25D366', // WhatsApp Green override
                            textDecoration: 'none',
                            fontSize: '0.9rem'
                        }}
                    >
                        <FaWhatsapp size={18} />
                        <span>{t('prod_order_now')}</span>
                    </a>
                </div>
            </div>
        </div>
    );
};


export default ProductCard;
