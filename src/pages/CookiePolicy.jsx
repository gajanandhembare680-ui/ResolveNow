import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowLeft } from 'lucide-react';

const CookiePolicy = () => {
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
                <h1 className="policy-title" style={{ fontSize: '2.4rem', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '0.75rem', letterSpacing: '-0.025em' }}>Cookie Policy</h1>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2.75rem', fontSize: '0.95rem', paddingBottom: '1.5rem', borderBottom: '1px solid rgba(148, 163, 184, 0.15)' }}>Last updated: March 10, 2026</p>

                <section style={{ marginBottom: '2.25rem' }}>
                    <h2 style={{ fontSize: '1.35rem', fontWeight: '700', color: 'var(--accent-light)', marginBottom: '0.85rem' }}>1. What Are Cookies</h2>
                    <p style={{ lineHeight: '1.75', marginBottom: '1rem', color: '#cbd5e1' }}>
                        As is common practice with almost all professional websites, this site uses cookies, which are tiny files that are downloaded to your computer, to improve your experience. This page describes what information they gather, how we use it and why we sometimes need to store these cookies. We will also share how you can prevent these cookies from being stored however this may downgrade or 'break' certain elements of the sites functionality.
                    </p>
                </section>

                <section style={{ marginBottom: '2.25rem' }}>
                    <h2 style={{ fontSize: '1.35rem', fontWeight: '700', color: 'var(--accent-light)', marginBottom: '0.85rem' }}>2. How We Use Cookies</h2>
                    <p style={{ lineHeight: '1.75', marginBottom: '1rem', color: '#cbd5e1' }}>
                        We use cookies for a variety of reasons detailed below. Unfortunately in most cases there are no industry standard options for disabling cookies without completely disabling the functionality and features they add to this site. It is recommended that you leave on all cookies if you are not sure whether you need them or not in case they are used to provide a service that you use.
                    </p>
                </section>

                <section style={{ marginBottom: '2.25rem' }}>
                    <h2 style={{ fontSize: '1.35rem', fontWeight: '700', color: 'var(--accent-light)', marginBottom: '0.85rem' }}>3. The Cookies We Set</h2>
                    <ul style={{ lineHeight: '1.75', paddingLeft: '1.5rem', marginTop: '0.5rem', color: '#cbd5e1' }}>
                        <li style={{ marginBottom: '0.55rem' }}><strong style={{ color: 'var(--text-primary)' }}>Account related cookies:</strong> If you create an account with us then we will use cookies for the management of the signup process and general administration. These cookies will usually be deleted when you log out however in some cases they may remain afterwards to remember your site preferences when logged out.</li>
                        <li style={{ marginBottom: '0.55rem' }}><strong style={{ color: 'var(--text-primary)' }}>Login related cookies:</strong> We use cookies when you are logged in so that we can remember this fact. This prevents you from having to log in every single time you visit a new page. These cookies are typically removed or cleared when you log out to ensure that you can only access restricted features and areas when logged in.</li>
                        <li style={{ marginBottom: '0.55rem' }}><strong style={{ color: 'var(--text-primary)' }}>Site preferences cookies:</strong> In order to provide you with a great experience on this site we provide the functionality to set your preferences for how this site runs when you use it. In order to remember your preferences we need to set cookies so that this information can be called whenever you interact with a page is affected by your preferences.</li>
                    </ul>
                </section>

                <section style={{ marginBottom: '2.25rem' }}>
                    <h2 style={{ fontSize: '1.35rem', fontWeight: '700', color: 'var(--accent-light)', marginBottom: '0.85rem' }}>4. Third Party Cookies</h2>
                    <p style={{ lineHeight: '1.75', marginBottom: '0.85rem', color: '#cbd5e1' }}>
                        In some special cases we also use cookies provided by trusted third parties. The following section details which third party cookies you might encounter through this site:
                    </p>
                    <ul style={{ lineHeight: '1.75', paddingLeft: '1.5rem', marginTop: '0.5rem', color: '#cbd5e1' }}>
                        <li style={{ marginBottom: '0.55rem' }}>This site uses Google Analytics which is one of the most widespread and trusted analytics solution on the web for helping us to understand how you use the site and ways that we can improve your experience. These cookies may track things such as how long you spend on the site and the pages that you visit so we can continue to produce engaging content.</li>
                        <li style={{ marginBottom: '0.55rem' }}>From time to time we test new features and make subtle changes to the way that the site is delivered. When we are still testing new features these cookies may be used to ensure that you receive a consistent experience whilst on the site whilst ensuring we understand which optimisations our users appreciate the most.</li>
                    </ul>
                </section>

                <section style={{ marginBottom: '0.5rem' }}>
                    <h2 style={{ fontSize: '1.35rem', fontWeight: '700', color: 'var(--accent-light)', marginBottom: '0.85rem' }}>5. Disabling Cookies</h2>
                    <p style={{ lineHeight: '1.75', marginBottom: '0', color: '#cbd5e1' }}>
                        You can prevent the setting of cookies by adjusting the settings on your browser (see your browser Help for how to do this). Be aware that disabling cookies will affect the functionality of this and many other websites that you visit. Disabling cookies will usually result in also disabling certain functionality and features of this site. Therefore it is recommended that you do not disable cookies.
                    </p>
                </section>
            </main>
        </div>
    );
};

export default CookiePolicy;
