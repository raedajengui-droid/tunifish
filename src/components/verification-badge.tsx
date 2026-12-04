import React from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import type { VerificationStatus } from "@/data/regulations";

export function VerificationBadge({ status }: { status: VerificationStatus }) {
  if (status === "Verified") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 ring-1 ring-emerald-200">
        <CheckCircle2 className="h-3 w-3 text-emerald-600" />
        Verified Official Source
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900 ring-1 ring-amber-300">
      <AlertCircle className="h-3 w-3 text-amber-600" />
      Verification Required
    </span>
  );
}
