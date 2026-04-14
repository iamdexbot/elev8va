"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { User, Lock, Bell, Save, CheckCircle2 } from "lucide-react";

export default function SettingsPage() {
  const [profile, setProfile] = useState({
    name: "John Smith",
    email: "john@realestate.com",
    phone: "+1 (555) 000-0000",
    company: "Smith Realty Group",
  });
  const [saved, setSaved] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await new Promise((r) => setTimeout(r, 800));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl space-y-8"
    >
      <div>
        <h1 className="font-display text-3xl font-bold text-elev8-navy mb-2">
          Account Settings
        </h1>
        <p className="text-elev8-gray">Manage your profile and preferences.</p>
      </div>

      {/* Profile */}
      <div className="bg-white rounded-2xl border border-elev8-gray-mid/40 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 rounded-xl bg-elev8-blue-pale flex items-center justify-center">
            <User className="w-4 h-4 text-elev8-blue" />
          </div>
          <h2 className="font-display font-bold text-lg text-elev8-navy">
            Profile Information
          </h2>
        </div>

        {/* Avatar */}
        <div className="flex items-center gap-5 mb-6 pb-6 border-b border-elev8-gray-mid/40">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-elev8-blue to-indigo-500 flex items-center justify-center text-white font-bold text-2xl">
            J
          </div>
          <div>
            <button className="px-4 py-2 text-sm font-medium border border-elev8-gray-mid rounded-xl hover:border-elev8-blue hover:text-elev8-blue transition-colors">
              Change Photo
            </button>
            <p className="text-elev8-gray/60 text-xs mt-1">
              JPG, PNG up to 5MB
            </p>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-elev8-navy mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, name: e.target.value }))
                }
                className="w-full px-4 py-3 rounded-xl border border-elev8-gray-mid focus:outline-none focus:ring-2 focus:ring-elev8-blue/30 focus:border-elev8-blue transition-colors text-elev8-navy"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-elev8-navy mb-2">
                Company
              </label>
              <input
                type="text"
                value={profile.company}
                onChange={(e) =>
                  setProfile((p) => ({ ...p, company: e.target.value }))
                }
                className="w-full px-4 py-3 rounded-xl border border-elev8-gray-mid focus:outline-none focus:ring-2 focus:ring-elev8-blue/30 focus:border-elev8-blue transition-colors text-elev8-navy"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-elev8-navy mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={profile.email}
              onChange={(e) =>
                setProfile((p) => ({ ...p, email: e.target.value }))
              }
              className="w-full px-4 py-3 rounded-xl border border-elev8-gray-mid focus:outline-none focus:ring-2 focus:ring-elev8-blue/30 focus:border-elev8-blue transition-colors text-elev8-navy"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-elev8-navy mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              value={profile.phone}
              onChange={(e) =>
                setProfile((p) => ({ ...p, phone: e.target.value }))
              }
              className="w-full px-4 py-3 rounded-xl border border-elev8-gray-mid focus:outline-none focus:ring-2 focus:ring-elev8-blue/30 focus:border-elev8-blue transition-colors text-elev8-navy"
            />
          </div>
          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-3 bg-elev8-blue text-white font-semibold rounded-xl hover:bg-elev8-blue-dark transition-colors"
          >
            {saved ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                Saved!
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                Save Changes
              </>
            )}
          </button>
        </form>
      </div>

      {/* Password */}
      <div className="bg-white rounded-2xl border border-elev8-gray-mid/40 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 rounded-xl bg-elev8-blue-pale flex items-center justify-center">
            <Lock className="w-4 h-4 text-elev8-blue" />
          </div>
          <h2 className="font-display font-bold text-lg text-elev8-navy">
            Change Password
          </h2>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-elev8-navy mb-2">
              Current Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl border border-elev8-gray-mid focus:outline-none focus:ring-2 focus:ring-elev8-blue/30 focus:border-elev8-blue transition-colors text-elev8-navy placeholder:text-elev8-gray/50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-elev8-navy mb-2">
              New Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl border border-elev8-gray-mid focus:outline-none focus:ring-2 focus:ring-elev8-blue/30 focus:border-elev8-blue transition-colors text-elev8-navy placeholder:text-elev8-gray/50"
            />
          </div>
          <button className="flex items-center gap-2 px-6 py-3 border-2 border-elev8-gray-mid text-elev8-navy font-semibold rounded-xl hover:border-elev8-blue hover:text-elev8-blue transition-colors">
            Update Password
          </button>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-white rounded-2xl border border-elev8-gray-mid/40 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 rounded-xl bg-elev8-blue-pale flex items-center justify-center">
            <Bell className="w-4 h-4 text-elev8-blue" />
          </div>
          <h2 className="font-display font-bold text-lg text-elev8-navy">
            Notification Preferences
          </h2>
        </div>
        <div className="space-y-4">
          {[
            { label: "Email when request is complete", default: true },
            { label: "Email when file is ready to download", default: true },
            { label: "Email for VA updates", default: false },
            { label: "Promotional emails", default: false },
          ].map((pref) => (
            <label
              key={pref.label}
              className="flex items-center justify-between py-3 border-b border-elev8-gray-mid/30 last:border-0 cursor-pointer"
            >
              <span className="text-elev8-navy text-sm">{pref.label}</span>
              <div className="relative">
                <input
                  type="checkbox"
                  defaultChecked={pref.default}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-elev8-gray-mid rounded-full peer peer-checked:bg-elev8-blue transition-colors" />
                <div className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform peer-checked:translate-x-5" />
              </div>
            </label>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
