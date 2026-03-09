import React from 'react';
import { MessageSquare, Briefcase, Quote, Star, LayoutDashboard, KeyRound, LogOut } from 'lucide-react';

const AdminSidebar = ({ activeTab, setActiveTab, setSearchTerm, currentUser, setShowPasswordModal, setIsLoggedIn }) => {
    return (
        <aside className="w-64 bg-slate-900 p-6 flex flex-col justify-between fixed h-full z-20">
            <div>
                <h2 className="text-2xl font-bold text-white mb-10 text-center cursor-pointer" onClick={() => setActiveTab('Leads')}>ITERRA.</h2>
                <nav className="space-y-2">
                    {[{ name: 'Leads', icon: MessageSquare }, { name: 'Projects', icon: Briefcase }, { name: 'Mindset', icon: Quote }, { name: 'Feedback', icon: Star }, { name: 'Settings', icon: LayoutDashboard }].map((item) => (
                        <button type="button" key={item.name} onClick={() => { setActiveTab(item.name); setSearchTerm(""); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === item.name ? 'bg-sky-500 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}>
                            <item.icon size={16}/> {item.name}
                        </button>
                    ))}
                </nav>
            </div>
            <div className="space-y-3">
                <div className="px-4 py-3 bg-slate-800 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 rounded-full bg-green-400"/>
                        <p className="text-xs font-medium text-slate-200 truncate">{currentUser?.username}</p>
                    </div>
                    <button type="button" onClick={() => setShowPasswordModal(true)} className="text-xs text-sky-400 hover:text-white flex items-center gap-1 transition-colors"><KeyRound size={12}/> Change Password</button>
                </div>
                <button type="button" onClick={() => setIsLoggedIn(false)} className="w-full flex items-center gap-2 text-slate-400 hover:text-red-400 text-sm font-medium px-4 transition-colors"><LogOut size={16}/> Logout</button>
            </div>
        </aside>
    );
};

export default AdminSidebar;