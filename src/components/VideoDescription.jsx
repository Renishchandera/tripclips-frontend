import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router";
import { ChevronDown, ChevronUp, Hash, AtSign, ExternalLink } from "lucide-react";

// Username validation regex (matches the same rule as your form validation)
const USERNAME_REGEX = /^[a-zA-Z0-9]([a-zA-Z0-9_-]{1,18}[a-zA-Z0-9])?$/;

// Enhanced utility function to detect and transform URLs, hashtags, and mentions
const transformDescriptionWithInteractiveElements = (text, navigate) => {
  if (!text) return text;
  
  // Enhanced pattern to match:
  // - URLs (http/https)
  // - Hashtags (# followed by word characters, can include underscores)
  // - Mentions (@ followed by valid username pattern)
  const pattern = /(https?:\/\/[^\s]+)|(#[\w]+)|(@[a-zA-Z0-9]([a-zA-Z0-9_-]{1,18}[a-zA-Z0-9])?)/g;
  const parts = text.split(pattern);
  
  return parts.map((part, index) => {
    if (!part) return null;
    
    // URLs
    if (part.match(/^https?:\/\/[^\s]+$/)) {
      return (
        <a
          key={index}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-blue-500 hover:text-blue-600 hover:underline break-all mx-1 px-1 rounded transition-colors"
          onClick={(e) => e.stopPropagation()}
        >
          {part.length > 30 ? `${part.substring(0, 30)}...` : part}
          <ExternalLink size={12} />
        </a>
      );
    }
    
    // Hashtags
    if (part.match(/^#[\w]+$/) && part.length > 1) {
      const tag = part.slice(1);
      return (
        <span
          key={index}
          className="inline-flex items-center gap-1 text-purple-500 hover:text-purple-600 hover:underline cursor-pointer mx-1 px-1 rounded bg-purple-50 dark:bg-purple-900/30 transition-colors"
          onClick={(e) => {
            e.stopPropagation();
            // Use React Router for navigation
            navigate(`/search?q=${encodeURIComponent(part)}&type=hashtag`);
          }}
          title={`Search for ${part}`}
        >
          <Hash size={12} />
          {tag}
        </span>
      );
    }
    
    // Mentions
    if (part.match(/^@[a-zA-Z0-9]([a-zA-Z0-9_-]{1,18}[a-zA-Z0-9])?$/) && part.length > 1) {
      const username = part.slice(1);
      
      // Additional validation using the same regex as form validation
      if (USERNAME_REGEX.test(username)) {
        return (
          <span
            key={index}
            className="inline-flex items-center gap-1 text-green-500 hover:text-green-600 hover:underline cursor-pointer mx-1 px-1 rounded bg-green-50 dark:bg-green-900/30 transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              // Use React Router for navigation
              navigate(`/trail/${encodeURIComponent(username)}`);
            }}
            title={`Visit ${username}'s profile`}
          >
            <AtSign size={12} />
            {username}
          </span>
        );
      }
    }
    
    return part;
  });
};

// Alternative implementation for more precise matching
const transformDescriptionAlternative = (text, navigate) => {
  if (!text) return text;
  
  const elements = [];
  let lastIndex = 0;
  
  // Combined regex for all patterns
  const combinedRegex = /(https?:\/\/[^\s]+)|(#[\w]+)|(@[a-zA-Z0-9]([a-zA-Z0-9_-]{1,18}[a-zA-Z0-9])?)/g;
  
  let match;
  while ((match = combinedRegex.exec(text)) !== null) {
    // Add text before the match
    if (match.index > lastIndex) {
      elements.push(text.substring(lastIndex, match.index));
    }
    
    const matchedText = match[0];
    
    // Determine type and create appropriate element
    if (matchedText.startsWith('http')) {
      // URL
      elements.push(
        <a
          key={match.index}
          href={matchedText}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-blue-500 hover:text-blue-600 hover:underline break-all mx-1 px-1 rounded transition-colors"
          onClick={(e) => e.stopPropagation()}
        >
          {matchedText.length > 30 ? `${matchedText.substring(0, 30)}...` : matchedText}
          <ExternalLink size={12} />
        </a>
      );
    } else if (matchedText.startsWith('#')) {
      // Hashtag
      const tag = matchedText.slice(1);
      elements.push(
        <span
          key={match.index}
          className="inline-flex items-center gap-1 text-purple-500 hover:text-purple-600 hover:underline cursor-pointer mx-1 px-1 rounded bg-purple-50 dark:bg-purple-900/30 transition-colors"
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/search?q=${encodeURIComponent(matchedText)}&type=hashtag`);
          }}
          title={`Search for ${matchedText}`}
        >
          <Hash size={12} />
          {tag}
        </span>
      );
    } else if (matchedText.startsWith('@')) {
      // Mention
      const username = matchedText.slice(1);
      if (USERNAME_REGEX.test(username)) {
        elements.push(
          <span
            key={match.index}
            className="inline-flex items-center gap-1 text-green-500 hover:text-green-600 hover:underline cursor-pointer mx-1 px-1 rounded bg-green-50 dark:bg-green-900/30 transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/trail/${encodeURIComponent(username)}`);
            }}
            title={`Visit ${username}'s profile`}
          >
            <AtSign size={12} />
            {username}
          </span>
        );
      } else {
        // If username doesn't match pattern, render as plain text
        elements.push(matchedText);
      }
    }
    
    lastIndex = match.index + matchedText.length;
  }
  
  // Add remaining text
  if (lastIndex < text.length) {
    elements.push(text.substring(lastIndex));
  }
  
  return elements;
};

export default function VideoDescription({ description }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const contentRef = useRef(null);
  const navigate = useNavigate();
  const maxHeight = 120;

  useEffect(() => {
    if (contentRef.current) {
      const isTextOverflowing = contentRef.current.scrollHeight > maxHeight;
      setIsOverflowing(isTextOverflowing);
    }
  }, [description]);

  // Count interactive elements for the header badge
  const countInteractiveElements = () => {
    if (!description) return 0;
    
    let count = 0;
    const urlRegex = /https?:\/\/[^\s]+/g;
    const hashtagRegex = /#[\w]+/g;
    const mentionRegex = /@[a-zA-Z0-9]([a-zA-Z0-9_-]{1,18}[a-zA-Z0-9])?/g;
    
    count += (description.match(urlRegex) || []).length;
    count += (description.match(hashtagRegex) || []).length;
    
    // Only count valid mentions
    const mentionMatches = description.match(mentionRegex) || [];
    count += mentionMatches.filter(mention => 
      USERNAME_REGEX.test(mention.slice(1))
    ).length;
    
    return count;
  };

  const interactiveCount = countInteractiveElements();

  if (!description) {
    return (
      <section className="bg-card rounded-xl shadow-inner p-4 border">
        <h3 className="text-lg font-semibold mb-2">Description</h3>
        <p className="text-muted-foreground italic">No description provided.</p>
      </section>
    );
  }

  return (
    <section 
      className="bg-card rounded-xl shadow-inner p-4 border hover:bg-secondary/30 transition-colors cursor-pointer group"
      onClick={() => {
        if (!isExpanded) {
          setIsExpanded(true);
        }
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold">Description</h3>
        {!isExpanded && interactiveCount > 0 && (
          <div className="flex items-center gap-2 text-xs">
            <div className="flex items-center gap-1 bg-primary/10 text-primary px-2 py-1 rounded-full">
              <span className="font-medium">{interactiveCount}</span>
              <span>interactive</span>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
              <Hash size={12} />
              <AtSign size={12} />
              <ExternalLink size={12} />
            </div>
          </div>
        )}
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
          {transformDescriptionAlternative(description, navigate)}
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
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded(!isExpanded);
            }}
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

      {/* Interactive Elements Legend when expanded */}
      {isExpanded && interactiveCount > 0 && (
        <div className="mt-3 pt-3 border-t border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Hash size={12} className="text-purple-500" />
                <span>Click to search hashtag</span>
              </div>
              <div className="flex items-center gap-1">
                <AtSign size={12} className="text-green-500" />
                <span>Click to visit profile</span>
              </div>
              <div className="flex items-center gap-1">
                <ExternalLink size={12} className="text-blue-500" />
                <span>External link</span>
              </div>
            </div>
            <div className="text-xs text-muted-foreground">
              {interactiveCount} interactive element{interactiveCount !== 1 ? 's' : ''}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}