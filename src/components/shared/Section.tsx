"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface SectionProps {
  id?: string;
  className?: string;
  children: ReactNode;
  bg?: "white" | "sage" | "kiwi" | "dark";
}

export function Section({ id, className, children, bg = "white" }: SectionProps) {
  const bgClasses = {
    white: "bg-white",
    sage: "bg-sage-50",
    kiwi: "bg-kiwi-50",
    dark: "bg-[#0d1f1a] text-white",
  };

  return (
    <section id={id} className={cn("py-20 lg:py-28 relative overflow-hidden", bgClasses[bg], className)}>
      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        {children}
      </div>
    </section>
  );
}
