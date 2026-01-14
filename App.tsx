import React, { useState, useMemo } from 'react';
import { HistoryItem, AspectRatio } from './types';
import HistoryCard from './components/HistoryCard';
import ImageViewerModal from './components/ImageViewerModal';
import MasonryLayout from './components/MasonryLayout';
import { Sparkles, Search, Filter, Grid3X3, List } from 'lucide-react';

// --- Mock Data Generators ---
const SAMPLE_PROMPTS = [
  "Cyberpunk street vendor in a neon-lit Tokyo alleyway, rain reflections, highly detailed, 8k render",
  "A majestic lion wearing a space suit on Mars, digital art, cinematic lighting",
  "Minimalist architectural photography of a concrete house in a snowy field, dusk lighting",
  "Portrait of an elderly wizard reading an ancient glowing book, intricate textures, fantasy art style",
  "A bowl of ramen with floating ingredients in zero gravity, studio Ghibli style",
  "Futuristic Formula 1 car racing through a tunnel of light, motion blur, hyperrealistic",
  "Oil painting of a cottage in the woods, autumn colors, thick brushstrokes",
  "Abstract geometric shapes floating in a void, iridescent materials, raytracing"
];

const MODELS = ["Gemini 3 Pro", "Gemini 2.5 Flash", "Imagen 3", "Veo Video Preview"];

const generateMockData = (count: number): HistoryItem[] => {
  return Array.from({ length: count }).map((_, i) => {
    const ratioKey = Object.keys(AspectRatio)[Math.floor(Math.random() * Object.keys(AspectRatio).length)] as keyof typeof AspectRatio;
    const ratio = AspectRatio[ratioKey];
    
    // Picsum allows specific dimensions. We use this to simulate aspect ratios correctly.
    let width = 1024;
    let height = 1024;
    
    if (ratio === AspectRatio.PORTRAIT) { width = 768; height = 1360; }
    if (ratio === AspectRatio.LANDSCAPE) { width = 1360; height = 768; }
    if (ratio === AspectRatio.WIDE) { width = 1536; height = 640; }

    // Adding random seed to URL to prevent caching same image
    const seed = Math.floor(Math.random() * 100000);
    const url = `https://picsum.photos/seed/${seed}/${width}/${height}`;

    return {
      id: `img-${i}`,
      url: url,
      thumbnail: url, // using same for demo, usually thumbnails are smaller
      aspectRatio: ratio,
      createdAt: new Date(Date.now() - Math.floor(Math.random() * 1000000000)).toISOString(),
      favorite: Math.random() > 0.8,
      params: {
        prompt: SAMPLE_PROMPTS[Math.floor(Math.random() * SAMPLE_PROMPTS.length)],
        negativePrompt: Math.random() > 0.5 ? "blur, low quality, distortion, watermark" : undefined,
        seed: seed,
        model: MODELS[Math.floor(Math.random() * MODELS.length)],
        steps: 30 + Math.floor(Math.random() * 20),
        guidance: 5 + Math.random() * 5,
        width,
        height
      }
    };
  });
};

const App: React.FC = () => {
  const [items] = useState<HistoryItem[]>(() => generateMockData(24));
  const [selectedItem, setSelectedItem] = useState<HistoryItem | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    return items.filter(item => 
      item.params.prompt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.params.model.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [items, searchQuery]);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-200 selection:bg-indigo-500/30">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-gray-950/80 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Sparkles size={18} className="text-white" />
            </div>
            <h1 className="text-lg font-bold text-white tracking-tight">GenAI <span className="text-gray-500 font-normal">History</span></h1>
          </div>

          <div className="flex-1 max-w-md mx-6 hidden md:block">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-indigo-400 transition-colors" size={16} />
              <input 
                type="text" 
                placeholder="Search prompts..." 
                className="w-full bg-gray-900 border border-gray-800 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all text-gray-200 placeholder-gray-600"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors hidden sm:block">
              <Filter size={20} />
            </button>
            <div className="h-6 w-px bg-gray-800 hidden sm:block"></div>
            <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors">
               <Grid3X3 size={20} />
            </button>
             <button className="w-8 h-8 rounded-full bg-gray-800 border border-gray-700 overflow-hidden">
               <img src="https://picsum.photos/seed/user/100/100" alt="User" />
             </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
           <h2 className="text-xl font-semibold text-white">Recent Generations</h2>
           <span className="text-sm text-gray-500">{filteredItems.length} images</span>
        </div>

        {/* Ordered Masonry Grid */}
        <MasonryLayout 
          items={filteredItems} 
          renderItem={(item: HistoryItem) => (
            <HistoryCard 
              key={item.id} 
              item={item} 
              onClick={setSelectedItem} 
            />
          )} 
        />
        
        {filteredItems.length === 0 && (
           <div className="flex flex-col items-center justify-center py-20 text-gray-500">
              <Search size={48} className="mb-4 opacity-20" />
              <p>No generations found matching your search.</p>
           </div>
        )}
      </main>

      {/* Adaptive Modal */}
      <ImageViewerModal 
        item={selectedItem} 
        onClose={() => setSelectedItem(null)} 
      />
    </div>
  );
};

export default App;