// components/places/ImageGallery.jsx
import { useState, useRef, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { Button } from '../ui/button';

export default function ImageGallery({ images, mainImage }) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageDimensions, setImageDimensions] = useState({});
  const [loadedImages, setLoadedImages] = useState(new Set());
  const containerRef = useRef(null);

  const allImages = [mainImage, ...(images?.map(img => img.url) || [])].filter(Boolean);

  // Preload images and get dimensions
  useEffect(() => {
    allImages.forEach((imageUrl, index) => {
      const img = new Image();
      img.onload = () => {
        setImageDimensions(prev => ({
          ...prev,
          [index]: {
            width: img.naturalWidth,
            height: img.naturalHeight,
            aspectRatio: img.naturalWidth / img.naturalHeight
          }
        }));
        setLoadedImages(prev => new Set([...prev, index]));
      };
      img.src = imageUrl;
    });
  }, [allImages]);

  const openGallery = (index = 0) => {
    setCurrentIndex(index);
    setIsOpen(true);
    // Prevent body scroll when gallery is open
    document.body.style.overflow = 'hidden';
  };

  const closeGallery = () => {
    setIsOpen(false);
    // Restore body scroll
    document.body.style.overflow = 'unset';
  };

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % allImages.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
  };

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      
      switch (e.key) {
        case 'Escape':
          closeGallery();
          break;
        case 'ArrowLeft':
          prevImage();
          break;
        case 'ArrowRight':
          nextImage();
          break;
        default:
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Calculate grid layout based on image aspect ratios
  const getGridLayout = () => {
    if (allImages.length === 0) return [];
    
    const visibleImages = allImages.slice(0, 5);
    const layout = [];

    if (visibleImages.length >= 1) {
      // First image (featured) - determine if it should be landscape or portrait
      const firstAspect = imageDimensions[0]?.aspectRatio || 1.5;
      layout.push({
        index: 0,
        className: firstAspect >= 1 ? 
          'lg:col-span-2 lg:row-span-2' : 
          'lg:col-span-1 lg:row-span-2'
      });
    }

    // Remaining images
    for (let i = 1; i < visibleImages.length; i++) {
      const aspect = imageDimensions[i]?.aspectRatio || 1;
      layout.push({
        index: i,
        className: aspect >= 1.2 ? 'lg:col-span-1' : 'lg:col-span-1 lg:row-span-1'
      });
    }

    return layout;
  };

  const getImageHeightClass = (index) => {
    const aspect = imageDimensions[index]?.aspectRatio || 1;
    
    if (index === 0) {
      // Main image - taller for better visibility
      return aspect >= 1 ? 'h-48 lg:h-80' : 'h-48 lg:h-96';
    }
    
    // Smaller images - adjust height based on aspect ratio
    return aspect >= 1.5 ? 'h-32' : 'h-40';
  };

  const gridLayout = getGridLayout();

  if (allImages.length === 0) return null;

  return (
    <>
      {/* Thumbnail Grid */}
      <div 
        ref={containerRef}
        className="grid grid-cols-2 lg:grid-cols-3 gap-3 mb-8"
        style={{ 
          gridAutoRows: 'minmax(100px, auto)',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))'
        }}
      >
        {allImages.slice(0, 5).map((image, index) => {
          const layout = gridLayout.find(l => l.index === index);
          const aspect = imageDimensions[index]?.aspectRatio || 1;
          const isLoaded = loadedImages.has(index);

          return (
            <div
              key={index}
              className={`relative group cursor-pointer transition-all duration-300 ${
                layout?.className || ''
              } ${!isLoaded ? 'animate-pulse bg-gray-200' : ''}`}
              onClick={() => openGallery(index)}
              style={{
                gridColumn: index === 0 ? 'span 2' : 'span 1',
                gridRow: index === 0 ? 'span 2' : 'span 1',
              }}
            >
              <div className={`w-full h-full ${getImageHeightClass(index)}`}>
                <img
                  src={image}
                  alt={`Gallery image ${index + 1}`}
                  className={`w-full h-full object-cover rounded-lg transition-all duration-300 group-hover:scale-105 ${
                    !isLoaded ? 'opacity-0' : 'opacity-100'
                  }`}
                  style={{
                    aspectRatio: aspect,
                  }}
                  onLoad={() => setLoadedImages(prev => new Set([...prev, index]))}
                />
              </div>
              
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all rounded-lg flex items-center justify-center" />
              
              <Maximize2 
                className="absolute top-2 right-2 text-white opacity-0 group-hover:opacity-100 transition-opacity" 
                size={16} 
              />
              
              {index === 4 && allImages.length > 5 && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-lg">
                  <span className="text-white font-semibold text-sm">
                    +{allImages.length - 5} more
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Fullscreen Gallery Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black z-50 flex items-center justify-center p-4">
          {/* Close Button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 text-white z-10 hover:bg-white/20"
            onClick={closeGallery}
          >
            <X size={24} />
          </Button>

          {/* Navigation Buttons */}
          {allImages.length > 1 && (
            <>
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-4 text-white z-10 hover:bg-white/20"
                onClick={prevImage}
              >
                <ChevronLeft size={32} />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="absolute right-4 text-white z-10 hover:bg-white/20"
                onClick={nextImage}
              >
                <ChevronRight size={32} />
              </Button>
            </>
          )}

          {/* Main Image Container */}
          <div className="relative w-full h-full flex items-center justify-center max-w-7xl max-h-[90vh]">
            <img
              src={allImages[currentIndex]}
              alt={`Gallery image ${currentIndex + 1}`}
              className="max-w-full max-h-full object-contain"
              style={{
                aspectRatio: imageDimensions[currentIndex]?.aspectRatio || 1
              }}
            />
          </div>

          {/* Image Counter */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white bg-black/50 px-3 py-1 rounded-full text-sm">
            {currentIndex + 1} / {allImages.length}
          </div>

          {/* Thumbnail Strip (for larger screens) */}
          {allImages.length > 1 && (
            <div className="absolute bottom-4 left-4 right-4 hidden lg:flex justify-center space-x-2">
              {allImages.map((img, index) => (
                <button
                  key={index}
                  className={`w-12 h-12 rounded border-2 transition-all ${
                    index === currentIndex 
                      ? 'border-white scale-110' 
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                  onClick={() => setCurrentIndex(index)}
                >
                  <img
                    src={img}
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-full object-cover rounded"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}