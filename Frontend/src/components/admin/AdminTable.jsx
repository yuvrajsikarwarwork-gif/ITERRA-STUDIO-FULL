import React from 'react';
import { Eye, Edit, Trash2, Globe, ExternalLink } from 'lucide-react';

const AdminTable = ({ activeTab, getFilteredData, setViewLeadData, setEditId, setFormData, setShowModal, triggerDelete }) => {
    return (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-slate-50 border-b border-slate-200">
                        <tr>
                            {activeTab === 'Leads' ? <><th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Client Name</th><th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Contact Info</th><th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Budget / Time</th></> :
                             activeTab === 'Projects' ? <><th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Asset</th><th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Project Title</th><th className="px-6 py-4 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">Link</th></> :
                             activeTab === 'Mindset' ? <><th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Quote / Vision</th><th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Author</th></> :
                             <><th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Partner</th><th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Reference</th><th className="px-6 py-4 w-1/3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Feedback</th></>}
                            <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {getFilteredData().map(item => (
                            <tr key={item._id} className="hover:bg-slate-50/50 transition-colors">
                                {activeTab === 'Leads' ? (
                                    <>
                                        <td className="px-6 py-4 whitespace-nowrap font-semibold text-slate-900">{item.name}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{item.email || item.phone}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{item.budget} <span className="text-slate-400 mx-1">•</span> {item.timeline}</td>
                                    </>
                                ) : activeTab === 'Projects' ? (
                                    <>
                                        <td className="px-6 py-4 whitespace-nowrap"><img src={item.image} className="w-10 h-10 rounded-lg object-cover border border-slate-200" alt="asset" /></td>
                                        <td className="px-6 py-4 whitespace-nowrap font-semibold text-slate-900">{item.title}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-center">{item.link ? <a href={item.link} className="text-sky-600 hover:text-sky-800" target="_blank" rel="noreferrer"><Globe size={18} className="mx-auto"/></a> : <span className="text-slate-300">-</span>}</td>
                                    </>
                                ) : activeTab === 'Mindset' ? (
                                    <>
                                        <td className="px-6 py-4 text-sm text-slate-600 italic">"{item.text}"</td>
                                        <td className="px-6 py-4 whitespace-nowrap font-semibold text-slate-900">{item.author}</td>
                                    </>
                                ) : (
                                    <>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-2">
                                                <span className="font-semibold text-slate-900">{item.clientName}</span>
                                                {item.clientLink && <a href={item.clientLink} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-sky-600"><ExternalLink size={14}/></a>}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                            <span className="bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md text-xs font-semibold">{item.associatedProject || 'CORE'}</span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-slate-600 max-w-xs truncate">{item.feedback}</td>
                                    </>
                                )}
                                <td className="px-6 py-4 whitespace-nowrap text-right">
                                    <div className="flex justify-end gap-3">
                                        {activeTab === 'Leads' ? <button type="button" onClick={() => setViewLeadData(item)} className="text-slate-400 hover:text-sky-600"><Eye size={18}/></button> : <button type="button" onClick={() => { setEditId(item._id); setFormData(item); setShowModal(true); }} className="text-slate-400 hover:text-sky-600"><Edit size={18}/></button>}
                                        <button type="button" onClick={() => triggerDelete(item._id, activeTab)} className="text-slate-400 hover:text-red-600"><Trash2 size={18}/></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {getFilteredData().length === 0 && (
                            <tr><td colSpan="5" className="px-6 py-8 text-center text-slate-500 text-sm">No records found.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminTable;