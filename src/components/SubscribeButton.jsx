// src/components/SubscribeButton.jsx
import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { subscriptionService } from "./services/subscriptionService";
import { toast } from "sonner";
import { Check, UserPlus, Sparkles } from "lucide-react";

export default function SubscribeButton({ channelId, initialSubscribed, isCurrentUser = false }) {
  const [subscribed, setSubscribed] = useState(initialSubscribed);
  const [loading, setLoading] = useState(false);
  const [showSparkles, setShowSparkles] = useState(false);

  const handleSubscribe = useCallback(async () => {
    if (loading) return;
    
    // Prevent subscribing to own channel
    if (isCurrentUser) {
      toast.error("You cannot subscribe to your own channel");
      return;
    }

    const previousState = subscribed;
    const newSubscribed = !previousState;
    const isSubscribing = newSubscribed;
    
    // Show sparkle effect only when subscribing
    if (isSubscribing) {
      setShowSparkles(true);
      setTimeout(() => setShowSparkles(false), 1200);
    }

    // Optimistic UI update
    setSubscribed(newSubscribed);
    setLoading(true);

    try {
      if (isSubscribing) {
        await subscriptionService.subscribeToChannel(channelId);
        toast.success("Subscribed successfully! 🎉", {
          description: "You'll be notified when they post new content"
        });
      } else {
        await subscriptionService.unsubscribeFromChannel(channelId);
        toast.success("Unsubscribed");
      }
    } catch (error) {
      // Rollback on error
      setSubscribed(previousState);
      console.error("Subscription error:", error);

      const errorMessage = error.response?.data?.message || 
                          error.message || 
                          (isSubscribing ? "Failed to subscribe" : "Failed to unsubscribe");
      
      if (error.response?.status === 400) {
        toast.error("Cannot subscribe to your own channel");
      } else if (error.response?.status === 404) {
        toast.error("Channel not found");
      } else {
        toast.error(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  }, [channelId, subscribed, loading, isCurrentUser]);

  // Don't show subscribe button for own channel
  if (isCurrentUser) {
    return null;
  }

  return (
    <div className="relative">
      {/* Enhanced sparkle effect for subscribing */}
      {showSparkles && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="absolute animate-ping">
            <Sparkles size={14} className="text-blue-400" />
          </div>
          <div className="absolute animate-bounce delay-100">
            <Sparkles size={12} className="text-green-400" />
          </div>
          <div className="absolute animate-pulse delay-200">
            <Sparkles size={10} className="text-purple-400" />
          </div>
        </div>
      )}
      
      <Button
        variant={subscribed ? "outline" : "default"}
        size="sm"
        onClick={handleSubscribe}
        disabled={loading}
        className={`
          relative px-5 py-2 h-9 rounded-full transition-all duration-300 flex items-center gap-2 font-medium
          overflow-hidden
          ${loading ? "opacity-80 cursor-not-allowed" : "cursor-pointer"}
          ${
            subscribed 
              ? "border-border bg-transparent text-foreground hover:bg-muted/80" 
              : "bg-primary text-primary-foreground hover:bg-primary/90 shadow-md hover:shadow-lg transform hover:scale-[1.02] active:scale-[0.98]"
          }
        `}
      >
        {/* Ripple effect background for subscribe */}
        {!subscribed && !loading && (
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/60 opacity-0 hover:opacity-100 transition-opacity duration-300" />
        )}
        
        {/* Loading spinner */}
        {loading ? (
          <div className={`w-4 h-4 border-2 rounded-full animate-spin ${
            subscribed ? "border-muted-foreground border-t-transparent" : "border-primary-foreground/70 border-t-transparent"
          }`} />
        ) : subscribed ? (
          <Check size={16} className="flex-shrink-0" />
        ) : (
          <UserPlus size={16} className="flex-shrink-0" />
        )}
        
        {/* Text with smooth transition */}
        <span className={`relative transition-all duration-200 ${
          loading ? "opacity-70" : "opacity-100"
        } ${subscribed ? "text-muted-foreground" : "text-primary-foreground"}`}>
          {loading 
            ? (subscribed ? "..." : "...") 
            : (subscribed ? "Subscribed" : "Subscribe")
          }
        </span>

        {/* Subtle shine effect on hover for subscribe */}
        {!subscribed && !loading && (
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-100%] hover:translate-x-[100%] transition-transform duration-1000" />
        )}
      </Button>
    </div>
  );
}