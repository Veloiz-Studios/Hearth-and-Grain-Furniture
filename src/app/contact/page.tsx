"use client";

import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageSquare,
  Send,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { COLLECTION_FILTERS } from "@/data/categories";
import { handleWhatsAppClick, isWhatsAppConfigured } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { DemoNoticeModal } from "@/components/ui/DemoNoticeModal";

interface FormValues {
  name: string;
  phone: string;
  email: string;
  category: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  category?: string;
  message?: string;
}

export default function ContactPage() {
  const [values, setValues] = useState<FormValues>({
    name: "",
    phone: "",
    email: "",
    category: "Sofas & Seating",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [showDemoModal, setShowDemoModal] = useState(false);

  const validate = (): boolean => {
    const err: FormErrors = {};

    if (!values.name.trim()) {
      err.name = "Please enter your full name.";
    }

    const cleanPhone = values.phone.replace(/[^0-9]/g, "");
    if (!cleanPhone) {
      err.phone = "Please enter your contact phone number.";
    } else if (cleanPhone.length < 10) {
      err.phone = "Please enter a valid 10-digit phone number.";
    }

    if (values.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(values.email)) {
        err.email = "Please enter a valid email address.";
      }
    }

    if (!values.message.trim()) {
      err.message = "Please enter a brief message or question.";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const formattedMessage =
      `*New Furniture Enquiry — Hearth & Grain*\n\n` +
      `*Name:* ${values.name}\n` +
      `*Phone:* ${values.phone}\n` +
      (values.email ? `*Email:* ${values.email}\n` : "") +
      `*Category of Interest:* ${values.category}\n\n` +
      `*Message:*\n${values.message}`;

    handleWhatsAppClick(formattedMessage, () => {
      setShowDemoModal(true);
    });

    setSubmitted(true);
  };

  const onDirectWhatsApp = () => {
    const message = "Hello, I would like to enquire about visiting the Hearth & Grain showroom in Pune.";
    handleWhatsAppClick(message, () => {
      setShowDemoModal(true);
    });
  };

  return (
    <>
      <main className="bg-ivory text-espresso min-h-screen">
        {/* Header Banner */}
        <section className="bg-beige/40 border-b border-sand/40 py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-walnut block mb-2">
                Visit &bull; Connect &bull; Enquire
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-espresso font-medium tracking-tight mb-4">
                Connect With Our Showroom
              </h1>
              <p className="text-base sm:text-lg text-espresso/75 font-sans leading-relaxed">
                Whether you wish to experience our furniture in person, request
                custom sizing, or consult on a complete room fit-out, we are here
                to help.
              </p>
            </div>
          </div>
        </section>

        {/* Content Section: 2 Columns */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              {/* Left Column: Showroom Information & Map (5 cols) */}
              <div className="lg:col-span-5 space-y-8">
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl text-espresso font-semibold mb-3">
                    Showroom Details
                  </h2>
                  <p className="text-sm text-espresso/70 leading-relaxed font-sans">
                    Located in Pune, our showroom welcomes walk-in visitors and
                    offers private design consultations.
                  </p>
                </div>

                {/* Contact Cards */}
                <div className="space-y-4">
                  <div className="p-5 bg-white border border-sand/40 rounded-sm shadow-subtle flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-walnut shrink-0 mt-0.5" />
                    <div className="text-xs sm:text-sm">
                      <span className="font-semibold block text-espresso mb-1">
                        Showroom Address
                      </span>
                      <p className="text-espresso/75 leading-relaxed">
                        {siteConfig.contact.address.full}
                      </p>
                    </div>
                  </div>

                  <div className="p-5 bg-white border border-sand/40 rounded-sm shadow-subtle flex items-start gap-3.5">
                    <Clock className="w-5 h-5 text-walnut shrink-0 mt-0.5" />
                    <div className="text-xs sm:text-sm">
                      <span className="font-semibold block text-espresso mb-1">
                        Showroom Hours
                      </span>
                      <p className="text-espresso/75">{siteConfig.contact.hours.weekdays}</p>
                      <p className="text-espresso/60 text-xs mt-0.5">
                        {siteConfig.contact.hours.weekends}
                      </p>
                    </div>
                  </div>

                  <div className="p-5 bg-white border border-sand/40 rounded-sm shadow-subtle flex items-start gap-3.5">
                    <Phone className="w-5 h-5 text-walnut shrink-0 mt-0.5" />
                    <div className="text-xs sm:text-sm">
                      <span className="font-semibold block text-espresso mb-1">
                        Phone &amp; Direct Call
                      </span>
                      <a
                        href={`tel:${siteConfig.contact.phone.replace(/[^0-9+]/g, "")}`}
                        className="text-walnut hover:underline font-medium block"
                      >
                        {siteConfig.contact.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="p-5 bg-white border border-sand/40 rounded-sm shadow-subtle flex items-start gap-3.5">
                    <Mail className="w-5 h-5 text-walnut shrink-0 mt-0.5" />
                    <div className="text-xs sm:text-sm">
                      <span className="font-semibold block text-espresso mb-1">
                        Email Enquiries
                      </span>
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="text-walnut hover:underline font-medium block"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Instant Actions */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <a
                    href={`tel:${siteConfig.contact.phone.replace(/[^0-9+]/g, "")}`}
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-sm border border-sand bg-beige/40 text-xs font-semibold text-espresso hover:bg-beige transition shadow-sm"
                  >
                    <Phone className="w-4 h-4 text-walnut" />
                    <span>Call Showroom</span>
                  </a>

                  <button
                    onClick={onDirectWhatsApp}
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-sm bg-[#25D366] hover:bg-[#20bd5a] text-xs font-semibold text-white transition shadow-sm"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>WhatsApp Chat</span>
                  </button>
                </div>

                {/* Google Maps Location Placeholder */}
                <div className="rounded-sm overflow-hidden border border-sand/40 shadow-subtle bg-beige/30">
                  <div className="p-3.5 bg-beige/50 border-b border-sand/30 flex items-center justify-between text-xs">
                    <span className="font-semibold text-espresso">
                      Pune Showroom Location
                    </span>
                    <span className="text-walnut font-medium">Senapati Bapat Road</span>
                  </div>
                  <div className="relative aspect-[16/9] w-full bg-sand/20 flex flex-col items-center justify-center p-6 text-center">
                    <MapPin className="w-8 h-8 text-walnut mb-2 animate-bounce" />
                    <p className="text-xs font-semibold text-espresso">
                      {siteConfig.contact.address.showroom}
                    </p>
                    <p className="text-[11px] text-espresso/60 max-w-xs mt-1">
                      {siteConfig.contact.address.area}, {siteConfig.contact.address.city}
                    </p>
                    <span className="mt-3 text-[10px] tracking-wider uppercase text-walnut/80 bg-white/80 px-2 py-1 rounded border border-sand/40">
                      Interactive Map Placeholder
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: Validated Enquiry Form (7 cols) */}
              <div className="lg:col-span-7">
                <div className="bg-white border border-sand/40 rounded-sm p-6 sm:p-10 shadow-card">
                  <div className="mb-8">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-walnut block mb-1">
                      Online Enquiry
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl text-espresso font-semibold">
                      Send an Enquiry to Our Team
                    </h2>
                    <p className="text-xs sm:text-sm text-espresso/70 mt-1 font-sans">
                      Fill out the details below. Submitting will compose your
                      enquiry message and connect you directly with our showroom
                      consultants.
                    </p>
                  </div>

                  {submitted && (
                    <div className="mb-6 p-4 bg-beige/40 border border-sand rounded-sm flex items-start gap-3 text-xs text-espresso">
                      <CheckCircle2 className="w-4 h-4 text-walnut shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold block mb-0.5">
                          Enquiry Composed Successfully
                        </span>
                        <span>
                          Your message has been formatted. If WhatsApp did not open automatically, you can also connect via direct call.
                        </span>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs font-medium text-espresso uppercase tracking-wider mb-1.5"
                      >
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="name"
                        type="text"
                        value={values.name}
                        onChange={(e) =>
                          setValues({ ...values, name: e.target.value })
                        }
                        placeholder="e.g. Priya Sharma"
                        className={`w-full px-4 py-2.5 rounded-sm bg-ivory/50 border text-sm text-espresso placeholder:text-espresso/40 focus:outline-none focus:ring-1 focus:ring-walnut transition ${
                          errors.name ? "border-red-500" : "border-sand/60"
                        }`}
                      />
                      {errors.name && (
                        <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-medium text-espresso uppercase tracking-wider mb-1.5"
                      >
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={values.phone}
                        onChange={(e) =>
                          setValues({ ...values, phone: e.target.value })
                        }
                        placeholder="e.g. +91 98765 43210"
                        className={`w-full px-4 py-2.5 rounded-sm bg-ivory/50 border text-sm text-espresso placeholder:text-espresso/40 focus:outline-none focus:ring-1 focus:ring-walnut transition ${
                          errors.phone ? "border-red-500" : "border-sand/60"
                        }`}
                      />
                      {errors.phone && (
                        <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    {/* Email (Optional) */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-medium text-espresso uppercase tracking-wider mb-1.5"
                      >
                        Email Address <span className="text-espresso/40 font-normal">(Optional)</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={values.email}
                        onChange={(e) =>
                          setValues({ ...values, email: e.target.value })
                        }
                        placeholder="e.g. priya@example.com"
                        className={`w-full px-4 py-2.5 rounded-sm bg-ivory/50 border text-sm text-espresso placeholder:text-espresso/40 focus:outline-none focus:ring-1 focus:ring-walnut transition ${
                          errors.email ? "border-red-500" : "border-sand/60"
                        }`}
                      />
                      {errors.email && (
                        <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    {/* Category Selection */}
                    <div>
                      <label
                        htmlFor="category"
                        className="block text-xs font-medium text-espresso uppercase tracking-wider mb-1.5"
                      >
                        Furniture Category of Interest
                      </label>
                      <select
                        id="category"
                        value={values.category}
                        onChange={(e) =>
                          setValues({ ...values, category: e.target.value })
                        }
                        className="w-full px-4 py-2.5 rounded-sm bg-ivory/50 border border-sand/60 text-sm text-espresso focus:outline-none focus:ring-1 focus:ring-walnut transition"
                      >
                        {COLLECTION_FILTERS.slice(1).map((f) => (
                          <option key={f.id} value={f.label}>
                            {f.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="message"
                        className="block text-xs font-medium text-espresso uppercase tracking-wider mb-1.5"
                      >
                        Enquiry Details <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        value={values.message}
                        onChange={(e) =>
                          setValues({ ...values, message: e.target.value })
                        }
                        placeholder="Tell us about the room you are furnishing, preferred dimensions, or any specific pieces you have in mind..."
                        className={`w-full px-4 py-2.5 rounded-sm bg-ivory/50 border text-sm text-espresso placeholder:text-espresso/40 focus:outline-none focus:ring-1 focus:ring-walnut transition resize-none ${
                          errors.message ? "border-red-500" : "border-sand/60"
                        }`}
                      />
                      {errors.message && (
                        <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2">
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        className="w-full justify-center"
                      >
                        <MessageSquare className="w-4 h-4 mr-2" />
                        <span>Send Enquiry via WhatsApp</span>
                      </Button>
                    </div>

                    <p className="text-[11px] text-center text-espresso/60 font-sans">
                      Your enquiry details will be securely passed into WhatsApp to begin a direct conversation with our Pune showroom team.
                    </p>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Demo Notice Modal */}
      <DemoNoticeModal
        isOpen={showDemoModal}
        onClose={() => setShowDemoModal(false)}
      />
    </>
  );
}
