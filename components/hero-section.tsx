"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative py-12 md:py-16 min-h-[60vh] flex items-center justify-center px-6 overflow-hidden bg-white">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
            linear-gradient(rgba(27,158,238,0.25) 1px, transparent 1px),
            linear-gradient(90deg, rgba(27,158,238,0.25) 1px, transparent 1px)
          `,
            backgroundSize: "50px 50px",
            transform: "perspective(500px) rotateX(60deg)",
            transformOrigin: "center bottom",
          }}
        />
      </div>

      <div className="relative z-10 text-center max-w-6xl mx-auto w-full">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3 leading-tight">
          Lend & borrow with
          <br />
          <span className="text-[rgb(27,158,238)]">no margin-calls</span>
        </h1>

        <p className="text-lg md:text-xl text-gray-600 mb-6">
          Isolated pools. Perpetual loans.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-[rgb(27,158,238)] text-[rgb(27,158,238)] hover:bg-[rgb(27,158,238)] hover:text-white transition-all duration-300 px-8 py-3 bg-transparent"
          >
            <Link href="/borrow">Borrow</Link>
          </Button>
          <Button
            asChild
            size="lg"
            className="bg-[rgb(27,158,238)] hover:bg-[rgb(17,138,218)] text-white px-8 py-3"
          >
            <Link href="/earn" className="flex items-center">
              Lend & Earn
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
