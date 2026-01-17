import React from 'react';

const TermsOfService = () => {
    return (
        <div className="container" style={{ paddingTop: '100px', paddingBottom: '4rem', maxWidth: '800px' }}>
            <h1 style={{ marginBottom: '2rem' }}>Terms of Service</h1>

            <div className="glass-panel" style={{ padding: '3rem', borderRadius: '24px' }}>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Last updated: January 2026</p>

                <section style={{ marginBottom: '2rem' }}>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-main)' }}>1. Acceptance of Terms</h2>
                    <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
                        By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement.
                        In addition, when using this websites particular services, you shall be subject to any posted guidelines or rules applicable to such services.
                    </p>
                </section>

                <section style={{ marginBottom: '2rem' }}>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-main)' }}>2. Products and Pricing</h2>
                    <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
                        All products listed on the website, their descriptions, and their prices are each subject to change.
                        We reserve the right to modify, suspend or discontinue the sale of any product with or without notice at any time.
                        We shall not be liable to you or to any third party for any modification, price change, suspension or discontinuance of any product.
                    </p>
                </section>

                <section style={{ marginBottom: '2rem' }}>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-main)' }}>3. Orders and Payments</h2>
                    <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
                        Currently, all final orders and payments are processed via direct communication (WhatsApp).
                        Adding items to the cart does not reserve them. An order is confirmed only when our team acknowledges it via WhatsApp.
                    </p>
                </section>

                <section>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-main)' }}>4. Returns and Refunds</h2>
                    <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
                        Please inspect your order upon reception and contact us immediately if the item is defective, damaged or if you receive the wrong item.
                        Returns are handled on a case-by-case basis in accordance with local consumer laws.
                    </p>
                </section>
            </div>
        </div>
    );
};

export default TermsOfService;
