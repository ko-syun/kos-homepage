"use client";

import Link from "next/link";
import { useLanguage } from "../lib/LanguageContext";

export default function PrivacyContent() {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen py-32 px-6">
      <div className="max-w-2xl mx-auto">
        <Link
          href="/"
          className="text-zinc-500 hover:text-zinc-300 transition-colors text-sm mb-8 block"
        >
          {t.privacy.back}
        </Link>
        <h1 className="text-3xl font-bold text-white mb-4">{t.privacy.title}</h1>
        <p className="text-zinc-400">{t.privacy.description}</p>
      </div>
    </div>
  );
}
