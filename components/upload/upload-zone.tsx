"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, ImageIcon, X, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import {
  UPLOAD_ACCEPTED_TYPES,
  UPLOAD_MAX_SIZE_BYTES,
  UPLOAD_ACCEPTED_EXTENSIONS,
} from "@/lib/constants";
import type { UploadState } from "@/lib/types";

interface UploadZoneProps {
  onFileSelect: (file: File) => void;
  uploadState: UploadState;
  onClearError: () => void;
}

const UPLOAD_ERRORS: Record<string, string> = {
  "file-too-large": "Image exceeds the 10 MB size limit. Please compress and retry.",
  "file-invalid-type": `Please upload a ${UPLOAD_ACCEPTED_EXTENSIONS.join(", ")} image.`,
  "too-many-files": "Please upload one image at a time.",
};

const ELEGANT_ERROR_MESSAGES: Record<string, string> = {
  NO_FACE_DETECTED:
    "No face was detected in this image. For accurate analysis, please ensure your face is clearly visible and well-lit.",
  MULTIPLE_FACES:
    "Multiple faces detected. For a focused analysis, please upload a solo portrait.",
  BLURRY_IMAGE:
    "The image appears out of focus. A sharp, high-resolution photo ensures the most precise analysis.",
  POOR_LIGHTING:
    "Lighting conditions are insufficient for accurate analysis. Natural light or a well-lit environment works best.",
  FILE_TOO_LARGE: "Image exceeds the 10 MB size limit. Please compress and retry.",
  INVALID_FORMAT: `Accepted formats: ${UPLOAD_ACCEPTED_EXTENSIONS.join(", ")}.`,
  UPLOAD_FAILED: "Upload encountered an issue. Please try again.",
  ANALYSIS_FAILED: "Analysis could not be completed. Please try again.",
  AI_UNAVAILABLE: "AI service is temporarily unavailable. Please try again shortly.",
};

export function UploadZone({ onFileSelect, uploadState, onClearError }: UploadZoneProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [dropzoneError, setDropzoneError] = useState<string | null>(null);

  const onDrop = useCallback(
    (acceptedFiles: File[], rejectedFiles: import("react-dropzone").FileRejection[]) => {
      setDropzoneError(null);

      if (rejectedFiles.length > 0) {
        const firstError = rejectedFiles[0]?.errors[0]?.code ?? "unknown";
        setDropzoneError(UPLOAD_ERRORS[firstError] ?? "Invalid file. Please try again.");
        return;
      }

      const file = acceptedFiles[0];
      if (!file) return;

      const url = URL.createObjectURL(file);
      setPreview(url);
      onFileSelect(file);
    },
    [onFileSelect]
  );

  const clearPreview = useCallback(() => {
    if (preview) URL.revokeObjectURL(preview);
    setPreview(null);
    setDropzoneError(null);
    onClearError();
  }, [preview, onClearError]);

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: Object.fromEntries(UPLOAD_ACCEPTED_TYPES.map((t) => [t, []])),
    maxFiles: 1,
    maxSize: UPLOAD_MAX_SIZE_BYTES,
    disabled: uploadState.status === "uploading" || uploadState.status === "processing",
  });

  const isLoading =
    uploadState.status === "uploading" || uploadState.status === "processing";
  const displayError = uploadState.error
    ? (ELEGANT_ERROR_MESSAGES[uploadState.error] ?? uploadState.error)
    : dropzoneError;

  return (
    <div className="flex flex-col gap-4">
      <AnimatePresence mode="wait">
        {preview && uploadState.status !== "idle" ? (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="relative rounded-2xl overflow-hidden border border-border"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={preview}
              alt="Uploaded makeup photo"
              className="w-full max-h-80 object-cover"
            />

            {/* Loading overlay */}
            {isLoading && (
              <div className="absolute inset-0 bg-background/70 backdrop-blur-sm flex flex-col items-center justify-center gap-4">
                <div className="relative">
                  <div className="size-16 rounded-full border-2 border-[rgba(232,213,183,0.2)] flex items-center justify-center">
                    <Loader2 className="size-6 text-[#e8d5b7] animate-spin" />
                  </div>
                  <div
                    className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#e8d5b7] animate-spin"
                    style={{ animationDuration: "1s" }}
                  />
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium">
                    {uploadState.status === "uploading"
                      ? "Uploading securely..."
                      : "AI analyzing your technique..."}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {uploadState.status === "processing"
                      ? "Running facial landmark detection and style analysis"
                      : "Encrypted upload in progress"}
                  </p>
                </div>
                {uploadState.status === "uploading" && (
                  <div className="w-48">
                    <Progress value={uploadState.progress} className="h-1" />
                    <p className="text-xs text-muted-foreground text-center mt-1">
                      {uploadState.progress}%
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Clear button */}
            {!isLoading && (
              <button
                onClick={clearPreview}
                className="absolute top-3 right-3 size-7 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center border border-border hover:bg-background transition-colors"
                aria-label="Remove image"
              >
                <X className="size-3.5" />
              </button>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="dropzone"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div
              {...getRootProps()}
              className={cn(
                "relative flex flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed transition-all duration-200 cursor-pointer py-16 px-8",
                isDragActive && !isDragReject
                  ? "border-[#e8d5b7] bg-[rgba(232,213,183,0.04)]"
                  : isDragReject
                  ? "border-destructive bg-destructive/5"
                  : "border-border hover:border-[rgba(232,213,183,0.25)] hover:bg-[rgba(232,213,183,0.02)]"
              )}
            >
              <input {...getInputProps()} aria-label="Image upload" />

              <div className="size-14 rounded-2xl bg-[rgba(232,213,183,0.08)] border border-[rgba(232,213,183,0.15)] flex items-center justify-center">
                {isDragActive ? (
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                  >
                    <ImageIcon className="size-6 text-[#e8d5b7]" />
                  </motion.div>
                ) : (
                  <Upload className="size-6 text-muted-foreground" />
                )}
              </div>

              <div className="text-center">
                <p className="text-sm font-medium">
                  {isDragActive ? "Drop your photo here" : "Drop your photo or click to browse"}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  JPEG, PNG or WebP · Up to 10 MB
                </p>
              </div>

              {isDragActive && (
                <motion.div
                  className="absolute inset-0 rounded-2xl pointer-events-none"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{
                    background: "radial-gradient(circle at 50% 50%, rgba(232,213,183,0.06) 0%, transparent 70%)",
                  }}
                />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error message */}
      <AnimatePresence>
        {displayError && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="flex items-start gap-3 p-4 rounded-xl border border-destructive/30 bg-destructive/5"
          >
            <AlertCircle className="size-4 text-destructive mt-0.5 shrink-0" />
            <div>
              <p className="text-sm text-destructive">{displayError}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Privacy note */}
      <p className="text-xs text-muted-foreground/60 text-center leading-relaxed">
        Your image is analyzed privately and deleted immediately after. We never store
        biometric data or use your photos for training.
      </p>
    </div>
  );
}
