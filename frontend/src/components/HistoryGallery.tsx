import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Image as ImageIcon, Download, Calendar } from 'lucide-react';

interface HistoryItem {
  id: string;
  cloudinary_url: string;
  mode: string;
  created_at: string;
}

interface HistoryGalleryProps {
  items: HistoryItem[];
}

const HistoryGallery: React.FC<HistoryGalleryProps> = ({ items }) => {
  const handleDownload = async (url: string) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = `lumina-history-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error("Download failed:", error);
      window.open(url, '_blank');
    }
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-20 bg-[#0B1020]/50 backdrop-blur-xl rounded-[32px] border border-white/5 w-full max-w-5xl">
        <div className="bg-purple-900/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 border border-purple-500/20 shadow-[0_0_30px_rgba(168,85,247,0.2)]">
          <Clock className="text-purple-400" size={32} />
        </div>
        <h3 className="text-2xl font-semibold text-white">No history yet</h3>
        <p className="text-gray-400 mt-2">Enhance your first image to see it here.</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl">
      <div className="flex items-center gap-3 mb-10">
        <div className="bg-gradient-to-br from-purple-600 to-indigo-600 p-2 rounded-xl shadow-[0_0_15px_rgba(168,85,247,0.4)]">
          <Clock className="text-white" size={20} />
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-white">Your History</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="premium-glow-card group overflow-hidden flex flex-col"
          >
            <div className="aspect-[4/3] overflow-hidden relative border-b border-white/5 bg-black">
              <img 
                src={item.cloudinary_url} 
                alt="Enhanced"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                 <button 
                  onClick={() => handleDownload(item.cloudinary_url)}
                  className="bg-white/10 p-3 rounded-full shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:scale-110 transition-transform border border-white/20 text-white"
                  title="Download Image"
                >
                  <Download size={20} />
                </button>
              </div>
            </div>
            
            <div className="p-6 bg-[#0B1020]/80 backdrop-blur-md">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2 px-3 py-1 bg-purple-500/20 text-purple-400 border border-purple-500/30 rounded-full text-xs font-bold uppercase tracking-wider">
                  <ImageIcon size={12} />
                  {item.mode}
                </div>
                <div className="flex items-center gap-1.5 text-gray-400 text-sm">
                  <Calendar size={14} />
                  {new Date(item.created_at).toLocaleDateString()}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default HistoryGallery;
