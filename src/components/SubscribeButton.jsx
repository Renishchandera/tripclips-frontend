import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import api from "../components/utils/axiosInstance";
import { toast, Toaster } from "sonner";

export default function SubscribeButton({ channelId, initialSubscribed }) {
  const [subscribed, setSubscribed] = useState(initialSubscribed);

  const handleSubscribe = useCallback(async () => {
    setSubscribed(prev => {
      const newSubscribed = !prev;

      // optimistic UI update
      (async () => {
        try {
          if (newSubscribed) {
            await api.post(`/subscriptions/${channelId}/subscribe`);
          } else {
            await api.delete(`/subscriptions/${channelId}/unsubscribe`);
          }
        } catch (e) {
          console.error(e.message);
          toast.error(e.message);
          // rollback on error
          setSubscribed(prev);
        }
      })();

      return newSubscribed;
    });
  }, [channelId]);

  return (
    <>
    <Button variant={subscribed ? "outline" : "default"}
      onClick={handleSubscribe}
      className={`px-4 py-2 rounded-lg transition ${
        subscribed
          ? "bg-gray-300 text-gray-800"
          : "bg-primary text-primary-foreground hover:brightness-105"
      }`}
    >
      {subscribed ? "Subscribed" : "Subscribe"}

    </Button>
    <Toaster position="botton-right" richColors closeButton/>
    </>
  );
}
