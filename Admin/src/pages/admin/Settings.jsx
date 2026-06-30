import React, { useState, useEffect } from 'react';
import { 
  Save, 
  Bell, 
  Shield, 
  Database, 
  Mail,
  Users,
  Globe,
  Key,
  RefreshCw,
  Download,
  Upload
} from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-hot-toast';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [loading, setLoading] = useState(false);
  const [settings, setSettings] = useState({
    general: {
      siteName: 'AquaWatch',
      siteDescription: 'Garissa County Water Management',
      timezone: 'Africa/Nairobi',
      dateFormat: 'DD/MM/YYYY',
      language: 'en',
      maintenanceMode: false
    },
    notifications: {
      emailNotifications: true,
      smsNotifications: true,
      pushNotifications: true,
      reportAlerts: true,
      systemAlerts: true,
      userAlerts: true,
      alertThreshold: 10
    },
    security: {
      requireTwoFactor: false,
      sessionTimeout: 30,
      maxLoginAttempts: 5,
      passwordExpiry: 90,
      ipWhitelist: '',
      auditLogging: true
    },
    email: {
      smtpHost: 'smtp.gmail.com',
      smtpPort: 587,
      smtpUser: '',
      smtpPassword: '',
      fromEmail: 'noreply@aquawatch.co.ke',
      fromName: 'AquaWatch System'
    },
    backup: {
      autoBackup: true,
      backupFrequency: 'daily',
      backupTime: '02:00',
      keepBackups: 30,
      backupLocation: 'cloud',
      lastBackup: null
    }
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/admin/settings');
      setSettings(response.data);
    } catch (error) {
      toast.error('Failed to load settings');
    } finally {
      setLoading(false);
    }
  };

  const saveSettings = async () => {
    try {
      setLoading(true);
      await axios.put('/api/admin/settings', settings);
      toast.success('Settings saved successfully');
    } catch (error) {
      toast.error('Failed to save settings');
    } finally {
      setLoading(false);
    }
  };

  const handleBackup = async () => {
    try {
      const response = await axios.post('/api/admin/backup');
      toast.success(`Backup created: ${response.data.filename}`);
      setSettings(prev => ({
        ...prev,
        backup: { ...prev.backup, lastBackup: new Date() }
      }));
    } catch (error) {
      toast.error('Failed to create backup');
    }
  };

  const handleRestore = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    if (!window.confirm('Are you sure you want to restore from backup? This will overwrite current data.')) {
      return;
    }

    try {
      const formData = new FormData();
      formData.append('backup', file);

      await axios.post('/api/admin/restore', formData);
      toast.success('System restored from backup');
      window.location.reload();
    } catch (error) {
      toast.error('Failed to restore from backup');
    }
  };

  const tabs = [
    { id: 'general', label: 'General', icon: <Globe size={20} /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell size={20} /> },
    { id: 'security', label: 'Security', icon: <Shield size={20} /> },
    { id: 'email', label: 'Email', icon: <Mail size={20} /> },
    { id: 'backup', label: 'Backup', icon: <Database size={20} /> },
  ];

  const renderGeneralSettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Site Name
          </label>
          <input
            type="text"
            value={settings.general.siteName}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              general: { ...prev.general, siteName: e.target.value }
            }))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Timezone
          </label>
          <select
            value={settings.general.timezone}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              general: { ...prev.general, timezone: e.target.value }
            }))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg"
          >
            <option value="Africa/Nairobi">Africa/Nairobi (EAT)</option>
            <option value="UTC">UTC</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Site Description
        </label>
        <textarea
          value={settings.general.siteDescription}
          onChange={(e) => setSettings(prev => ({
            ...prev,
            general: { ...prev.general, siteDescription: e.target.value }
          }))}
          rows={3}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg"
        />
      </div>

      <div className="flex items-center">
        <input
          type="checkbox"
          id="maintenanceMode"
          checked={settings.general.maintenanceMode}
          onChange={(e) => setSettings(prev => ({
            ...prev,
            general: { ...prev.general, maintenanceMode: e.target.checked }
          }))}
          className="h-4 w-4 text-blue-600 border-gray-300 rounded"
        />
        <label htmlFor="maintenanceMode" className="ml-2 block text-sm text-gray-700">
          Enable Maintenance Mode
        </label>
      </div>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email Notifications
            </label>
            <p className="text-sm text-gray-500">Send email alerts to users</p>
          </div>
          <input
            type="checkbox"
            checked={settings.notifications.emailNotifications}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              notifications: { ...prev.notifications, emailNotifications: e.target.checked }
            }))}
            className="h-6 w-11 rounded-full bg-gray-200 appearance-none cursor-pointer checked:bg-blue-600 transition-colors relative before:absolute before:top-1 before:left-1 before:bg-white before:rounded-full before:h-4 before:w-4 before:transition-transform checked:before:translate-x-5"
          />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              SMS Notifications
            </label>
            <p className="text-sm text-gray-500">Send SMS alerts to users</p>
          </div>
          <input
            type="checkbox"
            checked={settings.notifications.smsNotifications}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              notifications: { ...prev.notifications, smsNotifications: e.target.checked }
            }))}
            className="h-6 w-11 rounded-full bg-gray-200 appearance-none cursor-pointer checked:bg-blue-600 transition-colors relative before:absolute before:top-1 before:left-1 before:bg-white before:rounded-full before:h-4 before:w-4 before:transition-transform checked:before:translate-x-5"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Alert Threshold (Reports)
          </label>
          <input
            type="range"
            min="1"
            max="50"
            value={settings.notifications.alertThreshold}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              notifications: { ...prev.notifications, alertThreshold: parseInt(e.target.value) }
            }))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-sm text-gray-500 mt-1">
            <span>Send alert when reports exceed: {settings.notifications.alertThreshold}</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSecuritySettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Session Timeout (minutes)
          </label>
          <input
            type="number"
            min="5"
            max="480"
            value={settings.security.sessionTimeout}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              security: { ...prev.security, sessionTimeout: parseInt(e.target.value) }
            }))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Max Login Attempts
          </label>
          <input
            type="number"
            min="1"
            max="10"
            value={settings.security.maxLoginAttempts}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              security: { ...prev.security, maxLoginAttempts: parseInt(e.target.value) }
            }))}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          IP Whitelist (Optional)
        </label>
        <textarea
          value={settings.security.ipWhitelist}
          onChange={(e) => setSettings(prev => ({
            ...prev,
            security: { ...prev.security, ipWhitelist: e.target.value }
          }))}
          rows={3}
          placeholder="Enter IP addresses separated by commas"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg"
        />
        <p className="text-sm text-gray-500 mt-2">
          Leave empty to allow access from all IP addresses
        </p>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Two-Factor Authentication
            </label>
            <p className="text-sm text-gray-500">Require 2FA for admin access</p>
          </div>
          <input
            type="checkbox"
            checked={settings.security.requireTwoFactor}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              security: { ...prev.security, requireTwoFactor: e.target.checked }
            }))}
            className="h-6 w-11 rounded-full bg-gray-200 appearance-none cursor-pointer checked:bg-blue-600 transition-colors relative before:absolute before:top-1 before:left-1 before:bg-white before:rounded-full before:h-4 before:w-4 before:transition-transform checked:before:translate-x-5"
          />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Audit Logging
            </label>
            <p className="text-sm text-gray-500">Log all admin activities</p>
          </div>
          <input
            type="checkbox"
            checked={settings.security.auditLogging}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              security: { ...prev.security, auditLogging: e.target.checked }
            }))}
            className="h-6 w-11 rounded-full bg-gray-200 appearance-none cursor-pointer checked:bg-blue-600 transition-colors relative before:absolute before:top-1 before:left-1 before:bg-white before:rounded-full before:h-4 before:w-4 before:transition-transform checked:before:translate-x-5"
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">System Settings</h1>
          <p className="text-gray-600">Configure system preferences and security</p>
        </div>
        <div className="flex items-center space-x-4">
          <button
            onClick={saveSettings}
            disabled={loading}
            className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            <Save size={20} />
            <span>Save Settings</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        {/* Tabs */}
        <div className="border-b border-gray-200">
          <nav className="flex overflow-x-auto">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-4 border-b-2 font-medium whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-8">
          {loading ? (
            <div className="text-center py-12">
              <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading settings...</p>
            </div>
          ) : (
            <>
              {activeTab === 'general' && renderGeneralSettings()}
              {activeTab === 'notifications' && renderNotificationSettings()}
              {activeTab === 'security' && renderSecuritySettings()}
              {activeTab === 'email' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        SMTP Host
                      </label>
                      <input
                        type="text"
                        value={settings.email.smtpHost}
                        onChange={(e) => setSettings(prev => ({
                          ...prev,
                          email: { ...prev.email, smtpHost: e.target.value }
                        }))}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        SMTP Port
                      </label>
                      <input
                        type="number"
                        value={settings.email.smtpPort}
                        onChange={(e) => setSettings(prev => ({
                          ...prev,
                          email: { ...prev.email, smtpPort: parseInt(e.target.value) }
                        }))}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      From Email
                    </label>
                    <input
                      type="email"
                      value={settings.email.fromEmail}
                      onChange={(e) => setSettings(prev => ({
                        ...prev,
                        email: { ...prev.email, fromEmail: e.target.value }
                      }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                    />
                  </div>
                </div>
              )}
              {activeTab === 'backup' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-lg">Backup Status</h3>
                      <p className="text-gray-600">
                        Last backup: {settings.backup.lastBackup 
                          ? new Date(settings.backup.lastBackup).toLocaleString() 
                          : 'Never'}
                      </p>
                    </div>
                    <div className="flex space-x-4">
                      <button
                        onClick={handleBackup}
                        className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                      >
                        <Download size={20} />
                        <span>Create Backup</span>
                      </button>
                      <label className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">
                        <Upload size={20} />
                        <span>Restore Backup</span>
                        <input
                          type="file"
                          accept=".json,.sql"
                          onChange={handleRestore}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Backup Frequency
                      </label>
                      <select
                        value={settings.backup.backupFrequency}
                        onChange={(e) => setSettings(prev => ({
                          ...prev,
                          backup: { ...prev.backup, backupFrequency: e.target.value }
                        }))}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                      >
                        <option value="hourly">Hourly</option>
                        <option value="daily">Daily</option>
                        <option value="weekly">Weekly</option>
                        <option value="monthly">Monthly</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Backup Time
                      </label>
                      <input
                        type="time"
                        value={settings.backup.backupTime}
                        onChange={(e) => setSettings(prev => ({
                          ...prev,
                          backup: { ...prev.backup, backupTime: e.target.value }
                        }))}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Auto Backup
                      </label>
                      <p className="text-sm text-gray-500">Automatically create backups</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={settings.backup.autoBackup}
                      onChange={(e) => setSettings(prev => ({
                        ...prev,
                        backup: { ...prev.backup, autoBackup: e.target.checked }
                      }))}
                      className="h-6 w-11 rounded-full bg-gray-200 appearance-none cursor-pointer checked:bg-blue-600 transition-colors relative before:absolute before:top-1 before:left-1 before:bg-white before:rounded-full before:h-4 before:w-4 before:transition-transform checked:before:translate-x-5"
                    />
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-red-50 border border-red-200 rounded-xl p-6">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold text-red-800">Danger Zone</h3>
            <p className="text-red-600 mt-1">Irreversible actions. Proceed with caution.</p>
          </div>
          <div className="flex space-x-4">
            <button
              onClick={() => {
                if (window.confirm('This will clear all system caches. Continue?')) {
                  axios.post('/api/admin/clear-cache').then(() => {
                    toast.success('Cache cleared successfully');
                  });
                }
              }}
              className="flex items-center space-x-2 px-4 py-2 border border-red-300 text-red-700 rounded-lg hover:bg-red-50"
            >
              <RefreshCw size={20} />
              <span>Clear Cache</span>
            </button>
            <button
              onClick={() => {
                if (window.confirm('This will reset all settings to default. Continue?')) {
                  axios.post('/api/admin/reset-settings').then(() => {
                    toast.success('Settings reset successfully');
                    fetchSettings();
                  });
                }
              }}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
            >
              Reset All Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;