"use client";

import { useLanguage } from "../lib/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-zinc-800/60 py-8">
      <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left */}
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-xs font-bold">
            K
          </div>
          <p className="text-sm text-zinc-500">
            © 2026{" "}
            <span className="text-zinc-400">合同会社ＫｏＳ</span>
          </p>
        </div>

        {/* Right */}
        <div className="flex items-center gap-6 text-sm text-zinc-600">
          <a
            href="/legal"
            className="hover:text-zinc-300 transition-colors duration-200"
          >
            {t.footer.legal}
          </a>
          <a
            href="/privacy"
            className="hover:text-zinc-300 transition-colors duration-200"
          >
            {t.footer.privacy}
          </a>
          <a
            href="https://x.com/kossssss888"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-300 transition-colors duration-200"
          >
            X
          </a>
        </div>
      </div>
    </footer>
  );
}
