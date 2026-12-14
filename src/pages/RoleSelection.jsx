import React from 'react';
import { User, Shield, ShieldCheck, ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './../index.css';

const RoleSelection = () => {
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '100vh',
            padding: '2rem 1rem',
            background: 'var(--bg-gradient)'
        }}>
            {/* Top Brand & Back Link */}
            <div style={{
                width: '100%',
                maxWidth: '580px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1.5rem'
            }}>
                <Link to="/" style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    color: 'var(--text-secondary)',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    fontWeight: '500',
                    transition: 'color 0.2s'
                }}
                    onMouseOver={(e) => { e.currentTarget.style.color = 'var(--accent-light)'; }}
                    onMouseOut={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; }}>
                    <ArrowLeft size={16} /> Back to Home
                </Link>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)' }}>
                    <ShieldCheck size={22} style={{ color: 'var(--accent-primary)' }} />
                    <span style={{ fontWeight: '800', fontSize: '1.05rem', letterSpacing: '-0.02em' }}>
                        Resolve<span style={{ color: 'var(--accent-primary)' }}>Now</span>
                    </span>
                </div>
            </div>

            <div className="glass-panel" style={{ width: '100%', maxWidth: '580px', padding: '2.75rem 2.25rem', textAlign: 'center' }}>
                <div style={{
                    display: 'inline-block',
                    padding: '0.35rem 0.9rem',
                    borderRadius: '999px',
                    background: 'rgba(245, 158, 11, 0.12)',
                    border: '1px solid rgba(251, 191, 36, 0.3)',
                    color: 'var(--accent-light)',
                    fontSize: '0.78rem',
                    fontWeight: '700',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    marginBottom: '1rem'
                }}>
                    Portal Access
                </div>

                <h1 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.2rem)', fontWeight: '800', marginBottom: '0.65rem', color: 'var(--text-primary)', letterSpacing: '-0.025em' }}>
                    Welcome to Resolve<span style={{ color: 'var(--accent-primary)' }}>Now</span>
                </h1>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2.25rem', fontSize: '1.02rem' }}>
                    Select your portal role to sign in or create an account
                </p>

                <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
                    <Link to="/student/login" className="surface-card" style={{
                        flex: '1 1 220px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '0.9rem',
                        padding: '2rem 1.5rem',
                        textDecoration: 'none',
                        border: '1px solid rgba(251, 191, 36, 0.24)'
                    }}>
                        <div style={{
                            width: '64px',
                            height: '64px',
                            borderRadius: '50%',
                            background: 'var(--accent-gradient)',
                            color: '#140e02',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 0 26px rgba(245, 158, 11, 0.4)'
                        }}>
                            <User size={30} />
                        </div>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-primary)', margin: 0 }}>Student</h2>
                        <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                            Submit new complaints and track resolution status
                        </span>
                        <span style={{
                            marginTop: '0.35rem',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                            fontSize: '0.85rem',
                            fontWeight: '600',
                            color: 'var(--accent-primary)'
                        }}>
                            Continue <ArrowRight size={15} />
                        </span>
                    </Link>

                    <Link to="/admin/login" className="surface-card" style={{
                        flex: '1 1 220px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '0.9rem',
                        padding: '2rem 1.5rem',
                        textDecoration: 'none',
                        border: '1px solid rgba(251, 191, 36, 0.24)'
                    }}>
                        <div style={{
                            width: '64px',
                            height: '64px',
                            borderRadius: '50%',
                            background: 'rgba(245, 158, 11, 0.14)',
                            border: '2px solid rgba(251, 191, 36, 0.5)',
                            color: 'var(--accent-light)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 0 24px rgba(245, 158, 11, 0.2)'
                        }}>
                            <Shield size={30} />
                        </div>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-primary)', margin: 0 }}>Administrator</h2>
                        <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                            Review, manage, and resolve campus complaints
                        </span>
                        <span style={{
                            marginTop: '0.35rem',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                            fontSize: '0.85rem',
                            fontWeight: '600',
                            color: 'var(--accent-light)'
                        }}>
                            Continue <ArrowRight size={15} />
                        </span>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default RoleSelection;
