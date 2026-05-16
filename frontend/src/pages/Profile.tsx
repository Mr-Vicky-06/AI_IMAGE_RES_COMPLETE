import React from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Shield, Zap, TrendingUp, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

const Profile: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F5F5F7] p-10">
      <nav className="max-w-5xl mx-auto flex justify-between items-center mb-20">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-[#86868b] hover:text-[#1d1d1f] transition-colors font-medium"
        >
          <ArrowLeft size={20} />
          Back to Dashboard
        </button>
        <button 
          onClick={logout}
          className="text-red-500 font-semibold hover:text-red-600 transition-colors"
        >
          Logout
        </button>
      </nav>

      <main className="max-w-5xl mx-auto">
        <header className="flex items-center gap-8 mb-16">
          <div className="w-24 h-24 bg-[#1d1d1f] rounded-3xl flex items-center justify-center text-white text-4xl font-bold shadow-2xl">
            {(user?.user_metadata?.full_name || user?.email || 'U')[0].toUpperCase()}
          </div>
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-[#1d1d1f] mb-2">{user?.user_metadata?.full_name || user?.email?.split('@')[0]}</h1>
            <p className="text-[#86868b] flex items-center gap-2">
              <Mail size={16} />
              {user?.email || 'pro.user@lumina.ai'}
            </p>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <motion.div whileHover={{ y: -5 }} className="apple-card p-8 bg-white">
            <TrendingUp className="text-[#007AFF] mb-4" size={32} />
            <h3 className="text-sm font-bold text-[#86868b] uppercase tracking-widest mb-1">Total Enhanced</h3>
            <p className="text-3xl font-bold text-[#1d1d1f]">128</p>
          </motion.div>
          <motion.div whileHover={{ y: -5 }} className="apple-card p-8 bg-white">
            <Zap className="text-[#FF9500] mb-4" size={32} />
            <h3 className="text-sm font-bold text-[#86868b] uppercase tracking-widest mb-1">Current Plan</h3>
            <p className="text-3xl font-bold text-[#1d1d1f]">Pro AI</p>
          </motion.div>
          <motion.div whileHover={{ y: -5 }} className="apple-card p-8 bg-white">
            <Shield className="text-[#34C759] mb-4" size={32} />
            <h3 className="text-sm font-bold text-[#86868b] uppercase tracking-widest mb-1">Status</h3>
            <p className="text-3xl font-bold text-[#1d1d1f]">Verified</p>
          </motion.div>
        </div>

        <section className="apple-card bg-white p-10">
          <h2 className="text-2xl font-bold mb-8">Account Settings</h2>
          <div className="space-y-6">
            <div className="flex justify-between items-center p-4 bg-[#F5F5F7] rounded-2xl">
              <div className="flex items-center gap-4">
                <div className="bg-white p-2 rounded-xl">
                  <User size={20} className="text-[#1d1d1f]" />
                </div>
                <div>
                  <p className="font-semibold">Display Name</p>
                  <p className="text-sm text-[#86868b]">{user?.user_metadata?.full_name || user?.email?.split('@')[0]}</p>
                </div>
              </div>
              <button className="text-[#007AFF] font-medium hover:underline">Edit</button>
            </div>

            <div className="flex justify-between items-center p-4 bg-[#F5F5F7] rounded-2xl">
              <div className="flex items-center gap-4">
                <div className="bg-white p-2 rounded-xl">
                  <Lock size={20} className="text-[#1d1d1f]" />
                </div>
                <div>
                  <p className="font-semibold">Password</p>
                  <p className="text-sm text-[#86868b]">Last changed 2 months ago</p>
                </div>
              </div>
              <button className="text-[#007AFF] font-medium hover:underline">Update</button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

import { Lock } from 'lucide-react';
export default Profile;
