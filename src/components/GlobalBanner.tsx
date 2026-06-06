import Image from "next/image";

export function GlobalBanner() {
  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="container-padded py-4">
        <div className="mx-auto max-w-6xl">
          <Image
            src="/images/baseera-partner-strip.png"
            alt="BST Arabia, Baseera SmartTech, Baseera Exhibition and Conferences, and Raha partners"
            width={1200}
            height={240}
            className="h-auto w-full object-contain"
            priority
          />
        </div>
      </div>
    </section>
  );
}
