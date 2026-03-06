import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | 合同会社KoS",
};

export default function Privacy() {
  return (
    <div className="min-h-screen py-32 px-6">
      <div className="max-w-2xl mx-auto">
        <Link
          href="/"
          className="text-zinc-500 hover:text-zinc-300 transition-colors text-sm mb-8 block"
        >
          ← Back
        </Link>
        <h1 className="text-3xl font-bold text-white mb-4">Privacy Policy</h1>
        <p className="text-zinc-400">
          Privacy policy for 合同会社KoS. Content coming soon.
        </p>
      </div>
    </div>
  );
}
