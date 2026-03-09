import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Plus, CheckCircle2, AlertCircle, ShieldAlert, X, KeyRound, ImageIcon, Rocket } from 'lucide-react';

// Import newly created components
import AdminSidebar from '../components/admin/AdminSidebar';
import AdminAuth from '../components/admin/AdminAuth';
import AdminTable from '../components/admin/AdminTable';
import AdminSettings from '../components/admin/AdminSettings';

const AdminPanel = () => {
    // 1. STATE MANAGEMENT
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [view, setView] = useState('login'); 
    const [activeTab, setActiveTab] = useState('Leads');
    const [settingsSubTab, setSettingsSubTab] = useState('company'); 
    const [searchTerm, setSearchTerm] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [currentUser, setCurrentUser] = useState(null); 
    const [notification, setNotification] = useState({ show: false, msg: '', type: 'success' });
    
    const [deleteConfig, setDeleteConfig] = useState({ show: false, id: null, type: null });
    const [isGatewayLocked, setIsGatewayLocked] = useState(true);
    const [isTemplateLocked, setIsTemplateLocked] = useState(true);

    // Data States
    const [leads, setLeads] = useState([]);
    const [projects, setProjects] = useState([]);
    const [quotes, setQuotes] = useState([]);
    const [feedback, setFeedback] = useState([]);
    const [adminUsers, setAdminUsers] = useState([]);
    const [settingsData, setSettingsData] = useState({});

    // Modal States
    const [viewLeadData, setViewLeadData] = useState(null);
    const [resetStep, setResetStep] = useState(1);
    const [loginData, setLoginData] = useState({ username: '', password: '' });
    const [showModal, setShowModal] = useState(false);
    const [showPasswordModal, setShowPasswordModal] = useState(false); 
    const [passwordData, setPasswordData] = useState({ currentPassword: '', newPassword: '' });
    const [formData, setFormData] = useState({});
    const [editId, setEditId] = useState(null);

    // Live Backend URL
    const API_BASE = process.env.REACT_APP_API_BASE || "https://iterra-backend-v1.onrender.com";

    // 2. HELPER FUNCTIONS
    const notify = (msg, type = 'success') => { 
        setNotification({ show: true, msg, type });
        setTimeout(() => setNotification({ show: false, msg: '', type: 'success' }), 4000);
    };

    const closeModal = () => { 
        setShowModal(false); setShowPasswordModal(false); setEditId(null); 
        setFormData({}); setResetStep(1); setViewLeadData(null); 
    };

    const getFilteredData = () => {
        const term = searchTerm.toLowerCase();
        if (activeTab === 'Leads') return leads.filter(l => (l.name || '').toLowerCase().includes(term));
        if (activeTab === 'Projects') return projects.filter(p => (p.title || '').toLowerCase().includes(term));
        if (activeTab === 'Mindset') return quotes.filter(q => (q.text || '').toLowerCase().includes(term));
        if (activeTab === 'Feedback') return feedback.filter(f => (f.clientName || '').toLowerCase().includes(term));
        return [];
    };

    const insertVar = (field, variable) => {
        setSettingsData(prev => ({ ...prev, [field]: (prev[field] || '') + ` ${variable} ` }));
    };

    const downloadCSV = () => {
        const data = getFilteredData();
        let csvContent = "data:text/csv;charset=utf-8,Name,Email,Phone,Budget,Timeline,Vision\n";
        csvContent += data.map(l => `"${l.name}","${l.email}","${l.phone}","${l.budget}","${l.timeline}","${l.vision}"`).join("\n");
        window.open(encodeURI(csvContent));
        notify("Data export complete.");
    };

    // 3. API FUNCTIONS
    const fetchData = async () => {
        try {
            const epMap = { 'Leads': 'leads', 'Projects': 'all-projects', 'Mindset': 'all-quotes', 'Feedback': 'all-feedback', 'Settings': 'settings' };
            const res = await fetch(`${API_BASE}/api/admin/${epMap[activeTab]}`);
            const data = await res.json();
            if (data.success) {
                if (activeTab === 'Settings') { setSettingsData(data.data || {}); fetchUsers(); }
                else if (activeTab === 'Leads') setLeads(data.data);
                else if (activeTab === 'Projects') setProjects(data.data);
                else if (activeTab === 'Mindset') setQuotes(data.data);
                else if (activeTab === 'Feedback') setFeedback(data.data);
            }
        } catch (err) { console.error("Sync Error", err); }
    };

    const fetchUsers = async () => {
        try {
            const res = await fetch(`${API_BASE}/api/admin/users`);
            const data = await res.json();
            if (data.success) setAdminUsers(data.data);
        } catch (err) { console.error("User Sync Error", err); }
    };

    useEffect(() => { if (isLoggedIn) fetchData(); }, [activeTab, isLoggedIn]);

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch(`${API_BASE}/api/admin/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(loginData) });
            const d = await res.json();
            if(d.success) { 
                setIsLoggedIn(true); setCurrentUser({ id: d.adminId, username: d.user });
                notify("Login successful."); 
            } else { notify(d.message || "Invalid credentials.", 'error'); }
        } catch (err) { notify("Network Error.", 'error'); }
    };

    const sendResetOTP = async (e) => {
        if(e) e.preventDefault();
        if (!formData.email) return notify("Email required.", 'error');
        setIsLoading(true);
        try {
            const res = await fetch(`${API_BASE}/api/admin/user/send-otp`, {
                method: 'POST', headers: { 'Content-Type': 'application/json' }, 
                body: JSON.stringify({ contact: formData.email.trim().toLowerCase() })
            });
            const d = await res.json();
            if (d.success) { setResetStep(2); notify("OTP sent."); }
            else { notify(d.message || "Dispatch failed.", 'error'); }
        } catch (err) { notify("Connection error.", 'error'); } finally { setIsLoading(false); }
    };

    const verifyOTPStep = (e) => {
        e.preventDefault();
        if (!formData.otp || formData.otp.length < 6) return notify("Enter valid 6-digit code.", 'error');
        setResetStep(3);
    };

    const handleResetSubmit = async (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) return notify("Passwords do not match.", 'error');
        setIsLoading(true);
        try {
            const res = await fetch(`${API_BASE}/api/admin/user/reset`, {
                method: 'POST', headers: { 'Content-Type': 'application/json' }, 
                body: JSON.stringify({ email: formData.email, otp: formData.otp, password: formData.password })
            });
            const d = await res.json();
            if(d.success) { setResetStep(4); } 
            else { notify(d.message || "Reset failed.", 'error'); setResetStep(2); }
        } catch(err) { notify("Timeout.", 'error'); } finally { setIsLoading(false); }
    };

    const handleChangePassword = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const res = await fetch(`${API_BASE}/api/admin/user/change-password`, {
                method: 'PUT', headers: { 'Content-Type': 'application/json' }, 
                body: JSON.stringify({ adminId: currentUser.id, currentPassword: passwordData.currentPassword, newPassword: passwordData.newPassword })
            });
            const d = await res.json();
            if (d.success) { notify("Password updated."); setShowPasswordModal(false); setPasswordData({ currentPassword: '', newPassword: '' }); }
            else notify(d.message || "Update failed.", 'error');
        } catch(err) { notify("System Error.", 'error'); } finally { setIsLoading(false); }
    };

    const handleSaveSettings = async (e) => {
        if(e) e.preventDefault();
        setIsLoading(true);
        try {
            const res = await fetch(`${API_BASE}/api/admin/settings`, {
                method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(settingsData)
            });
            const d = await res.json();
            if (d.success) { notify("Settings saved."); setIsGatewayLocked(true); setIsTemplateLocked(true); } 
            else notify("Save failed.", 'error');
        } catch (err) { notify("Database Error.", 'error'); } finally { setIsLoading(false); }
    };

    const handleModalSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        if (activeTab === 'Settings' && settingsSubTab === 'users') {
            const method = editId ? 'PUT' : 'POST';
            const url = editId ? `${API_BASE}/api/admin/user/${editId}` : `${API_BASE}/api/admin/user/create`;
            const autoPassword = !editId ? Math.random().toString(36).slice(-8) : undefined;
            const payload = !editId ? { ...formData, password: autoPassword, panelLink: window.location.origin + "/admin" } : formData;
            
            try {
                const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
                const d = await res.json();
                if (d.success) { notify(editId ? "User updated." : "Admin added."); closeModal(); fetchUsers(); }
                else { notify(d.message || "Action failed.", 'error'); }
            } catch (err) { notify("Link error.", 'error'); }
        } else {
            const epMap = { 'Projects': 'project', 'Mindset': 'quote', 'Feedback': 'feedback' };
            const method = editId ? 'PUT' : 'POST';
            const url = editId ? `${API_BASE}/api/admin/${epMap[activeTab]}/${editId}` : `${API_BASE}/api/admin/${epMap[activeTab]}`;
            try {
                const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(formData) });
                const d = await res.json();
                if (d.success) { notify(`${activeTab} saved.`); closeModal(); fetchData(); }
                else notify("Save failed.", 'error');
            } catch (err) { notify("Database Error.", 'error'); }
        }
        setIsLoading(false);
    };

    const triggerDelete = (id, type) => setDeleteConfig({ show: true, id, type });

    const confirmDeletion = async () => {
        const { id, type } = deleteConfig;
        const epMap = { 'Leads': 'lead', 'Projects': 'project', 'Mindset': 'quote', 'Feedback': 'feedback', 'User': 'user' };
        setIsLoading(true);
        try {
            const res = await fetch(`${API_BASE}/api/admin/${epMap[type]}/${id}`, { method: 'DELETE' });
            const d = await res.json();
            if (d.success) { notify("Record deleted."); type === 'User' ? fetchUsers() : fetchData(); }
            else notify("Deletion failed.", 'error');
        } catch (err) { notify("Server error.", 'error'); }
        finally { setIsLoading(false); setDeleteConfig({ show: false, id: null, type: null }); }
    };

    // 4. MAIN RENDER
    return (
        <div className="flex min-h-screen bg-slate-50 text-slate-900 font-sans relative overflow-x-hidden">
            
            {/* Global Notification Toast */}
            <AnimatePresence>
                {notification.show && (
                    <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className={`fixed bottom-8 right-8 z-[200] flex items-center gap-3 px-5 py-3 rounded-xl shadow-lg border-l-4 ${notification.type === 'success' ? 'bg-white border-green-500' : 'bg-white border-red-500'}`}>
                        {notification.type === 'success' ? <CheckCircle2 className="text-green-500" size={18}/> : <AlertCircle className="text-red-500" size={18}/>}
                        <p className="text-xs font-semibold">{notification.msg}</p>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Delete Confirmation Modal */}
            <AnimatePresence>
                {deleteConfig.show && (
                    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
                        <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="bg-white p-8 rounded-2xl shadow-xl max-w-sm w-full text-center">
                            <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <ShieldAlert size={24} />
                            </div>
                            <h3 className="text-lg font-bold mb-2 text-slate-900">Confirm Deletion</h3>
                            <p className="text-sm text-slate-500 mb-6">This operation will permanently erase this record. This action cannot be undone.</p>
                            <div className="flex gap-3">
                                <button onClick={() => setDeleteConfig({ show: false, id: null, type: null })} className="flex-1 py-2.5 rounded-lg bg-slate-100 text-slate-600 font-semibold hover:bg-slate-200 transition-colors">Cancel</button>
                                <button onClick={confirmDeletion} disabled={isLoading} className="flex-1 py-2.5 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700 transition-colors">
                                    {isLoading ? "Deleting..." : "Delete"}
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Sidebar UI */}
            {isLoggedIn && (
                <AdminSidebar 
                    activeTab={activeTab} setActiveTab={setActiveTab} setSearchTerm={setSearchTerm} 
                    currentUser={currentUser} setShowPasswordModal={setShowPasswordModal} setIsLoggedIn={setIsLoggedIn} 
                />
            )}

            <main className={`flex-1 ${isLoggedIn ? 'ml-64' : ''} p-8 lg:p-12 relative bg-slate-50`}>
                {!isLoggedIn ? (
                    <AdminAuth 
                        view={view} setView={setView} loginData={loginData} setLoginData={setLoginData} 
                        handleLogin={handleLogin} resetStep={resetStep} setResetStep={setResetStep} 
                        formData={formData} setFormData={setFormData} sendResetOTP={sendResetOTP} 
                        verifyOTPStep={verifyOTPStep} handleResetSubmit={handleResetSubmit} isLoading={isLoading} 
                    />
                ) : (
                    <>
                        <header className="mb-8 flex justify-between items-center">
                            <h1 className="text-3xl font-bold text-slate-900 capitalize">{activeTab}</h1>
                            <div className="flex gap-3">
                                {activeTab === 'Leads' && <button type="button" onClick={downloadCSV} className="bg-white text-slate-700 px-4 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 shadow-sm border border-slate-200 hover:bg-slate-50 transition-colors"><Download size={16}/> Export</button>}
                                {activeTab !== 'Settings' && <button type="button" onClick={() => { setEditId(null); setFormData({}); setShowModal(true); }} className="bg-slate-900 text-white px-4 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 shadow-sm hover:bg-slate-800 transition-colors"><Plus size={16}/> Add New</button>}
                            </div>
                        </header>

                        {activeTab === 'Settings' ? (
                            <AdminSettings 
                                settingsSubTab={settingsSubTab} setSettingsSubTab={setSettingsSubTab} 
                                isGatewayLocked={isGatewayLocked} setIsGatewayLocked={setIsGatewayLocked} 
                                isTemplateLocked={isTemplateLocked} setIsTemplateLocked={setIsTemplateLocked} 
                                settingsData={settingsData} setSettingsData={setSettingsData} 
                                handleSaveSettings={handleSaveSettings} insertVar={insertVar} 
                                adminUsers={adminUsers} currentUser={currentUser} 
                                setEditId={setEditId} setFormData={setFormData} setShowModal={setShowModal} triggerDelete={triggerDelete}
                            />
                        ) : (
                            <AdminTable 
                                activeTab={activeTab} getFilteredData={getFilteredData} 
                                setViewLeadData={setViewLeadData} setEditId={setEditId} 
                                setFormData={setFormData} setShowModal={setShowModal} triggerDelete={triggerDelete}
                            />
                        )}

                        {/* Modals for Authenticated View */}
                        <AnimatePresence>
                            {/* View Lead Modal */}
                            {viewLeadData && (
                                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
                                    <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="bg-white w-full max-w-2xl rounded-2xl p-8 shadow-xl relative text-slate-900">
                                        <X onClick={closeModal} className="absolute right-6 top-6 cursor-pointer text-slate-400 hover:text-slate-900"/>
                                        <h3 className="text-2xl font-bold mb-6 border-b border-slate-100 pb-4">Client Details</h3>
                                        <div className="space-y-6">
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100"><p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Name</p><p className="font-bold text-base text-slate-900">{viewLeadData.name}</p></div>
                                                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100"><p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Contact</p><p className="font-medium text-sm text-slate-700">{viewLeadData.email || viewLeadData.phone}</p></div>
                                                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100"><p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Budget</p><p className="font-bold text-base text-sky-600">{viewLeadData.budget}</p></div>
                                                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100"><p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Timeline</p><p className="font-bold text-base text-sky-600">{viewLeadData.timeline}</p></div>
                                            </div>
                                            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
                                                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Project Vision</p>
                                                <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">{viewLeadData.vision}</p>
                                            </div>
                                        </div>
                                    </motion.div>
                                </div>
                            )}

                            {/* Add / Edit Form Modal */}
                            {showModal && (
                                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
                                    <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="bg-white w-full max-w-lg rounded-2xl p-8 shadow-xl relative text-slate-900">
                                        <X onClick={closeModal} className="absolute right-6 top-6 cursor-pointer text-slate-400 hover:text-slate-900"/>
                                        <h3 className="text-2xl font-bold mb-6 border-b border-slate-100 pb-4 capitalize">{editId ? 'Edit' : 'New'} {activeTab.slice(0,-1)}</h3>
                                        <form onSubmit={handleModalSubmit} className="space-y-4">
                                            {activeTab === 'Projects' ? (
                                                <>
                                                    <div className="space-y-1"><label className="text-sm font-semibold text-slate-700">Project Title</label><input className="w-full p-3 border border-slate-300 rounded-lg text-sm outline-none focus:border-sky-500" value={formData.title || ''} onChange={e => setFormData({...formData, title: e.target.value})} required /></div>
                                                    <div className="space-y-1"><label className="text-sm font-semibold text-slate-700">Link (Optional)</label><input className="w-full p-3 border border-slate-300 rounded-lg text-sm outline-none focus:border-sky-500" value={formData.link || ''} onChange={e => setFormData({...formData, link: e.target.value})} /></div>
                                                    <div className="space-y-1"><label className="text-sm font-semibold text-slate-700">Image URL</label><input className="w-full p-3 border border-slate-300 rounded-lg text-sm outline-none focus:border-sky-500" value={formData.image || ''} onChange={e => setFormData({...formData, image: e.target.value})} required /></div>
                                                </>
                                            ) : activeTab === 'Feedback' ? (
                                                <>
                                                    <div className="space-y-1"><label className="text-sm font-semibold text-slate-700">Partner Name</label><input className="w-full p-3 border border-slate-300 rounded-lg text-sm outline-none focus:border-sky-500" value={formData.clientName || ''} onChange={e => setFormData({...formData, clientName: e.target.value})} required /></div>
                                                    <div className="grid grid-cols-2 gap-4">
                                                        <div className="space-y-1"><label className="text-sm font-semibold text-slate-700">Profile Link</label><input className="w-full p-3 border border-slate-300 rounded-lg text-sm outline-none focus:border-sky-500" value={formData.clientLink || ''} onChange={e => setFormData({...formData, clientLink: e.target.value})} /></div>
                                                        <div className="space-y-1"><label className="text-sm font-semibold text-slate-700">Project Reference</label><input className="w-full p-3 border border-slate-300 rounded-lg text-sm outline-none focus:border-sky-500" value={formData.associatedProject || ''} onChange={e => setFormData({...formData, associatedProject: e.target.value})} /></div>
                                                    </div>
                                                    <div className="space-y-1"><label className="text-sm font-semibold text-slate-700">Feedback</label><textarea className="w-full p-3 border border-slate-300 rounded-lg h-32 text-sm outline-none focus:border-sky-500 resize-none" value={formData.feedback || ''} onChange={e => setFormData({...formData, feedback: e.target.value})} required /></div>
                                                </>
                                            ) : activeTab === 'Mindset' ? (
                                                <>
                                                    <div className="space-y-1"><label className="text-sm font-semibold text-slate-700">Author</label><input className="w-full p-3 border border-slate-300 rounded-lg text-sm outline-none focus:border-sky-500" value={formData.author || ''} onChange={e => setFormData({...formData, author: e.target.value})} required /></div>
                                                    <div className="space-y-1"><label className="text-sm font-semibold text-slate-700">Quote</label><textarea className="w-full p-3 border border-slate-300 rounded-lg h-32 text-sm outline-none focus:border-sky-500 resize-none" value={formData.text || ''} onChange={e => setFormData({...formData, text: e.target.value})} required /></div>
                                                </>
                                            ) : (
                                                <>
                                                    <div className="space-y-1"><label className="text-sm font-semibold text-slate-700">Username</label><input className="w-full p-3 border border-slate-300 rounded-lg text-sm outline-none focus:border-sky-500" value={formData.username || ''} onChange={e => setFormData({...formData, username: e.target.value})} required /></div>
                                                    <div className="space-y-1"><label className="text-sm font-semibold text-slate-700">Email</label><input className="w-full p-3 border border-slate-300 rounded-lg text-sm outline-none focus:border-sky-500" type="email" value={formData.email || ''} onChange={e => setFormData({...formData, email: e.target.value})} required /></div>
                                                    <div className="space-y-1"><label className="text-sm font-semibold text-slate-700">Phone</label><input className="w-full p-3 border border-slate-300 rounded-lg text-sm outline-none focus:border-sky-500" value={formData.phone || ''} onChange={e => setFormData({...formData, phone: e.target.value})} /></div>
                                                </>
                                            )}
                                            <button disabled={isLoading} className="w-full bg-slate-900 text-white py-3 rounded-lg text-sm font-semibold mt-4 hover:bg-slate-800 transition-colors">{isLoading ? 'Saving...' : 'Save Record'}</button>
                                        </form>
                                    </motion.div>
                                </div>
                            )}

                            {/* Internal Password Change Modal */}
                            {showPasswordModal && (
                                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
                                    <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="bg-white w-full max-w-sm rounded-2xl p-8 shadow-xl relative text-slate-900 text-center">
                                        <X onClick={closeModal} className="absolute right-6 top-6 cursor-pointer text-slate-400 hover:text-slate-900"/>
                                        <KeyRound size={32} className="text-slate-400 mx-auto mb-4"/>
                                        <h3 className="text-xl font-bold mb-6">Change Password</h3>
                                        <form onSubmit={handleChangePassword} className="space-y-4">
                                            <input className="w-full p-3 border border-slate-300 rounded-lg text-sm outline-none focus:border-sky-500" type="password" placeholder="Current Password" value={passwordData.currentPassword} onChange={e => setPasswordData({...passwordData, currentPassword: e.target.value})} required />
                                            <input className="w-full p-3 border border-slate-300 rounded-lg text-sm outline-none focus:border-sky-500" type="password" placeholder="New Password" value={passwordData.newPassword} onChange={e => setPasswordData({...passwordData, newPassword: e.target.value})} required />
                                            <button disabled={isLoading} className="w-full bg-slate-900 text-white py-3 rounded-lg text-sm font-semibold mt-2 hover:bg-slate-800 transition-colors">{isLoading ? 'Updating...' : 'Update Password'}</button>
                                        </form>
                                    </motion.div>
                                </div>
                            )}
                        </AnimatePresence>
                    </>
                )}
            </main>
        </div>
    );
};

export default AdminPanel;