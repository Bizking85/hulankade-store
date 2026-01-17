import React, { createContext, useContext, useState, useEffect } from 'react';
import { FaCheckCircle, FaExclamationCircle, FaInfoCircle, FaTimes } from 'react-icons/fa';

const ToastContext = createContext();

export const useToast = () => useContext(ToastContext);

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);

    const addToast = (message, type = 'info', duration = 3000) => {
        const id = Date.now();
        setToasts(prev => [...prev, { id, message, type }]);
        setTimeout(() => removeToast(id), duration);
    };

    const removeToast = (id) => {
        setToasts(prev => prev.filter(t => t.id !== id));
    };

    return (
        <ToastContext.Provider value={{ addToast }}>
            {children}
            <div style={{
                position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 9999,
                display: 'flex', flexDirection: 'column', gap: '1rem'
            }}>
                {toasts.map(toast => (
                    <div key={toast.id} className="glass-panel" style={{
                        padding: '1rem 1.5rem', borderRadius: '12px',
                        display: 'flex', alignItems: 'center', gap: '1rem',
                        background: 'rgba(20, 20, 30, 0.95)', border: `1px solid ${getErrorColor(toast.type)}`,
                        boxShadow: '0 10px 30px rgba(0,0,0,0.5)', minWidth: '300px',
                        animation: 'slideIn 0.3s ease'
                    }}>
                        {getIcon(toast.type)}
                        <span style={{ flex: 1, color: 'white' }}>{toast.message}</span>
                        <button onClick={() => removeToast(toast.id)} style={{ background: 'none', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                            <FaTimes />
                        </button>
                    </div>
                ))}
            </div>
            <style>{`
                @keyframes slideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
            `}</style>
        </ToastContext.Provider>
    );
};

const getIcon = (type) => {
    switch (type) {
        case 'success': return <FaCheckCircle style={{ color: '#10b981', fontSize: '1.2rem' }} />;
        case 'error': return <FaExclamationCircle style={{ color: '#ef4444', fontSize: '1.2rem' }} />;
        default: return <FaInfoCircle style={{ color: '#3b82f6', fontSize: '1.2rem' }} />;
    }
};

const getErrorColor = (type) => {
    switch (type) {
        case 'success': return '#10b981';
        case 'error': return '#ef4444';
        default: return '#3b82f6';
    }
};
