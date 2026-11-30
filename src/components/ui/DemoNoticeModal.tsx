"use client";

import React, { useEffect } from "react";
import { AlertCircle, X, Check, Code } from "lucide-react";
import { Button } from "./Button";

interface DemoNoticeModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
}

export function DemoNoticeModal({
  isOpen,
  onClose,
  title = "Demo Showroom Mode",
  message = "This is a demonstration website developed by Veloiz Studios. The business WhatsApp number is currently unconfigured so enquiries are not routed to a live phone.",
}: DemoNoticeModalProps) {
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    }
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso/60 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-ivory border border-sand shadow-modal rounded-sm p-6 md:p-8 text-espresso"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-4 right-4 p-2 text-walnut/70 hover:text-espresso hover:bg-beige/40 rounded transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-sand/30 flex items-center justify-center text-walnut">
            <AlertCircle className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-semibold tracking-wider uppercase text-walnut">
              Veloiz Studios Demonstration
            </span>
            <h3 className="text-xl font-serif text-espresso font-semibold">
              {title}
            </h3>
          </div>
        </div>

        <p className="text-sm text-espresso/80 leading-relaxed mb-5">
          {message}
        </p>

        <div className="bg-beige/50 border border-sand/40 rounded-sm p-3.5 mb-6 text-xs text-espresso/90 flex items-start gap-2.5">
          <Code className="w-4 h-4 text-walnut shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold block mb-0.5">How to configure for your business:</span>
            Open <code className="bg-white/80 px-1 py-0.5 rounded text-walnut font-mono">src/config/site.ts</code> and update the <code className="bg-white/80 px-1 py-0.5 rounded text-walnut font-mono">contact.whatsappNumber</code> field.
          </div>
        </div>

        <div className="flex justify-end">
          <Button variant="primary" size="sm" onClick={onClose}>
            <Check className="w-4 h-4 mr-1.5" />
            Understood
          </Button>
        </div>
      </div>
    </div>
  );
}
