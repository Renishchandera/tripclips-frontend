// src/components/pages/UserTrailPage.jsx
import { useEffect, useState } from "react";
import UploadedVideos from "../UploadedVideos";
import LikedVideos from "../LikedVideos";
import WatchHistory from "../WatchHistory";
import AccountInfo from "../AccountInfo";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import TrailHeader from "../TrailHeader";
import { useUser } from "../hooks/useUser";
import { Loader2 } from "lucide-react";
import { useAppSelector } from "../hooks/redux";

export default function UserTrailPage() {
  const [activeTab, setActiveTab] = useState("uploads");
  // const { user, loading, error, updateUser } = useUser();

  const {user, isLoading, error} = useAppSelector((state) => state.auth);
  console.log(user, "From The Redux Store");
  console.log("User data:", user);
  if (isLoading) {
    return (
      <main className="min-h-screen w-full p-6 bg-background text-foreground flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Loading your trail...</p>
        </div>
      </main>
    );
  }

  if (error || !user) {
    return (
      <main className="min-h-screen w-full p-6 bg-background text-foreground flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-bold text-destructive mb-2">Error loading your trail</h2>
          <p className="text-muted-foreground">{error || "User data not available"}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen w-full p-6 bg-background text-foreground">
      {/* Header */}
      <header className="mb-6">
        <h1 className="text-3xl font-extrabold mb-2">My Trail</h1>
        <p className="text-muted-foreground">
          Manage your uploaded videos, likes, history, and account settings.
        </p>
      </header>

      <TrailHeader trailData={user} isCurrentUser={true} />

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="flex gap-1 mb-6 border-b border-border bg-muted rounded-md shadow-sm overflow-x-auto">
          {["uploads", 
          // "liked", 
          // "history", 
          "account"
          ].map((tabKey) => {
            const labelMap = {
              uploads: "Uploads",
              liked: "Liked Videos",
              history: "Watch History",
              account: "Account Info",
            };
            return (
              <TabsTrigger
                key={tabKey}
                value={tabKey}
                className={`flex-1 text-center py-2 px-4 rounded-md transition-colors whitespace-nowrap
                  ${activeTab === tabKey
                    ? "bg-primary text-primary shadow"
                    : "text-foreground hover:bg-muted-foreground/50"
                  }`}
              >
                {labelMap[tabKey]}
              </TabsTrigger>
            );
          })}
        </TabsList>

        <div className="space-y-6">
          <TabsContent value="uploads">
            <UploadedVideos />
          </TabsContent>
          <TabsContent value="liked">
            <LikedVideos />
          </TabsContent>
          <TabsContent value="history">
            <WatchHistory />
          </TabsContent>
          <TabsContent value="account">
            <AccountInfo currentUserInfo={user}/>
          </TabsContent>
        </div>
      </Tabs>
    </main>
  );
}