import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { FaChevronRight, FaHome } from 'react-icons/fa';

const Breadcrumbs = () => {
    const location = useLocation();
    const pathnames = location.pathname.split('/').filter((x) => x);

    if (pathnames.length === 0) return null; // Don't show on Home

    return (
        <div className="container" style={{ padding: '1rem 0', marginTop: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                <Link to="/" style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', transition: 'color 0.2s' }} className="hover-accent">
                    <FaHome />
                </Link>
                {pathnames.map((name, index) => {
                    const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
                    const isLast = index === pathnames.length - 1;
                    const displayName = name.charAt(0).toUpperCase() + name.slice(1);

                    return (
                        <React.Fragment key={name}>
                            <FaChevronRight style={{ fontSize: '0.7rem', opacity: 0.5 }} />
                            {isLast ? (
                                <span style={{ color: 'var(--accent)', fontWeight: 500 }}>{displayName}</span>
                            ) : (
                                <Link to={routeTo} style={{ color: 'var(--text-muted)' }} className="hover-accent">
                                    {displayName}
                                </Link>
                            )}
                        </React.Fragment>
                    );
                })}
            </div>
            <style>{`
                .hover-accent:hover { color: var(--accent) !important; }
            `}</style>
        </div>
    );
};

export default Breadcrumbs;
