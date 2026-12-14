import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowLeft } from 'lucide-react';

const PrivacyPolicy = () => {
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
                <h1 className="policy-title" style={{ fontSize: '2.4rem', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '0.75rem', letterSpacing: '-0.025em' }}>Privacy Policy</h1>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2.75rem', fontSize: '0.95rem', paddingBottom: '1.5rem', borderBottom: '1px solid rgba(148, 163, 184, 0.15)' }}>Last updated: March 10, 2026</p>

                <section style={{ marginBottom: '2.25rem' }}>
                    <h2 style={{ fontSize: '1.35rem', fontWeight: '700', color: 'var(--accent-light)', marginBottom: '0.85rem' }}>1. Introduction</h2>
                    <p style={{ lineHeight: '1.75', marginBottom: '1rem', color: '#cbd5e1' }}>
                        Welcome to ResolveNow. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our application and tell you about your privacy rights.
                    </p>
                </section>

                <section style={{ marginBottom: '2.25rem' }}>
                    <h2 style={{ fontSize: '1.35rem', fontWeight: '700', color: 'var(--accent-light)', marginBottom: '0.85rem' }}>2. Data We Collect</h2>
                    <p style={{ lineHeight: '1.75', marginBottom: '0.85rem', color: '#cbd5e1' }}>
                        We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:
                    </p>
                    <ul style={{ lineHeight: '1.75', paddingLeft: '1.5rem', marginTop: '0.5rem', color: '#cbd5e1' }}>
                        <li style={{ marginBottom: '0.55rem' }}><strong style={{ color: 'var(--text-primary)' }}>Identity Data:</strong> includes first name, last name, username or similar identifier.</li>
                        <li style={{ marginBottom: '0.55rem' }}><strong style={{ color: 'var(--text-primary)' }}>Contact Data:</strong> includes email address, telephone numbers.</li>
                        <li style={{ marginBottom: '0.55rem' }}><strong style={{ color: 'var(--text-primary)' }}>Technical Data:</strong> includes internet protocol (IP) address, your login data, browser type and version.</li>
                        <li style={{ marginBottom: '0.55rem' }}><strong style={{ color: 'var(--text-primary)' }}>Usage Data:</strong> includes information about how you use our application and services.</li>
                    </ul>
                </section>

                <section style={{ marginBottom: '2.25rem' }}>
                    <h2 style={{ fontSize: '1.35rem', fontWeight: '700', color: 'var(--accent-light)', marginBottom: '0.85rem' }}>3. How We Use Your Data</h2>
                    <p style={{ lineHeight: '1.75', marginBottom: '0.85rem', color: '#cbd5e1' }}>
                        We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
                    </p>
                    <ul style={{ lineHeight: '1.75', paddingLeft: '1.5rem', marginTop: '0.5rem', color: '#cbd5e1' }}>
                        <li style={{ marginBottom: '0.55rem' }}>Where we need to perform the contract we are about to enter into or have entered into with you (e.g., handling your complaints).</li>
                        <li style={{ marginBottom: '0.55rem' }}>Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.</li>
                        <li style={{ marginBottom: '0.55rem' }}>Where we need to comply with a legal or regulatory obligation.</li>
                    </ul>
                </section>

                <section style={{ marginBottom: '2.25rem' }}>
                    <h2 style={{ fontSize: '1.35rem', fontWeight: '700', color: 'var(--accent-light)', marginBottom: '0.85rem' }}>4. Data Security</h2>
                    <p style={{ lineHeight: '1.75', marginBottom: '1rem', color: '#cbd5e1' }}>
                        We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorised way, altered or disclosed. In addition, we limit access to your personal data to those employees, agents, contractors and other third parties who have a business need to know.
                    </p>
                </section>

                <section style={{ marginBottom: '0.5rem' }}>
                    <h2 style={{ fontSize: '1.35rem', fontWeight: '700', color: 'var(--accent-light)', marginBottom: '0.85rem' }}>5. Contact Us</h2>
                    <p style={{ lineHeight: '1.75', marginBottom: '0', color: '#cbd5e1' }}>
                        If you have any questions about this privacy policy, please contact us at <span style={{ color: 'var(--accent-primary)', fontWeight: '600' }}>privacy@resolvenow.edu</span>.
                    </p>
                </section>
            </main>
        </div>
    );
};

export default PrivacyPolicy;
