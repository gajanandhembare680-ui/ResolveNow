import React, { useState } from 'react';
import { FileText, PlusCircle, CheckCircle, XCircle, Clock, LayoutDashboard, LogOut, BarChart3, Check, AlertCircle, Trash2, User, Menu, X, ChevronDown, ChevronUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { addDoc, collection, doc, deleteDoc } from "firebase/firestore";
import { signOut } from "firebase/auth";
import { db, auth } from "../firebase";
import InlineDeleteConfirm from '../components/InlineDeleteConfirm';
import './../index.css';

const StudentDashboard = () => {
    const navigate = useNavigate();

    const [activeView, setActiveView] = useState('submit');
    const [fetchedComplaints, setFetchedComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [expandedComplaints, setExpandedComplaints] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const [confirmDeleteId, setConfirmDeleteId] = useState(null);
    const [deletingId, setDeletingId] = useState(null);
    const [feedbackMessage, setFeedbackMessage] = useState(null);

    const toggleExpand = (id) => {
        setExpandedComplaints(prev => ({
            ...prev,
            [id]: !prev[id]
        }));
    };

    const studentComplaints = fetchedComplaints;

    // Calculate stats
    const totalComplaints = studentComplaints.length;
    const pendingComplaints = studentComplaints.filter(c => c.status && c.status.toLowerCase() === 'pending').length;
    const acceptedComplaints = studentComplaints.filter(c => c.status && c.status.toLowerCase() === 'accepted').length;
    const resolvedComplaints = studentComplaints.filter(c => c.status && c.status.toLowerCase() === 'resolved').length;
    const rejectedComplaints = studentComplaints.filter(c => c.status && c.status.toLowerCase() === 'rejected').length;
    const unresolvedComplaints = studentComplaints.filter(c => c.status && c.status.toLowerCase() === 'unresolved').length;

    // Local form state
    const [formData, setFormData] = useState({
        title: '',
        category: 'Infrastructure',
        issue: ''
    });

    const [userName, setUserName] = useState('');

    React.useEffect(() => {
        const fetchUserData = async () => {
            if (!auth.currentUser) return;
            try {
                if (auth.currentUser.displayName) {
                    setUserName(auth.currentUser.displayName);
                } else {
                    const { getDoc } = await import("firebase/firestore");
                    const userDoc = await getDoc(doc(db, "user", auth.currentUser.uid));
                    if (userDoc.exists()) {
                        setUserName(userDoc.data().name || 'Student');
                    } else {
                        setUserName('Student');
                    }
                }
            } catch (error) {
                console.error("Error fetching user data:", error);
                setUserName('Student');
            }
        };
        fetchUserData();
    }, []);

    React.useEffect(() => {
        const fetchComplaints = async () => {
            if (!auth.currentUser) return;

            try {
                const { getDocs, query, where } = await import("firebase/firestore");
                const q = query(collection(db, "complaints"), where("userId", "==", auth.currentUser.uid));
                const querySnapshot = await getDocs(q);

                const complaintsData = [];
                querySnapshot.forEach((docSnap) => {
                    complaintsData.push({ id: docSnap.id, ...docSnap.data() });
                });

                complaintsData.sort((a, b) => {
                    const timeA = a.date?.seconds || 0;
                    const timeB = b.date?.seconds || 0;
                    return timeA - timeB;
                });

                setFetchedComplaints(complaintsData);
            } catch (error) {
                console.error("Error fetching complaints:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchComplaints();
    }, [activeView]);

    const handleLogout = async () => {
        try {
            await signOut(auth);
            navigate('/');
        } catch (error) {
            console.error("Error logging out", error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.title || !formData.issue) return;

        try {
            setSubmitting(true);
            await addDoc(collection(db, "complaints"), {
                title: formData.title,
                description: formData.issue,
                category: formData.category,
                status: "pending",
                date: new Date(),
                userId: auth.currentUser.uid
            });

            console.log("Complaint submitted");

            setFormData({ title: '', category: 'Infrastructure', issue: '' });
            setActiveView('recent');
        } catch (error) {
            console.log(error);
        } finally {
            setSubmitting(false);
        }
    };

    const requestDelete = (complaintId) => {
        setFeedbackMessage(null);
        setConfirmDeleteId(prev => prev === complaintId ? null : complaintId);
    };

    const cancelDelete = () => {
        setConfirmDeleteId(null);
    };

    const confirmDelete = async (complaintId) => {
        try {
            setDeletingId(complaintId);
            setFeedbackMessage(null);
            await deleteDoc(doc(db, "complaints", complaintId));
            setFetchedComplaints(current => current.filter(c => c.id !== complaintId));
            setConfirmDeleteId(null);
            setFeedbackMessage({ type: 'success', text: 'Complaint deleted successfully.' });
        } catch (error) {
            console.error("Error deleting complaint:", error);
            setFeedbackMessage({ type: 'error', text: 'Failed to delete the complaint. Please try again.' });
        } finally {
            setDeletingId(null);
        }
    };

    const getStatusIcon = (status) => {
        const s = status ? status.toLowerCase() : '';
        switch (s) {
            case 'pending': return <Clock size={15} style={{ color: '#fbbf24' }} />;
            case 'accepted': return <Check size={15} style={{ color: '#38bdf8' }} />;
            case 'resolved': return <CheckCircle size={15} style={{ color: '#34d399' }} />;
            case 'rejected': return <XCircle size={15} style={{ color: '#f87171' }} />;
            case 'unresolved': return <AlertCircle size={15} style={{ color: '#fb923c' }} />;
            default: return null;
        }
    };

    const getStatusColor = (status) => {
        const s = status ? status.toLowerCase() : '';
        switch (s) {
            case 'pending': return { bg: 'rgba(245, 158, 11, 0.14)', text: '#fbbf24', border: 'rgba(251, 191, 36, 0.35)' };
            case 'accepted': return { bg: 'rgba(56, 189, 248, 0.14)', text: '#7dd3fc', border: 'rgba(56, 189, 248, 0.38)' };
            case 'resolved': return { bg: 'rgba(16, 185, 129, 0.14)', text: '#34d399', border: 'rgba(52, 211, 153, 0.35)' };
            case 'rejected': return { bg: 'rgba(239, 68, 68, 0.14)', text: '#f87171', border: 'rgba(248, 113, 113, 0.35)' };
            case 'unresolved': return { bg: 'rgba(249, 115, 22, 0.14)', text: '#fb923c', border: 'rgba(251, 146, 60, 0.35)' };
            default: return { bg: 'rgba(148, 163, 184, 0.12)', text: '#cbd5e1', border: 'rgba(148, 163, 184, 0.28)' };
        }
    };

    const formatDate = (dateValue) => {
        if (!dateValue) return '';
        if (typeof dateValue === 'string') return dateValue;
        if (dateValue.toDate) {
            return dateValue.toDate().toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
        }
        if (dateValue instanceof Date) {
            return dateValue.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
        }
        return String(dateValue);
    };

    const StatCard = ({ title, count, icon, color, bg, border }) => (
        <div className="surface-card" style={{ flex: 1, padding: '1.35rem', borderRadius: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '0.85rem',
                background: bg,
                border: `1px solid ${border}`,
                color: color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
            }}>
                {icon}
            </div>
            <div>
                <p style={{ fontSize: '0.82rem', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '0.25rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{title}</p>
                <h3 style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--text-primary)', margin: 0, lineHeight: 1 }}>{count}</h3>
            </div>
        </div>
    );

    return (
        <div className="dashboard-container" style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-gradient)' }}>
            {/* Mobile Header & Overlay */}
            <div className={`mobile-overlay ${isSidebarOpen ? 'open' : ''}`} onClick={() => setIsSidebarOpen(false)}></div>
            <div className="mobile-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--accent-primary)' }}>
                    <LayoutDashboard size={22} />
                    <h2 style={{ fontSize: '1.15rem', fontWeight: '800', margin: 0, color: 'var(--text-primary)' }}>
                        Student <span style={{ color: 'var(--accent-primary)' }}>Portal</span>
                    </h2>
                </div>
                <button className="mobile-toggle" onClick={() => setIsSidebarOpen(!isSidebarOpen)} aria-label="Toggle Menu">
                    {isSidebarOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {/* Sidebar */}
            <aside className={`glass-panel dashboard-sidebar ${isSidebarOpen ? 'open' : ''}`} style={{ width: '260px', margin: '1rem', padding: '1.5rem', display: 'flex', flexDirection: 'column', borderRadius: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2.25rem', paddingBottom: '1.25rem', borderBottom: '1px solid rgba(251, 146, 60, 0.16)' }}>
                    <div style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '0.75rem',
                        background: 'rgba(249, 115, 22, 0.14)',
                        border: '1px solid rgba(251, 146, 60, 0.35)',
                        color: 'var(--accent-primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <LayoutDashboard size={20} />
                    </div>
                    <div>
                        <h2 style={{ fontSize: '1.15rem', fontWeight: '800', color: 'var(--text-primary)', margin: 0, letterSpacing: '-0.02em' }}>Student Portal</h2>
                        <span style={{ fontSize: '0.75rem', color: 'var(--accent-primary)', fontWeight: '600' }}>ResolveNow</span>
                    </div>
                </div>

                <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
                    <a
                        href="#"
                        onClick={(e) => { e.preventDefault(); setActiveView('submit'); setIsSidebarOpen(false); }}
                        className={`nav-pill ${activeView === 'submit' ? 'active' : ''}`}
                    >
                        <PlusCircle size={19} />
                        <span>Submit Complaint</span>
                    </a>
                    <a
                        href="#"
                        onClick={(e) => { e.preventDefault(); setActiveView('recent'); setIsSidebarOpen(false); }}
                        className={`nav-pill ${activeView === 'recent' ? 'active' : ''}`}
                        style={{ justifyContent: 'space-between' }}
                    >
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <FileText size={19} />
                            <span>My Complaints</span>
                        </span>
                        {totalComplaints > 0 && (
                            <span style={{
                                fontSize: '0.75rem',
                                fontWeight: '700',
                                padding: '0.15rem 0.55rem',
                                borderRadius: '999px',
                                background: 'rgba(249, 115, 22, 0.18)',
                                color: 'var(--accent-light)'
                            }}>
                                {totalComplaints}
                            </span>
                        )}
                    </a>
                </nav>

                <div style={{ marginTop: 'auto', paddingTop: '1.25rem', borderTop: '1px solid rgba(148, 163, 184, 0.15)', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                    <div className="user-profile-badge" style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        padding: '0.6rem 0.75rem',
                        borderRadius: '0.85rem',
                        background: 'rgba(10, 14, 22, 0.72)',
                        border: '1px solid rgba(251, 146, 60, 0.2)'
                    }}>
                        <div style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '50%',
                            background: 'var(--accent-gradient)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#1a0a02'
                        }}>
                            <User size={18} />
                        </div>
                        <span className="user-name-text" style={{ fontWeight: '600', color: 'var(--text-primary)', fontSize: '0.92rem', userSelect: 'none' }}>{userName || 'Loading...'}</span>
                    </div>

                    <button
                        onClick={handleLogout}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.5rem',
                            background: 'rgba(239, 68, 68, 0.1)',
                            color: '#f87171',
                            border: '1px solid rgba(248, 113, 113, 0.28)',
                            padding: '0.65rem',
                            borderRadius: '0.75rem',
                            fontWeight: '600',
                            fontSize: '0.9rem',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                            width: '100%'
                        }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)';
                            e.currentTarget.style.borderColor = 'rgba(248, 113, 113, 0.5)';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)';
                            e.currentTarget.style.borderColor = 'rgba(248, 113, 113, 0.28)';
                        }}
                    >
                        <LogOut size={17} /> Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="dashboard-main" style={{ flex: 1, padding: '1.75rem 2.25rem 2rem 1rem', display: 'flex', flexDirection: 'column', gap: '1.75rem', overflowY: 'auto' }}>
                {/* Header Section */}
                <div className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <span style={{ fontSize: '0.78rem', fontWeight: '700', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--accent-primary)' }}>
                            {activeView === 'submit' ? 'New Ticket' : 'Tracking Center'}
                        </span>
                        <h1 className="desktop-header-title" style={{ fontSize: '1.95rem', fontWeight: '800', color: 'var(--text-primary)', margin: '0.2rem 0 0 0', letterSpacing: '-0.025em' }}>
                            {activeView === 'submit' ? 'Submit a New Complaint' : 'My Complaints Overview'}
                        </h1>
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                    {/* Submit Form View */}
                    {activeView === 'submit' && (
                        <div className="glass-panel" style={{ padding: '2.25rem', borderRadius: '1.25rem', maxWidth: '880px' }}>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.75rem', lineHeight: 1.6 }}>
                                Fill out the details below to lodge a formal complaint. Once submitted, administrators will review and update its status in real time.
                            </p>
                            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} onSubmit={handleSubmit}>
                                <div className="form-grid" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.55rem', color: 'var(--text-secondary)' }}>Complaint Title</label>
                                        <input
                                            type="text"
                                            placeholder="Brief summary of the issue"
                                            className="input-field"
                                            style={{ paddingLeft: '1rem', width: '100%' }}
                                            value={formData.title}
                                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.55rem', color: 'var(--text-secondary)' }}>Category</label>
                                        <select
                                            className="input-field"
                                            style={{ paddingLeft: '1rem', appearance: 'auto', width: '100%' }}
                                            value={formData.category}
                                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                        >
                                            <option value="Infrastructure">Infrastructure</option>
                                            <option value="Academic">Academic</option>
                                            <option value="Hostel">Hostel</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.55rem', color: 'var(--text-secondary)' }}>Detailed Description</label>
                                    <textarea
                                        placeholder="Describe the location, timing, and specifics of your issue..."
                                        className="input-field"
                                        style={{ paddingLeft: '1rem', minHeight: '165px', resize: 'vertical', paddingTop: '0.85rem', width: '100%', lineHeight: 1.6 }}
                                        value={formData.issue}
                                        onChange={(e) => setFormData({ ...formData, issue: e.target.value })}
                                        required
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="btn-primary"
                                    style={{ display: 'inline-flex', justifyContent: 'center', alignItems: 'center', gap: '0.55rem', padding: '0.85rem 2.25rem', width: 'auto', alignSelf: 'flex-start' }}
                                >
                                    <PlusCircle size={19} />
                                    <span>{submitting ? 'Submitting...' : 'Submit Complaint'}</span>
                                </button>
                            </form>
                        </div>
                    )}

                    {/* Recent Complaints View */}
                    {activeView === 'recent' && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
                            {/* Overall Stats Section */}
                            <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: '1rem' }}>
                                <StatCard title="Total" count={totalComplaints} icon={<BarChart3 size={22} />} color="#fb923c" bg="rgba(249, 115, 22, 0.14)" border="rgba(251, 146, 60, 0.32)" />
                                <StatCard title="Pending" count={pendingComplaints} icon={<Clock size={22} />} color="#fbbf24" bg="rgba(245, 158, 11, 0.14)" border="rgba(251, 191, 36, 0.32)" />
                                <StatCard title="Accepted" count={acceptedComplaints} icon={<Check size={22} />} color="#7dd3fc" bg="rgba(14, 165, 233, 0.16)" border="rgba(56, 189, 248, 0.35)" />
                                <StatCard title="Resolved" count={resolvedComplaints} icon={<CheckCircle size={22} />} color="#34d399" bg="rgba(16, 185, 129, 0.14)" border="rgba(52, 211, 153, 0.32)" />
                                <StatCard title="Rejected" count={rejectedComplaints} icon={<XCircle size={22} />} color="#f87171" bg="rgba(239, 68, 68, 0.14)" border="rgba(248, 113, 113, 0.32)" />
                                <StatCard title="Unresolved" count={unresolvedComplaints} icon={<AlertCircle size={22} />} color="#fb923c" bg="rgba(249, 115, 22, 0.14)" border="rgba(251, 146, 60, 0.32)" />
                            </div>

                            <div id="recent" className="glass-panel" style={{ padding: '2rem', borderRadius: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.75rem' }}>
                                    <h2 style={{ fontSize: '1.45rem', fontWeight: '700', color: 'var(--text-primary)', margin: 0 }}>Complaint History</h2>
                                    <span style={{
                                        fontSize: '0.85rem',
                                        color: 'var(--accent-light)',
                                        fontWeight: '600',
                                        padding: '0.35rem 0.9rem',
                                        borderRadius: '999px',
                                        background: 'rgba(249, 115, 22, 0.12)',
                                        border: '1px solid rgba(251, 146, 60, 0.28)'
                                    }}>
                                        Total: {studentComplaints.length} entries
                                    </span>
                                </div>

                                {feedbackMessage && (
                                    <div
                                        className={feedbackMessage.type === 'error' ? 'alert-error' : 'alert-success'}
                                        style={{ justifyContent: 'space-between', marginBottom: '1.25rem' }}
                                    >
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                                            {feedbackMessage.type === 'error' ? <AlertCircle size={17} /> : <CheckCircle size={17} />}
                                            {feedbackMessage.text}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() => setFeedbackMessage(null)}
                                            aria-label="Dismiss message"
                                            style={{ background: 'transparent', border: 'none', color: 'inherit', cursor: 'pointer', display: 'flex', padding: '0.15rem' }}
                                        >
                                            <X size={16} />
                                        </button>
                                    </div>
                                )}

                                {loading ? (
                                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '260px', gap: '1rem', color: 'var(--text-secondary)' }}>
                                        <div className="sky-spinner"></div>
                                        <p>Loading your complaints...</p>
                                    </div>
                                ) : studentComplaints.length === 0 ? (
                                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)', minHeight: '300px', textAlign: 'center' }}>
                                        <div style={{
                                            width: '72px',
                                            height: '72px',
                                            borderRadius: '50%',
                                            background: 'rgba(249, 115, 22, 0.12)',
                                            border: '1px solid rgba(251, 146, 60, 0.28)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: 'var(--accent-primary)',
                                            marginBottom: '1.25rem'
                                        }}>
                                            <FileText size={34} />
                                        </div>
                                        <p style={{ fontSize: '1.08rem', color: 'var(--text-primary)', fontWeight: '600', marginBottom: '0.4rem' }}>No complaints yet</p>
                                        <p style={{ fontSize: '0.94rem', marginBottom: '1.5rem' }}>You haven't submitted any complaints yet.</p>
                                        <button
                                            className="btn-primary"
                                            style={{ width: 'auto', padding: '0.65rem 1.75rem' }}
                                            onClick={() => setActiveView('submit')}
                                        >
                                            Submit your first complaint
                                        </button>
                                    </div>
                                ) : (
                                    <div className="complaints-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: '1rem' }}>
                                        {[...studentComplaints].reverse().map(complaint => {
                                            const colors = getStatusColor(complaint.status);
                                            const isExpanded = expandedComplaints[complaint.id];
                                            const isConfirmingDelete = confirmDeleteId === complaint.id;
                                            return (
                                                <div
                                                    key={complaint.id}
                                                    className="surface-card"
                                                    style={{
                                                        display: 'flex',
                                                        flexDirection: 'column',
                                                        padding: '1.4rem',
                                                        cursor: 'pointer'
                                                    }}
                                                    onClick={() => toggleExpand(complaint.id)}
                                                >
                                                    <div
                                                        className="list-item-mobile"
                                                        style={{
                                                            display: 'flex',
                                                            alignItems: 'flex-start',
                                                            justifyContent: 'space-between',
                                                            width: '100%'
                                                        }}
                                                    >
                                                        <div style={{ maxWidth: '72%', flex: 1 }}>
                                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                                                                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: '500' }}>{formatDate(complaint.date)}</span>
                                                            </div>
                                                            <h3 style={{ fontSize: '1.15rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '0.65rem', lineHeight: 1.35 }}>{complaint.title}</h3>
                                                            {isExpanded && (
                                                                <div style={{
                                                                    padding: '0.9rem 1rem',
                                                                    background: 'rgba(10, 14, 22, 0.78)',
                                                                    borderRadius: '0.65rem',
                                                                    marginBottom: '0.85rem',
                                                                    border: '1px solid rgba(251, 146, 60, 0.18)'
                                                                }}>
                                                                    <p style={{ color: '#cbd5e1', fontSize: '0.92rem', lineHeight: 1.6, margin: 0 }}>{complaint.description || complaint.issue}</p>
                                                                </div>
                                                            )}

                                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
                                                                <span style={{
                                                                    display: 'inline-flex',
                                                                    alignItems: 'center',
                                                                    gap: '0.4rem',
                                                                    fontSize: '0.78rem',
                                                                    fontWeight: '600',
                                                                    color: 'var(--accent-light)',
                                                                    background: 'rgba(249, 115, 22, 0.12)',
                                                                    padding: '0.25rem 0.75rem',
                                                                    borderRadius: '999px',
                                                                    border: '1px solid rgba(251, 146, 60, 0.28)'
                                                                }}>
                                                                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-primary)', display: 'inline-block' }}></span>
                                                                    {complaint.category || 'General'}
                                                                </span>
                                                                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.82rem', color: 'var(--accent-primary)', fontWeight: '600' }}>
                                                                    {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                                                                    {isExpanded ? 'Hide Details' : 'View Details'}
                                                                </span>
                                                            </div>
                                                        </div>

                                                        <div className="list-item-mobile-actions" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                                            <div style={{
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                gap: '0.45rem',
                                                                padding: '0.4rem 0.85rem',
                                                                borderRadius: '999px',
                                                                background: colors.bg,
                                                                color: colors.text,
                                                                border: `1px solid ${colors.border}`,
                                                                fontWeight: '600',
                                                                fontSize: '0.82rem',
                                                                textTransform: 'capitalize',
                                                                whiteSpace: 'nowrap'
                                                            }}>
                                                                {getStatusIcon(complaint.status)}
                                                                {complaint.status}
                                                            </div>
                                                            <button
                                                                onClick={(e) => { e.stopPropagation(); requestDelete(complaint.id); }}
                                                                className="btn-danger-icon"
                                                                title="Delete Complaint"
                                                            >
                                                                <Trash2 size={16} />
                                                            </button>
                                                        </div>
                                                    </div>

                                                    {isConfirmingDelete && (
                                                        <InlineDeleteConfirm
                                                            message="Do you want to delete this complaint?"
                                                            confirmLabel="Yes, Delete"
                                                            cancelLabel="Cancel"
                                                            isDeleting={deletingId === complaint.id}
                                                            onCancel={cancelDelete}
                                                            onConfirm={() => confirmDelete(complaint.id)}
                                                        />
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default StudentDashboard;
