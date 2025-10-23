
import React from 'react';
import type { GeneratedImage } from '../types';
import { DownloadIcon, HeartIcon, HeartSolidIcon, InfoIcon, TrashIcon } from './Icons';

interface ImageGalleryProps {
  images: GeneratedImage[];
  toggleFavorite: (id: string) => void;
  deleteImage: (id: string) => void;
}

const ImageCard: React.FC<{ image: GeneratedImage, onToggleFavorite: () => void, onDelete: () => void }> = ({ image, onToggleFavorite, onDelete }) => {
    
    const handleDownload = () => {
        const link = document.createElement('a');
        link.href = image.src;
        link.download = `neural-dream-${image.id}.jpeg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="group relative aspect-square overflow-hidden rounded-xl shadow-lg transition-shadow duration-300 hover:shadow-2xl">
            <img src={image.src} alt={image.params.prompt} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute inset-0 p-4 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-sm font-medium line-clamp-2">{image.params.prompt}</p>
                <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center space-x-2">
                        <button onClick={handleDownload} className="p-2 bg-white/20 rounded-full text-white hover:bg-white/30 transition-colors" title="Download"><DownloadIcon className="w-4 h-4" /></button>
                        <button onClick={onToggleFavorite} className="p-2 bg-white/20 rounded-full text-white hover:bg-white/30 transition-colors" title="Favorite">
                            {image.isFavorite ? <HeartSolidIcon className="w-4 h-4 text-pink-400" /> : <HeartIcon className="w-4 h-4" />}
                        </button>
                        <button onClick={onDelete} className="p-2 bg-white/20 rounded-full text-white hover:bg-white/30 transition-colors" title="Delete"><TrashIcon className="w-4 h-4" /></button>
                    </div>
                     <div className="relative group/info">
                        <InfoIcon className="w-5 h-5 text-white/70 cursor-help" />
                        <div className="absolute bottom-full right-0 mb-2 w-64 bg-dark-card p-3 rounded-lg text-xs text-dark-text opacity-0 invisible group-hover/info:opacity-100 group-hover/info:visible transition-opacity pointer-events-none shadow-lg">
                           <p><strong>Emotion:</strong> {image.params.emotion}</p>
                           <p><strong>Style:</strong> {image.params.style}</p>
                           <p><strong>Creativity:</strong> {image.params.strength}</p>
                           <p className="mt-1 pt-1 border-t border-white/10 text-gray-400">{new Date(image.timestamp).toLocaleString()}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export const ImageGallery: React.FC<ImageGalleryProps> = ({ images, toggleFavorite, deleteImage }) => {
  if (images.length === 0) {
    return null; // Don't show the gallery section if there are no images.
  }

  return (
    <div>
        <h2 className="text-2xl font-bold mb-4 mt-8 pt-8 border-t border-black/10 dark:border-white/10 gradient-text">Your Collection</h2>
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
            {images.map(image => (
                <ImageCard 
                    key={image.id}
                    image={image}
                    onToggleFavorite={() => toggleFavorite(image.id)}
                    onDelete={() => deleteImage(image.id)}
                />
            ))}
        </div>
    </div>
  );
};
