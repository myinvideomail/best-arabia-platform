"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(window.localStorage.getItem("best-cookie-consent") !== "accepted");
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] border-t border-slate-200 bg-white p-4 shadow-premium">
      <div className="container-padded flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="max-w-3xl text-sm leading-6 text-slate-600">
          BEST Platform uses essential cookies and optional analytics to improve the website. Review our <Link className="font-bold text-best-green" href="/cookie-policy">Cookie Policy</Link>.
        </p>
        <button
          onClick={() => {
            window.localStorage.setItem("best-cookie-consent", "accepted");
            setVisible(false);
          }}
          className="focus-ring rounded-md bg-best-green px-5 py-3 text-sm font-bold text-white hover:bg-best-emerald"
        >
          Accept
        </button>
      </div>
    </div>
  );
}
