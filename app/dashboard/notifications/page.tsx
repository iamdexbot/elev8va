"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Bell, CheckCircle2, Video, Users, Check } from "lucide-react";

const mockNotifications = [
  {
    id: "1",
    icon: CheckCircle2,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    title: "Video Ready",
    message: "Your cinematic video for Lakefront Villa is ready to download.",
    time: "2 hours ago",
    read: false,
  },
  {
    id: "2",
    icon: Users,
    color: "text-elev8-blue",
    bg: "bg-elev8-blue-pale",
    title: "VA Task Completed",
    message: "Your VA has completed the listing update for Downtown Condo Complex.",
    time: "Yesterday at 3:45 PM",
    read: false,
  },
  {
    id: "3",
    icon: Video,
    color: "text-purple-600",
    bg: "bg-purple-50",
    title: "Request In Progress",
    message: "We've started working on your video for Beachside Bungalow.",
    time: "Mar 7, 2026",
    read: true,
  },
  {
    id: "4",
    icon: Bell,
    color: "text-amber-600",
    bg: "bg-amber-50",
    title: "New Message from Your VA",
    message: "Your VA has a quick question about the transaction coordination for Mountain Estate.",
    time: "Mar 6, 2026",
    read: true,
  },
];

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(mockNotifications);

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const markRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-elev8-navy mb-1">
            Notifications
          </h1>
          <p className="text-elev8-gray">
            {unreadCount > 0
              ? `${unreadCount} unread notification${unreadCount !== 1 ? "s" : ""}`
              : "All caught up!"}
          </p>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAllRead}
            className="flex items-center gap-2 text-sm text-elev8-blue hover:text-elev8-blue-dark font-medium transition-colors"
          >
            <Check className="w-4 h-4" />
            Mark all read
          </button>
        )}
      </div>

      <div className="space-y-3">
        {notifications.map((n, i) => (
          <motion.div
            key={n.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            onClick={() => markRead(n.id)}
            className={`flex items-start gap-4 p-5 rounded-2xl border cursor-pointer transition-all duration-200 ${
              n.read
                ? "bg-white border-elev8-gray-mid/40 hover:border-elev8-blue/20"
                : "bg-elev8-blue-pale border-elev8-blue/20 hover:border-elev8-blue/40"
            }`}
          >
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${n.bg}`}
            >
              <n.icon className={`w-5 h-5 ${n.color}`} />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between gap-4 mb-0.5">
                <span className="font-semibold text-elev8-navy text-sm">
                  {n.title}
                </span>
                {!n.read && (
                  <span className="w-2 h-2 rounded-full bg-elev8-blue flex-shrink-0" />
                )}
              </div>
              <p className="text-elev8-gray text-sm leading-relaxed">
                {n.message}
              </p>
              <p className="text-elev8-gray/50 text-xs mt-1.5">{n.time}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
