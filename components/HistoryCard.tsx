import React from 'react';
import { HistoryItem, AspectRatio } from '../types';
import { Heart, Maximize2 } from 'lucide-react';

interface HistoryCardProps {
  item: HistoryItem;
  onClick: (item: HistoryItem) => void;
}

const HistoryCard: React.FC<HistoryCardProps> = ({ item, onClick }) => {
  // Calculate height class based on aspect ratio for the masonry-like feel
  const getAspectRatioClass = (ratio: AspectRatio) => {
    switch (ratio) {
      case AspectRatio.PORTRAIT: return 'aspect-[9/16]';
      case AspectRatio.LANDSCAPE: return 'aspect-[16/9]';
      case AspectRatio.WIDE: return 'aspect-[21/9]';
      default: return 'aspect-square';
    }
  };

  return (
    <div 
      className={`group relative rounded-xl overflow-hidden bg-gray-900 border border-gray-800 hover:border-indigo-500/50 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-indigo-500/10 ${getAspectRatioClass(item.aspectRatio)}`}
      onClick={() => onClick(item)}
    >
      <img 
        src={item.thumbnail} 
        alt={item.params.prompt} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        loading="lazy"
      />
      
      {/* Overlay on Hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-gray-950/90 via-gray-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
        <p className="text-sm font-medium text-white line-clamp-2 mb-2">
          {item.params.prompt}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-400 font-mono">{item.params.model}</span>
          <div className="flex gap-2">
            <button className="p-1.5 hover:bg-white/10 rounded-full transition-colors text-white">
              <Heart size={16} className={item.favorite ? "fill-red-500 text-red-500" : ""} />
            </button>
            <button className="p-1.5 hover:bg-white/10 rounded-full transition-colors text-white">
              <Maximize2 size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HistoryCard;