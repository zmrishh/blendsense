"use client";

import { useState, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { Camera, AlertCircle, RefreshCw, Lightbulb } from "lucide-react";
import { useDropzone } from "react-dropzone";
import { CameraCapture } from "@/components/upload/camera-capture";
import { cn } from "@/lib/utils";
import { UPLOAD_ACCEPTED_TYPES, UPLOAD_MAX_SIZE_BYTES } from "@/lib/constants";
import type { UploadState } from "@/lib/types";

const FUN_STEPS = [
  { emoji: "📸", text: "Securing your photo..." },
  { emoji: "🔍", text: "Mapping your face..." },
  { emoji: "💄", text: "Reading your makeup zones..." },
  { emoji: "✨", text: "Checking blend quality..." },
  { emoji: "🎨", text: "Analyzing your style..." },
  { emoji: "🪄", text: "Cooking up your results..." },
] as const;

const UPLOAD_ERRORS: Record<string, string> = {
  "file-too-large":    "That photo is over 10 MB — try a smaller one.",
  "file-invalid-type": "JPEG, PNG or WebP only please!",
  "too-many-files":    "One photo at a time ✌️",
};

const TIPS = [
  { emoji: "💡", text: "Good lighting = better analysis. Natural light or ring light works best." },
  { emoji: "😐", text: "Face the camera straight-on for symmetry scoring to be accurate." },
  { emoji: "📸", text: "No filters — we need to see the actual makeup, not a smoothed version." },
  { emoji: "🖼️", text: "Crop close to your face so all makeup zones are clearly visible." },
  { emoji: "🔒", text: "Your photo is auto-deleted immediately after analysis. Privacy-first." },
] as const;

type UploadTab = "photo" | "camera" | "tips";

export default function UploadPage() {
  const router = useRouter();
  const [activeTab, setActiveTab]       = useState<UploadTab>("photo");
  const [uploadState, setUploadState]   = useState<UploadState>({ status: "idle", progress: 0 });
  const [preview, setPreview]           = useState<string | null>(null);
  const [showCamera, setShowCamera]     = useState(false);
  const [currentStep, setCurrentStep]   = useState(0);
  const [dropError, setDropError]       = useState<string | null>(null);
  const previewUrlRef = useRef<string | null>(null);

  const runAnalysis = useCallback(async (file: File) => {
    setDropError(null);
    setUploadState({ status: "uploading", progress: 0 });

    const ticker = setInterval(() => {
      setUploadState((p) => p.progress < 80 ? { ...p, progress: p.progress + 12 } : p);
    }, 250);

    try {
      const formData = new FormData();
      formData.append("file", file);
      const uploadRes = await fetch("/api/upload", { method: "POST", body: formData });
      clearInterval(ticker);

      if (!uploadRes.ok) {
        const err = await uploadRes.json();
        setUploadState({ status: "error", progress: 0, error: err.code });
        return;
      }

      const uploadData = await uploadRes.json();
      setUploadState({ status: "processing", progress: 0 });

      let step = 0;
      const stepTimer = setInterval(() => {
        step = Math.min(step + 1, FUN_STEPS.length - 1);
        setCurrentStep(step);
      }, 900);

      const analyzeRes = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageUrl: uploadData.imageUrl, publicId: uploadData.publicId }),
      });
      clearInterval(stepTimer);

      if (!analyzeRes.ok) {
        const err = await analyzeRes.json();
        setUploadState({ status: "error", progress: 0, error: err.code });
        return;
      }

      const { analysis } = await analyzeRes.json();
      sessionStorage.setItem(`analysis:${analysis.id}`, JSON.stringify(analysis));
      setUploadState({ status: "done", progress: 100 });
      toast.success("Done! ✨");
      router.push(`/results/${analysis.id}`);
    } catch {
      clearInterval(ticker);
      setUploadState({ status: "error", progress: 0, error: "UPLOAD_FAILED" });
    }
  }, [router]);

  const onDrop = useCallback((accepted: File[], rejected: import("react-dropzone").FileRejection[]) => {
    setDropError(null);
    if (rejected.length > 0) {
      setDropError(UPLOAD_ERRORS[rejected[0]?.errors[0]?.code] ?? "That file didn't work, try another.");
      return;
    }
    const file = accepted[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    previewUrlRef.current = url;
    setPreview(url);
    runAnalysis(file);
  }, [runAnalysis]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: Object.fromEntries(UPLOAD_ACCEPTED_TYPES.map((t) => [t, []])),
    maxFiles: 1,
    maxSize: UPLOAD_MAX_SIZE_BYTES,
    disabled: uploadState.status === "uploading" || uploadState.status === "processing",
    noClick: uploadState.status !== "idle" && uploadState.status !== "error",
  });

  const isProcessing = uploadState.status === "uploading" || uploadState.status === "processing";
  const step = FUN_STEPS[currentStep];

  const reset = () => {
    if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
    previewUrlRef.current = null;
    setPreview(null);
    setUploadState({ status: "idle", progress: 0 });
    setCurrentStep(0);
    setDropError(null);
    setActiveTab("photo");
  };

  if (showCamera) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16 px-4">
        <div className="w-full max-w-sm">
          <CameraCapture
            onCapture={(file) => {
              setShowCamera(false);
              const url = URL.createObjectURL(file);
              if (previewUrlRef.current) URL.revokeObjectURL(previewUrlRef.current);
              previewUrlRef.current = url;
              setPreview(url);
              runAnalysis(file);
            }}
            onClose={() => setShowCamera(false)}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 pt-16 pb-8">
      {/* Ambient glow */}
      <div className="fixed inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] blob opacity-20"
          style={{ background: "radial-gradient(circle, rgba(232,213,183,0.15) 0%, transparent 70%)" }}
        />
      </div>

      <div className="relative w-full max-w-lg">

        {/* Page heading */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <p className="font-mono-ui text-[9px] uppercase tracking-widest text-muted-foreground/40 mb-2">
            http://blendsense.ai/upload
          </p>
          <h1 className="serif-display text-3xl sm:text-4xl text-white">
            Drop your look.
          </h1>
          <p className="text-muted-foreground text-sm mt-2">
            Get AI makeup technique feedback in seconds.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">

          {/* IDLE / TAB STATE — folder-card */}
          {(uploadState.status === "idle" || uploadState.status === "error") && (
            <motion.div
              key="idle"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="folder-card"
            >
              {/* Folder tabs */}
              <div className="folder-tabs" role="tablist" aria-label="Upload options">
                {(["photo", "camera", "tips"] as UploadTab[]).map((tab) => {
                  const labels: Record<UploadTab, string> = {
                    photo:  "Your Photo",
                    camera: "Camera",
                    tips:   "Tips",
                  };
                  return (
                    <button
                      key={tab}
                      role="tab"
                      aria-selected={activeTab === tab}
                      aria-controls={`tab-panel-${tab}`}
                      className={cn("folder-tab", activeTab === tab && "folder-tab-active")}
                      onClick={() => setActiveTab(tab)}
                    >
                      {labels[tab]}
                    </button>
                  );
                })}
              </div>

              {/* Folder body */}
              <div className="folder-body">
                {/* Address bar chrome */}
                <div className="address-bar" aria-hidden="true">
                  <span className="address-bar-label">Address</span>
                  <span className="address-bar-url">
                    {activeTab === "photo"
                      ? "http://blendsense.ai/upload/photo"
                      : activeTab === "camera"
                      ? "http://blendsense.ai/upload/camera"
                      : "http://blendsense.ai/upload/tips"}
                  </span>
                </div>

                {/* Tab: Your Photo */}
                {activeTab === "photo" && (
                  <div id="tab-panel-photo" role="tabpanel" className="p-5">
                    <div
                      {...getRootProps()}
                      className={cn(
                        "relative flex flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed cursor-pointer transition-all duration-300 py-16 px-6 select-none",
                        isDragActive
                          ? "border-[#e8d5b7] bg-[rgba(232,213,183,0.06)] scale-[1.01]"
                          : "border-[rgba(255,255,255,0.1)] hover:border-[rgba(232,213,183,0.3)] hover:bg-[rgba(232,213,183,0.02)]"
                      )}
                    >
                      <input {...getInputProps()} />
                      <motion.div
                        animate={isDragActive ? { scale: 1.15, rotate: -5 } : { scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        className="text-4xl"
                      >
                        {isDragActive ? "🎯" : "💄"}
                      </motion.div>
                      <div className="text-center">
                        <p className="font-semibold text-sm mb-1">
                          {isDragActive ? "Drop it!" : "Drop your photo here"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          or tap to browse your gallery
                        </p>
                      </div>
                      {isDragActive && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="absolute inset-0 rounded-2xl pointer-events-none"
                          style={{ background: "radial-gradient(circle at 50% 50%, rgba(232,213,183,0.08) 0%, transparent 70%)" }}
                        />
                      )}
                    </div>

                    {/* Drop error */}
                    <AnimatePresence>
                      {dropError && (
                        <motion.div
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="mt-3 flex items-center gap-2.5 p-3 rounded-xl border border-destructive/30 bg-destructive/5 text-xs text-destructive"
                        >
                          <AlertCircle className="size-3.5 shrink-0" />
                          {dropError}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Error state retry */}
                    {uploadState.status === "error" && (
                      <div className="mt-3 flex flex-col items-center gap-3">
                        <p className="text-xs text-muted-foreground">
                          {uploadState.error === "ANALYSIS_FAILED"
                            ? "The AI hit a snag — give it another shot."
                            : uploadState.error === "AI_UNAVAILABLE"
                            ? "AI is taking a quick break — try again in a moment."
                            : "Upload didn't work. Check your connection."}
                        </p>
                        <button
                          onClick={reset}
                          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[rgba(232,213,183,0.1)] border border-[rgba(232,213,183,0.2)] text-xs font-medium text-[#e8d5b7] hover:bg-[rgba(232,213,183,0.15)] transition-colors"
                        >
                          <RefreshCw className="size-3.5" />
                          Try again
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* Tab: Camera */}
                {activeTab === "camera" && (
                  <div id="tab-panel-camera" role="tabpanel" className="p-8 flex flex-col items-center gap-5 text-center">
                    <div className="text-4xl">📱</div>
                    <div>
                      <p className="font-semibold text-sm mb-1">Use your camera</p>
                      <p className="text-xs text-muted-foreground">
                        Take a selfie directly — works best in good lighting with face centered.
                      </p>
                    </div>
                    <button
                      onClick={() => setShowCamera(true)}
                      className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-[rgba(232,213,183,0.08)] border border-[rgba(232,213,183,0.2)] text-sm font-medium text-[#e8d5b7] hover:bg-[rgba(232,213,183,0.14)] transition-colors"
                    >
                      <Camera className="size-4" />
                      Open camera
                    </button>
                  </div>
                )}

                {/* Tab: Tips */}
                {activeTab === "tips" && (
                  <div id="tab-panel-tips" role="tabpanel" className="p-5">
                    <div className="flex flex-col gap-2">
                      {TIPS.map((tip, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.07 }}
                          className="flex items-start gap-3 p-3 rounded-xl bg-[rgba(255,255,255,0.025)] border border-[rgba(255,255,255,0.05)]"
                        >
                          <span className="text-lg flex-shrink-0">{tip.emoji}</span>
                          <p className="text-xs text-muted-foreground leading-relaxed">{tip.text}</p>
                        </motion.div>
                      ))}
                    </div>
                    <button
                      onClick={() => setActiveTab("photo")}
                      className="w-full mt-4 py-2.5 rounded-xl text-xs font-medium font-mono-ui uppercase tracking-widest text-[#e8d5b7] bg-[rgba(232,213,183,0.06)] border border-[rgba(232,213,183,0.12)] hover:bg-[rgba(232,213,183,0.1)] transition-colors"
                    >
                      <Lightbulb className="size-3 inline mr-1.5" />
                      Got it — upload my photo ✦
                    </button>
                  </div>
                )}

                {/* Catalog strip at bottom */}
                <div className="catalog-strip" aria-hidden="true">
                  <span>JPEG · PNG · WEBP</span>
                  <span className="catalog-strip-sep">|</span>
                  <span>Max 10 MB</span>
                  <span className="catalog-strip-sep">|</span>
                  <span>Auto-deleted after analysis</span>
                </div>
              </div>
            </motion.div>
          )}

          {/* PROCESSING STATE */}
          {isProcessing && (
            <motion.div
              key="processing"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="folder-card"
            >
              <div className="folder-tabs">
                <span className="folder-tab folder-tab-active">Analyzing</span>
              </div>
              <div className="folder-body">
                <div className="address-bar" aria-hidden="true">
                  <span className="address-bar-label">Status</span>
                  <span className="address-bar-url">
                    {uploadState.status === "uploading"
                      ? "http://blendsense.ai/upload/securing..."
                      : "http://blendsense.ai/analyze/processing..."}
                  </span>
                </div>
                <div className="p-8 flex flex-col items-center gap-6">
                  {preview && (
                    <div className="relative">
                      <div className="size-32 rounded-full overflow-hidden border-4 border-[rgba(232,213,183,0.2)]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={preview} alt="Analyzing" className="w-full h-full object-cover" />
                      </div>
                      <svg className="absolute inset-0 size-32 -rotate-90 animate-spin" style={{ animationDuration: "2s" }}>
                        <circle cx="64" cy="64" r="58"
                          fill="none" stroke="rgba(232,213,183,0.5)" strokeWidth="3"
                          strokeDasharray="25 340" strokeLinecap="round"
                        />
                      </svg>
                    </div>
                  )}

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentStep}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="text-center"
                    >
                      <div className="text-3xl mb-2">{step.emoji}</div>
                      <p className="font-medium text-sm">{step.text}</p>
                    </motion.div>
                  </AnimatePresence>

                  <div className="flex gap-1.5">
                    {FUN_STEPS.map((_, i) => (
                      <motion.div
                        key={i}
                        className="rounded-full"
                        animate={{
                          width: i === currentStep ? 20 : 6,
                          background: i <= currentStep ? "#e8d5b7" : "rgba(255,255,255,0.15)",
                        }}
                        style={{ height: 5 }}
                        transition={{ duration: 0.3 }}
                      />
                    ))}
                  </div>
                </div>
                <div className="catalog-strip" aria-hidden="true">
                  <span>Privacy-first processing</span>
                  <span className="catalog-strip-sep">|</span>
                  <span>Auto-deleted on complete</span>
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>

        <p className="text-center font-mono-ui text-[9px] uppercase tracking-widest text-muted-foreground/30 mt-6">
          Technique only · Never attractiveness · Privacy-first
        </p>
      </div>
    </div>
  );
}
