import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
    const { t } = useLanguage();
    return (
        <footer style={{ background: 'rgba(15, 23, 42, 0.95)', paddingTop: '4rem', marginTop: 'auto', borderTop: '1px solid var(--glass-border)' }}>
            <div className="container" style={{ paddingBottom: '3rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem' }}>

                    {/* Brand */}
                    <div>
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                            Hulankade
                        </h2>
                        <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>
                            {t('footer_desc')}
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 style={{ fontSize: '1.1rem', marginBottom: '1.5rem' }}>{t('footer_links')}</h3>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                            <li><Link to="/" style={{ color: 'var(--text-muted)' }}>{t('nav_home')}</Link></li>
                            <li><Link to="/shop" style={{ color: 'var(--text-muted)' }}>{t('nav_shop')}</Link></li>
                            <li><Link to="/cart" style={{ color: 'var(--text-muted)' }}>{t('nav_cart')}</Link></li>
                            <li><Link to="/contact" style={{ color: 'var(--text-muted)' }}>{t('footer_contact')}</Link></li>
                            <li><Link to="/privacy-policy" style={{ color: 'var(--text-muted)' }}>{t('nav_privacy')}</Link></li>
                            <li><Link to="/terms-of-service" style={{ color: 'var(--text-muted)' }}>{t('nav_terms')}</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 style={{ fontSize: '1.1rem', marginBottom: '1.5rem' }}>{t('nav_contact')}</h3>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem', color: 'var(--text-muted)' }}>
                            <li>National Picture Mart (Hulan kade)</li>
                            <li>Stanley Thilakarathna Mawatha, Nugegoda</li>
                            <li>+94 77 312 2555</li>
                            <li>info@hulankade.lk</li>
                        </ul>

                        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                            <a href="#" className="glass" style={{ width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%' }}>
                                <FaFacebook />
                            </a>
                            <a href="#" className="glass" style={{ width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%' }}>
                                <FaInstagram />
                            </a>
                            <a href="#" className="glass" style={{ width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%' }}>
                                <FaWhatsapp />
                            </a>
                        </div>
                    </div>

                </div>
            </div>

            <div style={{ borderTop: '1px solid var(--glass-border)', padding: '1.5rem 0', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                <p>&copy; {new Date().getFullYear()} Hulankade Online Store. {t('footer_rights')}</p>
            </div>
        </footer>
    );
};

export default Footer;
