import React from "react";
import { Check, ShieldCheck, Palette, Compass, MapPin } from "lucide-react";

const VALUE_PROPOSITIONS = [
  {
    icon: Compass,
    title: "Thoughtfully Curated Design",
    description:
      "Every sofa, dining table, and credenza is chosen for its harmonious proportions, honest craftsmanship, and timeless visual appeal.",
  },
  {
    icon: Palette,
    title: "Tailored to Your Home",
    description:
      "Custom upholstery choices, premium timber stains, and modular configurations suited to contemporary floor plans.",
  },
  {
    icon: ShieldCheck,
    title: "Enduring Natural Materials",
    description:
      "Kiln-dried solid hardwoods, heavy-gauge joinery, and durable performance textiles crafted to age gracefully with everyday use.",
  },
  {
    icon: MapPin,
    title: "Dedicated Showroom Experience",
    description:
      "Walk in to experience cushion comfort, timber finishes, and proportions in person with the guidance of our styling team.",
  },
];

export function ValueProps() {
  return (
    <section className="py-20 md:py-28 bg-beige/30 text-espresso border-b border-sand/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-walnut block mb-2">
            The Hearth &amp; Grain Commitment
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-espresso font-medium tracking-tight mb-4">
            Why Furnish With Us
          </h2>
          <p className="text-sm sm:text-base text-espresso/70 font-sans leading-relaxed">
            We bridge architectural aesthetics with everyday comfort, making the
            journey of furnishing your home seamless and inspiring.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {VALUE_PROPOSITIONS.map((prop, idx) => {
            const Icon = prop.icon;
            return (
              <div
                key={idx}
                className="bg-white p-7 rounded-sm border border-sand/40 shadow-subtle flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-sm bg-beige/60 text-walnut flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-espresso mb-2.5">
                    {prop.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-espresso/70 font-sans leading-relaxed">
                    {prop.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
