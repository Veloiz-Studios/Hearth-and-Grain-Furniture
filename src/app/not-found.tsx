import React from "react";
import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="min-h-[70vh] flex items-center justify-center bg-ivory text-espresso px-4 py-20 text-center">
      <div className="max-w-md space-y-5">
        <span className="text-xs uppercase tracking-[0.25em] text-walnut font-semibold">
          404 &bull; Page Not Found
        </span>
        <h1 className="text-4xl sm:text-5xl font-serif font-medium text-espresso">
          The Space You Are Looking For Does Not Exist
        </h1>
        <p className="text-sm text-espresso/70 font-sans leading-relaxed">
          The page may have been moved or the address is incorrect. Please
          return to our homepage or explore our furniture collections.
        </p>
        <div className="pt-2 flex items-center justify-center gap-3">
          <Button variant="primary" href="/">
            <Home className="w-4 h-4 mr-2" />
            <span>Back to Home</span>
          </Button>
          <Button variant="outline" href="/collections">
            <span>View Collections</span>
          </Button>
        </div>
      </div>
    </main>
  );
}
