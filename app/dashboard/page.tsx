"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  FilePlus,
  FolderOpen,
  Clock,
  CheckCircle2,
  TrendingUp,
  ArrowRight,
  Video,
  Users,
  Bell,
} from "lucide-react";

const stats = [
  {
    icon: Clock,
    label: "Pending",
    value: "3",
    color: "text-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-200",
  },
  {
    icon: TrendingUp,
    label: "In Progress",
    value: "2",
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
  },
  {
    icon: CheckCircle2,
    label: "Completed",
    value: "8",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
  },
  {
    icon: FolderOpen,
    label: "Files Ready",
    value: "12",
    color: "text-purple-600",
    bg: "bg-purple-50",
    border: "border-purple-200",
  },
];

const recentRequests = [
  {
    id: "REQ-001",
    property: "Lakefront Villa, Miami",
    type: "Image to Video",
    status: "completed",
    date: "Mar 8, 2026",
  },
  {
    id: "REQ-002",
    property: "Downtown Condo Complex",
    type: "Virtual Assistant",
    status: "in_progress",
    date: "Mar 7, 2026",
  },
  {
    id: "REQ-003",
    property: "Beachside Bungalow",
    type: "Image to Video",
    status: "pending",
    date: "Mar 6, 2026",
  },
  {
    id: "REQ-004",
    property: "Mountain Retreat Estate",
    type: "Listing Management",
    status: "completed",
    date: "Mar 4, 2026",
  },
];

const statusMap: Record<string, { label: string; classes: string }> = {
  pending: {
    label: "Pending",
    classes: "bg-amber-50 text-amber-700 border border-amber-200",
  },
  in_progress: {
    label: "In Progress",
    classes: "bg-blue-50 text-blue-700 border border-blue-200",
  },
  completed: {
    label: "Completed",
    classes: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  },
};

const notifications = [
  {
    icon: CheckCircle2,
    text: "Your video for Lakefront Villa is ready to download.",
    time: "2 hours ago",
    color: "text-emerald-600",
  },
  {
    icon: Bell,
    text: "Your VA has completed the listing update for Downtown Condo.",
    time: "Yesterday",
    color: "text-elev8-blue",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: "easeOut" },
  }),
};

export default function DashboardPage() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
      className="space-y-8"
    >
      {/* Header */}
      <motion.div variants={fadeUp}>
        <h1 className="font-display text-3xl font-bold text-elev8-navy">
          Welcome back 👋
        </h1>
        <p className="text-elev8-gray mt-1">
          Here&rsquo;s an overview of your ELEV8 VA activity.
        </p>
      </motion.div>

      {/* Quick Actions */}
      <motion.div variants={fadeUp} custom={1} className="grid sm:grid-cols-2 gap-4">
        <Link
          href="/dashboard/requests"
          className="group flex items-center gap-4 p-5 bg-elev8-blue rounded-2xl text-white hover:bg-elev8-blue-dark transition-colors shadow-lg hover:shadow-xl hover:shadow-elev8-blue/20"
        >
          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
            <Video className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <div className="font-semibold">Request Video Render</div>
            <div className="text-white/70 text-sm">Upload photos, get a cinematic video</div>
          </div>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Link>

        <Link
          href="/dashboard/requests"
          className="group flex items-center gap-4 p-5 bg-white rounded-2xl border-2 border-elev8-gray-mid hover:border-elev8-blue/30 transition-all duration-300 hover:shadow-lg"
        >
          <div className="w-12 h-12 rounded-xl bg-elev8-blue-pale flex items-center justify-center">
            <Users className="w-6 h-6 text-elev8-blue" />
          </div>
          <div className="flex-1">
            <div className="font-semibold text-elev8-navy">Request VA Service</div>
            <div className="text-elev8-gray text-sm">Get expert virtual assistance</div>
          </div>
          <ArrowRight className="w-5 h-5 text-elev8-gray group-hover:text-elev8-blue group-hover:translate-x-1 transition-all" />
        </Link>
      </motion.div>

      {/* Stats */}
      <motion.div variants={fadeUp} custom={2} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`p-5 rounded-2xl border ${stat.border} ${stat.bg}`}
          >
            <stat.icon className={`w-5 h-5 ${stat.color} mb-3`} />
            <div className={`font-display text-3xl font-bold ${stat.color} mb-1`}>
              {stat.value}
            </div>
            <div className="text-sm text-elev8-gray">{stat.label}</div>
          </div>
        ))}
      </motion.div>

      {/* Recent Requests */}
      <motion.div variants={fadeUp} custom={3}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-bold text-xl text-elev8-navy">
            Recent Requests
          </h2>
          <Link
            href="/dashboard/requests"
            className="text-sm text-elev8-blue hover:text-elev8-blue-dark font-medium flex items-center gap-1"
          >
            View All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-elev8-gray-mid/40 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-elev8-gray-mid/40 bg-elev8-gray-light/50">
                  <th className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider text-elev8-gray">
                    Request
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider text-elev8-gray">
                    Type
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider text-elev8-gray">
                    Status
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider text-elev8-gray">
                    Date
                  </th>
                  <th className="px-6 py-3" />
                </tr>
              </thead>
              <tbody>
                {recentRequests.map((req, i) => {
                  const status = statusMap[req.status];
                  return (
                    <tr
                      key={req.id}
                      className="border-b border-elev8-gray-mid/20 last:border-0 hover:bg-elev8-gray-light/30 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="font-medium text-elev8-navy text-sm">
                          {req.property}
                        </div>
                        <div className="text-elev8-gray/60 text-xs font-mono mt-0.5">
                          {req.id}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-elev8-gray">
                        {req.type}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${status.classes}`}
                        >
                          {status.label}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-elev8-gray">
                        {req.date}
                      </td>
                      <td className="px-6 py-4">
                        <Link
                          href={`/dashboard/files`}
                          className="text-xs text-elev8-blue hover:text-elev8-blue-dark font-medium"
                        >
                          {req.status === "completed" ? "Download" : "View"}
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>

      {/* Notifications */}
      <motion.div variants={fadeUp} custom={4}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-bold text-xl text-elev8-navy">
            Recent Notifications
          </h2>
          <Link
            href="/dashboard/notifications"
            className="text-sm text-elev8-blue hover:text-elev8-blue-dark font-medium flex items-center gap-1"
          >
            View All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="space-y-3">
          {notifications.map((n, i) => (
            <div
              key={i}
              className="flex items-start gap-4 p-4 bg-white rounded-2xl border border-elev8-gray-mid/40"
            >
              <div className="w-9 h-9 rounded-xl bg-elev8-gray-light flex items-center justify-center flex-shrink-0">
                <n.icon className={`w-4 h-4 ${n.color}`} />
              </div>
              <div className="flex-1">
                <p className="text-sm text-elev8-navy">{n.text}</p>
                <p className="text-xs text-elev8-gray mt-1">{n.time}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
