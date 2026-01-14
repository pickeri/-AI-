import React, { useEffect, useState } from 'react';

interface MasonryLayoutProps<T> {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
}

const MasonryLayout = <T,>({ items, renderItem }: MasonryLayoutProps<T>) => {
  const [columns, setColumns] = useState(2);

  useEffect(() => {
    const updateColumns = () => {
      // Matching Tailwind breakpoints logic manually to ensure consistency
      // sm: 640px, lg: 1024px, xl: 1280px
      if (window.innerWidth >= 1280) setColumns(5); // xl:columns-5
      else if (window.innerWidth >= 1024) setColumns(4); // lg:columns-4
      else if (window.innerWidth >= 640) setColumns(3); // sm:columns-3
      else setColumns(2); // columns-2
    };

    updateColumns();
    
    // Add debounce could be better, but direct listener is fine for this scope
    window.addEventListener('resize', updateColumns);
    return () => window.removeEventListener('resize', updateColumns);
  }, []);

  // Distribute items into columns (Round-robin strategy for Left-to-Right ordering)
  // Item 0 -> Col 0, Item 1 -> Col 1, Item 2 -> Col 2...
  const columnWrappers: T[][] = Array.from({ length: columns }, () => []);
  
  items.forEach((item, index) => {
    columnWrappers[index % columns].push(item);
  });

  return (
    <div className="flex gap-4 items-start">
      {columnWrappers.map((colItems, colIndex) => (
        <div key={colIndex} className="flex-1 flex flex-col gap-4">
          {colItems.map((item) => renderItem(item))}
        </div>
      ))}
    </div>
  );
};

export default MasonryLayout;