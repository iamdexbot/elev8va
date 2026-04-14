"use client";

import { motion } from "framer-motion";
import { Download, FileVideo, FileText, File, Eye } from "lucide-react";

const deliveredFiles = [
  {
    id: "1",
    name: "Lakefront Villa — Cinematic Tour.mp4",
    type: "video",
    size: "245 MB",
    request: "REQ-001",
    date: "Mar 8, 2026",
    status: "ready",
  },
  {
    id: "2",
    name: "Downtown Condo — Property Listing.mp4",
    type: "video",
    size: "187 MB",
    request: "REQ-004",
    date: "Mar 4, 2026",
    status: "ready",
  },
  {
    id: "3",
    name: "Transaction Report — Beachside Bungalow.pdf",
    type: "pdf",
    size: "1.2 MB",
    request: "REQ-005",
    date: "Mar 2, 2026",
    status: "ready",
  },
  {
    id: "4",
    name: "Social Media Content Pack — March 2026.zip",
    type: "archive",
    size: "32 MB",
    request: "REQ-006",
    date: "Mar 1, 2026",
    status: "ready",
  },
];

const fileIcons: Record<string, React.FC<{ className?: string }>> = {
  video: FileVideo,
  pdf: FileText,
  archive: File,
};

const fileColors: Record<string, string> = {
  video: "text-blue-600 bg-blue-50",
  pdf: "text-red-600 bg-red-50",
  archive: "text-amber-600 bg-amber-50",
};

export default function FilesPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div>
        <h1 className="font-display text-3xl font-bold text-elev8-navy mb-2">
          My Files
        </h1>
        <p className="text-elev8-gray">
          Download your completed deliverables — videos, documents, and reports.
        </p>
      </div>

      {/* Files grid */}
      <div className="grid sm:grid-cols-2 gap-4">
        {deliveredFiles.map((file, i) => {
          const Icon = fileIcons[file.type] || File;
          const colorClass = fileColors[file.type] || "text-gray-600 bg-gray-50";

          return (
            <motion.div
              key={file.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-white rounded-2xl border border-elev8-gray-mid/40 p-5 hover:border-elev8-blue/30 hover:shadow-md transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${colorClass}`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-elev8-navy text-sm leading-snug mb-1 truncate">
                    {file.name}
                  </div>
                  <div className="text-xs text-elev8-gray">
                    {file.size} · {file.date}
                  </div>
                  <div className="text-xs text-elev8-gray/60 font-mono mt-0.5">
                    {file.request}
                  </div>
                </div>
              </div>

              <div className="flex gap-2 mt-4">
                <button className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-elev8-blue text-white text-xs font-semibold rounded-lg hover:bg-elev8-blue-dark transition-colors">
                  <Download className="w-3.5 h-3.5" />
                  Download
                </button>
                {file.type === "video" && (
                  <button className="flex items-center justify-center gap-1.5 px-3 py-2 border border-elev8-gray-mid text-elev8-gray text-xs font-semibold rounded-lg hover:border-elev8-blue hover:text-elev8-blue transition-colors">
                    <Eye className="w-3.5 h-3.5" />
                    Preview
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {deliveredFiles.length === 0 && (
        <div className="text-center py-20">
          <div className="w-16 h-16 rounded-2xl bg-elev8-gray-light flex items-center justify-center mx-auto mb-4">
            <File className="w-8 h-8 text-elev8-gray" />
          </div>
          <p className="text-elev8-navy font-semibold mb-2">No files yet</p>
          <p className="text-elev8-gray text-sm">
            Completed deliverables will appear here.
          </p>
        </div>
      )}
    </motion.div>
  );
}
