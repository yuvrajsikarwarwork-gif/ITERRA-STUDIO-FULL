import React from 'react';
import { Save, Lock, Edit, Activity, Mail, UserPlus, ShieldCheck, Trash2 } from 'lucide-react';

const AdminSettings = ({ settingsSubTab, setSettingsSubTab, isGatewayLocked, setIsGatewayLocked, isTemplateLocked, setIsTemplateLocked, settingsData, setSettingsData, handleSaveSettings, insertVar, adminUsers, currentUser, setEditId, setFormData, setShowModal, triggerDelete }) => {
    return (
        <div className="space-y-6">
            <div className="flex gap-2 border-b border-slate-200 pb-4 overflow-x-auto no-scrollbar">
                {['company', 'social', 'legal', 'users', 'engine'].map(sub => (
                    <button type="button" key={sub} onClick={() => setSettingsSubTab(sub)} className={`px-4 py-2 rounded-lg text-sm font-semibold capitalize transition-colors ${settingsSubTab === sub ? 'bg-slate-900 text-white' : 'text-slate-500 hover:bg-slate-200'}`}>
                        {sub === 'engine' ? 'Automation' : sub}
                    </button>
                ))}
            </div>
            
            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
                {settingsSubTab === 'engine' ? (
                    <div className="max-w-4xl space-y-10">
                        <div className="space-y-4 border-b border-slate-100 pb-8">
                            <div className="flex justify-between items-center">
                                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2"><Activity size={20}/> Email Gateway</h3>
                                <div className="flex gap-2">
                                    <button type="button" onClick={() => setIsGatewayLocked(!isGatewayLocked)} className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors ${isGatewayLocked ? 'bg-slate-100 text-slate-700' : 'bg-sky-100 text-sky-700'}`}>{isGatewayLocked ? <><Lock size={14}/> Unlock</> : <><Edit size={14}/> Editing</>}</button>
                                    {!isGatewayLocked && <button type="button" onClick={handleSaveSettings} className="bg-slate-900 text-white px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 hover:bg-slate-800"><Save size={14} /> Save</button>}
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-slate-500">Sender Email</label>
                                    <input disabled={isGatewayLocked} className={`w-full p-3 rounded-lg border text-sm text-slate-900 outline-none focus:border-sky-500 ${isGatewayLocked ? 'bg-slate-50 border-slate-200' : 'bg-white border-slate-300'}`} value={settingsData.senderEmail || ''} onChange={e => setSettingsData({...settingsData, senderEmail: e.target.value})} placeholder="email@company.com" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-slate-500">App Password</label>
                                    <input type="password" disabled={isGatewayLocked} className={`w-full p-3 rounded-lg border text-sm text-slate-900 outline-none focus:border-sky-500 ${isGatewayLocked ? 'bg-slate-50 border-slate-200' : 'bg-white border-slate-300'}`} value={settingsData.senderPassword || ''} onChange={e => setSettingsData({...settingsData, senderPassword: e.target.value})} placeholder="••••••••" />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="flex justify-between items-center">
                                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2"><Mail size={20}/> Email Templates</h3>
                                <div className="flex gap-2">
                                    <button type="button" onClick={() => setIsTemplateLocked(!isTemplateLocked)} className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors ${isTemplateLocked ? 'bg-slate-100 text-slate-700' : 'bg-sky-100 text-sky-700'}`}>{isTemplateLocked ? <><Lock size={14}/> Unlock</> : <><Edit size={14}/> Editing</>}</button>
                                    {!isTemplateLocked && <button type="button" onClick={handleSaveSettings} className="bg-slate-900 text-white px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 hover:bg-slate-800"><Save size={14} /> Save</button>}
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <h4 className="text-sm font-semibold text-slate-700">New User Account</h4>
                                    <div className={`border rounded-xl overflow-hidden bg-white ${!isTemplateLocked ? 'border-sky-300 ring-1 ring-sky-100' : 'border-slate-200'}`}>
                                        <div className="p-3 border-b border-slate-100 bg-slate-50 flex items-center gap-2 text-xs text-slate-500">Subject: <input disabled={isTemplateLocked} className="w-full font-semibold outline-none bg-transparent text-slate-900" value={settingsData.welcomeTemplateSubject || ''} onChange={e => setSettingsData({...settingsData, welcomeTemplateSubject: e.target.value})} /></div>
                                        <textarea disabled={isTemplateLocked} className="w-full p-4 h-40 text-sm text-slate-700 outline-none resize-none" value={settingsData.welcomeTemplateBody || ''} onChange={e => setSettingsData({...settingsData, welcomeTemplateBody: e.target.value})} />
                                        <div className="p-3 border-t border-slate-100 bg-slate-50 flex gap-2">
                                            {['{USERNAME}', '{PASSWORD}', '{LINK}'].map(v => (
                                                <button key={v} type="button" onClick={() => insertVar('welcomeTemplateBody', v)} disabled={isTemplateLocked} className="px-2 py-1 bg-white border border-slate-200 text-xs font-semibold rounded hover:bg-slate-100 text-slate-600">{v}</button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <h4 className="text-sm font-semibold text-slate-700">Client Form Submission</h4>
                                    <div className={`border rounded-xl overflow-hidden bg-white ${!isTemplateLocked ? 'border-sky-300 ring-1 ring-sky-100' : 'border-slate-200'}`}>
                                        <div className="p-3 border-b border-slate-100 bg-slate-50 flex items-center gap-2 text-xs text-slate-500">Subject: <input disabled={isTemplateLocked} className="w-full font-semibold outline-none bg-transparent text-slate-900" value={settingsData.leadResponseSubject || ''} onChange={e => setSettingsData({...settingsData, leadResponseSubject: e.target.value})} /></div>
                                        <textarea disabled={isTemplateLocked} className="w-full p-4 h-40 text-sm text-slate-700 outline-none resize-none" value={settingsData.leadResponseTemplateBody || ''} onChange={e => setSettingsData({...settingsData, leadResponseTemplateBody: e.target.value})} />
                                        <div className="p-3 border-t border-slate-100 bg-slate-50 flex flex-wrap gap-2">
                                            {['{NAME}', '{VISION}', '{BUDGET}', '{TIMELINE}'].map(v => (
                                                <button key={v} type="button" onClick={() => insertVar('leadResponseTemplateBody', v)} disabled={isTemplateLocked} className="px-2 py-1 bg-white border border-slate-200 text-xs font-semibold rounded hover:bg-slate-100 text-slate-600">{v}</button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : settingsSubTab === 'users' ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div onClick={() => { setEditId(null); setFormData({}); setShowModal(true); }} className="p-6 border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 transition-colors">
                            <UserPlus className="text-slate-400 mb-2" size={24}/>
                            <p className="text-sm font-semibold text-slate-600">Add Admin</p>
                        </div>
                        {adminUsers.map(user => (
                            <div key={user._id} className="p-6 rounded-xl border border-slate-200 bg-white shadow-sm flex flex-col justify-between">
                                <div className="flex justify-between items-start mb-4">
                                    <div className={`p-2 rounded-lg ${currentUser?.id === user._id ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}><ShieldCheck size={20}/></div>
                                    <div className="flex gap-2">
                                        <button type="button" onClick={() => { setEditId(user._id); setFormData(user); setShowModal(true); }} className="text-slate-400 hover:text-sky-600"><Edit size={16}/></button>
                                        <button type="button" onClick={() => triggerDelete(user._id, 'User')} className="text-slate-400 hover:text-red-600"><Trash2 size={16}/></button>
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-base font-bold text-slate-900">{user.username}</h4>
                                    <p className="text-sm text-slate-500">{user.email}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="max-w-2xl space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {settingsSubTab === 'company' && (
                                <div className="md:col-span-2 space-y-1">
                                    <label className="text-sm font-semibold text-slate-700">Company Manifesto / Quote</label>
                                    <textarea className="w-full p-4 rounded-lg border border-slate-300 outline-none focus:border-sky-500 text-sm resize-none h-24" value={settingsData.companyQuote || ''} onChange={e => setSettingsData({...settingsData, companyQuote: e.target.value})} placeholder="Enter company quote..." />
                                </div>
                            )}
                            {Object.keys(settingsData).filter(k => {
                                if (settingsSubTab === 'social') return ['linkedin','twitter','instagram','facebook','github','youtube'].includes(k);
                                if (settingsSubTab === 'legal') return ['privacyPolicy','termsConditions'].includes(k);
                                if (settingsSubTab === 'company') return ['contactEmail', 'contactPhone'].includes(k);
                                return false;
                            }).map(k => (
                                <div key={k} className="space-y-1">
                                    <label className="text-sm font-semibold text-slate-700 capitalize">{k.replace(/([A-Z])/g, ' $1')}</label>
                                    <input className="w-full p-3 rounded-lg border border-slate-300 outline-none focus:border-sky-500 text-sm" value={settingsData[k] || ''} onChange={e => setSettingsData({...settingsData, [k]: e.target.value})} />
                                </div>
                            ))}
                        </div>
                        <button type="button" onClick={handleSaveSettings} className="bg-slate-900 text-white px-6 py-3 rounded-lg text-sm font-semibold hover:bg-slate-800 transition-colors flex items-center gap-2"><Save size={16}/> Save Settings</button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminSettings;