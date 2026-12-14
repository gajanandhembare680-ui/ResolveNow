import React, { useState } from 'react';
import { User, Mail, Lock, UserPlus, Shield, Eye, EyeOff, AlertCircle, ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { setDoc, doc, collection, query, where, getDocs } from "firebase/firestore";
import { auth, db } from "../firebase";
import './../index.css';

const Signup = ({ role = "student" }) => {
    const navigate = useNavigate();
    const isAdmin = role === 'admin';

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [adminCode, setAdminCode] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSignup = async (e) => {
        e.preventDefault();
        setError('');

        if (password !== confirmPassword) {
            return setError('Passwords do not match');
        }

        try {
            setLoading(true);

            // If registering as admin, check if one already exists
            if (isAdmin) {
                const adminQuery = query(collection(db, "user"), where("role", "==", "admin"));
                const adminSnapshot = await getDocs(adminQuery);

                if (!adminSnapshot.empty) {
                    setError('An administrator account already exists. Only one admin is allowed.');
                    setLoading(false);
                    return;
                }
            }
            const userCredential = await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );

            const user = userCredential.user;

            await updateProfile(user, { displayName: name });

            await setDoc(doc(db, "user", user.uid), {
                name: name,
                email: email,
                role: role
            });

            console.log("User created and saved in Firestore");

            if (isAdmin) {
                navigate('/admin/dashboard');
            } else {
                navigate('/student/dashboard');
            }
        } catch (error) {
            console.log(error.message);
            if (error.code === 'auth/email-already-in-use') {
                setError('An account with this email already exists.');
            } else if (error.code === 'auth/weak-password') {
                setError('Password is too weak. Please use a stronger password.');
            } else if (error.code === 'auth/invalid-email') {
                setError('Please enter a valid email address.');
            } else {
                setError('An error occurred during registration. Please try again.');
            }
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
                        {isAdmin ? <Shield size={30} /> : <UserPlus size={30} />}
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
                        {isAdmin ? 'Administrator Onboarding' : 'Create Student Account'}
                    </span>

                    <h1 style={{ fontSize: '1.75rem', fontWeight: '800', marginBottom: '0.45rem', color: 'var(--text-primary)', letterSpacing: '-0.025em' }}>
                        {isAdmin ? 'Admin Registration' : 'Student Registration'}
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                        {isAdmin ? 'Register to manage the portal' : 'Join ResolveNow to submit your complaints'}
                    </p>
                </div>

                {error && (
                    <div className="alert-error">
                        <AlertCircle size={18} style={{ flexShrink: 0 }} />
                        <span>{error}</span>
                    </div>
                )}

                <form style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }} onSubmit={handleSignup}>
                    <div style={{ position: 'relative' }}>
                        <User className="input-icon" size={19} />
                        <input
                            type="text"
                            placeholder="Full Name"
                            className="input-field"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>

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

                    {isAdmin && (
                        <div style={{ position: 'relative' }}>
                            <Shield className="input-icon" size={19} />
                            <input
                                type="text"
                                placeholder="Admin Invitation Code"
                                className="input-field"
                                value={adminCode}
                                onChange={(e) => setAdminCode(e.target.value)}
                                required
                            />
                        </div>
                    )}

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

                    <div style={{ position: 'relative' }}>
                        <Lock className="input-icon" size={19} />
                        <input
                            type={showConfirmPassword ? "text" : "password"}
                            placeholder="Confirm Password"
                            className="input-field"
                            style={{ paddingRight: '2.75rem' }}
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            aria-label={showConfirmPassword ? "Hide password" : "Show password"}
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
                            {showConfirmPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                        </button>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary"
                        style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', marginTop: '0.6rem' }}
                    >
                        <UserPlus size={19} />
                        <span>{loading ? 'Signing Up...' : 'Sign Up'}</span>
                    </button>

                    <div style={{ textAlign: 'center', marginTop: '0.65rem' }}>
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
                    Already have an account?{' '}
                    <Link to={isAdmin ? '/admin/login' : '/student/login'} className="link" style={{ fontWeight: '600' }}>
                        Login
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Signup;
