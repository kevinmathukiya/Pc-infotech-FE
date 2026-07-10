"use client";

import React from "react";
import PaymentSection from "../../components/PaymentSection";

export default function PaymentPage() {
  return (
    <div className="flex flex-col bg-slate-50 dark:bg-[#0b0f17] min-h-screen">
      {/* Payment details component */}
      <PaymentSection />
    </div>
  );
}
