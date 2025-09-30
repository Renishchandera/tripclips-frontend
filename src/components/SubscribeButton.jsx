// src/components/SubscribeButton.jsx
import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { subscriptionService } from "./services/subscriptionService";
import { toast } from "sonner";
import { Check, UserPlus } from "lucide-react";

export default function SubscribeButton({ channelId, initialSubscribed, isCurrentUser = false }) {
  const [subscribed, setSubscribed] = useState(initialSubscribed);
  const [loading, setLoading] = useState(false);

  const handleSubscribe = useCallback(async () => {
    if (loading) return;
    
    // Prevent subscribing to own channel
    if (isCurrentUser) {
      toast.error("You cannot subscribe to your own channel");
      return;
    }

    const previousState = subscribed;
    const newSubscribed = !previousState;
    
    // Optimistic UI update
    setSubscribed(newSubscribed);
    setLoading(true);

    try {
      if (newSubscribed) {
        await subscriptionService.subscribeToChannel(channelId);
        toast.success("Subscribed successfully! 🎉");
      } else {
        await subscriptionService.unsubscribeFromChannel(channelId);
        toast.success("Unsubscribed");
      }
    } catch (error) {
      // Rollback on error
      setSubscribed(previousState);
      console.error("Subscription error:", error);

      // Better error message extraction
      const errorMessage = error.response?.data?.message || 
                          error.message || 
                          (newSubscribed ? "Failed to subscribe" : "Failed to unsubscribe");
      
      // Handle specific error cases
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
    <Button
      variant={subscribed ? "outline" : "default"}
      size="sm"
      onClick={handleSubscribe}
      disabled={loading}
      className={`relative px-6 py-2 rounded-full transition-all duration-200 flex items-center gap-2 font-medium ${
        loading ? "opacity-70 cursor-not-allowed" : "hover:scale-105 active:scale-95"
      } ${subscribed ? "border-green-500 text-green-600 hover:bg-green-50 dark:hover:bg-green-950" : ""}`}
    >
      {loading ? (
        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : subscribed ? (
        <Check size={16} />
      ) : (
        <UserPlus size={16} />
      )}
      
      <span className="transition-opacity duration-200">
        {loading ? (subscribed ? "..." : "...") : (subscribed ? "Subscribed" : "Subscribe")}
      </span>
    </Button>
  );
}