import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    ArrowRight,
    ShieldCheck,
    Zap,
    BarChart3,
    Menu,
    X,
    Sparkles,
    Clock,
    EyeOff,
    FileWarning,
    Flame,
    Lock,
    CheckCircle2
} from 'lucide-react';

const Introduction = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const manualProblems = [
        {
            icon: Clock,
            title: 'Long Wait Times',
            desc: 'Action is delayed across departments because issues pile up faster than paper can travel.',
            accent: '#f87171',
            glow: 'rgba(248, 113, 113, 0.14)',
            border: 'rgba(248, 113, 113, 0.25)'
        },
        {
            icon: EyeOff,
            title: 'Black Box Effect',
            desc: 'The moment a complaint is filed, it vanishes. Users have no idea when or if they will be heard.',
            accent: '#fb923c',
            glow: 'rgba(251, 146, 60, 0.14)',
            border: 'rgba(251, 146, 60, 0.25)'
        },
        {
            icon: FileWarning,
            title: 'Missing Details',
            desc: 'Critical descriptions, timelines, and status history get lost across messy email threads and spreadsheets.',
            accent: '#38bdf8',
            glow: 'rgba(56, 189, 248, 0.15)',
            border: 'rgba(56, 189, 248, 0.28)'
        },
        {
            icon: Flame,
            title: 'Admin Burnout',
            desc: 'Teams are overwhelmed manually sorting and tracking issues instead of actually resolving them.',
            accent: '#a78bfa',
            glow: 'rgba(167, 139, 250, 0.14)',
            border: 'rgba(167, 139, 250, 0.25)'
        }
    ];

    const features = [
        {
            icon: Zap,
            title: 'Lightning Fast',
            desc: 'Submit complaints in seconds with a distraction-free, structured portal built for clarity.'
        },
        {
            icon: ShieldCheck,
            title: 'Live Transparency',
            desc: 'Track every status update in real time from submission to acceptance and final resolution.'
        },
        {
            icon: BarChart3,
            title: 'Admin Command Center',
            desc: 'Administrators get instant statistics, smart filters, and one-click resolution workflows.'
        },
        {
            icon: Lock,
            title: 'Strict Privacy',
            desc: 'Your complaints stay 100% confidential. Students can only access and manage their own tickets.'
        }
    ];

    const steps = [
        { step: '01', title: 'Submit Issue', desc: 'Students log in and submit their complaints with category and full details.' },
        { step: '02', title: 'Admin Review', desc: 'Administrators review incoming tickets, filter priorities, and accept valid issues.' },
        { step: '03', title: 'Resolution', desc: 'Dedicated campus teams work through accepted issues systematically.' },
        { step: '04', title: 'Status Update', desc: 'Students see live status transitions as issues move toward resolution.' }
    ];

    return (
        <div style={{
            minHeight: '100vh',
            background: 'var(--bg-gradient)',
            color: 'var(--text-primary)',
            display: 'flex',
            flexDirection: 'column',
            fontFamily: 'Inter, system-ui, sans-serif',
            position: 'relative',
            overflowX: 'hidden'
        }}>
            {/* Subtle Tech Grid Backdrop */}
            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage:
                    'linear-gradient(rgba(251, 146, 60, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(251, 146, 60, 0.04) 1px, transparent 1px)',
                backgroundSize: '48px 48px',
                maskImage: 'radial-gradient(ellipse 80% 55% at 50% 0%, #000 40%, transparent 100%)',
                WebkitMaskImage: 'radial-gradient(ellipse 80% 55% at 50% 0%, #000 40%, transparent 100%)',
                pointerEvents: 'none'
            }} />

            {/* Navbar */}
            <nav style={{
                padding: '1rem 2rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                position: 'sticky',
                top: 0,
                zIndex: 40,
                background: 'rgba(9, 13, 20, 0.84)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                borderBottom: '1px solid rgba(251, 146, 60, 0.16)'
            }}>
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#f8fafc', textDecoration: 'none' }}>
                    <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '0.75rem',
                        background: 'rgba(249, 115, 22, 0.15)',
                        border: '1px solid rgba(251, 146, 60, 0.35)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fb923c',
                        boxShadow: '0 0 20px rgba(249, 115, 22, 0.2)'
                    }}>
                        <ShieldCheck size={22} />
                    </div>
                    <span style={{ fontSize: '1.35rem', fontWeight: '800', letterSpacing: '-0.03em' }}>
                        Resolve<span style={{ color: '#fb923c' }}>Now</span>
                    </span>
                </Link>

                {/* Desktop Menu */}
                <div className="intro-desktop-menu" style={{ display: 'flex', alignItems: 'center', gap: '1.75rem' }}>
                    <Link to="/privacy-policy" style={{ color: '#94a3b8', textDecoration: 'none', fontWeight: '500', fontSize: '0.92rem', transition: 'color 0.2s' }}
                        onMouseOver={(e) => { e.currentTarget.style.color = '#fed7aa'; }}
                        onMouseOut={(e) => { e.currentTarget.style.color = '#94a3b8'; }}>
                        Privacy Policy
                    </Link>
                    <Link to="/terms-of-service" style={{ color: '#94a3b8', textDecoration: 'none', fontWeight: '500', fontSize: '0.92rem', transition: 'color 0.2s' }}
                        onMouseOver={(e) => { e.currentTarget.style.color = '#fed7aa'; }}
                        onMouseOut={(e) => { e.currentTarget.style.color = '#94a3b8'; }}>
                        Terms of Service
                    </Link>
                    <Link to="/cookie-policy" style={{ color: '#94a3b8', textDecoration: 'none', fontWeight: '500', fontSize: '0.92rem', transition: 'color 0.2s' }}
                        onMouseOver={(e) => { e.currentTarget.style.color = '#fed7aa'; }}
                        onMouseOut={(e) => { e.currentTarget.style.color = '#94a3b8'; }}>
                        Cookie Policy
                    </Link>
                    <Link to="/role-selection" style={{
                        padding: '0.55rem 1.35rem',
                        background: 'var(--accent-gradient)',
                        color: '#1a0a02',
                        borderRadius: '999px',
                        textDecoration: 'none',
                        fontWeight: '700',
                        fontSize: '0.9rem',
                        boxShadow: '0 8px 20px -4px rgba(249, 115, 22, 0.45)',
                        transition: 'all 0.2s ease',
                        marginLeft: '0.25rem'
                    }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 12px 26px -4px rgba(249, 115, 22, 0.65)';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 8px 20px -4px rgba(249, 115, 22, 0.45)';
                        }}>
                        Sign In
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="intro-mobile-toggle mobile-toggle"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label="Toggle navigation menu"
                    style={{ display: 'none' }}
                >
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                {/* Mobile Menu Dropdown */}
                {isMenuOpen && (
                    <div className="intro-mobile-menu" style={{
                        position: 'absolute',
                        top: '100%',
                        left: 0,
                        right: 0,
                        background: 'rgba(12, 17, 25, 0.97)',
                        backdropFilter: 'blur(16px)',
                        padding: '1.5rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.75rem',
                        boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.85)',
                        borderBottom: '1px solid rgba(251, 146, 60, 0.22)',
                        zIndex: 50
                    }}>
                        <Link to="/privacy-policy" onClick={() => setIsMenuOpen(false)} style={{ color: '#cbd5e1', textDecoration: 'none', fontWeight: '500', fontSize: '1rem', padding: '0.6rem 0' }}>Privacy Policy</Link>
                        <Link to="/terms-of-service" onClick={() => setIsMenuOpen(false)} style={{ color: '#cbd5e1', textDecoration: 'none', fontWeight: '500', fontSize: '1rem', padding: '0.6rem 0' }}>Terms of Service</Link>
                        <Link to="/cookie-policy" onClick={() => setIsMenuOpen(false)} style={{ color: '#cbd5e1', textDecoration: 'none', fontWeight: '500', fontSize: '1rem', padding: '0.6rem 0' }}>Cookie Policy</Link>
                        <Link to="/role-selection" onClick={() => setIsMenuOpen(false)} className="btn-primary" style={{
                            textDecoration: 'none',
                            textAlign: 'center',
                            marginTop: '0.5rem'
                        }}>
                            Sign In
                        </Link>
                    </div>
                )}
            </nav>

            {/* Hero Section */}
            <main style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '5rem 1.5rem 5rem',
                textAlign: 'center',
                position: 'relative',
                zIndex: 1
            }}>
                <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.5rem 1.1rem',
                    background: 'rgba(249, 115, 22, 0.13)',
                    color: '#fed7aa',
                    borderRadius: '999px',
                    fontWeight: '600',
                    fontSize: '0.85rem',
                    marginBottom: '2rem',
                    border: '1px solid rgba(251, 146, 60, 0.32)',
                    boxShadow: '0 0 24px rgba(249, 115, 22, 0.15)'
                }}>
                    <Sparkles size={15} style={{ color: '#fb923c' }} />
                    <span>The Modern Standard for Campus Issue Resolution</span>
                </div>

                <h1 style={{
                    fontSize: 'clamp(2.5rem, 5.5vw, 4.4rem)',
                    fontWeight: '800',
                    color: '#f8fafc',
                    lineHeight: '1.08',
                    marginBottom: '1.5rem',
                    maxWidth: '860px',
                    letterSpacing: '-0.035em'
                }}>
                    A smarter way to handle <br />
                    <span style={{
                        background: 'linear-gradient(90deg, #ffedd5 0%, #fb923c 48%, #f97316 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>campus complaints.</span>
                </h1>

                <p style={{
                    fontSize: 'clamp(1.05rem, 2vw, 1.22rem)',
                    color: '#94a3b8',
                    maxWidth: '640px',
                    marginBottom: '2.75rem',
                    lineHeight: '1.65'
                }}>
                    Replace slow paper trails with instant digital clarity. Empower students to report issues effortlessly and give administrators a focused command center to resolve them fast.
                </p>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Link to="/role-selection" style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.6rem',
                        padding: '0.95rem 2.15rem',
                        background: 'var(--accent-gradient)',
                        color: '#1a0a02',
                        borderRadius: '999px',
                        textDecoration: 'none',
                        fontWeight: '700',
                        fontSize: '1.05rem',
                        border: '1px solid rgba(254, 215, 170, 0.4)',
                        boxShadow: '0 12px 30px -6px rgba(249, 115, 22, 0.5)',
                        transition: 'all 0.2s ease'
                    }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 16px 36px -6px rgba(249, 115, 22, 0.65)';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 12px 30px -6px rgba(249, 115, 22, 0.5)';
                        }}>
                        Get Started <ArrowRight size={19} />
                    </Link>

                    <a href="#how-it-works" className="btn-secondary" style={{ borderRadius: '999px', padding: '0.95rem 1.85rem' }}>
                        How It Works
                    </a>
                </div>

                {/* Quick Trust Highlights */}
                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    gap: '1.5rem 2.5rem',
                    marginTop: '2.75rem',
                    color: '#94a3b8',
                    fontSize: '0.9rem',
                    fontWeight: '500'
                }}>
                    {['Real-Time Status Tracking', 'Role-Based Access Control', 'Confidential Submissions'].map((item) => (
                        <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <CheckCircle2 size={16} style={{ color: '#fb923c' }} />
                            <span>{item}</span>
                        </div>
                    ))}
                </div>

                {/* Disadvantages of Manual Process */}
                <section style={{
                    marginTop: '6.5rem',
                    width: '100%',
                    maxWidth: '1120px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center'
                }}>
                    <span style={{
                        fontSize: '0.8rem',
                        fontWeight: '700',
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        color: '#fb923c',
                        marginBottom: '0.75rem'
                    }}>
                        The Problem
                    </span>
                    <h2 style={{
                        fontSize: 'clamp(1.85rem, 3.5vw, 2.5rem)',
                        fontWeight: '800',
                        color: '#f8fafc',
                        marginBottom: '1rem',
                        textAlign: 'center',
                        letterSpacing: '-0.025em'
                    }}>
                        Why <span style={{ color: '#f87171' }}>Manual</span> Processes Fail
                    </h2>
                    <p style={{
                        fontSize: '1.08rem',
                        color: '#94a3b8',
                        maxWidth: '680px',
                        marginBottom: '3rem',
                        textAlign: 'center',
                        lineHeight: '1.6'
                    }}>
                        Traditional methods of handling campus complaints are slow, opaque, and frustrating for both students and staff.
                    </p>

                    <div className="intro-grid-4">
                        {manualProblems.map((item, idx) => (
                            <div key={idx} className="surface-card" style={{
                                padding: '1.75rem 1.5rem',
                                borderTop: `3px solid ${item.accent}`,
                                borderLeft: `1px solid ${item.border}`,
                                borderRight: `1px solid ${item.border}`,
                                borderBottom: `1px solid ${item.border}`,
                                display: 'flex',
                                flexDirection: 'column',
                                textAlign: 'left',
                                position: 'relative',
                                overflow: 'hidden',
                                height: '100%'
                            }}>
                                <div style={{
                                    position: 'absolute',
                                    top: 0,
                                    right: 0,
                                    width: '140px',
                                    height: '140px',
                                    background: `radial-gradient(circle at top right, ${item.glow}, transparent 70%)`,
                                    pointerEvents: 'none'
                                }} />
                                <div style={{
                                    width: '42px',
                                    height: '42px',
                                    borderRadius: '0.75rem',
                                    background: item.glow,
                                    border: `1px solid ${item.border}`,
                                    color: item.accent,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginBottom: '1.25rem'
                                }}>
                                    <item.icon size={20} />
                                </div>
                                <h3 style={{ fontSize: '1.15rem', fontWeight: '700', color: '#f8fafc', marginBottom: '0.65rem', lineHeight: 1.25 }}>{item.title}</h3>
                                <p style={{ color: '#94a3b8', fontSize: '0.94rem', lineHeight: '1.58', margin: 0 }}>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Why Use ResolveNow Section (Features) */}
                <section style={{
                    marginTop: '6.5rem',
                    width: '100%',
                    maxWidth: '1120px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center'
                }}>
                    <span style={{
                        fontSize: '0.8rem',
                        fontWeight: '700',
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        color: '#fb923c',
                        marginBottom: '0.75rem'
                    }}>
                        Platform Capabilities
                    </span>
                    <h2 style={{
                        fontSize: 'clamp(1.85rem, 3.5vw, 2.5rem)',
                        fontWeight: '800',
                        color: '#f8fafc',
                        marginBottom: '1rem',
                        textAlign: 'center',
                        letterSpacing: '-0.025em'
                    }}>
                        Why Use <span style={{ color: '#fb923c' }}>ResolveNow?</span>
                    </h2>
                    <p style={{
                        fontSize: '1.08rem',
                        color: '#94a3b8',
                        maxWidth: '680px',
                        marginBottom: '3rem',
                        textAlign: 'center',
                        lineHeight: '1.6'
                    }}>
                        We replace chaos with clarity, providing a dedicated digital platform to manage campus issues from submission to resolution.
                    </p>

                    <div className="intro-grid-4">
                        {features.map((feature, idx) => (
                            <div key={idx} className="surface-card" style={{
                                padding: '2rem 1.5rem',
                                borderRadius: '1.25rem',
                                textAlign: 'left',
                                border: '1px solid rgba(251, 146, 60, 0.18)',
                                display: 'flex',
                                flexDirection: 'column',
                                height: '100%'
                            }}>
                                <div style={{
                                    width: '48px',
                                    height: '48px',
                                    borderRadius: '0.9rem',
                                    background: 'rgba(249, 115, 22, 0.13)',
                                    border: '1px solid rgba(251, 146, 60, 0.32)',
                                    color: '#fb923c',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    marginBottom: '1.35rem',
                                    boxShadow: '0 0 20px rgba(249, 115, 22, 0.16)'
                                }}>
                                    <feature.icon size={23} />
                                </div>
                                <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: '#f8fafc', marginBottom: '0.65rem' }}>{feature.title}</h3>
                                <p style={{ color: '#94a3b8', fontSize: '0.94rem', lineHeight: '1.6', margin: 0 }}>{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* How it Works Section */}
                <section id="how-it-works" style={{
                    marginTop: '6.5rem',
                    width: '100%',
                    maxWidth: '1120px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center'
                }}>
                    <span style={{
                        fontSize: '0.8rem',
                        fontWeight: '700',
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        color: '#fb923c',
                        marginBottom: '0.75rem'
                    }}>
                        Simple Workflow
                    </span>
                    <h2 style={{
                        fontSize: 'clamp(1.85rem, 3.5vw, 2.5rem)',
                        fontWeight: '800',
                        color: '#f8fafc',
                        marginBottom: '3rem',
                        textAlign: 'center',
                        letterSpacing: '-0.025em'
                    }}>
                        How <span style={{ color: '#fb923c' }}>ResolveNow</span> Works
                    </h2>

                    <div className="intro-grid-4">
                        {steps.map((item, idx) => (
                            <div key={idx} className="surface-card" style={{
                                padding: '2rem 1.5rem',
                                borderRadius: '1.25rem',
                                textAlign: 'center',
                                border: '1px solid rgba(251, 146, 60, 0.2)',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                height: '100%'
                            }}>
                                <div style={{
                                    width: '52px',
                                    height: '52px',
                                    borderRadius: '50%',
                                    background: 'rgba(249, 115, 22, 0.14)',
                                    color: '#fed7aa',
                                    border: '2px solid rgba(251, 146, 60, 0.45)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '1.05rem',
                                    fontWeight: '800',
                                    marginBottom: '1.25rem',
                                    boxShadow: '0 0 22px rgba(249, 115, 22, 0.2)'
                                }}>
                                    {item.step}
                                </div>
                                <h3 style={{ fontSize: '1.15rem', fontWeight: '700', color: '#f8fafc', marginBottom: '0.65rem' }}>{item.title}</h3>
                                <p style={{ color: '#94a3b8', fontSize: '0.93rem', lineHeight: '1.6', margin: 0 }}>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer style={{
                background: '#06080d',
                color: '#94a3b8',
                padding: '4rem 2rem 2rem',
                marginTop: 'auto',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                borderTop: '1px solid rgba(251, 146, 60, 0.16)'
            }}>
                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    gap: '3rem',
                    width: '100%',
                    maxWidth: '1120px',
                    marginBottom: '3rem'
                }}>
                    <div style={{ flex: '1 1 280px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#f8fafc', marginBottom: '1rem' }}>
                            <ShieldCheck size={28} style={{ color: '#fb923c' }} />
                            <span style={{ fontSize: '1.25rem', fontWeight: '800', letterSpacing: '-0.025em' }}>
                                Resolve<span style={{ color: '#fb923c' }}>Now</span>
                            </span>
                        </div>
                        <p style={{ lineHeight: '1.65', fontSize: '0.94rem', maxWidth: '340px' }}>
                            Making campus life better, one resolved issue at a time. Empowering students and administrators with transparent digital workflows.
                        </p>
                    </div>

                    <div style={{ flex: '0 1 160px' }}>
                        <h4 style={{ color: '#f8fafc', fontWeight: '600', marginBottom: '1.15rem', fontSize: '0.95rem' }}>Platform</h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.7rem', fontSize: '0.92rem' }}>
                            <li><Link to="/role-selection" style={{ color: '#94a3b8', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={(e) => { e.currentTarget.style.color = '#fed7aa'; }} onMouseOut={(e) => { e.currentTarget.style.color = '#94a3b8'; }}>Portal Sign In</Link></li>
                            <li><a href="#how-it-works" style={{ color: '#94a3b8', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={(e) => { e.currentTarget.style.color = '#fed7aa'; }} onMouseOut={(e) => { e.currentTarget.style.color = '#94a3b8'; }}>How It Works</a></li>
                        </ul>
                    </div>

                    <div style={{ flex: '0 1 160px' }}>
                        <h4 style={{ color: '#f8fafc', fontWeight: '600', marginBottom: '1.15rem', fontSize: '0.95rem' }}>Legal</h4>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.7rem', fontSize: '0.92rem' }}>
                            <li><Link to="/privacy-policy" style={{ color: '#94a3b8', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={(e) => { e.currentTarget.style.color = '#fed7aa'; }} onMouseOut={(e) => { e.currentTarget.style.color = '#94a3b8'; }}>Privacy Policy</Link></li>
                            <li><Link to="/terms-of-service" style={{ color: '#94a3b8', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={(e) => { e.currentTarget.style.color = '#fed7aa'; }} onMouseOut={(e) => { e.currentTarget.style.color = '#94a3b8'; }}>Terms of Service</Link></li>
                            <li><Link to="/cookie-policy" style={{ color: '#94a3b8', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={(e) => { e.currentTarget.style.color = '#fed7aa'; }} onMouseOut={(e) => { e.currentTarget.style.color = '#94a3b8'; }}>Cookie Policy</Link></li>
                        </ul>
                    </div>
                </div>

                <div style={{
                    width: '100%',
                    maxWidth: '1120px',
                    borderTop: '1px solid rgba(148, 163, 184, 0.14)',
                    paddingTop: '1.75rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '1rem',
                    fontSize: '0.86rem',
                    color: '#64748b'
                }}>
                    <p>&copy; {new Date().getFullYear()} ResolveNow. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default Introduction;
