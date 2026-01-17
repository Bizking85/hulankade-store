import React from 'react';

const AnnouncementBar = () => {
    return (
        <div style={{
            background: 'var(--gradient-primary)',
            color: 'white',
            fontSize: '0.85rem',
            padding: '0.5rem 0',
            overflow: 'hidden',
            whiteSpace: 'nowrap',
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 2000
        }}>
            <div style={{
                display: 'inline-block',
                animation: 'marquee 20s linear infinite',
                paddingLeft: '100%'
            }}>
                🚀 Fast Island-wide Delivery Available! &nbsp;&bull;&nbsp; 📞 Call / WhatsApp: +94 77 312 2555 &nbsp;&bull;&nbsp; ✨ New Binding Machines in Stock! &nbsp;&bull;&nbsp; 💳 Cash on Delivery Accepted
            </div>
            <style>{`
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-100%); }
                }
            `}</style>
        </div>
    );
};

export default AnnouncementBar;
