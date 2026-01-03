"use client";

import { useState } from "react";
import CTACard from "./ui/cta-card-1";
import { CalendarSync, File, MessageSquareLock } from "lucide-react";

export default function FeatureCard() {
  return (
    <div className="flex flex-col items-center justify-center p-10">
      <div className="mx-auto text-center m-6">
        <h1 className="text-primary font-bold leading-tight text-6xl">
          Powerful Features
        </h1>
        <p className="font-medium text-black text-3xl">
          Advanced tools to transform your law practice
        </p>
      </div>
      <div className="w-full flex justify-center mt-4">
        <CTACard
          title="Smart Document Analysis"
          description="Advanced AI algorithms that extract, analyze, and categorize legal documents with high precision."
          lists={["99.9% Accuracy Rate", "Multi-format Support"]}
          icon={<File className="text-white" />}
        />
        <CTACard
          title="Automated Scheduling"
          description="Intelligent appointment booking system with integrated payment processing."
          lists={["Real-time Availability", "Secure Payments"]}
          icon={<CalendarSync className="text-white" />}
        />
        <CTACard
          title="AI Legal Assistant"
          description="24/7 intelligent chatbot for legal research and quick client inquiries."
          lists={["Natural Language Processing", "Instant Responses"]}
          icon={<MessageSquareLock className="text-white" />}
        />
      </div>
    </div>
  );
}
