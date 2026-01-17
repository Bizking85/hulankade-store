import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { FaTrash, FaWhatsapp, FaArrowLeft, FaMapMarkerAlt, FaTimes } from 'react-icons/fa';
import LocationPicker from '../components/LocationPicker';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
    const { t } = useLanguage();

    // User Details for Order
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [specialNote, setSpecialNote] = useState("");

    // Location Logic
    const [locationLink, setLocationLink] = useState(""); // Stores Google Maps Link
    const [coords, setCoords] = useState(null); // Stores raw Lat/Lng
    const [showMap, setShowMap] = useState(false);
    const [loadingLoc, setLoadingLoc] = useState(false);

    const getLocation = () => {
        if (!navigator.geolocation) {
            alert("Geolocation is not supported by your browser.");
            return;
        }
        setLoadingLoc(true);
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;
                handleLocationSelect([lat, lng]);
                setLoadingLoc(false);
            },
            () => {
                alert("Unable to retrieve your location. Please select on the map manually.");
                setLoadingLoc(false);
                setShowMap(true); // Open map if auto-fail
            }
        );
    };

    const handleLocationSelect = (newCoords) => {
        const [lat, lng] = newCoords;
        setCoords([lat, lng]);
        const link = `https://www.google.com/maps?q=${lat.toFixed(6)},${lng.toFixed(6)}`;
        setLocationLink(link);

        // Auto-close map if open, or show confirmation
        if (showMap) {
            setShowMap(false);
        }
    };

    const sendOrder = () => {
        if (cart.length === 0) return;
        if (!name || !phone) {
            alert("Please enter your Name and Phone Number to proceed.");
            return;
        }

        const orderId = `ORD-${Math.floor(Math.random() * 100000).toString().padStart(5, '0')}`;

        let message = `*New Order: ${orderId}*\n\n`;
        message += `*Customer Info:*\nName: ${name}\nPhone: ${phone}\nAddress: ${address}\n`;
        if (locationLink) message += `Location: ${locationLink}\n`;
        if (specialNote) message += `\n*Special Notes/Instructions:*\n${specialNote}\n`;

        message += `\n*Order Details:*\n`;

        cart.forEach((item, index) => {
            const discountedPrice = item.discount > 0
                ? item.price * (1 - item.discount / 100)
                : item.price;

            message += `${index + 1}. [${item.sku}] ${item.name} x ${item.quantity}\n`;
            message += `   Price: LKR ${(discountedPrice * item.quantity).toLocaleString()}`;
            if (item.discount > 0) message += ` (Discounted ${item.discount}%)`;
            if (item.notes) message += `\n   Note: ${item.notes}`;
            message += `\n`;
        });

        message += `\n*Total Amount: LKR ${getCartTotal().toLocaleString()}*`;
        message += `\n\nLink: ${window.location.origin}/cart`;

        const url = `https://wa.me/94773122555?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    };

    if (cart.length === 0) {
        return (
            <div className="container" style={{ paddingTop: '150px', pb: '4rem', textAlign: 'center', minHeight: '60vh' }}>
                <div style={{ opacity: 0.5, fontSize: '4rem', marginBottom: '1rem' }}>🛒</div>
                <h2 style={{ marginBottom: '1rem' }}>{t('cart_empty_title')}</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>{t('cart_empty_msg')}</p>
                <Link to="/shop" className="btn-primary">{t('cart_browse')}</Link>
            </div>
        );
    }

    return (
        <div className="container" style={{ paddingTop: '100px', paddingBottom: '4rem' }}>
            <h1 style={{ marginBottom: '2rem' }}>{t('cart_title')} ({cart.length})</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>

                {/* Cart Items List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {cart.map((item, idx) => {
                        const discountedPrice = item.discount > 0
                            ? item.price * (1 - item.discount / 100)
                            : item.price;

                        return (
                            <div key={`${item.id}-${idx}`} className="glass-panel" style={{ padding: '1.5rem', borderRadius: '16px', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                                <img src={item.image} alt={item.name} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px' }} />

                                <div style={{ flex: 1 }}>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>Code: {item.sku}</div>
                                    <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>{item.name}</h3>

                                    {item.discount > 0 ? (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <span style={{ fontSize: '0.85rem', textDecoration: 'line-through', color: 'var(--text-muted)' }}>LKR {item.price.toLocaleString()}</span>
                                            <span style={{ color: '#ef4444', fontWeight: 'bold' }}>LKR {discountedPrice.toLocaleString()}</span>
                                            <span style={{ fontSize: '0.75rem', background: '#eab308', color: 'black', padding: '1px 4px', borderRadius: '4px' }}>-{item.discount}%</span>
                                        </div>
                                    ) : (
                                        <div style={{ color: 'var(--accent)', fontSize: '0.9rem' }}>LKR {item.price.toLocaleString()}</div>
                                    )}

                                    {item.notes && <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Note: {item.notes}</div>}
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <button
                                        className="glass"
                                        onClick={() => updateQuantity(item.id, item.notes, item.quantity - 1)}
                                        style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '6px' }}
                                    >-</button>
                                    <span style={{ width: '24px', textAlign: 'center' }}>{item.quantity}</span>
                                    <button
                                        className="glass"
                                        onClick={() => updateQuantity(item.id, item.notes, item.quantity + 1)}
                                        style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '6px' }}
                                    >+</button>
                                </div>

                                <button
                                    onClick={() => removeFromCart(item.id, item.notes)}
                                    style={{ background: 'none', color: '#ef4444', padding: '0.5rem', cursor: 'pointer', opacity: 0.8 }}
                                >
                                    <FaTrash />
                                </button>
                            </div>
                        )
                    })}

                    <button onClick={clearCart} style={{ alignSelf: 'flex-start', background: 'none', color: 'var(--text-muted)', textDecoration: 'underline', marginTop: '1rem', border: 'none' }}>
                        {t('cart_clear')}
                    </button>
                </div>

                {/* Summary / Internal Checkout */}
                <div className="glass-panel" style={{ padding: '2rem', borderRadius: '24px', height: 'fit-content' }}>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>{t('cart_summary')}</h2>

                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '1.1rem' }}>
                        <span>{t('cart_subtotal')}</span>
                        <span>LKR {getCartTotal().toLocaleString()}</span>
                    </div>

                    <hr style={{ borderColor: 'var(--glass-border)', margin: '1.5rem 0' }} />

                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>{t('form_name')} *</label>
                        <input type="text" className="glass" value={name} onChange={(e) => setName(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', color: 'white', border: '1px solid var(--glass-border)' }} placeholder={t('form_name')} />
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>{t('form_phone')} *</label>
                        <input type="tel" className="glass" value={phone} onChange={(e) => setPhone(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', color: 'white', border: '1px solid var(--glass-border)' }} placeholder="07x xxxxxxx" />
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>{t('form_address')}</label>
                        <textarea className="glass" rows="2" value={address} onChange={(e) => setAddress(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', color: 'white', border: '1px solid var(--glass-border)', resize: 'none' }} placeholder="City / Address" />

                        {/* Location Buttons */}
                        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                            <button
                                onClick={getLocation}
                                className="glass"
                                style={{
                                    flex: 1, padding: '0.5rem', fontSize: '0.85rem',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                                    color: 'var(--text-muted)'
                                }}
                            >
                                {loadingLoc ? "Locating..." : <><FaMapMarkerAlt /> {t('btn_auto_loc')}</>}
                            </button>
                            <button
                                onClick={() => setShowMap(true)}
                                className="glass"
                                style={{
                                    flex: 1, padding: '0.5rem', fontSize: '0.85rem',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                                    color: locationLink ? '#10b981' : 'var(--primary)',
                                    borderColor: locationLink ? '#10b981' : 'var(--glass-border)'
                                }}
                            >
                                <FaMapMarkerAlt /> {locationLink ? t('btn_update_pin') : t('btn_loc_map')}
                            </button>
                        </div>
                        {locationLink && <div style={{ fontSize: '0.75rem', color: '#10b981', marginTop: '0.25rem', textAlign: 'center' }}>✓ {t('txt_loc_pinned')}</div>}
                    </div>

                    {/* Special Notes */}
                    <div style={{ marginBottom: '2rem' }}>
                        <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>{t('form_note')}</label>
                        <textarea
                            className="glass"
                            rows="2"
                            value={specialNote}
                            onChange={(e) => setSpecialNote(e.target.value)}
                            style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', color: 'white', border: '1px solid var(--glass-border)', resize: 'none' }}
                            placeholder="E.g. Call before arrival, Gate code, etc."
                        />
                    </div>

                    <button
                        onClick={sendOrder}
                        className="btn-primary"
                        style={{ width: '100%', background: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontSize: '1.1rem' }}
                    >
                        <FaWhatsapp size={22} /> {t('btn_send')}
                    </button>

                    <p style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                        {t('txt_whatsapp_note')}
                    </p>
                </div>

                {/* Map Modal */}
                {showMap && (
                    <div style={{
                        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                        background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(5px)',
                        zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem'
                    }}>
                        <div className="glass-panel" style={{ width: '100%', maxWidth: '600px', borderRadius: '24px', position: 'relative', padding: '1rem', background: 'var(--dark-bg)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', padding: '0 0.5rem' }}>
                                <h3>Select Location</h3>
                                <button onClick={() => setShowMap(false)} style={{ background: 'none', color: 'white', fontSize: '1.2rem' }}><FaTimes /></button>
                            </div>

                            <LocationPicker
                                initialPosition={coords}
                                onLocationSelect={(newCoords) => {
                                    handleLocationSelect(newCoords);
                                }}
                            />

                            <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
                                <button onClick={() => setShowMap(false)} className="btn-primary" style={{ width: '100%', textAlign: 'center' }}>
                                    Confirm Location
                                </button>
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};

export default Cart;
