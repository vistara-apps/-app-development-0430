import { useState } from 'react';
import { Card } from './Card';
import { Button } from './Button';
import { Input } from './Input';
import { Settings as SettingsIcon, User, Bell, Link, CreditCard, Shield } from 'lucide-react';

export function Settings() {
  const [activeTab, setActiveTab] = useState('profile');
  const [settings, setSettings] = useState({
    profile: {
      name: 'John Doe',
      email: 'john.doe@example.com',
      company: 'Creative Agency',
      timezone: 'UTC-5'
    },
    notifications: {
      contentReminders: true,
      performanceAlerts: true,
      weeklyReports: true,
      emailNotifications: true
    },
    integrations: {
      instagram: { connected: true, username: '@johndoe' },
      linkedin: { connected: true, username: 'John Doe' },
      tiktok: { connected: false, username: '' },
      youtube: { connected: false, username: '' },
      twitter: { connected: true, username: '@johndoe' }
    }
  });

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'integrations', label: 'Integrations', icon: Link },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'privacy', label: 'Privacy', icon: Shield }
  ];

  const platforms = [
    { id: 'instagram', name: 'Instagram', color: 'bg-pink-500' },
    { id: 'linkedin', name: 'LinkedIn', color: 'bg-blue-600' },
    { id: 'tiktok', name: 'TikTok', color: 'bg-gray-800' },
    { id: 'youtube', name: 'YouTube', color: 'bg-red-600' },
    { id: 'twitter', name: 'X (Twitter)', color: 'bg-gray-700' }
  ];

  const handleInputChange = (section, field, value) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleToggle = (section, field) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: !prev[section][field]
      }
    }));
  };

  const renderProfileTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Profile Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Full Name"
            value={settings.profile.name}
            onChange={(e) => handleInputChange('profile', 'name', e.target.value)}
          />
          <Input
            label="Email Address"
            type="email"
            value={settings.profile.email}
            onChange={(e) => handleInputChange('profile', 'email', e.target.value)}
          />
          <Input
            label="Company"
            value={settings.profile.company}
            onChange={(e) => handleInputChange('profile', 'company', e.target.value)}
          />
          <div className="space-y-2">
            <label className="block text-sm font-medium text-text-primary">Timezone</label>
            <select
              value={settings.profile.timezone}
              onChange={(e) => handleInputChange('profile', 'timezone', e.target.value)}
              className="w-full px-3 py-2 bg-primary border border-border rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-accent/50"
            >
              <option value="UTC-8">UTC-8 (Pacific)</option>
              <option value="UTC-7">UTC-7 (Mountain)</option>
              <option value="UTC-6">UTC-6 (Central)</option>
              <option value="UTC-5">UTC-5 (Eastern)</option>
              <option value="UTC+0">UTC+0 (GMT)</option>
            </select>
          </div>
        </div>
      </div>
      
      <div className="flex gap-3">
        <Button>Save Changes</Button>
        <Button variant="outline">Cancel</Button>
      </div>
    </div>
  );

  const renderNotificationsTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Notification Preferences</h3>
        <div className="space-y-4">
          {[
            { key: 'contentReminders', label: 'Content creation reminders', description: 'Get notified when it\'s time to create new content' },
            { key: 'performanceAlerts', label: 'Performance alerts', description: 'Receive alerts when content performs exceptionally well or poorly' },
            { key: 'weeklyReports', label: 'Weekly reports', description: 'Get weekly summaries of your content performance' },
            { key: 'emailNotifications', label: 'Email notifications', description: 'Receive notifications via email' }
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between p-4 bg-primary/30 rounded-lg">
              <div>
                <h4 className="font-medium text-text-primary">{item.label}</h4>
                <p className="text-sm text-text-secondary mt-1">{item.description}</p>
              </div>
              <button
                onClick={() => handleToggle('notifications', item.key)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  settings.notifications[item.key] ? 'bg-accent' : 'bg-border'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    settings.notifications[item.key] ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderIntegrationsTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Platform Integrations</h3>
        <div className="space-y-4">
          {platforms.map((platform) => {
            const integration = settings.integrations[platform.id];
            return (
              <div key={platform.id} className="flex items-center justify-between p-4 bg-primary/30 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 ${platform.color} rounded-lg flex items-center justify-center text-white font-bold text-sm`}>
                    {platform.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-medium text-text-primary">{platform.name}</h4>
                    <p className="text-sm text-text-secondary">
                      {integration.connected ? `Connected as ${integration.username}` : 'Not connected'}
                    </p>
                  </div>
                </div>
                <Button 
                  variant={integration.connected ? "outline" : "primary"}
                  size="sm"
                >
                  {integration.connected ? 'Disconnect' : 'Connect'}
                </Button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderBillingTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Subscription</h3>
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="font-medium text-text-primary">Pro Plan</h4>
              <p className="text-text-secondary text-sm">$29/month</p>
            </div>
            <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">Active</span>
          </div>
          <p className="text-text-secondary text-sm mb-4">Next billing date: February 15, 2024</p>
          <div className="flex gap-3">
            <Button variant="outline">Change Plan</Button>
            <Button variant="outline">Cancel Subscription</Button>
          </div>
        </Card>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Payment Method</h3>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded flex items-center justify-center text-white text-xs font-bold">
                VISA
              </div>
              <div>
                <p className="font-medium text-text-primary">•••• •••• •••• 4242</p>
                <p className="text-text-secondary text-sm">Expires 12/26</p>
              </div>
            </div>
            <Button variant="outline" size="sm">Update</Button>
          </div>
        </Card>
      </div>
    </div>
  );

  const renderPrivacyTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Privacy & Security</h3>
        <div className="space-y-4">
          <Card className="p-4">
            <h4 className="font-medium text-text-primary mb-2">Data Export</h4>
            <p className="text-text-secondary text-sm mb-3">Download your content data and analytics</p>
            <Button variant="outline" size="sm">Export Data</Button>
          </Card>
          
          <Card className="p-4">
            <h4 className="font-medium text-text-primary mb-2">Account Deletion</h4>
            <p className="text-text-secondary text-sm mb-3">Permanently delete your account and all associated data</p>
            <Button variant="destructive" size="sm">Delete Account</Button>
          </Card>

          <Card className="p-4">
            <h4 className="font-medium text-text-primary mb-2">Privacy Policy</h4>
            <p className="text-text-secondary text-sm mb-3">Review our privacy policy and terms of service</p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">Privacy Policy</Button>
              <Button variant="outline" size="sm">Terms of Service</Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile': return renderProfileTab();
      case 'notifications': return renderNotificationsTab();
      case 'integrations': return renderIntegrationsTab();
      case 'billing': return renderBillingTab();
      case 'privacy': return renderPrivacyTab();
      default: return renderProfileTab();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Settings</h1>
        <p className="text-text-secondary mt-1">Manage your account and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Settings Navigation */}
        <div className="lg:col-span-1">
          <Card className="p-4">
            <nav className="space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-left transition-all ${
                      activeTab === tab.id
                        ? 'bg-accent text-white'
                        : 'text-text-secondary hover:text-text-primary hover:bg-primary/50'
                    }`}
                  >
                    <Icon size={18} />
                    <span className="text-sm">{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </Card>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-3">
          <Card className="p-6">
            {renderTabContent()}
          </Card>
        </div>
      </div>
    </div>
  );
}