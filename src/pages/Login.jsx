import React, { useState } from 'react';
import { Mail, Lock, LogIn, Shield, User, Eye, EyeOff, AlertCircle, ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth, db } from "../firebase";
import { doc, getDoc } from 'firebase/firestore';
import './../index.css';

const Login = ({ role = "student" }) => {
    const navigate = useNavigate();
    const isAdmin = role === 'admin';

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        try {
            setLoading(true);
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            console.log("Login successful:", userCredential.user);

            // Check if user role matches the login portal role
            const userDoc = await getDoc(doc(db, "user", userCredential.user.uid));
            if (userDoc.exists()) {
                const userData = userDoc.data();
                if (userData.role !== role) {
                    await signOut(auth); // Sign out the user
                    if (role === 'admin' && userData.role === 'student') {
                        setError("Access denied. You are registered as a Student, not an Admin.");
                    } else if (role === 'student' && userData.role === 'admin') {
                        setError("Access denied. You are registered as an Admin, not a Student.");
                    } else {
                        setError(`Access denied. You are registered as a ${userData.role}.`);
                    }
                    setLoading(false);
                    return;
                }
            } else {
                await signOut(auth);
                setError("User data not found. Access denied.");
                setLoading(false);
                return;
            }

            if (isAdmin) {
                navigate('/admin/dashboard');
            } else {
                navigate('/student/dashboard');
            }
        } catch (err) {
            if (err.code === 'auth/invalid-credential' || err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password' || err.code === 'auth/invalid-email') {
                setError('Invalid email or password.');
            } else {
                setError('An error occurred during login. Please try again.');
            }
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '1.5rem 1rem', background: 'var(--bg-gradient)' }}>
            <div className="glass-panel" style={{ width: '100%', maxWidth: '420px', padding: '2.5rem 2rem' }}>
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <div style={{
                        width: '64px',
                        height: '64px',
                        margin: '0 auto 1.1rem',
                        borderRadius: '1.15rem',
                        background: isAdmin ? 'rgba(245, 158, 11, 0.14)' : 'var(--accent-gradient)',
                        border: isAdmin ? '1px solid rgba(251, 191, 36, 0.45)' : '1px solid rgba(253, 230, 138, 0.45)',
                        color: isAdmin ? 'var(--accent-light)' : '#140e02',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 0 28px rgba(245, 158, 11, 0.25)'
                    }}>
                        {isAdmin ? <Shield size={30} /> : <User size={30} />}
                    </div>

                    <span style={{
                        display: 'inline-block',
                        fontSize: '0.75rem',
                        fontWeight: '700',
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        color: 'var(--accent-primary)',
                        marginBottom: '0.4rem'
                    }}>
                        {isAdmin ? 'Administrator Access' : 'Student Access'}
                    </span>

                    <h1 style={{ fontSize: '1.85rem', fontWeight: '800', marginBottom: '0.45rem', color: 'var(--text-primary)', letterSpacing: '-0.025em' }}>
                        {isAdmin ? 'Admin Portal' : 'Student Portal'}
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Log in to access your dashboard</p>
                </div>

                {error && (
                    <div className="alert-error">
                        <AlertCircle size={18} style={{ flexShrink: 0 }} />
                        <span>{error}</span>
                    </div>
                )}

                <form style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }} onSubmit={handleLogin}>
                    <div style={{ position: 'relative' }}>
                        <Mail className="input-icon" size={19} />
                        <input
                            type="email"
                            placeholder="Email address"
                            className="input-field"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div style={{ position: 'relative' }}>
                        <Lock className="input-icon" size={19} />
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Password"
                            className="input-field"
                            style={{ paddingRight: '2.75rem' }}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            aria-label={showPassword ? "Hide password" : "Show password"}
                            style={{
                                position: 'absolute',
                                right: '0.8rem',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer',
                                color: 'var(--text-secondary)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                padding: '0.2rem'
                            }}
                        >
                            {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                        </button>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.875rem' }}>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                            <input type="checkbox" style={{ accentColor: 'var(--accent-primary)', width: '15px', height: '15px' }} />
                            <span style={{ color: 'var(--text-secondary)' }}>Remember me</span>
                        </label>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary"
                        style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', marginTop: '0.4rem' }}
                    >
                        <LogIn size={19} />
                        <span>{loading ? 'Logging in...' : 'Login'}</span>
                    </button>

                    <div style={{ textAlign: 'center', marginTop: '0.75rem' }}>
                        <Link to="/role-selection" style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.4rem',
                            color: 'var(--text-secondary)',
                            fontSize: '0.875rem',
                            textDecoration: 'none',
                            transition: 'color 0.2s'
                        }}
                            onMouseOver={(e) => { e.currentTarget.style.color = 'var(--accent-light)'; }}
                            onMouseOut={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; }}>
                            <ArrowLeft size={15} /> Back to Role Selection
                        </Link>
                    </div>
                </form>

                <div style={{
                    textAlign: 'center',
                    marginTop: '1.5rem',
                    paddingTop: '1.25rem',
                    borderTop: '1px solid rgba(168, 162, 158, 0.14)',
                    fontSize: '0.875rem',
                    color: 'var(--text-secondary)'
                }}>
                    Don't have an account?{' '}
                    <Link to={isAdmin ? '/admin/signup' : '/student/signup'} className="link" style={{ fontWeight: '600' }}>
                        Sign up
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Login;
