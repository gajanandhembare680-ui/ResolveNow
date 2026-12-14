import React, { useState } from 'react';
import { LayoutDashboard, Users, CheckSquare, LogOut, Check, X, Clock, CheckCircle, XCircle, BarChart3, FileText, AlertCircle, Trash2, Search, Menu, User, UserCog, ChevronDown, ChevronUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { db, auth } from "../firebase";
import { collection, query, getDocs, doc, deleteDoc, updateDoc, where } from "firebase/firestore";
import { signOut } from "firebase/auth";
import InlineDeleteConfirm from '../components/InlineDeleteConfirm';
import './../index.css';

const AdminDashboard = () => {
    const [complaints, setComplaints] = useState([]);
    const [usersList, setUsersList] = useState([]);
    const [activeView, setActiveView] = useState('management');
    const [loading, setLoading] = useState(true);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [userName, setUserName] = useState('');
    const navigate = useNavigate();

    // Filter and Sort states
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('All');
    const [filterCategory, setFilterCategory] = useState('All');
    const [sortBy, setSortBy] = useState('Newest');
    const [expandedComplaints, setExpandedComplaints] = useState({});
    const [confirmDeleteTarget, setConfirmDeleteTarget] = useState(null);
    const [deletingKey, setDeletingKey] = useState(null);
    const [feedbackMessage, setFeedbackMessage] = useState(null);

    const toggleExpand = (id) => {
        setExpandedComplaints(prev => ({
            ...prev,
            [id]: !prev[id]
        }));
    };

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
                        setUserName(userDoc.data().name || 'Admin');
                    } else {
                        setUserName('Admin');
                    }
                }
            } catch (error) {
                console.error("Error fetching user data:", error);
                setUserName('Admin');
            }
        };
        fetchUserData();
    }, []);

    React.useEffect(() => {
        const fetchAllComplaints = async () => {
            try {
                const q = query(collection(db, "complaints"));
                const querySnapshot = await getDocs(q);

                const complaintsData = [];
                querySnapshot.forEach((docSnap) => {
                    complaintsData.push({ id: docSnap.id, ...docSnap.data() });
                });

                complaintsData.sort((a, b) => {
                    const timeA = a.date?.seconds || 0;
                    const timeB = b.date?.seconds || 0;
                    return timeB - timeA;
                });

                setComplaints(complaintsData);
            } catch (error) {
                console.error("Error fetching all complaints:", error);
            } finally {
                setLoading(false);
            }
        };

        const fetchAllUsers = async () => {
            try {
                const q = query(collection(db, "user"), where("role", "==", "student"));
                const querySnapshot = await getDocs(q);

                const usersData = [];
                querySnapshot.forEach((docSnap) => {
                    usersData.push({ id: docSnap.id, ...docSnap.data() });
                });

                setUsersList(usersData);
            } catch (error) {
                console.error("Error fetching all users:", error);
            }
        };

        fetchAllComplaints();
        fetchAllUsers();
    }, []);

    const handleLogout = async () => {
        try {
            await signOut(auth);
            navigate('/');
        } catch (error) {
            console.error("Error logging out", error);
        }
    };

    const switchView = (view) => {
        setActiveView(view);
        setIsSidebarOpen(false);
        setConfirmDeleteTarget(null);
        setFeedbackMessage(null);
    };

    const updateComplaintStatus = async (id, newStatus) => {
        try {
            setFeedbackMessage(null);
            await updateDoc(doc(db, "complaints", id), {
                status: newStatus
            });

            setComplaints(current =>
                current.map(c => c.id === id ? { ...c, status: newStatus } : c)
            );
        } catch (error) {
            console.error("Error updating status:", error);
            setFeedbackMessage({ type: 'error', text: 'Failed to update complaint status. Please try again.' });
        }
    };

    const DELETE_CONFIG = {
        complaint: {
            collectionName: 'complaints',
            successText: 'Complaint deleted successfully.',
            errorText: 'Failed to delete complaint. Please try again.'
        },
        user: {
            collectionName: 'user',
            successText: 'User account deleted successfully.',
            errorText: 'Failed to delete user account. Please try again.'
        }
    };

    const requestDelete = (type, id) => {
        setFeedbackMessage(null);
        setConfirmDeleteTarget(prev =>
            prev?.type === type && prev?.id === id ? null : { type, id }
        );
    };

    const cancelDelete = () => {
        setConfirmDeleteTarget(null);
    };

    const confirmDelete = async (type, id) => {
        const config = DELETE_CONFIG[type];
        if (!config) return;

        const key = `${type}:${id}`;
        try {
            setDeletingKey(key);
            setFeedbackMessage(null);
            await deleteDoc(doc(db, config.collectionName, id));
            if (type === 'complaint') {
                setComplaints(current => current.filter(c => c.id !== id));
            } else {
                setUsersList(current => current.filter(u => u.id !== id));
            }
            setConfirmDeleteTarget(null);
            setFeedbackMessage({ type: 'success', text: config.successText });
        } catch (error) {
            console.error(`Error deleting ${type}:`, error);
            setFeedbackMessage({ type: 'error', text: config.errorText });
        } finally {
            setDeletingKey(null);
        }
    };

    const actionComplaints = complaints.filter(c => c.status && (c.status.toLowerCase() === 'pending' || c.status.toLowerCase() === 'accepted'));
    const pendingComplaints = complaints.filter(c => c.status && c.status.toLowerCase() === 'pending');
    const acceptedComplaints = complaints.filter(c => c.status && c.status.toLowerCase() === 'accepted');
    const rejectedComplaints = complaints.filter(c => c.status && c.status.toLowerCase() === 'rejected');
    const totalComplaints = complaints.length;

    const StatCard = ({ title, count, icon, color, bg, border }) => (
        <div className="surface-card" style={{ flex: 1, padding: '1.4rem', borderRadius: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{
                width: '50px',
                height: '50px',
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
                <h3 style={{ fontSize: '1.85rem', fontWeight: '800', color: 'var(--text-primary)', margin: 0, lineHeight: 1 }}>{count}</h3>
            </div>
        </div>
    );

    const getStatusIcon = (status) => {
        const s = status ? status.toLowerCase() : '';
        switch (s) {
            case 'pending': return <Clock size={15} />;
            case 'accepted': return <Check size={15} />;
            case 'resolved': return <CheckCircle size={15} />;
            case 'rejected': return <XCircle size={15} />;
            case 'unresolved': return <AlertCircle size={15} />;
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

    const uniqueCategories = ['All', ...new Set(complaints.map(c => c.category || 'General'))];

    const filteredHistoryComplaints = complaints.filter(c => {
        const searchLower = searchTerm.toLowerCase();
        const matchesSearch = (c.title && c.title.toLowerCase().includes(searchLower)) ||
            (c.id && c.id.toLowerCase().includes(searchLower));
        const matchesStatus = filterStatus === 'All' || (c.status && c.status.toLowerCase() === filterStatus.toLowerCase());
        const category = c.category || 'General';
        const matchesCategory = filterCategory === 'All' || category === filterCategory;

        return matchesSearch && matchesStatus && matchesCategory;
    }).sort((a, b) => {
        const timeA = a.date?.seconds || 0;
        const timeB = b.date?.seconds || 0;
        return sortBy === 'Newest' ? timeB - timeA : timeA - timeB;
    });

    return (
        <div className="dashboard-container" style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-gradient)', color: 'var(--text-primary)', fontFamily: 'Inter, system-ui, sans-serif' }}>
            {/* Mobile Header & Overlay */}
            <div className={`mobile-overlay ${isSidebarOpen ? 'open' : ''}`} onClick={() => setIsSidebarOpen(false)}></div>
            <div className="mobile-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--accent-primary)' }}>
                    <LayoutDashboard size={22} />
                    <h2 style={{ fontSize: '1.15rem', fontWeight: '800', margin: 0, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
                        Admin <span style={{ color: 'var(--accent-primary)' }}>Portal</span>
                    </h2>
                </div>
                <button className="mobile-toggle" onClick={() => setIsSidebarOpen(!isSidebarOpen)} aria-label="Toggle Menu">
                    {isSidebarOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            <aside className={`glass-panel dashboard-sidebar ${isSidebarOpen ? 'open' : ''}`} style={{ width: '265px', margin: '1rem', padding: '1.5rem', display: 'flex', flexDirection: 'column', borderRadius: '1.25rem' }}>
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
                        <h2 style={{ fontSize: '1.15rem', fontWeight: '800', color: 'var(--text-primary)', margin: 0, letterSpacing: '-0.02em' }}>Admin Portal</h2>
                        <span style={{ fontSize: '0.75rem', color: 'var(--accent-primary)', fontWeight: '600' }}>ResolveNow</span>
                    </div>
                </div>

                <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
                    <a
                        href="#"
                        onClick={(e) => { e.preventDefault(); switchView('management'); }}
                        className={`nav-pill ${activeView === 'management' ? 'active' : ''}`}
                        style={{ justifyContent: 'space-between' }}
                    >
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <CheckSquare size={19} />
                            <span>Management</span>
                        </span>
                        {actionComplaints.length > 0 && (
                            <span style={{
                                fontSize: '0.75rem',
                                fontWeight: '700',
                                padding: '0.15rem 0.55rem',
                                borderRadius: '999px',
                                background: 'rgba(249, 115, 22, 0.18)',
                                color: 'var(--accent-light)'
                            }}>
                                {actionComplaints.length}
                            </span>
                        )}
                    </a>
                    <a
                        href="#"
                        onClick={(e) => { e.preventDefault(); switchView('all'); }}
                        className={`nav-pill ${activeView === 'all' ? 'active' : ''}`}
                    >
                        <FileText size={19} />
                        <span>All Complaints</span>
                    </a>
                    <a
                        href="#"
                        onClick={(e) => { e.preventDefault(); switchView('users'); }}
                        className={`nav-pill ${activeView === 'users' ? 'active' : ''}`}
                        style={{ justifyContent: 'space-between' }}
                    >
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <UserCog size={19} />
                            <span>User Management</span>
                        </span>
                        {usersList.length > 0 && (
                            <span style={{
                                fontSize: '0.75rem',
                                fontWeight: '700',
                                padding: '0.15rem 0.55rem',
                                borderRadius: '999px',
                                background: 'rgba(148, 163, 184, 0.14)',
                                color: '#cbd5e1'
                            }}>
                                {usersList.length}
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

            <main className="dashboard-main" style={{ flex: 1, padding: '1.75rem 2.25rem 2rem 1rem', display: 'flex', flexDirection: 'column', gap: '1.75rem', overflowY: 'auto' }}>
                {feedbackMessage && (
                    <div
                        className={feedbackMessage.type === 'error' ? 'alert-error' : 'alert-success'}
                        style={{ justifyContent: 'space-between', marginBottom: 0 }}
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
                {activeView === 'management' && (
                    <>
                        <header className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <span style={{ fontSize: '0.78rem', fontWeight: '700', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--accent-primary)' }}>
                                    Action Queue
                                </span>
                                <h1 className="desktop-header-title" style={{ fontSize: '1.95rem', fontWeight: '800', color: 'var(--text-primary)', letterSpacing: '-0.025em', marginTop: '0.2rem' }}>
                                    Complaint Management
                                </h1>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginTop: '0.45rem' }}>
                                    You have <span style={{ fontWeight: '700', color: 'var(--accent-light)' }}>{actionComplaints.length}</span> complaints requiring action ({pendingComplaints.length} pending, {acceptedComplaints.length} in progress).
                                </p>
                            </div>
                        </header>

                        {loading ? (
                            <div className="glass-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '360px', gap: '1rem', color: 'var(--text-secondary)' }}>
                                <div className="sky-spinner"></div>
                                <p>Loading action queue...</p>
                            </div>
                        ) : actionComplaints.length === 0 ? (
                            <div className="glass-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)', minHeight: '380px', borderStyle: 'dashed', borderColor: 'rgba(251, 146, 60, 0.28)' }}>
                                <div style={{
                                    width: '76px',
                                    height: '76px',
                                    borderRadius: '50%',
                                    background: 'rgba(249, 115, 22, 0.12)',
                                    border: '1px solid rgba(251, 146, 60, 0.28)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'var(--accent-primary)',
                                    marginBottom: '1.25rem'
                                }}>
                                    <CheckSquare size={36} />
                                </div>
                                <p style={{ fontSize: '1.2rem', fontWeight: '600', color: 'var(--text-primary)' }}>No action required. Caught up!</p>
                            </div>
                        ) : (
                            <div className="admin-management-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '1.25rem' }}>
                                {actionComplaints.map(complaint => {
                                    const colors = getStatusColor(complaint.status);
                                    const isExpanded = expandedComplaints[complaint.id];
                                    return (
                                        <div
                                            key={complaint.id}
                                            onClick={() => toggleExpand(complaint.id)}
                                            className="surface-card"
                                            style={{
                                                cursor: 'pointer',
                                                padding: '1.6rem',
                                                borderRadius: '1.1rem',
                                                display: 'flex',
                                                flexDirection: 'column'
                                            }}
                                        >
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.15rem', gap: '0.75rem' }}>
                                                <div>
                                                    <h3 style={{ fontSize: '1.08rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '0.25rem' }}>{complaint.student || 'Student Submission'}</h3>
                                                    <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: '500' }}>
                                                        <span style={{ color: 'var(--accent-light)' }}>{complaint.category || 'General'}</span> • {formatDate(complaint.date)}
                                                    </span>
                                                </div>
                                                <span style={{
                                                    background: colors.bg,
                                                    color: colors.text,
                                                    padding: '0.32rem 0.8rem',
                                                    borderRadius: '999px',
                                                    fontSize: '0.78rem',
                                                    fontWeight: '700',
                                                    border: `1px solid ${colors.border}`,
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: '0.35rem',
                                                    textTransform: 'capitalize',
                                                    whiteSpace: 'nowrap'
                                                }}>
                                                    {getStatusIcon(complaint.status)} {complaint.status}
                                                </span>
                                            </div>

                                            <div style={{ marginBottom: '1.1rem', flex: 1 }}>
                                                <h4 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#f8fafc', marginBottom: '0.45rem', lineHeight: 1.35 }}>{complaint.title}</h4>
                                                {isExpanded && (
                                                    <div style={{
                                                        padding: '0.85rem',
                                                        background: 'rgba(10, 14, 22, 0.78)',
                                                        borderRadius: '0.65rem',
                                                        marginTop: '0.75rem',
                                                        border: '1px solid rgba(251, 146, 60, 0.18)'
                                                    }}>
                                                        <p style={{ color: '#cbd5e1', fontSize: '0.92rem', lineHeight: 1.6, margin: 0 }}>{complaint.description || complaint.issue}</p>
                                                    </div>
                                                )}
                                            </div>

                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '1.1rem', color: 'var(--accent-primary)', fontSize: '0.83rem', fontWeight: '600' }}>
                                                {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                                                {isExpanded ? 'Hide Details' : 'View Details'}
                                            </div>

                                            <div style={{ display: 'flex', gap: '0.65rem', marginTop: 'auto', flexWrap: 'wrap' }}>
                                                {complaint.status && complaint.status.toLowerCase() === 'pending' && (
                                                    <>
                                                        <button
                                                            onClick={(e) => { e.stopPropagation(); updateComplaintStatus(complaint.id, 'accepted'); }}
                                                            style={{
                                                                flex: 1,
                                                                display: 'flex',
                                                                justifyContent: 'center',
                                                                alignItems: 'center',
                                                                gap: '0.45rem',
                                                                padding: '0.7rem',
                                                                borderRadius: '0.7rem',
                                                                background: 'var(--accent-gradient)',
                                                                color: '#1a0a02',
                                                                border: 'none',
                                                                fontWeight: '700',
                                                                fontSize: '0.9rem',
                                                                cursor: 'pointer',
                                                                transition: 'all 0.2s',
                                                                minWidth: '100px'
                                                            }}
                                                            onMouseOver={(e) => { e.currentTarget.style.filter = 'brightness(1.1)'; }}
                                                            onMouseOut={(e) => { e.currentTarget.style.filter = 'brightness(1)'; }}
                                                        >
                                                            <Check size={17} /> Accept
                                                        </button>
                                                        <button
                                                            onClick={(e) => { e.stopPropagation(); updateComplaintStatus(complaint.id, 'rejected'); }}
                                                            style={{
                                                                flex: 1,
                                                                display: 'flex',
                                                                justifyContent: 'center',
                                                                alignItems: 'center',
                                                                gap: '0.45rem',
                                                                padding: '0.7rem',
                                                                borderRadius: '0.7rem',
                                                                background: 'rgba(239, 68, 68, 0.12)',
                                                                color: '#f87171',
                                                                border: '1px solid rgba(248, 113, 113, 0.35)',
                                                                fontWeight: '600',
                                                                fontSize: '0.9rem',
                                                                cursor: 'pointer',
                                                                transition: 'all 0.2s',
                                                                minWidth: '100px'
                                                            }}
                                                            onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(239, 68, 68, 0.22)'; }}
                                                            onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(239, 68, 68, 0.12)'; }}
                                                        >
                                                            <X size={17} /> Reject
                                                        </button>
                                                    </>
                                                )}
                                                {complaint.status && complaint.status.toLowerCase() === 'accepted' && (
                                                    <>
                                                        <button
                                                            onClick={(e) => { e.stopPropagation(); updateComplaintStatus(complaint.id, 'resolved'); }}
                                                            style={{
                                                                flex: 1,
                                                                display: 'flex',
                                                                justifyContent: 'center',
                                                                alignItems: 'center',
                                                                gap: '0.35rem',
                                                                padding: '0.65rem 0.45rem',
                                                                borderRadius: '0.7rem',
                                                                fontSize: '0.84rem',
                                                                background: 'rgba(16, 185, 129, 0.18)',
                                                                color: '#34d399',
                                                                border: '1px solid rgba(52, 211, 153, 0.4)',
                                                                fontWeight: '600',
                                                                cursor: 'pointer',
                                                                transition: 'all 0.2s',
                                                                minWidth: '85px'
                                                            }}
                                                            onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(16, 185, 129, 0.28)'; }}
                                                            onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(16, 185, 129, 0.18)'; }}
                                                        >
                                                            <CheckCircle size={15} /> Resolve
                                                        </button>
                                                        <button
                                                            onClick={(e) => { e.stopPropagation(); updateComplaintStatus(complaint.id, 'unresolved'); }}
                                                            style={{
                                                                flex: 1,
                                                                display: 'flex',
                                                                justifyContent: 'center',
                                                                alignItems: 'center',
                                                                gap: '0.35rem',
                                                                padding: '0.65rem 0.45rem',
                                                                borderRadius: '0.7rem',
                                                                fontSize: '0.84rem',
                                                                background: 'rgba(249, 115, 22, 0.16)',
                                                                color: '#fb923c',
                                                                border: '1px solid rgba(251, 146, 60, 0.38)',
                                                                fontWeight: '600',
                                                                cursor: 'pointer',
                                                                transition: 'all 0.2s',
                                                                minWidth: '85px'
                                                            }}
                                                            onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(249, 115, 22, 0.26)'; }}
                                                            onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(249, 115, 22, 0.16)'; }}
                                                        >
                                                            <AlertCircle size={15} /> Unresolve
                                                        </button>
                                                        <button
                                                            onClick={(e) => { e.stopPropagation(); updateComplaintStatus(complaint.id, 'rejected'); }}
                                                            style={{
                                                                flex: 1,
                                                                display: 'flex',
                                                                justifyContent: 'center',
                                                                alignItems: 'center',
                                                                gap: '0.35rem',
                                                                padding: '0.65rem 0.45rem',
                                                                borderRadius: '0.7rem',
                                                                fontSize: '0.84rem',
                                                                background: 'rgba(239, 68, 68, 0.12)',
                                                                color: '#f87171',
                                                                border: '1px solid rgba(248, 113, 113, 0.35)',
                                                                fontWeight: '600',
                                                                cursor: 'pointer',
                                                                transition: 'all 0.2s',
                                                                minWidth: '85px'
                                                            }}
                                                            onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(239, 68, 68, 0.22)'; }}
                                                            onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(239, 68, 68, 0.12)'; }}
                                                        >
                                                            <X size={15} /> Reject
                                                        </button>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </>
                )}

                {activeView === 'all' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
                        <header className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <span style={{ fontSize: '0.78rem', fontWeight: '700', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--accent-primary)' }}>
                                    Records Archive
                                </span>
                                <h1 className="desktop-header-title" style={{ fontSize: '1.95rem', fontWeight: '800', color: 'var(--text-primary)', margin: '0.2rem 0 0 0', letterSpacing: '-0.025em' }}>All Complaints Overview</h1>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', margin: '0.4rem 0 0 0' }}>Comprehensive view of all submitted campus complaints.</p>
                            </div>
                        </header>

                        <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))', gap: '1rem' }}>
                            <StatCard title="Total" count={totalComplaints} icon={<BarChart3 size={24} />} color="#fb923c" bg="rgba(249, 115, 22, 0.14)" border="rgba(251, 146, 60, 0.32)" />
                            <StatCard title="Pending" count={pendingComplaints.length} icon={<Clock size={24} />} color="#fbbf24" bg="rgba(245, 158, 11, 0.14)" border="rgba(251, 191, 36, 0.32)" />
                            <StatCard title="Accepted" count={acceptedComplaints.length} icon={<Check size={24} />} color="#7dd3fc" bg="rgba(14, 165, 233, 0.16)" border="rgba(56, 189, 248, 0.35)" />
                            <StatCard title="Rejected" count={rejectedComplaints.length} icon={<XCircle size={24} />} color="#f87171" bg="rgba(239, 68, 68, 0.14)" border="rgba(248, 113, 113, 0.32)" />
                        </div>

                        <div className="glass-panel" style={{ padding: '2rem', borderRadius: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.75rem' }}>
                                <h2 style={{ fontSize: '1.45rem', fontWeight: '800', color: 'var(--text-primary)', margin: 0 }}>Complaint History</h2>
                                <span style={{
                                    fontSize: '0.85rem',
                                    color: 'var(--accent-light)',
                                    fontWeight: '600',
                                    padding: '0.35rem 0.95rem',
                                    background: 'rgba(249, 115, 22, 0.12)',
                                    borderRadius: '999px',
                                    border: '1px solid rgba(251, 146, 60, 0.28)'
                                }}>
                                    Total: {filteredHistoryComplaints.length} entries
                                </span>
                            </div>

                            <div className="filters-wrapper" style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                gap: '0.85rem',
                                marginBottom: '1.75rem',
                                background: 'rgba(10, 14, 22, 0.65)',
                                padding: '1rem',
                                borderRadius: '0.85rem',
                                border: '1px solid rgba(251, 146, 60, 0.16)'
                            }}>
                                <div style={{
                                    flex: '1 1 220px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    background: 'rgba(10, 14, 22, 0.92)',
                                    border: '1px solid rgba(148, 163, 184, 0.2)',
                                    borderRadius: '0.65rem',
                                    padding: '0 0.85rem'
                                }}>
                                    <Search size={17} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} />
                                    <input
                                        type="text"
                                        placeholder="Search by title..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        style={{ border: 'none', outline: 'none', padding: '0.72rem', width: '100%', background: 'transparent', fontSize: '0.9rem', color: 'var(--text-primary)' }}
                                    />
                                </div>
                                <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', flex: '1 1 auto' }}>
                                    <select
                                        value={filterStatus}
                                        onChange={(e) => setFilterStatus(e.target.value)}
                                        className="dark-select"
                                        style={{ flex: '1 1 130px' }}
                                    >
                                        <option value="All">All Statuses</option>
                                        <option value="Pending">Pending</option>
                                        <option value="Accepted">Accepted</option>
                                        <option value="Resolved">Resolved</option>
                                        <option value="Rejected">Rejected</option>
                                        <option value="Unresolved">Unresolved</option>
                                    </select>
                                    <select
                                        value={filterCategory}
                                        onChange={(e) => setFilterCategory(e.target.value)}
                                        className="dark-select"
                                        style={{ flex: '1 1 130px' }}
                                    >
                                        {uniqueCategories.map(cat => (
                                            <option key={cat} value={cat}>{cat === 'All' ? 'All Categories' : cat}</option>
                                        ))}
                                    </select>
                                    <select
                                        value={sortBy}
                                        onChange={(e) => setSortBy(e.target.value)}
                                        className="dark-select"
                                        style={{ flex: '1 1 130px' }}
                                    >
                                        <option value="Newest">Newest First</option>
                                        <option value="Oldest">Oldest First</option>
                                    </select>
                                </div>
                            </div>

                            {filteredHistoryComplaints.length === 0 ? (
                                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)', minHeight: '280px' }}>
                                    <FileText size={54} style={{ opacity: 0.4, marginBottom: '1rem', color: 'var(--accent-primary)' }} />
                                    <p style={{ fontSize: '1.1rem', fontWeight: '500' }}>No complaints match your filters.</p>
                                </div>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                                     {filteredHistoryComplaints.map(complaint => {
                                         const colors = getStatusColor(complaint.status);
                                         const isExpanded = expandedComplaints[complaint.id];
                                         const isConfirmingDelete = confirmDeleteTarget?.type === 'complaint' && confirmDeleteTarget?.id === complaint.id;
                                         return (
                                             <div
                                                 key={complaint.id}
                                                 onClick={() => toggleExpand(complaint.id)}
                                                 className="surface-card"
                                                 style={{
                                                     display: 'flex',
                                                     flexDirection: 'column',
                                                     padding: '1.4rem',
                                                     cursor: 'pointer'
                                                 }}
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
                                                     <div style={{ flex: 1, paddingRight: '1rem' }}>
                                                         <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.45rem', flexWrap: 'wrap' }}>
                                                             <h3 style={{ fontSize: '1.12rem', fontWeight: '700', color: 'var(--text-primary)', margin: 0 }}>{complaint.title}</h3>
                                                         </div>
                                                         <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.88rem', color: 'var(--text-secondary)', fontWeight: '500', flexWrap: 'wrap' }}>
                                                             <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><Users size={15} style={{ color: 'var(--accent-primary)' }} /> {complaint.student || 'Student'}</span>
                                                             <span>•</span>
                                                             <span style={{ color: 'var(--accent-light)' }}>{complaint.category || 'General'}</span>
                                                             <span>•</span>
                                                             <span>{formatDate(complaint.date)}</span>
                                                         </div>
                                                         {isExpanded && (
                                                             <div style={{
                                                                 padding: '0.85rem 1rem',
                                                                 background: 'rgba(10, 14, 22, 0.78)',
                                                                 borderRadius: '0.65rem',
                                                                 marginTop: '0.9rem',
                                                                 border: '1px solid rgba(251, 146, 60, 0.18)'
                                                             }}>
                                                                 <p style={{ color: '#cbd5e1', fontSize: '0.92rem', lineHeight: 1.6, margin: 0 }}>{complaint.description || complaint.issue}</p>
                                                             </div>
                                                         )}
                                                         <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.75rem', color: 'var(--accent-primary)', fontSize: '0.82rem', fontWeight: '600' }}>
                                                             {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                                                             {isExpanded ? 'Hide Details' : 'View Details'}
                                                         </div>
                                                     </div>
                                                     <div className="list-item-mobile-actions" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                                         <div style={{
                                                             display: 'flex',
                                                             alignItems: 'center',
                                                             gap: '0.45rem',
                                                             padding: '0.42rem 0.9rem',
                                                             borderRadius: '999px',
                                                             background: colors.bg,
                                                             color: colors.text,
                                                             border: `1px solid ${colors.border}`,
                                                             fontWeight: '700',
                                                             fontSize: '0.82rem',
                                                             textTransform: 'capitalize',
                                                             whiteSpace: 'nowrap'
                                                         }}>
                                                             {getStatusIcon(complaint.status)} {complaint.status}
                                                         </div>

                                                         <button
                                                             onClick={(e) => { e.stopPropagation(); requestDelete('complaint', complaint.id); }}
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
                                                         isDeleting={deletingKey === `complaint:${complaint.id}`}
                                                         onCancel={cancelDelete}
                                                         onConfirm={() => confirmDelete('complaint', complaint.id)}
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

                 {activeView === 'users' && (
                     <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
                         <header className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                             <div>
                                 <span style={{ fontSize: '0.78rem', fontWeight: '700', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--accent-primary)' }}>
                                     Directory
                                 </span>
                                 <h1 className="desktop-header-title" style={{ fontSize: '1.95rem', fontWeight: '800', color: 'var(--text-primary)', margin: '0.2rem 0 0 0', letterSpacing: '-0.025em' }}>User Management</h1>
                                 <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', margin: '0.4rem 0 0 0' }}>Manage registered student accounts and portal access.</p>
                             </div>
                         </header>

                         <div className="glass-panel" style={{ padding: '2rem', borderRadius: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.75rem' }}>
                                 <h2 style={{ fontSize: '1.45rem', fontWeight: '800', color: 'var(--text-primary)', margin: 0 }}>Registered Students</h2>
                                 <span style={{
                                     fontSize: '0.85rem',
                                     color: 'var(--accent-light)',
                                     fontWeight: '600',
                                     padding: '0.35rem 0.95rem',
                                     background: 'rgba(249, 115, 22, 0.12)',
                                     borderRadius: '999px',
                                     border: '1px solid rgba(251, 146, 60, 0.28)'
                                 }}>
                                     Total: {usersList.length} users
                                 </span>
                             </div>

                             {usersList.length === 0 ? (
                                 <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)', minHeight: '280px' }}>
                                     <Users size={54} style={{ opacity: 0.4, marginBottom: '1rem', color: 'var(--accent-primary)' }} />
                                     <p style={{ fontSize: '1.1rem', fontWeight: '500' }}>No users found.</p>
                                 </div>
                             ) : (
                                 <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                                     {usersList.map(user => {
                                         const isConfirmingDelete = confirmDeleteTarget?.type === 'user' && confirmDeleteTarget?.id === user.id;
                                         return (
                                             <div key={user.id} className="surface-card" style={{ display: 'flex', flexDirection: 'column', padding: '1.35rem' }}>
                                                 <div className="list-item-mobile" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                                                     <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1 }}>
                                                         <div style={{
                                                             width: '44px',
                                                             height: '44px',
                                                             borderRadius: '50%',
                                                             background: 'rgba(249, 115, 22, 0.14)',
                                                             border: '1px solid rgba(251, 146, 60, 0.34)',
                                                             color: 'var(--accent-light)',
                                                             display: 'flex',
                                                             alignItems: 'center',
                                                             justifyContent: 'center',
                                                             fontWeight: '700',
                                                             fontSize: '1rem',
                                                             flexShrink: 0
                                                         }}>
                                                             {user.name ? user.name.charAt(0).toUpperCase() : <User size={18} />}
                                                         </div>
                                                         <div>
                                                             <h3 style={{ fontSize: '1.08rem', fontWeight: '700', color: 'var(--text-primary)', margin: '0 0 0.3rem 0' }}>{user.name}</h3>
                                                             <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.88rem', color: 'var(--text-secondary)', fontWeight: '500', flexWrap: 'wrap' }}>
                                                                 <span>{user.email}</span>
                                                                 <span>•</span>
                                                                 <span style={{
                                                                     textTransform: 'capitalize',
                                                                     color: 'var(--accent-light)',
                                                                     background: 'rgba(249, 115, 22, 0.12)',
                                                                     padding: '0.12rem 0.55rem',
                                                                     borderRadius: '999px',
                                                                     fontSize: '0.78rem',
                                                                     border: '1px solid rgba(251, 146, 60, 0.28)'
                                                                 }}>
                                                                     {user.role}
                                                                 </span>
                                                             </div>
                                                         </div>
                                                     </div>
                                                     <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                                         <button
                                                             onClick={() => requestDelete('user', user.id)}
                                                             style={{
                                                                 background: 'rgba(239, 68, 68, 0.1)',
                                                                 border: '1px solid rgba(248, 113, 113, 0.3)',
                                                                 color: '#f87171',
                                                                 padding: '0.55rem 1rem',
                                                                 borderRadius: '0.7rem',
                                                                 cursor: 'pointer',
                                                                 display: 'flex',
                                                                 alignItems: 'center',
                                                                 gap: '0.45rem',
                                                                 fontWeight: '600',
                                                                 fontSize: '0.88rem',
                                                                 transition: 'all 0.2s'
                                                             }}
                                                             title="Delete Account"
                                                             onMouseOver={(e) => {
                                                                 e.currentTarget.style.background = 'rgba(239, 68, 68, 0.22)';
                                                                 e.currentTarget.style.borderColor = 'rgba(248, 113, 113, 0.55)';
                                                             }}
                                                             onMouseOut={(e) => {
                                                                 e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)';
                                                                 e.currentTarget.style.borderColor = 'rgba(248, 113, 113, 0.3)';
                                                             }}
                                                         >
                                                             <Trash2 size={15} /> Delete
                                                         </button>
                                                     </div>
                                                 </div>

                                                 {isConfirmingDelete && (
                                                     <InlineDeleteConfirm
                                                         message="Do you want to delete this user account?"
                                                         confirmLabel="Yes, Delete"
                                                         cancelLabel="Cancel"
                                                         isDeleting={deletingKey === `user:${user.id}`}
                                                         onCancel={cancelDelete}
                                                         onConfirm={() => confirmDelete('user', user.id)}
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
            </main>
        </div>
    );
};

export default AdminDashboard;
