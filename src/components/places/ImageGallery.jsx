// components/places/ImageGallery.jsx
import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { Button } from '../ui/button';

export default function ImageGallery({ images, mainImage }) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const allImages = [mainImage, ...(images?.map(img => img.url) || [])].filter(Boolean);

  const openGallery = (index = 0) => {
    setCurrentIndex(index);
    setIsOpen(true);
  };

  const closeGallery = () => setIsOpen(false);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % allImages.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
  };

  if (allImages.length === 0) return null;

  return (
    <>
      {/* Thumbnail Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
        {allImages.slice(0, 5).map((image, index) => (
          <div
            key={index}
            className={`relative group cursor-pointer ${
              index === 0 ? 'lg:col-span-2 lg:row-span-2' : ''
            }`}
            onClick={() => openGallery(index)}
          >
            <img
              src={image}
              alt={`${index + 1}`}
              className="w-full h-32 lg:h-48 object-cover rounded-lg transition-transform group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all rounded-lg" />
            {index === 4 && allImages.length > 5 && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-lg">
                <span className="text-white font-semibold">+{allImages.length - 5} more</span>
              </div>
            )}
            <Maximize2 className="absolute top-2 right-2 text-white opacity-0 group-hover:opacity-100 transition-opacity" size={16} />
          </div>
        ))}
      </div>

      {/* Fullscreen Gallery Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 text-white z-10"
            onClick={closeGallery}
          >
            <X size={24} />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 text-white z-10"
            onClick={prevImage}
          >
            <ChevronLeft size={32} />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 text-white z-10"
            onClick={nextImage}
          >
            <ChevronRight size={32} />
          </Button>

          <div className="relative w-full h-full flex items-center justify-center">
            <img
              src={allImages[currentIndex]}
              alt={`Gallery ${currentIndex + 1}`}
              className="max-w-full max-h-full object-contain"
            />
          </div>

          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white">
            {currentIndex + 1} / {allImages.length}
          </div>
        </div>
      )}
    </>
  );
}