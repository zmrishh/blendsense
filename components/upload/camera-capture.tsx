"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { Camera, FlipHorizontal, Check, X, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CameraCaptureProps {
  onCapture: (file: File) => void;
  onClose: () => void;
}

export function CameraCapture({ onCapture, onClose }: CameraCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [facingMode, setFacingMode] = useState<"user" | "environment">("user");
  const [captured, setCaptured] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [countdown, setCountdown] = useState<number | null>(null);

  const startCamera = useCallback(async () => {
    setError(null);
    try {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode,
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      const msg =
        err instanceof Error && err.name === "NotAllowedError"
          ? "Camera access was denied. Please enable camera permissions to use this feature."
          : "Unable to access camera. Please use the upload option instead.";
      setError(msg);
    }
  }, [facingMode]);

  useEffect(() => {
    startCamera();
    return () => {
      streamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, [startCamera]);

  const flipCamera = () => {
    setFacingMode((prev) => (prev === "user" ? "environment" : "user"));
  };

  const capturePhoto = useCallback(() => {
    if (!videoRef.current || !canvasRef.current) return;

    let count = 3;
    setCountdown(count);

    const interval = setInterval(() => {
      count -= 1;
      if (count <= 0) {
        clearInterval(interval);
        setCountdown(null);

        const video = videoRef.current!;
        const canvas = canvasRef.current!;
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        if (facingMode === "user") {
          ctx.translate(canvas.width, 0);
          ctx.scale(-1, 1);
        }
        ctx.drawImage(video, 0, 0);
        setCaptured(canvas.toDataURL("image/jpeg", 0.9));
      } else {
        setCountdown(count);
      }
    }, 1000);
  }, [facingMode]);

  const confirmCapture = useCallback(() => {
    if (!canvasRef.current || !captured) return;
    canvasRef.current.toBlob(
      (blob) => {
        if (!blob) return;
        const file = new File([blob], `selfie-${Date.now()}.jpg`, { type: "image/jpeg" });
        onCapture(file);
      },
      "image/jpeg",
      0.9
    );
  }, [captured, onCapture]);

  const retake = () => {
    setCaptured(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      className="relative rounded-2xl overflow-hidden border border-border bg-[#0a0a0a]"
    >
      <canvas ref={canvasRef} className="hidden" />

      {error ? (
        <div className="flex flex-col items-center justify-center gap-4 py-16 px-8 text-center">
          <AlertCircle className="size-8 text-destructive/70" />
          <p className="text-sm text-muted-foreground">{error}</p>
          <Button variant="outline" size="sm" onClick={onClose}>
            Use file upload instead
          </Button>
        </div>
      ) : captured ? (
        <div className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={captured} alt="Captured photo" className="w-full max-h-80 object-cover" />
          <div className="absolute bottom-4 inset-x-4 flex gap-3">
            <Button
              variant="outline"
              className="flex-1 glass"
              onClick={retake}
            >
              <X className="size-4" data-icon="inline-start" />
              Retake
            </Button>
            <Button
              className="flex-1 bg-primary text-primary-foreground"
              onClick={confirmCapture}
            >
              <Check className="size-4" data-icon="inline-start" />
              Use Photo
            </Button>
          </div>
        </div>
      ) : (
        <div className="relative">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className={cn(
              "w-full max-h-80 object-cover",
              facingMode === "user" && "scale-x-[-1]"
            )}
          />

          {/* Countdown overlay */}
          {countdown !== null && (
            <motion.div
              key={countdown}
              initial={{ scale: 1.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <span className="text-8xl font-bold gradient-text text-glow">
                {countdown}
              </span>
            </motion.div>
          )}

          {/* Face guide overlay */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-36 h-44 rounded-[50%] border-2 border-[rgba(232,213,183,0.3)] border-dashed" />
          </div>

          {/* Controls */}
          <div className="absolute bottom-4 inset-x-4 flex items-center justify-between">
            <button
              onClick={onClose}
              className="size-10 rounded-full glass border border-border flex items-center justify-center"
              aria-label="Close camera"
            >
              <X className="size-4" />
            </button>

            <button
              onClick={capturePhoto}
              disabled={countdown !== null}
              className="size-16 rounded-full bg-white border-4 border-[rgba(255,255,255,0.3)] transition-transform active:scale-95 disabled:opacity-50"
              aria-label="Take photo"
            />

            <button
              onClick={flipCamera}
              className="size-10 rounded-full glass border border-border flex items-center justify-center"
              aria-label="Flip camera"
            >
              <FlipHorizontal className="size-4" />
            </button>
          </div>

          <p className="absolute top-4 inset-x-0 text-center text-[10px] text-muted-foreground">
            Position your face within the guide
          </p>
        </div>
      )}
    </motion.div>
  );
}
