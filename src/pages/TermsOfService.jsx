import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowLeft } from 'lucide-react';

const TermsOfService = () => {
    return (
        <div style={{
            minHeight: '100vh',
            background: 'var(--bg-gradient)',
            fontFamily: 'Inter, system-ui, sans-serif',
            color: 'var(--text-secondary)',
            paddingBottom: '4rem'
        }}>
            {/* Header */}
            <header className="policy-header" style={{
                background: 'rgba(9, 13, 20, 0.85)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                borderBottom: '1px solid rgba(251, 146, 60, 0.18)',
                padding: '1.15rem 2rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                position: 'sticky',
                top: 0,
                zIndex: 10
            }}>
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', color: 'var(--text-primary)', textDecoration: 'none' }}>
                    <ShieldCheck size={26} style={{ color: 'var(--accent-primary)' }} />
                    <span style={{ fontSize: '1.25rem', fontWeight: '800', letterSpacing: '-0.025em' }}>
                        Resolve<span style={{ color: 'var(--accent-primary)' }}>Now</span>
                    </span>
                </Link>
                <Link to="/" className="btn-secondary" style={{
                    padding: '0.45rem 1rem',
                    borderRadius: '999px',
                    fontSize: '0.86rem'
                }}>
                    <ArrowLeft size={15} /> Back to Home
                </Link>
            </header>

            {/* Content Container */}
            <main className="policy-main glass-panel" style={{
                maxWidth: '820px',
                margin: '3rem auto 0',
                padding: '3.5rem 2.5rem',
                borderRadius: '1.25rem'
            }}>
                <span style={{
                    display: 'inline-block',
                    fontSize: '0.75rem',
                    fontWeight: '700',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--accent-primary)',
                    marginBottom: '0.65rem'
                }}>
                    Legal Documentation
                </span>
                <h1 className="policy-title" style={{ fontSize: '2.4rem', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '0.75rem', letterSpacing: '-0.025em' }}>Terms of Service</h1>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2.75rem', fontSize: '0.95rem', paddingBottom: '1.5rem', borderBottom: '1px solid rgba(148, 163, 184, 0.15)' }}>Last updated: March 10, 2026</p>

                <section style={{ marginBottom: '2.25rem' }}>
                    <h2 style={{ fontSize: '1.35rem', fontWeight: '700', color: 'var(--accent-light)', marginBottom: '0.85rem' }}>1. Acceptance of Terms</h2>
                    <p style={{ lineHeight: '1.75', marginBottom: '1rem', color: '#cbd5e1' }}>
                        By accessing or using ResolveNow, you agree to be bound by these Terms of Service. If you disagree with any part of the terms, then you may not access the service.
                    </p>
                </section>

                <section style={{ marginBottom: '2.25rem' }}>
                    <h2 style={{ fontSize: '1.35rem', fontWeight: '700', color: 'var(--accent-light)', marginBottom: '0.85rem' }}>2. Use License</h2>
                    <p style={{ lineHeight: '1.75', marginBottom: '0.85rem', color: '#cbd5e1' }}>
                        Permission is granted to temporarily download one copy of the materials (information or software) on ResolveNow's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
                    </p>
                    <ul style={{ lineHeight: '1.75', paddingLeft: '1.5rem', marginTop: '0.5rem', color: '#cbd5e1' }}>
                        <li style={{ marginBottom: '0.55rem' }}>modify or copy the materials;</li>
                        <li style={{ marginBottom: '0.55rem' }}>use the materials for any commercial purpose, or for any public display (commercial or non-commercial);</li>
                        <li style={{ marginBottom: '0.55rem' }}>attempt to decompile or reverse engineer any software contained on ResolveNow's website;</li>
                        <li style={{ marginBottom: '0.55rem' }}>remove any copyright or other proprietary notations from the materials; or</li>
                        <li style={{ marginBottom: '0.55rem' }}>transfer the materials to another person or "mirror" the materials on any other server.</li>
                    </ul>
                </section>

                <section style={{ marginBottom: '2.25rem' }}>
                    <h2 style={{ fontSize: '1.35rem', fontWeight: '700', color: 'var(--accent-light)', marginBottom: '0.85rem' }}>3. Disclaimer</h2>
                    <p style={{ lineHeight: '1.75', marginBottom: '1rem', color: '#cbd5e1' }}>
                        The materials on ResolveNow's website are provided on an 'as is' basis. ResolveNow makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                    </p>
                </section>

                <section style={{ marginBottom: '2.25rem' }}>
                    <h2 style={{ fontSize: '1.35rem', fontWeight: '700', color: 'var(--accent-light)', marginBottom: '0.85rem' }}>4. Limitations</h2>
                    <p style={{ lineHeight: '1.75', marginBottom: '1rem', color: '#cbd5e1' }}>
                        In no event shall ResolveNow or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on ResolveNow's website, even if ResolveNow or a ResolveNow authorized representative has been notified orally or in writing of the possibility of such damage.
                    </p>
                </section>

                <section style={{ marginBottom: '0.5rem' }}>
                    <h2 style={{ fontSize: '1.35rem', fontWeight: '700', color: 'var(--accent-light)', marginBottom: '0.85rem' }}>5. User Responsibilities</h2>
                    <p style={{ lineHeight: '1.75', marginBottom: '0', color: '#cbd5e1' }}>
                        As a user, you agree not to submit false claims, misuse the complaint system, or engage in any behavior that disrupts the normal functioning of the platform. Violation of these rules may result in account termination.
                    </p>
                </section>
            </main>
        </div>
    );
};

export default TermsOfService;
