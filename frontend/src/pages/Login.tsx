import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { useAuth } from '../auth/AuthContext';

const Login: React.FC = () => {
  const { loginWithGoogle, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="min-h-screen bg-[#F5F5F7] flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md apple-card p-10 bg-white shadow-2xl text-center"
      >
        <div className="flex flex-col items-center mb-10">
          <div className="bg-[#1d1d1f] p-3 rounded-2xl shadow-lg mb-4">
            <Sparkles className="text-white" size={32} />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome to Lumina</h1>
          <p className="text-[#86868b] mt-2">Sign in to enhance your images</p>
        </div>

        <button
          onClick={loginWithGoogle}
          className="w-full bg-white border border-gray-300 text-gray-800 py-4 rounded-xl font-bold hover:bg-gray-50 transition-all shadow-sm flex items-center justify-center gap-3 group"
        >
          <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-6 h-6" alt="Google Logo" />
          Continue with Google
        </button>

        <p className="mt-8 text-sm text-[#86868b]">
          By continuing, you agree to our Terms of Service and Privacy Policy.
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
