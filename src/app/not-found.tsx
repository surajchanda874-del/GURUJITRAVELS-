import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-navy-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full rounded-3xl bg-white border border-border-soft p-8 sm:p-10 text-center shadow-sm space-y-5">
        <div className="mx-auto h-14 w-14 rounded-2xl bg-navy-900 text-orange-400 flex items-center justify-center">
          <Compass className="w-7 h-7" />
        </div>
        <h1 className="font-display text-3xl font-bold text-navy-900">
          Page Not Found
        </h1>
        <p className="text-sm text-muted leading-relaxed">
          The route you are looking for does not exist or may have been moved. Head back to explore Darjeeling, Sikkim, Nepal, and Bhutan tours.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 text-sm font-bold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to GURUJI TRAVELS
        </Link>
      </div>
    </div>
  );
}
