import React from 'react';
import { FaWhatsapp, FaPhone, FaMapMarkerAlt, FaEnvelope } from 'react-icons/fa';

const Contact = () => {
    return (
        <div className="container" style={{ paddingTop: '100px', paddingBottom: '4rem' }}>
            <h1 style={{ textAlign: 'center', marginBottom: '1rem', fontSize: '2.5rem' }}>Get in Touch</h1>
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '4rem', maxWidth: '600px', margin: '0 auto 4rem auto' }}>
                Have questions about our products or need a custom bulk order? We are here to help. Reach out to us via WhatsApp for the fastest response.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>

                {/* Contact Info Cards */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

                    <div className="glass-panel" style={{ padding: '2rem', borderRadius: '20px', display: 'flex', alignItems: 'flex-start', gap: '1.5rem' }}>
                        <div style={{ background: 'rgba(37, 211, 102, 0.2)', color: '#25D366', padding: '1rem', borderRadius: '12px' }}>
                            <FaWhatsapp size={24} />
                        </div>
                        <div>
                            <h3 style={{ marginBottom: '0.5rem' }}>WhatsApp Us</h3>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>Available 9 AM - 6 PM</p>
                            <a href="https://wa.me/94773122555" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ background: '#25D366', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
                                Chat Now
                            </a>
                        </div>
                    </div>

                    <div className="glass-panel" style={{ padding: '2rem', borderRadius: '20px', display: 'flex', alignItems: 'flex-start', gap: '1.5rem' }}>
                        <div style={{ background: 'rgba(79, 70, 229, 0.2)', color: 'var(--primary)', padding: '1rem', borderRadius: '12px' }}>
                            <FaPhone size={24} />
                        </div>
                        <div>
                            <h3 style={{ marginBottom: '0.5rem' }}>Call Us</h3>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Hotline</p>
                            <a href="tel:+94773122555" style={{ fontSize: '1.1rem', fontWeight: 600 }}>+94 77 312 2555</a>
                        </div>
                    </div>

                    <div className="glass-panel" style={{ padding: '2rem', borderRadius: '20px', display: 'flex', alignItems: 'flex-start', gap: '1.5rem' }}>
                        <div style={{ background: 'rgba(6, 182, 212, 0.2)', color: 'var(--accent)', padding: '1rem', borderRadius: '12px' }}>
                            <FaMapMarkerAlt size={24} />
                        </div>
                        <div>
                            <h3 style={{ marginBottom: '0.5rem' }}>Visit Us</h3>
                            <p style={{ color: 'var(--text-muted)' }}>
                                National Picture Mart (Hulan kade)<br />
                                Stanley Thilakarathna Mawatha,<br />
                                Nugegoda<br />
                                (VVFR+68 Nugegoda)
                            </p>
                        </div>
                    </div>

                </div>

                {/* Map Placeholder */}
                <div className="glass-panel" style={{ borderRadius: '24px', overflow: 'hidden', minHeight: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15844.757041725515!2d79.8899885!3d6.8681285!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae25a5078512255%3A0xc0787e22131976a!2sNational%20Picture%20Mart!5e0!3m2!1sen!2slk!4v1705481234567!5m2!1sen!2slk"
                        width="100%"
                        height="100%"
                        style={{ border: 0, position: 'absolute', top: 0, left: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Hulankade Location"
                    ></iframe>
                </div>

            </div>
        </div>
    );
};

export default Contact;
