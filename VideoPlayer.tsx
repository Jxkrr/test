import React from 'react';
import { ArrowLeft } from 'lucide-react';
interface VideoPlayerProps {
  src: string;
  title: string;
  onClose: () => void;
}
export function VideoPlayer({ src, title, onClose }: VideoPlayerProps) {
  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col animate-fade-in">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 p-6 flex items-center gap-4 z-10 bg-gradient-to-b from-black/80 to-transparent pointer-events-none">
        <button
          onClick={onClose}
          className="pointer-events-auto p-2 rounded-full bg-white/10 backdrop-blur-md border border-white/10 hover:bg-white/20 transition-colors text-white flex items-center gap-2 pr-4 group">

          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-bold uppercase tracking-wider">
            Back
          </span>
        </button>
        <h2 className="text-white font-syne font-bold text-lg drop-shadow-md opacity-80">
          {title}
        </h2>
      </div>

      {/* Iframe */}
      <div className="flex-1 w-full h-full bg-black">
        <iframe
          src={src}
          className="w-full h-full border-0"
          allowFullScreen
          allow="autoplay; fullscreen; picture-in-picture"
          title={title} />

      </div>
    </div>);

}