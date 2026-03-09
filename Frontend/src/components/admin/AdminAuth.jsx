import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const AdminAuth = ({ view, setView, loginData, setLoginData, handleLogin, resetStep, setResetStep, formData, setFormData, sendResetOTP, verifyOTPStep, handleResetSubmit, isLoading }) => {
    return (
        <div className="min-h-[80vh] flex items-center justify-center">
            <AnimatePresence mode="wait">
                {view === 'login' ? (
                    <motion.form key="login" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} onSubmit={handleLogin} className="bg-white p-8 rounded-2xl shadow-sm w-full max-w-[400px] border border-slate-200 text-slate-900">
                        <h2 className="text-2xl font-bold mb-6 text-center">Admin Login</h2>
                        <div className="space-y-4">
                            <input className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-sky-500 outline-none" placeholder="Username" onChange={e => setLoginData({...loginData, username: e.target.value})} required />
                            <input className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-sky-500 outline-none" type="password" placeholder="Password" onChange={e => setLoginData({...loginData, password: e.target.value})} required />
                            <button className="w-full bg-slate-900 text-white py-3 rounded-lg text-sm font-semibold hover:bg-slate-800 transition-colors">Login</button>
                            <p onClick={() => { setView('reset'); setResetStep(1); setFormData({}); }} className="text-center text-xs text-slate-500 cursor-pointer hover:text-sky-600 transition-colors">Forgot Password?</p>
                        </div>
                    </motion.form>
                ) : (
                    <motion.div key="reset" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="bg-white p-8 rounded-2xl shadow-sm w-full max-w-[400px] border border-slate-200 text-slate-900 text-center">
                        <h2 className="text-2xl font-bold mb-6 text-center">Reset Password</h2>
                        {resetStep === 1 && (
                            <form onSubmit={sendResetOTP} className="space-y-4">
                                <input className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-sky-500 outline-none" type="email" placeholder="Account Email" value={formData.email || ''} onChange={e => setFormData(prev => ({...prev, email: e.target.value}))} required />
                                <button type="submit" disabled={isLoading} className="w-full bg-slate-900 text-white py-3 rounded-lg text-sm font-semibold hover:bg-slate-800 transition-colors"> {isLoading ? 'Sending...' : 'Send OTP'} </button>
                            </form>
                        )}
                        {resetStep === 2 && (
                            <form onSubmit={verifyOTPStep} className="space-y-4">
                                <p className="text-sm text-slate-600 mb-2">OTP sent to {formData.email}</p>
                                <input className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-center text-lg font-bold tracking-[0.5em] focus:ring-2 focus:ring-sky-500 outline-none" placeholder="000000" maxLength={6} value={formData.otp || ''} onChange={e => setFormData({...formData, otp: e.target.value})} required />
                                <button type="submit" className="w-full bg-sky-600 text-white py-3 rounded-lg text-sm font-semibold hover:bg-sky-700 transition-colors">Verify OTP</button>
                                <button type="button" onClick={sendResetOTP} disabled={isLoading} className="text-xs text-slate-500 hover:text-slate-800 transition-colors mt-2">Resend OTP</button>
                            </form>
                        )}
                        {resetStep === 3 && (
                            <form onSubmit={handleResetSubmit} className="space-y-4">
                                <input className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-sky-500 outline-none" type="password" placeholder="New Password" value={formData.password || ''} onChange={e => setFormData({...formData, password: e.target.value})} required />
                                <input className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-sky-500 outline-none" type="password" placeholder="Confirm Password" value={formData.confirmPassword || ''} onChange={e => setFormData({...formData, confirmPassword: e.target.value})} required />
                                <button type="submit" disabled={isLoading} className="w-full bg-sky-600 text-white py-3 rounded-lg text-sm font-semibold hover:bg-sky-700 transition-colors">{isLoading ? 'Saving...' : 'Save Password'}</button>
                            </form>
                        )}
                        {resetStep === 4 && (
                            <div className="space-y-4 py-4 text-center">
                                <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-2" />
                                <p className="text-sm font-bold text-slate-800">Password Reset Successful</p>
                                <button type="button" onClick={() => { setView('login'); setResetStep(1); setFormData({}); }} className="w-full bg-slate-900 text-white py-3 rounded-lg text-sm font-semibold hover:bg-slate-800 transition-colors">Go to Login</button>
                            </div>
                        )}
                        {resetStep !== 4 && (
                            <button type="button" onClick={() => { setView('login'); setResetStep(1); setFormData({}); }} className="mt-4 text-xs text-slate-500 hover:text-slate-800 transition-colors">Back to Login</button>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AdminAuth;