"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Upload, Video, Users, CheckCircle2, X, FilePlus } from "lucide-react";

type ServiceType = "image_to_video" | "virtual_assistant";

const serviceOptions = [
  {
    id: "image_to_video" as ServiceType,
    icon: Video,
    title: "Image to Video Rendering",
    description:
      "Upload property photos and we'll create a professional cinematic video.",
  },
  {
    id: "virtual_assistant" as ServiceType,
    icon: Users,
    title: "Virtual Assistant Service",
    description:
      "Request help with scheduling, listings, social media, or any admin task.",
  },
];

export default function RequestsPage() {
  const [serviceType, setServiceType] = useState<ServiceType | null>(null);
  const [formData, setFormData] = useState({
    property_name: "",
    notes: "",
  });
  const [files, setFiles] = useState<File[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!serviceType) return;
    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex items-center justify-center min-h-[60vh]"
      >
        <div className="text-center max-w-md">
          <div className="w-24 h-24 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-12 h-12 text-emerald-600" />
          </div>
          <h2 className="font-display text-3xl font-bold text-elev8-navy mb-3">
            Request Submitted!
          </h2>
          <p className="text-elev8-gray mb-8">
            Your request for{" "}
            <strong className="text-elev8-navy">{formData.property_name}</strong>{" "}
            has been received. Our team will start working on it shortly and
            notify you with updates.
          </p>
          <button
            onClick={() => {
              setSubmitted(false);
              setServiceType(null);
              setFormData({ property_name: "", notes: "" });
              setFiles([]);
            }}
            className="px-6 py-3 bg-elev8-blue text-white font-semibold rounded-xl hover:bg-elev8-blue-dark transition-colors"
          >
            Submit Another Request
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl"
    >
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-elev8-navy mb-2">
          New Service Request
        </h1>
        <p className="text-elev8-gray">
          Submit a request for video rendering or virtual assistance.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Step 1: Service Type */}
        <div>
          <h2 className="font-semibold text-elev8-navy mb-4 flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-elev8-blue text-white text-xs font-bold flex items-center justify-center">
              1
            </span>
            Select Service Type
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {serviceOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setServiceType(option.id)}
                className={`text-left p-5 rounded-2xl border-2 transition-all duration-200 ${
                  serviceType === option.id
                    ? "border-elev8-blue bg-elev8-blue-pale"
                    : "border-elev8-gray-mid hover:border-elev8-blue/40 bg-white"
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3 ${
                    serviceType === option.id
                      ? "bg-elev8-blue"
                      : "bg-elev8-gray-light"
                  }`}
                >
                  <option.icon
                    className={`w-5 h-5 ${
                      serviceType === option.id ? "text-white" : "text-elev8-gray"
                    }`}
                  />
                </div>
                <div
                  className={`font-semibold mb-1 ${
                    serviceType === option.id
                      ? "text-elev8-blue"
                      : "text-elev8-navy"
                  }`}
                >
                  {option.title}
                </div>
                <div className="text-elev8-gray text-xs leading-relaxed">
                  {option.description}
                </div>
              </button>
            ))}
          </div>
        </div>

        {serviceType && (
          <>
            {/* Step 2: Property Details */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h2 className="font-semibold text-elev8-navy mb-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-elev8-blue text-white text-xs font-bold flex items-center justify-center">
                  2
                </span>
                Property & Request Details
              </h2>
              <div className="space-y-4 bg-white p-6 rounded-2xl border border-elev8-gray-mid/40">
                <div>
                  <label className="block text-sm font-medium text-elev8-navy mb-2">
                    Property Name *
                  </label>
                  <input
                    type="text"
                    value={formData.property_name}
                    onChange={(e) =>
                      setFormData((p) => ({
                        ...p,
                        property_name: e.target.value,
                      }))
                    }
                    required
                    placeholder="e.g., Lakefront Villa, 123 Beach Drive"
                    className="w-full px-4 py-3 rounded-xl border border-elev8-gray-mid focus:outline-none focus:ring-2 focus:ring-elev8-blue/30 focus:border-elev8-blue transition-colors text-elev8-navy placeholder:text-elev8-gray/50"
                  />
                </div>

                {/* Image upload for video rendering */}
                {serviceType === "image_to_video" && (
                  <div>
                    <label className="block text-sm font-medium text-elev8-navy mb-2">
                      Property Images
                    </label>
                    <label className="flex flex-col items-center justify-center w-full h-36 border-2 border-dashed border-elev8-gray-mid hover:border-elev8-blue/50 rounded-xl cursor-pointer transition-colors hover:bg-elev8-blue-pale/20">
                      <Upload className="w-6 h-6 text-elev8-gray mb-2" />
                      <span className="text-sm text-elev8-gray">
                        Click to upload images
                      </span>
                      <span className="text-xs text-elev8-gray/60 mt-1">
                        PNG, JPG, HEIC up to 20MB each
                      </span>
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>
                    {files.length > 0 && (
                      <div className="mt-3 space-y-2">
                        {files.map((file, i) => (
                          <div
                            key={i}
                            className="flex items-center justify-between px-3 py-2 bg-elev8-gray-light rounded-lg text-sm"
                          >
                            <span className="text-elev8-navy truncate max-w-xs">
                              {file.name}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeFile(i)}
                              className="text-elev8-gray hover:text-red-500 ml-2 transition-colors"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-elev8-navy mb-2">
                    Notes & Instructions
                  </label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, notes: e.target.value }))
                    }
                    rows={4}
                    placeholder={
                      serviceType === "image_to_video"
                        ? "Describe the style, music preference, branding notes..."
                        : "Describe the tasks you need help with..."
                    }
                    className="w-full px-4 py-3 rounded-xl border border-elev8-gray-mid focus:outline-none focus:ring-2 focus:ring-elev8-blue/30 focus:border-elev8-blue transition-colors text-elev8-navy placeholder:text-elev8-gray/50 resize-none"
                  />
                </div>
              </div>
            </motion.div>

            {/* Submit */}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              type="submit"
              disabled={loading || !formData.property_name}
              className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-elev8-blue hover:bg-elev8-blue-dark disabled:opacity-60 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl hover:shadow-elev8-blue/20"
            >
              {loading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <FilePlus className="w-4 h-4" />
                  Submit Request
                </>
              )}
            </motion.button>
          </>
        )}
      </form>
    </motion.div>
  );
}
