import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Download, RefreshCw, ArrowLeft, LogOut, History, Zap, X, ShieldAlert } from 'lucide-react';
import UploadCard from '../components/UploadCard';
import CompareView from '../components/CompareView';
import StatusLoader from '../components/StatusLoader';
import HeroSection from '../components/HeroSection';
import ModeSelector from '../components/ModeSelector';
import type { AIMode } from '../components/ModeSelector';
import BackgroundShapes from '../components/BackgroundShapes';
import HistoryGallery from '../components/HistoryGallery';
import AuthModal from '../components/AuthModal';
import { cn } from '../utils/cn';
import { useAuth } from '../auth/AuthContext';

const Home: React.FC = () => {
  const { token, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'enhance' | 'history'>('enhance');
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [enhancedUrl, setEnhancedUrl] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [mode, setMode] = useState<AIMode>('Standard');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [historyItems, setHistoryItems] = useState<any[]>([]);
  const [usage, setUsage] = useState<{used: number, limit: number, remaining: number} | null>(null);
  
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [waitingForAuth, setWaitingForAuth] = useState(false);

  useEffect(() => {
    if (token) {
      fetchUsage();
      if (waitingForAuth && originalFile) {
        setIsAuthModalOpen(false);
        setWaitingForAuth(false);
        processEnhancement();
      }
    }
  }, [token, waitingForAuth, originalFile]);

  useEffect(() => {
    if (activeTab === 'history' && token) {
      fetchHistory();
    }
  }, [activeTab, token]);

  const fetchUsage = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:8000/usage', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      setUsage(response.data);
    } catch (err) {
      console.error("Failed to fetch usage:", err);
    }
  };

  const fetchHistory = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:8000/history', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      setHistoryItems(response.data);
    } catch (err) {
      console.error("Failed to fetch history:", err);
    }
  };

  const handleUpload = (file: File) => {
    setOriginalFile(file);
    setOriginalUrl(URL.createObjectURL(file));
    setEnhancedUrl(null);
    setStatus('idle');
  };

  const pollTaskStatus = async (taskId: string) => {
    try {
      const interval = setInterval(async () => {
        try {
          const response = await axios.get(`http://127.0.0.1:8000/status/${taskId}`, {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          const result = response.data;

          if (result.status === 'success') {
            clearInterval(interval);
            setEnhancedUrl(result.url); // CDN URL from Cloudinary
            setStatus('success');
            fetchUsage(); // Update usage count
            fetchHistory(); // Refresh history
          } else if (result.status === 'error') {
            clearInterval(interval);
            setStatus('error');
            setErrorMessage(result.message || "Failed to process image.");
          }
        } catch (pollErr) {
           console.error("Polling error", pollErr);
        }
      }, 2000);
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  const processEnhancement = async () => {
    if (!originalFile) return;
    
    if (!token) {
      setWaitingForAuth(true);
      setIsAuthModalOpen(true);
      return;
    }
    
    setStatus('loading');
    setErrorMessage(null);

    const formData = new FormData();
    formData.append('file', originalFile);
    formData.append('mode', mode.toLowerCase());

    try {
      const response = await axios.post('http://127.0.0.1:8000/enhance', formData, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      const { task_id } = response.data;
      pollTaskStatus(task_id);

    } catch (err: any) {
      console.error(err);
      setStatus('error');
      if (err.response?.status === 401) {
        setErrorMessage("Your session has expired. Please log in again.");
        setTimeout(logout, 3000);
      } else if (err.response?.status === 429) {
        setErrorMessage("Free tier limit exceeded. You have used all your enhancements for today.");
      } else {
        setErrorMessage("The AI server is unreachable or an error occurred.");
      }
    }
  };

  const handleDownload = async (url: string) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = `lumina-enhanced-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error("Download failed:", error);
      // Fallback: open in new tab if fetch fails (e.g. CORS)
      window.open(url, '_blank');
    }
  };

  const reset = () => {
    setOriginalFile(null);
    setOriginalUrl(null);
    setEnhancedUrl(null);
    setStatus('idle');
  };

  return (
    <div className="relative min-h-screen bg-[#050816] text-white selection:bg-purple-500/30 font-sans">
      <BackgroundShapes />
      <AuthModal isOpen={isAuthModalOpen} onClose={() => { setIsAuthModalOpen(false); setWaitingForAuth(false); }} />
      
      <AnimatePresence>
        {status === 'loading' && <StatusLoader />}
      </AnimatePresence>

      {/* Dark Navbar */}
      <nav className="fixed top-0 w-full dark-glass z-40 px-10 py-5 flex justify-between items-center border-b border-white/5">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2.5"
        >
          <div className="bg-gradient-to-br from-purple-600 to-indigo-600 p-1.5 rounded-lg shadow-[0_0_15px_rgba(168,85,247,0.4)]">
            <Sparkles className="text-white" size={20} />
          </div>
          <span className="font-bold text-2xl tracking-tighter text-white">Lumina</span>
        </motion.div>
        
        <div className="flex bg-white/5 p-1 rounded-full border border-white/10">
          <button 
            onClick={() => setActiveTab('enhance')}
            className={cn(
              "px-6 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2",
              activeTab === 'enhance' ? "bg-white/10 text-white shadow-sm border border-white/5" : "text-gray-400 hover:text-white"
            )}
          >
            <Zap size={16} />
            Enhance
          </button>
          {token && (
            <button 
              onClick={() => setActiveTab('history')}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2",
                activeTab === 'history' ? "bg-white/10 text-white shadow-sm border border-white/5" : "text-gray-400 hover:text-white"
              )}
            >
              <History size={16} />
              History
            </button>
          )}
        </div>

        <div className="flex items-center gap-8">
          {usage && token && (
            <div className="hidden md:flex flex-col items-end text-sm">
              <span className="font-bold text-white">{usage.remaining} / {usage.limit}</span>
              <span className="text-purple-400 text-[10px] uppercase font-bold tracking-widest">Free Enhancements</span>
            </div>
          )}
          {token ? (
            <button 
              onClick={logout}
              className="flex items-center gap-2 text-sm font-semibold text-red-400 hover:text-red-300 transition-colors"
            >
              <LogOut size={18} />
              Logout
            </button>
          ) : (
            <button 
              onClick={() => setIsAuthModalOpen(true)}
              className="bg-purple-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-purple-500 transition-colors shadow-[0_0_15px_rgba(168,85,247,0.3)]"
            >
              Login
            </button>
          )}
        </div>
      </nav>

      <main className="pt-32 pb-32 px-6 md:px-10 flex flex-col items-center w-full max-w-7xl mx-auto">
        {activeTab === 'enhance' ? (
          <>
            {/* Cinematic Split Layout */}
            <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
              {/* Left: Hero */}
              <div className="flex flex-col">
                <HeroSection />
                
                {/* CTA / Action Area underneath hero */}
                <div className="flex flex-col sm:flex-row gap-4 mt-2">
                  {!originalFile ? (
                    <button
                      onClick={() => {
                        document.getElementById('upload-workspace')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      }}
                      className="px-8 py-4 rounded-full font-bold bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:opacity-90 transition-all shadow-[0_0_30px_rgba(168,85,247,0.4)] flex items-center justify-center gap-3 text-lg w-max"
                    >
                      Get Started <ArrowLeft className="-rotate-90" size={20}/>
                    </button>
                  ) : (
                    <div className="flex flex-col sm:flex-row gap-4">
                      <button
                        onClick={processEnhancement}
                        className="px-8 py-4 rounded-full font-bold bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:opacity-90 transition-all shadow-[0_0_30px_rgba(168,85,247,0.4)] flex items-center justify-center gap-3 text-lg"
                      >
                        <RefreshCw size={24} className={status === 'loading' ? 'animate-spin' : ''} />
                        {status === 'loading' ? 'Enhancing...' : 'Enhance Now'}
                      </button>
                      {enhancedUrl && (
                        <button
                          onClick={() => handleDownload(enhancedUrl)}
                          className="px-8 py-4 rounded-full font-bold bg-white/10 text-white border border-white/20 hover:bg-white/20 transition-all flex items-center justify-center gap-3 text-lg"
                        >
                          <Download size={24} />
                          Download 4K
                        </button>
                      )}
                      <button
                        onClick={reset}
                        className="px-8 py-4 rounded-full font-bold bg-transparent text-gray-400 hover:text-white transition-all flex items-center justify-center text-lg"
                      >
                        Start Over
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Right: Compare View / Preview */}
              <div className="relative w-full aspect-[4/3] premium-card overflow-hidden rounded-[32px] bg-[#0B1020] flex items-center justify-center shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/5">
                <AnimatePresence mode="wait">
                  {!originalUrl ? (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 flex flex-col items-center justify-center bg-[url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-40"
                    >
                       <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-transparent to-[#050816]/50 mix-blend-multiply" />
                       <span className="relative z-10 text-white/50 font-medium tracking-widest uppercase text-sm border border-white/20 px-4 py-2 rounded-full backdrop-blur-md">Preview Render</span>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="result-container"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="w-full h-full"
                    >
                      {enhancedUrl ? (
                        <CompareView leftImage={originalUrl} rightImage={enhancedUrl} />
                      ) : (
                        <img src={originalUrl} className="w-full h-full object-contain p-2" alt="Original" />
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
                
                {status === 'loading' && (
                  <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-10">
                     <StatusLoader />
                  </div>
                )}
              </div>
            </div>

            {status === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-10 p-5 bg-red-900/30 border border-red-500/50 text-red-400 rounded-3xl flex items-center gap-4 w-full max-w-6xl"
              >
                <div className="bg-red-500/20 text-red-400 p-1.5 rounded-full border border-red-500/30">
                  <X size={16} />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-white">Enhancement failed</p>
                  <p className="text-sm opacity-80">{errorMessage}</p>
                </div>
                <button onClick={reset} className="bg-white/10 px-4 py-2 rounded-xl border border-white/10 font-bold hover:bg-white/20 transition-colors text-white">
                  Dismiss
                </button>
              </motion.div>
            )}

            {usage?.remaining === 0 && !enhancedUrl && status !== 'loading' && status !== 'error' && (
              <div className="w-full max-w-6xl mb-8 flex items-center gap-3 bg-orange-900/30 border border-orange-500/50 text-orange-400 px-6 py-4 rounded-2xl">
                 <ShieldAlert className="flex-shrink-0" />
                 <p className="text-sm font-semibold">You have used all {usage.limit} free enhancements today. Check back tomorrow!</p>
              </div>
            )}

            {/* Bottom: Modes and Upload */}
            <div id="upload-workspace" className="w-full flex flex-col items-center relative z-20 mt-8 border-t border-white/5 pt-12 scroll-mt-32">
              <ModeSelector activeMode={mode} onChange={setMode} />
              <UploadCard onUpload={handleUpload} />
            </div>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full flex justify-center"
          >
            <HistoryGallery items={historyItems} />
          </motion.div>
        )}
      </main>

      {/* Footer remains same */}
    </div>
  );
};

export default Home;
