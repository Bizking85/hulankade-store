import React from 'react';

const PrivacyPolicy = () => {
    return (
        <div className="container" style={{ paddingTop: '100px', paddingBottom: '4rem', maxWidth: '800px' }}>
            <h1 style={{ marginBottom: '2rem' }}>Privacy Policy</h1>

            <div className="glass-panel" style={{ padding: '3rem', borderRadius: '24px' }}>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Last updated: January 2026</p>

                <section style={{ marginBottom: '2rem' }}>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-main)' }}>1. Introduction</h2>
                    <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
                        Welcome to Hulankade Online Store. We respect your privacy and are committed to protecting your personal data.
                        This privacy policy will inform you as to how we look after your personal data when you visit our website
                        and tell you about your privacy rights.
                    </p>
                </section>

                <section style={{ marginBottom: '2rem' }}>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-main)' }}>2. Data We Collect</h2>
                    <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
                        We may collect, use, store and transfer different kinds of personal data about you which we have grouped together follows:
                    </p>
                    <ul style={{ listStyle: 'disc', color: 'var(--text-muted)', lineHeight: 1.7, paddingLeft: '1.5rem', marginTop: '1rem' }}>
                        <li><strong>Identity Data:</strong> Name, username, or similar identifier.</li>
                        <li><strong>Contact Data:</strong> Billing address, delivery address, email address and telephone numbers.</li>
                        <li><strong>Transaction Data:</strong> Details about products you have purchased from us (via WhatsApp).</li>
                    </ul>
                </section>

                <section style={{ marginBottom: '2rem' }}>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-main)' }}>3. How We Use Your Data</h2>
                    <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
                        We will only use your personal data when the law allows us to. Most commonly, we use your personal data in the following circumstances:
                    </p>
                    <ul style={{ listStyle: 'disc', color: 'var(--text-muted)', lineHeight: 1.7, paddingLeft: '1.5rem', marginTop: '1rem' }}>
                        <li>To process and deliver your order.</li>
                        <li>To manage our relationship with you.</li>
                        <li>To improve our website, products/services, marketing and customer relationships.</li>
                    </ul>
                </section>

                <section>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-main)' }}>4. Contact Us</h2>
                    <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
                        If you have any questions about this privacy policy or our privacy practices, please contact us via WhatsApp or email at info@hulankade.lk.
                    </p>
                </section>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
