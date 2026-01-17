import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { FaWhatsapp, FaShoppingCart, FaArrowLeft, FaCheck } from 'react-icons/fa';
import { useToast } from '../context/ToastContext';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const { addToast } = useToast();
    const product = products.find(p => p.id === parseInt(id));

    const [quantity, setQuantity] = useState(1);
    const [notes, setNotes] = useState("");
    const [added, setAdded] = useState(false);

    if (!product) {
        return (
            <div className="container" style={{ paddingTop: '100px', textAlign: 'center' }}>
                <h2>Product not found</h2>
                <button onClick={() => navigate('/shop')} className="btn-primary" style={{ marginTop: '1rem' }}>
                    Back to Shop
                </button>
            </div>
        );
    }

    const handleAddToCart = () => {
        addToCart(product, quantity, notes);
        setAdded(true);
        addToast(`${product.name} added to cart!`, "success");
        setTimeout(() => setAdded(false), 2000);
    };

    const discountedPrice = product.discount > 0
        ? product.price * (1 - product.discount / 100)
        : product.price;

    const handleBuyNow = () => {
        // Direct WhatsApp Order
        const orderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
        const message = `*New Order: ${orderId}*
Hi, I would like to order:
      
Item: ${product.name}
Code: ${product.sku}
Quantity: ${quantity}
Price: LKR ${discountedPrice * quantity} ${product.discount > 0 ? `(Discounted)` : ''}
Notes: ${notes}

Please confirm availability.`;

        const url = `https://wa.me/94773122555?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    };

    return (
        <div className="container" style={{ paddingTop: '100px', paddingBottom: '4rem' }}>

            <button
                onClick={() => navigate(-1)}
                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', fontSize: '1rem' }}
            >
                <FaArrowLeft /> Back
            </button>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '4rem' }}>

                {/* Product Image */}
                <div className="glass-panel" style={{ padding: '2rem', borderRadius: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                    {product.discount > 0 && (
                        <div style={{
                            position: 'absolute', top: '20px', left: '20px',
                            background: '#eab308', color: 'black',
                            padding: '0.5rem 1rem', borderRadius: '8px', fontWeight: 'bold', fontSize: '1.2rem',
                            boxShadow: '0 4px 10px rgba(0,0,0,0.3)', zIndex: 10
                        }}>
                            {product.discount}% OFF
                        </div>
                    )}
                    <img
                        src={product.image}
                        alt={product.name}
                        style={{ width: '100%', borderRadius: '16px', maxHeight: '500px', objectFit: 'contain' }}
                    />
                </div>

                {/* Details */}
                <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                        <div style={{ color: 'var(--accent)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>
                            {product.category}
                        </div>
                        <div style={{ background: 'rgba(255,255,255,0.1)', padding: '0.25rem 0.75rem', borderRadius: '8px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                            Code: {product.sku}
                        </div>
                    </div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', lineHeight: 1.1 }}>{product.name}</h1>

                    <div style={{ marginBottom: '2rem' }}>
                        {product.discount > 0 ? (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <span style={{ fontSize: '1.5rem', textDecoration: 'line-through', color: 'var(--text-muted)' }}>
                                    LKR {product.price.toLocaleString()}
                                </span>
                                <span style={{ fontSize: '2.5rem', fontWeight: 700, color: '#ef4444' }}>
                                    LKR {discountedPrice.toLocaleString()}
                                </span>
                            </div>
                        ) : (
                            <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary-light)' }}>
                                LKR {product.price.toLocaleString()}
                            </div>
                        )}
                    </div>

                    <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '2rem', lineHeight: 1.6 }}>
                        {product.description}
                    </p>

                    {!product.inStock && (
                        <div style={{ background: 'rgba(239, 68, 68, 0.2)', color: '#fca5a5', padding: '1rem', borderRadius: '12px', marginBottom: '2rem' }}>
                            ⚠ This item is currently out of stock. You can still inquire via WhatsApp.
                        </div>
                    )}

                    {/* Controls */}
                    {product.inStock && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                            {/* Qty */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <span style={{ color: 'var(--text-muted)' }}>Quantity:</span>
                                <div className="glass" style={{ display: 'flex', alignItems: 'center', borderRadius: '8px', overflow: 'hidden' }}>
                                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} style={{ padding: '0.5rem 1rem', background: 'transparent', color: 'white' }}>-</button>
                                    <span style={{ padding: '0.5rem 1rem', minWidth: '40px', textAlign: 'center' }}>{quantity}</span>
                                    <button onClick={() => setQuantity(quantity + 1)} style={{ padding: '0.5rem 1rem', background: 'transparent', color: 'white' }}>+</button>
                                </div>
                            </div>

                            {/* Notes */}
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Order Notes (Optional - e.g. Color, Size):</label>
                                <textarea
                                    className="glass"
                                    rows="3"
                                    value={notes}
                                    onChange={(e) => setNotes(e.target.value)}
                                    style={{ width: '100%', padding: '1rem', color: 'white', border: '1px solid var(--glass-border)', borderRadius: '12px', resize: 'none' }}
                                />
                            </div>

                            {/* Actions */}
                            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                                <button
                                    onClick={handleAddToCart}
                                    className="glass"
                                    style={{
                                        flex: 1, padding: '1rem 2rem', borderRadius: '99px', fontSize: '1.1rem', fontWeight: 600,
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                                        border: added ? '1px solid #10b981' : '1px solid var(--glass-border)',
                                        color: added ? '#10b981' : 'white'
                                    }}
                                >
                                    {added ? <><FaCheck /> Added</> : <><FaShoppingCart /> Add to Cart</>}
                                </button>
                                <button
                                    onClick={handleBuyNow}
                                    className="btn-primary"
                                    style={{
                                        flex: 1, padding: '1rem 2rem', fontSize: '1.1rem',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                                        background: '#25D366'
                                    }}
                                >
                                    <FaWhatsapp size={20} /> Buy Now
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
            {/* Related Products */}
            <div style={{ marginTop: '6rem' }}>
                <h2 style={{ marginBottom: '2rem' }}>You Might Also Like</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '2rem' }}>
                    {products
                        .filter(p => p.category === product.category && p.id !== product.id)
                        .slice(0, 4)
                        .map(related => (
                            <div key={related.id} className="glass-panel" style={{ padding: '1rem', borderRadius: '16px', transition: 'transform 0.2s' }}>
                                <img
                                    src={related.image}
                                    alt={related.name}
                                    style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '12px', marginBottom: '1rem', cursor: 'pointer' }}
                                    onClick={() => {
                                        navigate(`/product/${related.id}`);
                                        window.scrollTo(0, 0);
                                    }}
                                />
                                <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>{related.name}</h4>
                                <div style={{ color: 'var(--accent)', fontWeight: 'bold' }}>LKR {related.price.toLocaleString()}</div>
                            </div>
                        ))}
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
