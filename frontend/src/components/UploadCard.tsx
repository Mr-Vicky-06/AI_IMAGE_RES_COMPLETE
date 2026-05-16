import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload } from 'lucide-react';
import { cn } from '../utils/cn';

interface UploadCardProps {
  onUpload: (file: File) => void;
}

const UploadCard: React.FC<UploadCardProps> = ({ onUpload }) => {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      onUpload(acceptedFiles[0]);
    }
  }, [onUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    multiple: false
  });

  return (
    <div className="w-full max-w-6xl mt-4">
      <motion.div
        {...(getRootProps() as any)}
        whileHover={{ scale: 1.005 }}
        whileTap={{ scale: 0.995 }}
        className={cn(
          "relative w-full aspect-[21/9] rounded-[24px] flex flex-col items-center justify-center cursor-pointer border-2 border-dashed transition-all duration-300 overflow-hidden group",
          isDragActive 
            ? "border-purple-500 bg-purple-500/10 shadow-[0_0_30px_rgba(168,85,247,0.2)]" 
            : "border-white/10 hover:border-purple-500/50 bg-[#0B1020]/80 hover:bg-[#0B1020]"
        )}
      >
        {/* Glow effect on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 via-purple-500/0 to-purple-500/0 group-hover:from-purple-500/5 group-hover:to-transparent transition-all duration-500" />

        <input {...getInputProps()} />
        
        <AnimatePresence>
          {isDragActive && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 border-4 border-purple-500 rounded-[24px] animate-pulse pointer-events-none"
            />
          )}
        </AnimatePresence>

        <div className={cn(
          "p-6 rounded-full mb-4 transition-all duration-300",
          isDragActive ? "bg-purple-500/20 scale-110" : "bg-white/5 group-hover:bg-white/10 group-hover:scale-110"
        )}>
          <Upload size={40} className={cn("transition-colors", isDragActive ? "text-purple-400" : "text-gray-400 group-hover:text-purple-400")} />
        </div>

        <h2 className="text-2xl font-bold tracking-tight text-white mb-2 relative z-10">
          {isDragActive ? "Drop it to Enhance" : "Upload your image"}
        </h2>
        <p className="text-gray-400 text-sm relative z-10">
          Drag and drop or <span className="text-purple-400 font-medium">click to browse</span>
        </p>
        
        <div className="mt-6 flex gap-3 relative z-10">
          <span className="px-3 py-1 bg-black/40 text-gray-500 text-xs font-medium uppercase tracking-wider rounded-md border border-white/5">PNG</span>
          <span className="px-3 py-1 bg-black/40 text-gray-500 text-xs font-medium uppercase tracking-wider rounded-md border border-white/5">JPG</span>
          <span className="px-3 py-1 bg-black/40 text-gray-500 text-xs font-medium uppercase tracking-wider rounded-md border border-white/5">WEBP</span>
          <span className="px-3 py-1 bg-transparent text-gray-600 text-xs font-medium uppercase tracking-wider">Max 10MB</span>
        </div>
      </motion.div>
    </div>
  );
};

export default UploadCard;
