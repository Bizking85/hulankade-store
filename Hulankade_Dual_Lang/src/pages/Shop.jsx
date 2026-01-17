import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import { products, allCategories } from '../data/products';
import { useLanguage } from '../context/LanguageContext';

const Shop = () => {
    const location = useLocation();
    const { t } = useLanguage();
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");

    // Pagination State
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 24;

    // Modal State
    const [viewingProduct, setViewingProduct] = useState(null);

    useEffect(() => {
        if (location.state && location.state.category) {
            setSelectedCategory(location.state.category);
        }
    }, [location.state]);

    // Reset page on filter change
    useEffect(() => {
        setCurrentPage(1);
    }, [selectedCategory, searchQuery]);

    const filteredProducts = products.filter(p => {
        const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (p.keywords && p.keywords.toLowerCase().includes(searchQuery.toLowerCase()));

        if (searchQuery.trim() !== "") {
            return matchesSearch;
        }
        return matchesCategory;
    });

    // Pagination Logic
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="container" style={{ paddingTop: '100px', paddingBottom: '4rem' }}>
            <h1 style={{ marginBottom: '2rem', textAlign: 'center' }}>{t('shop_title')}</h1>

            {/* Search Bar */}
            <div style={{ maxWidth: '500px', margin: '0 auto 2rem', position: 'relative' }}>
                <style>
                    {`
                        .search-input::placeholder {
                            color: rgba(255, 255, 255, 0.6) !important;
                            opacity: 1 !important;
                        }
                    `}
                </style>
                <input
                    type="text"
                    placeholder={t('search_placeholder')}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="glass search-input"
                    style={{
                        width: '100%', padding: '1rem 1.5rem', borderRadius: '99px',
                        border: '1px solid var(--glass-border)', color: 'white', fontSize: '1rem',
                        background: 'rgba(255,255,255,0.05)'
                    }}
                />
            </div>

            {/* Category Filter */}
            <div style={{
                display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center', marginBottom: '3rem'
            }}>
                {allCategories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className="glass"
                        style={{
                            padding: '0.5rem 1.5rem',
                            borderRadius: '99px',
                            background: selectedCategory === cat ? 'var(--primary)' : 'rgba(255,255,255,0.03)',
                            color: selectedCategory === cat ? 'white' : 'var(--text-muted)',
                            border: selectedCategory === cat ? '1px solid var(--primary)' : '1px solid var(--glass-border)',
                            transition: 'all 0.2s',
                            fontWeight: 500
                        }}
                    >
                        {cat === 'All' ? t('cat_all') : cat}
                    </button>
                ))}
            </div>

            {/* Product Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: '2rem'
            }}>
                {currentItems.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        onImageClick={(p) => setViewingProduct(p)}
                    />
                ))}
            </div>

            {filteredProducts.length === 0 && (
                <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
                    {t('shop_not_found')}
                </div>
            )}

            {/* Pagination Controls */}
            {totalPages > 1 && (
                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '4rem' }}>
                    <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="glass"
                        style={{
                            padding: '0.5rem 1rem', borderRadius: '8px',
                            opacity: currentPage === 1 ? 0.5 : 1,
                            cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                            color: 'white'
                        }}
                    >
                        {t('pg_prev')}
                    </button>

                    {[...Array(totalPages)].map((_, index) => {
                        const page = index + 1;
                        // Simple pagination logic to show limited pages if many exist could go here, 
                        // but for now simple list is okay or we can limit it if user has 100 pages.
                        // For 3000 items / 24 = 125 pages. We should probably limit rendering all buttons.
                        // Let's implement a simple range: only show first, last, current, and neighbors.

                        if (
                            page === 1 ||
                            page === totalPages ||
                            (page >= currentPage - 1 && page <= currentPage + 1)
                        ) {
                            return (
                                <button
                                    key={page}
                                    onClick={() => handlePageChange(page)}
                                    className="glass"
                                    style={{
                                        width: '40px', height: '40px', borderRadius: '8px',
                                        background: currentPage === page ? 'var(--primary)' : 'transparent',
                                        color: 'white',
                                        border: currentPage === page ? '1px solid var(--primary)' : '1px solid var(--glass-border)',
                                        cursor: 'pointer'
                                    }}
                                >
                                    {page}
                                </button>
                            );
                        } else if (
                            (page === currentPage - 2 && page > 1) ||
                            (page === currentPage + 2 && page < totalPages)
                        ) {
                            return <span key={page} style={{ display: 'flex', alignItems: 'end', color: 'var(--text-muted)' }}>...</span>;
                        }
                        return null;
                    })}

                    <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="glass"
                        style={{
                            padding: '0.5rem 1rem', borderRadius: '8px',
                            opacity: currentPage === totalPages ? 0.5 : 1,
                            cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                            color: 'white'
                        }}
                    >
                        {t('pg_next')}
                    </button>
                </div>
            )}
            {/* Quick View Modal */}
            <ProductModal
                product={viewingProduct}
                onClose={() => setViewingProduct(null)}
            />

        </div>
    );
};

export default Shop;
