// components/admin/AdminSettings.jsx
import React, { useState, useEffect } from 'react';
import { Save, RefreshCw, Shield, Bell, Globe, Database, Cpu, Mail } from 'lucide-react';

const AdminSettings = () => {
  const [settings, setSettings] = useState({
    // Platform Settings
    siteName: 'TravelCast',
    siteDescription: 'Discover amazing travel experiences',
    maintenanceMode: false,
    userRegistration: true,
    videoUpload: true,
    
    // Content Settings
    maxVideoSize: 500,
    allowedFormats: ['mp4', 'mov', 'avi'],
    autoApproveVideos: false,
    contentModeration: true,
    
    // Email Settings
    emailNotifications: true,
    adminEmails: ['admin@travelcast.com'],
    
    // Performance
    cacheEnabled: true,
    cdnEnabled: false,
    imageOptimization: true
  });

  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setSaveMessage('Settings saved successfully!');
    setIsSaving(false);
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleReset = () => {
    // Reset to default settings
    setSettings({
      siteName: 'TravelCast',
      siteDescription: 'Discover amazing travel experiences',
      maintenanceMode: false,
      userRegistration: true,
      videoUpload: true,
      maxVideoSize: 500,
      allowedFormats: ['mp4', 'mov', 'avi'],
      autoApproveVideos: false,
      contentModeration: true,
      emailNotifications: true,
      adminEmails: ['admin@travelcast.com'],
      cacheEnabled: true,
      cdnEnabled: false,
      imageOptimization: true
    });
  };

  const updateSetting = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Admin Settings</h1>
          <p className="text-muted-foreground mt-1">Configure platform settings and preferences</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={handleReset}
            className="px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors flex items-center"
          >
            <RefreshCw size={16} className="mr-2" />
            Reset
          </button>
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors flex items-center disabled:opacity-50"
          >
            <Save size={16} className="mr-2" />
            {isSaving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>

      {saveMessage && (
        <div className="p-4 bg-green-100 text-green-700 rounded-lg">
          {saveMessage}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Navigation */}
        <div className="lg:col-span-1">
          <div className="bg-card rounded-xl p-4 border border-border sticky top-6">
            <nav className="space-y-2">
              <a href="#general" className="block px-3 py-2 rounded-lg hover:bg-muted transition-colors font-medium">
                <Globe size={16} className="inline mr-2" />
                General
              </a>
              <a href="#content" className="block px-3 py-2 rounded-lg hover:bg-muted transition-colors font-medium">
                <Database size={16} className="inline mr-2" />
                Content
              </a>
              <a href="#security" className="block px-3 py-2 rounded-lg hover:bg-muted transition-colors font-medium">
                <Shield size={16} className="inline mr-2" />
                Security
              </a>
              <a href="#notifications" className="block px-3 py-2 rounded-lg hover:bg-muted transition-colors font-medium">
                <Bell size={16} className="inline mr-2" />
                Notifications
              </a>
              <a href="#performance" className="block px-3 py-2 rounded-lg hover:bg-muted transition-colors font-medium">
                <Cpu size={16} className="inline mr-2" />
                Performance
              </a>
            </nav>
          </div>
        </div>

        {/* Settings Forms */}
        <div className="lg:col-span-2 space-y-6">
          {/* General Settings */}
          <section id="general" className="bg-card rounded-xl p-6 border border-border">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <Globe size={20} className="mr-2" />
              General Settings
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Site Name</label>
                <input
                  type="text"
                  value={settings.siteName}
                  onChange={(e) => updateSetting('siteName', e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Site Description</label>
                <textarea
                  value={settings.siteDescription}
                  onChange={(e) => updateSetting('siteDescription', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <label className="block text-sm font-medium">Maintenance Mode</label>
                  <p className="text-sm text-muted-foreground">Temporarily disable the site for maintenance</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.maintenanceMode}
                  onChange={(e) => updateSetting('maintenanceMode', e.target.checked)}
                  className="w-4 h-4 text-primary rounded focus:ring-primary"
                />
              </div>
            </div>
          </section>

          {/* Content Settings */}
          <section id="content" className="bg-card rounded-xl p-6 border border-border">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <Database size={20} className="mr-2" />
              Content Settings
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <label className="block text-sm font-medium">User Registration</label>
                  <p className="text-sm text-muted-foreground">Allow new users to register</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.userRegistration}
                  onChange={(e) => updateSetting('userRegistration', e.target.checked)}
                  className="w-4 h-4 text-primary rounded focus:ring-primary"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <label className="block text-sm font-medium">Video Upload</label>
                  <p className="text-sm text-muted-foreground">Allow users to upload videos</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.videoUpload}
                  onChange={(e) => updateSetting('videoUpload', e.target.checked)}
                  className="w-4 h-4 text-primary rounded focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Max Video Size (MB)</label>
                <input
                  type="number"
                  value={settings.maxVideoSize}
                  onChange={(e) => updateSetting('maxVideoSize', parseInt(e.target.value))}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <label className="block text-sm font-medium">Auto-approve Videos</label>
                  <p className="text-sm text-muted-foreground">Automatically approve new video uploads</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.autoApproveVideos}
                  onChange={(e) => updateSetting('autoApproveVideos', e.target.checked)}
                  className="w-4 h-4 text-primary rounded focus:ring-primary"
                />
              </div>
            </div>
          </section>

          {/* Security Settings */}
          <section id="security" className="bg-card rounded-xl p-6 border border-border">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <Shield size={20} className="mr-2" />
              Security Settings
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <label className="block text-sm font-medium">Content Moderation</label>
                  <p className="text-sm text-muted-foreground">Enable content reporting and moderation</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.contentModeration}
                  onChange={(e) => updateSetting('contentModeration', e.target.checked)}
                  className="w-4 h-4 text-primary rounded focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Admin Email Addresses</label>
                <textarea
                  value={settings.adminEmails.join(', ')}
                  onChange={(e) => updateSetting('adminEmails', e.target.value.split(',').map(email => email.trim()))}
                  placeholder="Enter email addresses separated by commas"
                  rows={3}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
          </section>

          {/* Performance Settings */}
          <section id="performance" className="bg-card rounded-xl p-6 border border-border">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <Cpu size={20} className="mr-2" />
              Performance Settings
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <label className="block text-sm font-medium">Cache Enabled</label>
                  <p className="text-sm text-muted-foreground">Enable caching for better performance</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.cacheEnabled}
                  onChange={(e) => updateSetting('cacheEnabled', e.target.checked)}
                  className="w-4 h-4 text-primary rounded focus:ring-primary"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <label className="block text-sm font-medium">CDN Enabled</label>
                  <p className="text-sm text-muted-foreground">Use CDN for content delivery</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.cdnEnabled}
                  onChange={(e) => updateSetting('cdnEnabled', e.target.checked)}
                  className="w-4 h-4 text-primary rounded focus:ring-primary"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <label className="block text-sm font-medium">Image Optimization</label>
                  <p className="text-sm text-muted-foreground">Automatically optimize uploaded images</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.imageOptimization}
                  onChange={(e) => updateSetting('imageOptimization', e.target.checked)}
                  className="w-4 h-4 text-primary rounded focus:ring-primary"
                />
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;