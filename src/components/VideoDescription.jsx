import { useState, useRef, useEffect } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

// Utility function to detect and transform URLs
const transformDescriptionWithLinks = (text) => {
  if (!text) return text;
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const parts = text.split(urlRegex);
  
  return parts.map((part, index) => {
    if (urlRegex.test(part)) {
      return (
        <a
          key={index}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 hover:text-blue-600 hover:underline break-all"
        >
          {part}
        </a>
      );
    }
    return part;
  });
};

export default function VideoDescription({ description }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const contentRef = useRef(null);
  const maxHeight = 100; // pixels for collapsed state

  useEffect(() => {
    if (contentRef.current) {
      const isTextOverflowing = contentRef.current.scrollHeight > maxHeight;
      setIsOverflowing(isTextOverflowing);
    }
  }, [description]);

  if (!description) {
    return (
      <section className="bg-card rounded-xl shadow-inner p-4">
        <h3 className="text-lg font-semibold mb-2">Description</h3>
        <p className="text-muted-foreground italic">No description provided.</p>
      </section>
    );
  }

  return (
    <section className="bg-card rounded-xl shadow-inner p-4 hover:bg-secondary" onClick={() => {
      if(!isExpanded)
      {
        setIsExpanded(!isExpanded);
      }
    }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold">Description</h3>
      </div>

      {/* Description content with smooth expand/collapse */}
      <div className="relative">
        <div
          ref={contentRef}
          className="text-sm text-muted-foreground whitespace-pre-wrap leading-relaxed transition-all duration-300 ease-in-out overflow-hidden"
          style={{
            maxHeight: isExpanded ? `${contentRef.current?.scrollHeight}px` : `${maxHeight}px`
          }}
        >
          {transformDescriptionWithLinks(description)}
        </div>

        {/* Gradient fade effect when collapsed */}
        {!isExpanded && isOverflowing && (
          <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-card to-transparent pointer-events-none" />
        )}
      </div>

      {/* Show more/less button at bottom */}
      {isOverflowing && (
        <div className="flex justify-center mt-3 pt-2 border-t border-border">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 text-blue-500 hover:text-blue-600 text-sm font-medium hover:underline transition-colors px-4 py-1 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-950/30"
          >
            {isExpanded ? (
              <>
                <ChevronUp size={16} />
                Show less
              </>
            ) : (
              <>
                <ChevronDown size={16} />
                Show more
              </>
            )}
          </button>
        </div>
      )}
    </section>
  );
}