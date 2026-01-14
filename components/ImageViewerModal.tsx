import React, { useEffect, useState } from 'react';
import { HistoryItem } from '../types';
import { 
  X, Download, Share2, Copy, RefreshCw, 
  Wand2, Sliders, Trash2, Maximize, 
  Info, ChevronRight 
} from 'lucide-react';

interface ImageViewerModalProps {
  item: HistoryItem | null;
  onClose: () => void;
}

const ImageViewerModal: React.FC<ImageViewerModalProps> = ({ item, onClose }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeTab, setActiveTab] = useState<'details' | 'remix'>('details');

  useEffect(() => {
    if (item) {
      setIsLoaded(false);
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [item]);

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-300"
        onClick={onClose}
      />

      {/* 
        Adaptive Container 
        - Max dimensions constrained by viewport
        - Flex layout to keep sidebar attached to image height
      */}
      <div className="relative flex flex-col md:flex-row bg-gray-900 rounded-2xl border border-gray-700 shadow-2xl overflow-hidden max-h-[90vh] max-w-[95vw] w-auto animate-in fade-in zoom-in-95 duration-300">
        
        {/* Close Button (Mobile Absolute / Desktop Absolute Top-Right outside or inside) */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-50 p-2 bg-black/50 hover:bg-gray-700/80 backdrop-blur-sm rounded-full text-white transition-colors border border-white/10"
        >
          <X size={20} />
        </button>

        {/* 
          Image Area 
          - Logic: We let the image define the container size up to a max-height. 
          - On mobile, it stacks. On desktop, it sits side-by-side.
        */}
        <div className="relative flex items-center justify-center bg-gray-950/50 min-h-[300px] md:min-h-[500px]">
          {/* Loading State */}
          {!isLoaded && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}
          
          <img 
            src={item.url} 
            alt={item.params.prompt}
            className={`
              block max-h-[50vh] md:max-h-[85vh] w-auto object-contain
              transition-opacity duration-500
              ${isLoaded ? 'opacity-100' : 'opacity-0'}
            `}
            onLoad={() => setIsLoaded(true)}
          />
        </div>

        {/* 
          Sidebar / Details Panel 
          - Fixed width on desktop
          - Scrollable content
          - Flex column layout
        */}
        <div className="flex flex-col w-full md:w-80 lg:w-96 bg-gray-900 border-t md:border-t-0 md:border-l border-gray-800 h-full max-h-[40vh] md:max-h-auto overflow-hidden">
          
          {/* Sidebar Header */}
          <div className="p-4 border-b border-gray-800 flex items-center justify-between shrink-0">
             <div className="flex space-x-4">
                <button 
                  onClick={() => setActiveTab('details')}
                  className={`text-sm font-medium pb-1 border-b-2 transition-colors ${activeTab === 'details' ? 'border-indigo-500 text-white' : 'border-transparent text-gray-400 hover:text-gray-300'}`}
                >
                  Details
                </button>
                <button 
                  onClick={() => setActiveTab('remix')}
                  className={`text-sm font-medium pb-1 border-b-2 transition-colors ${activeTab === 'remix' ? 'border-indigo-500 text-white' : 'border-transparent text-gray-400 hover:text-gray-300'}`}
                >
                  Remix
                </button>
             </div>
             <div className="flex gap-2">
                <button className="text-gray-400 hover:text-white transition-colors" title="Delete">
                   <Trash2 size={18} />
                </button>
             </div>
          </div>

          {/* Sidebar Scrollable Content */}
          <div className="flex-1 overflow-y-auto custom-scrollbar p-5 space-y-6">
            
            {activeTab === 'details' ? (
              <>
                {/* Prompt Section */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Prompt</label>
                    <button className="text-indigo-400 hover:text-indigo-300 text-xs flex items-center gap-1 transition-colors">
                      <Copy size={12} /> Copy
                    </button>
                  </div>
                  <p className="text-sm text-gray-200 leading-relaxed bg-gray-950/50 p-3 rounded-lg border border-gray-800">
                    {item.params.prompt}
                  </p>
                </div>

                {/* Negative Prompt */}
                {item.params.negativePrompt && (
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Negative Prompt</label>
                    <p className="text-sm text-gray-400 leading-relaxed bg-gray-950/30 p-2 rounded-lg border border-gray-800/50">
                      {item.params.negativePrompt}
                    </p>
                  </div>
                )}

                {/* Metadata Grid */}
                <div className="grid grid-cols-2 gap-4">
                   <div className="space-y-1">
                      <label className="text-xs text-gray-500">Model</label>
                      <div className="text-sm font-medium text-gray-300 flex items-center gap-1">
                        <Wand2 size={12} className="text-indigo-500" />
                        {item.params.model}
                      </div>
                   </div>
                   <div className="space-y-1">
                      <label className="text-xs text-gray-500">Dimensions</label>
                      <div className="text-sm font-medium text-gray-300">
                        {item.params.width} x {item.params.height}
                      </div>
                   </div>
                   <div className="space-y-1">
                      <label className="text-xs text-gray-500">Seed</label>
                      <div className="text-sm font-medium text-gray-300 font-mono tracking-tight">
                        {item.params.seed}
                      </div>
                   </div>
                   <div className="space-y-1">
                      <label className="text-xs text-gray-500">Guidance Scale</label>
                      <div className="text-sm font-medium text-gray-300">
                        {item.params.guidance.toFixed(1)}
                      </div>
                   </div>
                </div>
              </>
            ) : (
              <div className="space-y-4">
                <div className="p-3 bg-indigo-900/20 border border-indigo-500/30 rounded-lg">
                   <h4 className="text-sm font-medium text-indigo-300 mb-1">Image-to-Image</h4>
                   <p className="text-xs text-indigo-200/70">Use this image as a starting reference for a new generation.</p>
                </div>
                <button className="w-full py-2 px-3 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg text-sm text-left flex items-center justify-between group transition-all">
                   <span>Use as Structure Reference</span>
                   <ChevronRight size={16} className="text-gray-500 group-hover:text-white" />
                </button>
                <button className="w-full py-2 px-3 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg text-sm text-left flex items-center justify-between group transition-all">
                   <span>Use as Style Reference</span>
                   <ChevronRight size={16} className="text-gray-500 group-hover:text-white" />
                </button>
              </div>
            )}
            
          </div>

          {/* Sidebar Footer Actions */}
          <div className="p-4 border-t border-gray-800 bg-gray-900/50 shrink-0 space-y-3">
             <div className="grid grid-cols-2 gap-2">
                <button className="flex items-center justify-center gap-2 py-2.5 px-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-indigo-900/20">
                   <RefreshCw size={16} />
                   Upscale
                </button>
                <button className="flex items-center justify-center gap-2 py-2.5 px-4 bg-gray-800 hover:bg-gray-700 text-white rounded-lg text-sm font-medium transition-colors border border-gray-700">
                   <Sliders size={16} />
                   Edit
                </button>
             </div>
             
             <div className="flex items-center gap-2">
                <button className="flex-1 flex items-center justify-center gap-2 py-2 px-3 bg-gray-950 hover:bg-gray-800 text-gray-300 rounded-lg text-xs font-medium border border-gray-800 transition-colors">
                   <Download size={14} /> Download
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 py-2 px-3 bg-gray-950 hover:bg-gray-800 text-gray-300 rounded-lg text-xs font-medium border border-gray-800 transition-colors">
                   <Share2 size={14} /> Share
                </button>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ImageViewerModal;