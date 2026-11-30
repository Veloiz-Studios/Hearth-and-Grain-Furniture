"use client";

import React, { useState } from "react";
import { MessageSquare } from "lucide-react";
import { handleWhatsAppClick, getGeneralInquiryMessage } from "@/lib/whatsapp";
import { DemoNoticeModal } from "@/components/ui/DemoNoticeModal";

export function WhatsAppFloat() {
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  const onClick = () => {
    handleWhatsAppClick(getGeneralInquiryMessage(), () => {
      setShowDemoModal(true);
    });
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-30 flex items-center gap-3">
        {showTooltip && (
          <div className="hidden sm:block bg-espresso text-ivory text-xs py-1.5 px-3 rounded shadow-lg border border-sand/30 font-sans tracking-wide animate-fade-in">
            Chat with our Showroom
          </div>
        )}

        <button
          onClick={onClick}
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
          aria-label="Enquire with Hearth & Grain on WhatsApp"
          className="group relative flex items-center justify-center w-14 h-14 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
        >
          <span className="absolute -inset-1 rounded-full bg-[#25D366]/30 animate-ping opacity-75 group-hover:opacity-0 transition pointer-events-none" />
          <MessageSquare className="w-7 h-7 relative z-10" fill="currentColor" />
        </button>
      </div>

      <DemoNoticeModal
        isOpen={showDemoModal}
        onClose={() => setShowDemoModal(false)}
      />
    </>
  );
}
