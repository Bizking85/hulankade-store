import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products, allCategories } from '../data/products';
import { FaArrowRight, FaStar, FaBoxOpen, FaPrint, FaFire, FaTag } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

const getCategoryIcon = (categoryName) => {
    const lower = categoryName.toLowerCase();
    if (lower.includes('binding')) return <FaBoxOpen />;
    if (lower.includes('laminating')) return <FaPrint />;
    if (lower.includes('paper')) return <FaStar />;
    if (lower.includes('stationery')) return <FaStar />;
    return <FaTag />; // Default icon for new categories
};

const Home = () => {
    const { t } = useLanguage();
    // Get 4 Featured Products
    const featuredProducts = products.slice(0, 4);

    // Get dynamic categories (exclude 'All')
    const dynamicCategories = allCategories
        .filter(c => c !== 'All')
        .slice(0, 4)
        .map(name => ({
            name,
            icon: getCategoryIcon(name)
        }));

    return (
        <div style={{ paddingTop: '80px' }}>
            {/* Hero Section */}
            <section style={{
                position: 'relative',
                minHeight: '80vh',
                display: 'flex',
                alignItems: 'center',
                overflow: 'hidden'
            }}>
                <div className="container hero-grid" style={{ position: 'relative', zIndex: 1 }}>

                    {/* Text Content */}
                    <div style={{ animation: 'fadeInUp 1s ease' }}>
                        <div style={{
                            display: 'inline-block', padding: '0.5rem 1rem', borderRadius: '99px',
                            background: 'rgba(6, 182, 212, 0.1)', color: 'var(--accent)',
                            marginBottom: '1.5rem', fontWeight: '600', fontSize: '0.9rem',
                            border: '1px solid rgba(6, 182, 212, 0.2)'
                        }}>
                            ✨ New Arrivals: ProCut 858
                        </div>
                        <h1 style={{
                            fontSize: '4rem', lineHeight: '1.1', marginBottom: '1.5rem',
                            fontWeight: 800
                        }}>
                            {t('hero_title')} <br />
                            <span style={{
                                background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
                            }}>Professionals.</span>
                        </h1>
                        <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: '2.5rem', maxWidth: '500px', lineHeight: 1.6 }}>
                            {t('hero_subtitle')}
                        </p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <Link to="/shop" className="btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
                                {t('hero_btn')}
                            </Link>
                            <Link to="/contact" className="glass" style={{
                                padding: '1rem 2.5rem', borderRadius: '99px', fontWeight: '600',
                                border: '1px solid var(--glass-border)', fontSize: '1.1rem',
                                color: 'white'
                            }}>
                                {t('nav_contact')}
                            </Link>
                        </div>
                    </div>

                    {/* Visual with Float Animation */}
                    <div className="hero-image" style={{
                        position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center'
                    }}>
                        <div style={{
                            position: 'absolute', width: '350px', height: '350px',
                            background: 'var(--gradient-primary)', borderRadius: '50%',
                            filter: 'blur(100px)', opacity: '0.4', zIndex: 0,
                            animation: 'pulse 4s infinite ease-in-out'
                        }}></div>

                        <div className="glass-panel" style={{
                            padding: '1rem', borderRadius: '32px', zIndex: 1,
                            transform: 'perspective(1000px) rotateY(-10deg)',
                            transition: 'transform 0.3s ease',
                            animation: 'float 6s ease-in-out infinite'
                        }}>
                            <img
                                src="https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600"
                                alt="Binding Machine"
                                style={{ borderRadius: '24px', width: '100%', maxWidth: '400px', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}
                            />
                        </div>
                    </div>

                    <style>{`
                        @keyframes float {
                            0% { transform: translateY(0px) rotateY(-5deg); }
                            50% { transform: translateY(-20px) rotateY(-5deg); }
                            100% { transform: translateY(0px) rotateY(-5deg); }
                        }
                        @keyframes pulse {
                            0% { opacity: 0.3; transform: scale(1); }
                            50% { opacity: 0.5; transform: scale(1.1); }
                            100% { opacity: 0.3; transform: scale(1); }
                        }
                        @keyframes fadeInUp {
                            from { opacity: 0; transform: translateY(20px); }
                            to { opacity: 1; transform: translateY(0); }
                        }
                    `}</style>

                </div>
            </section>

            {/* Popular Categories */}
            <section className="container" style={{ padding: '6rem 1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: '3rem' }}>
                    <h2>{t('sec_pop')}</h2>
                    <Link to="/shop" style={{ color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        View All <FaArrowRight />
                    </Link>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                    {dynamicCategories.map((cat, i) => (
                        <Link
                            to="/shop"
                            state={{ category: cat.name }}
                            key={i}
                            className="glass"
                            style={{
                                padding: '2rem', borderRadius: '24px', textAlign: 'center',
                                cursor: 'pointer', transition: 'transform 0.2s', display: 'block'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                        >
                            <div style={{
                                fontSize: '2rem', color: 'var(--primary)', marginBottom: '1rem',
                                background: 'rgba(79, 70, 229, 0.1)', width: '60px', height: '60px',
                                borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem'
                            }}>
                                {cat.icon}
                            </div>
                            <h3 style={{ fontSize: '1.2rem' }}>{cat.name}</h3>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Top Selling / Fast Moving */}
            <section style={{ padding: '2rem 0' }}>
                <div className="container">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                        <div style={{
                            background: '#FF0000', // Bright Red
                            color: '#FFD700', // Yellow
                            padding: '0.4rem 0.8rem',
                            borderRadius: '8px',
                            fontWeight: 'bold',
                            fontSize: '1rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            boxShadow: '0 0 15px rgba(255, 0, 0, 0.6)'
                        }}>
                            <FaFire style={{ fontSize: '1.2rem', animation: 'pulse 1s infinite' }} /> HOT PRODUCTS
                        </div>
                        <h2 style={{ margin: 0 }}>{t('sec_fast')}</h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
                        {products.filter(p => p.trending).map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                    <div style={{ margin: '4rem 0', borderBottom: '1px solid var(--glass-border)' }}></div>
                </div>
            </section>

            {/* Featured Products */}
            <section style={{ background: 'rgba(0,0,0,0.2)', padding: '6rem 0' }}>
                <div className="container">
                    <h2 style={{ marginBottom: '3rem', textAlign: 'center' }}>{t('sec_feat')}</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
                        {featuredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

        </div>
    );
};

export default Home;
