import { useState } from "react";
import AccountSettings from "../Settings/AccountSettings";
import PrivacySettings from "../Settings/PrivacySettings";
import NotificationSettings from "../Settings/NotificationsSettings";
import PlaybackSettings from "../Settings/PlaybackSettings";
import AppearanceSettings from "../Settings/AppearanceSettings";
import ConnectedServices from "../Settings/ConnectedServices";
import SubscriptionBilling from "../Settings/SubscriptionBilling";
import DangerZone from "../Settings/DangerZone";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("account");

  return (
    <section className="flex flex-col items-center justify-start">
    
    <header className="mb-6">
        <h1 className="text-3xl font-extrabold text-foreground mb-2">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account, privacy, notifications, and preferences.
        </p>
      </header>
    <main className="min-h-screen p-6 w-full">

      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex flex-col md:flex-row gap-6">
        {/* Tab List */}
        <TabsList className="flex-col md:w-64 border-b md:border-b-0 md:border-r border-border space-y-2">
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="privacy">Privacy & Security</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="playback">Playback & Streaming</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
          <TabsTrigger value="connected">Connected Services</TabsTrigger>
          <TabsTrigger value="billing">Subscription & Billing</TabsTrigger>
          <TabsTrigger value="danger">Danger Zone</TabsTrigger>
        </TabsList>

        {/* Tab Contents */}
        <div className="flex-1">
          <TabsContent value="account"><AccountSettings /></TabsContent>
          <TabsContent value="privacy"><PrivacySettings /></TabsContent>
          <TabsContent value="notifications"><NotificationSettings /></TabsContent>
          <TabsContent value="playback"><PlaybackSettings /></TabsContent>
          <TabsContent value="appearance"><AppearanceSettings /></TabsContent>
          <TabsContent value="connected"><ConnectedServices /></TabsContent>
          <TabsContent value="billing"><SubscriptionBilling /></TabsContent>
          <TabsContent value="danger"><DangerZone /></TabsContent>
        </div>
      </Tabs>
    </main>
    </section>
  );
}