import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-concrete-light/50 pt-24 pb-16">
      <div className="container-custom max-w-lg text-center">
        <span className="font-heading text-6xl font-extrabold text-orange-brand">
          404
        </span>
        <h1 className="mt-3 font-heading text-2xl font-extrabold text-navy sm:text-3xl">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
          The page you are looking for might have been moved or does not exist.
          Return to the BV Construction homepage to explore all services.
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex items-center gap-2 rounded-md bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-brand"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    </section>
  );
}
