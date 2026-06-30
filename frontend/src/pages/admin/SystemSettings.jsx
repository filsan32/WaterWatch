"use client"

import { useState, useEffect } from "react"
import api from "../../utils/api"
import toast from "react-hot-toast"
import { FiDollarSign, FiBell, FiShield, FiSave } from "react-icons/fi"

function SystemSettings() {
  const [settings, setSettings] = useState({
    waterRatePerUnit: 50,
    billingCycleDay: 1,
    dueDateDays: 30,
    overdueGraceDays: 7,
    notifyBeforeDue: 5,
    enableSmsNotifications: true,
    enableEmailNotifications: true,
  })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      const response = await api.get("/admin/settings")
      const settingsMap = {}
      response.data.forEach((s) => {
        settingsMap[s.key] = s.value
      })
      setSettings((prev) => ({ ...prev, ...settingsMap }))
    } catch (error) {
      console.error("Failed to fetch settings:", error)
    }
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      // Save each setting
      for (const [key, value] of Object.entries(settings)) {
        await api.put(`/admin/settings/${key}`, { value })
      }
      toast.success("Settings saved successfully")
    } catch (error) {
      toast.error("Failed to save settings")
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">System Settings</h2>
        <p className="text-slate-600 dark:text-slate-400 mt-1">Configure system-wide settings</p>
      </div>

      {/* Billing Settings */}
      <div className="card p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
            <FiDollarSign className="w-5 h-5 text-green-600 dark:text-green-400" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Billing Settings</h3>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Water Rate per Unit (KES)
            </label>
            <input
              type="number"
              value={settings.waterRatePerUnit}
              onChange={(e) => setSettings({ ...settings, waterRatePerUnit: Number(e.target.value) })}
              className="input-field"
              min="1"
            />
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Amount charged per unit of water consumed</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Billing Cycle Day
            </label>
            <select
              value={settings.billingCycleDay}
              onChange={(e) => setSettings({ ...settings, billingCycleDay: Number(e.target.value) })}
              className="input-field"
            >
              {Array.from({ length: 28 }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  Day {i + 1}
                </option>
              ))}
            </select>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Day of month when bills are generated</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Due Date (Days after bill generation)
            </label>
            <input
              type="number"
              value={settings.dueDateDays}
              onChange={(e) => setSettings({ ...settings, dueDateDays: Number(e.target.value) })}
              className="input-field"
              min="7"
              max="60"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Overdue Grace Period (Days)
            </label>
            <input
              type="number"
              value={settings.overdueGraceDays}
              onChange={(e) => setSettings({ ...settings, overdueGraceDays: Number(e.target.value) })}
              className="input-field"
              min="0"
              max="30"
            />
          </div>
        </div>
      </div>

      {/* Notification Settings */}
      <div className="card p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
            <FiBell className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Notification Settings</h3>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Notify Before Due Date (Days)
            </label>
            <input
              type="number"
              value={settings.notifyBeforeDue}
              onChange={(e) => setSettings({ ...settings, notifyBeforeDue: Number(e.target.value) })}
              className="input-field"
              min="1"
              max="14"
            />
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
            <div>
              <p className="font-medium text-slate-900 dark:text-white">SMS Notifications</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Send SMS alerts to users</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.enableSmsNotifications}
                onChange={(e) => setSettings({ ...settings, enableSmsNotifications: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-slate-600 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-600 peer-checked:bg-primary-500"></div>
            </label>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
            <div>
              <p className="font-medium text-slate-900 dark:text-white">Email Notifications</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Send email alerts to users</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.enableEmailNotifications}
                onChange={(e) => setSettings({ ...settings, enableEmailNotifications: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-slate-600 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-600 peer-checked:bg-primary-500"></div>
            </label>
          </div>
        </div>
      </div>

      {/* M-Pesa Config (Read Only) */}
      <div className="card p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg">
            <FiShield className="w-5 h-5 text-amber-600 dark:text-amber-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">M-Pesa Configuration</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Read-only for security</p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
            <span className="text-slate-600 dark:text-slate-400">Shortcode</span>
            <span className="font-mono text-slate-900 dark:text-white">174379</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
            <span className="text-slate-600 dark:text-slate-400">Environment</span>
            <span className="font-medium text-slate-900 dark:text-white">Sandbox</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
            <span className="text-slate-600 dark:text-slate-400">Callback URL</span>
            <span className="font-mono text-xs text-slate-900 dark:text-white">Configured</span>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button onClick={handleSave} disabled={saving} className="btn-primary flex items-center gap-2">
          {saving ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <FiSave className="w-5 h-5" />
              Save Settings
            </>
          )}
        </button>
      </div>
    </div>
  )
}

export default SystemSettings
