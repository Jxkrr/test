import React, { useEffect, useState, useRef } from 'react';
interface PageToolbarProps {
  title: string;
  filters: string[];
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}
export function PageToolbar({
  title,
  filters,
  activeFilter,
  onFilterChange
}: PageToolbarProps) {
  const [indicatorStyle, setIndicatorStyle] = useState({
    left: 0,
    width: 0
  });
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    const activeEl = itemRefs.current[activeFilter];
    const container = containerRef.current;
    if (activeEl && container) {
      const containerRect = container.getBoundingClientRect();
      const elRect = activeEl.getBoundingClientRect();
      setIndicatorStyle({
        left: elRect.left - containerRect.left,
        width: elRect.width
      });
    }
  }, [activeFilter, mounted, filters]);
  return (
    <div className="fixed top-[80px] left-0 right-0 z-40 flex justify-center pointer-events-none">
      <div
        className="pointer-events-auto flex items-center gap-4 px-2 py-2 rounded-2xl"
        style={{
          background: 'rgba(0,0,0,0.40)',
          backdropFilter: 'blur(48px) saturate(200%)',
          WebkitBackdropFilter: 'blur(48px) saturate(200%)',
          border: '1px solid rgba(255,255,255,0.10)',
          boxShadow:
          '0 8px 40px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.07)',
          transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)'
        }}>

        {/* Page Title */}
        <div
          className="px-4 py-2 text-[13px] font-medium tracking-wide"
          style={{
            color: 'rgba(255,255,255,0.55)',
            fontFamily: "'Instrument Sans', sans-serif",
            borderRight: '1px solid rgba(255,255,255,0.1)'
          }}>

          {title}
        </div>

        {/* Filters */}
        <div ref={containerRef} className="flex items-center relative">
          {/* Sliding Indicator */}
          <div
            className="absolute top-0 bottom-0 rounded-xl pointer-events-none"
            style={{
              left: indicatorStyle.left,
              width: indicatorStyle.width,
              background: 'rgba(255,255,255,0.10)',
              boxShadow: '0 0 12px rgba(255,255,255,0.06)',
              transition:
              'left 0.4s cubic-bezier(0.22, 1, 0.36, 1), width 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
              opacity: mounted ? 1 : 0
            }} />


          {filters.map((filter, i) =>
          <button
            key={filter}
            ref={(el) => {
              itemRefs.current[filter] = el;
            }}
            onClick={() => onFilterChange(filter)}
            className="relative px-4 py-2 rounded-xl text-[13px] font-medium tracking-wide transition-colors duration-300"
            style={{
              color:
              activeFilter === filter ?
              'rgba(255,255,255,1)' :
              'rgba(255,255,255,0.55)',
              fontFamily: "'Instrument Sans', sans-serif"
            }}
            onMouseEnter={(e) => {
              if (activeFilter !== filter)
              (e.currentTarget as HTMLElement).style.color =
              'rgba(255,255,255,0.9)';
            }}
            onMouseLeave={(e) => {
              if (activeFilter !== filter)
              (e.currentTarget as HTMLElement).style.color =
              'rgba(255,255,255,0.55)';
            }}>

              {filter}
            </button>
          )}
        </div>
      </div>
    </div>);

}