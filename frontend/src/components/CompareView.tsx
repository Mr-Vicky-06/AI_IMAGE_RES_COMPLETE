import React from 'react';
import ReactCompareImage from 'react-compare-image';
import { motion } from 'framer-motion';

interface CompareViewProps {
  leftImage: string;
  rightImage: string;
}

const CompareView: React.FC<CompareViewProps> = ({ leftImage, rightImage }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-5xl rounded-[32px] overflow-hidden shadow-2xl bg-black border border-white/10"
    >
      <ReactCompareImage
        leftImage={leftImage}
        rightImage={rightImage}
        leftImageLabel="ORIGINAL"
        rightImageLabel="ENHANCED"
        sliderLineColor="#007AFF"
        sliderLineWidth={3}
        handle={
          <div className="w-10 h-10 bg-white rounded-full shadow-xl flex items-center justify-center border-2 border-[#007AFF]">
            <div className="flex gap-1">
              <div className="w-1 h-4 bg-[#007AFF] rounded-full" />
              <div className="w-1 h-4 bg-[#007AFF] rounded-full" />
            </div>
          </div>
        }
      />
    </motion.div>
  );
};

export default CompareView;
