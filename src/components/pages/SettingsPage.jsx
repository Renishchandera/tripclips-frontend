import { useState, useEffect } from "react";
import AccountSettings from "../Settings/AccountSettings";
import PrivacySettings from "../Settings/PrivacySettings";
import NotificationSettings from "../Settings/NotificationsSettings";
import PlaybackSettings from "../Settings/PlaybackSettings";
import AppearanceSettings from "../Settings/AppearanceSettings";
import ConnectedServices from "../Settings/ConnectedServices";
import SubscriptionBilling from "../Settings/SubscriptionBilling";
import DangerZone from "../Settings/DangerZone";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useSearchParams } from "react-router";

export default function SettingsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState("account");

  // Get active tab from query string
  useEffect(() => {
    const tabFromUrl = searchParams.get("tab");
    if (tabFromUrl && [
      "account", "privacy", "notifications", "playback", 
      "appearance", "connected", "billing", "danger"
    ].includes(tabFromUrl)) {
      setActiveTab(tabFromUrl);
    }
  }, [searchParams]);

  // Update URL when tab changes
  const handleTabChange = (value) => {
    setActiveTab(value);
    setSearchParams({ tab: value });
  };

  return (
    <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent mb-3">
          Settings
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Manage your account, privacy, notifications, and preferences in one place.
        </p>
      </header>

      <main className="w-full">
        <Tabs 
          value={activeTab} 
          onValueChange={handleTabChange} 
          className="w-full space-y-8"
        >
          {/* Horizontal Tab List - Top */}
          <div className="w-full">
            <TabsList className="flex w-full p-1 bg-muted/30 rounded-lg border border-border overflow-x-auto">
              <TabsTrigger 
                value="account" 
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all duration-200"
              >
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                <span>Account</span>
              </TabsTrigger>
              
              {/* Uncomment these as you implement the components */}
              {/* <TabsTrigger 
                value="privacy" 
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all duration-200"
              >
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span>Privacy</span>
              </TabsTrigger>
              
              <TabsTrigger 
                value="notifications" 
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all duration-200"
              >
                <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                <span>Notifications</span>
              </TabsTrigger>
              
              <TabsTrigger 
                value="playback" 
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all duration-200"
              >
                <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                <span>Playback</span>
              </TabsTrigger> */}
              
              <TabsTrigger 
                value="appearance" 
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all duration-200"
              >
                <div className="w-2 h-2 rounded-full bg-pink-500"></div>
                <span>Appearance</span>
              </TabsTrigger>
              
              {/* <TabsTrigger 
                value="connected" 
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all duration-200"
              >
                <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                <span>Services</span>
              </TabsTrigger>
              
              <TabsTrigger 
                value="billing" 
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all duration-200"
              >
                <div className="w-2 h-2 rounded-full bg-red-500"></div>
                <span>Billing</span>
              </TabsTrigger>
              
              <TabsTrigger 
                value="danger" 
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all duration-200 text-destructive data-[state=active]:text-destructive"
              >
                <div className="w-2 h-2 rounded-full bg-destructive"></div>
                <span>Danger Zone</span>
              </TabsTrigger> */}
            </TabsList>
          </div>

          {/* Tab Contents - Below Tabs */}
          <div className="w-full">
            <div className="bg-background rounded-lg border border-border p-6 lg:p-8">
              <TabsContent value="account" className="m-0">
                <AccountSettings />
              </TabsContent>
              
              <TabsContent value="privacy" className="m-0">
                <PrivacySettings />
              </TabsContent>
              
              <TabsContent value="notifications" className="m-0">
                <NotificationSettings />
              </TabsContent>
              
              <TabsContent value="playback" className="m-0">
                <PlaybackSettings />
              </TabsContent>
              
              <TabsContent value="appearance" className="m-0">
                <AppearanceSettings />
              </TabsContent>
              
              <TabsContent value="connected" className="m-0">
                <ConnectedServices />
              </TabsContent>
              
              <TabsContent value="billing" className="m-0">
                <SubscriptionBilling />
              </TabsContent>
              
              <TabsContent value="danger" className="m-0">
                <DangerZone />
              </TabsContent>
            </div>
          </div>
        </Tabs>
      </main>
    </section>
  );
}