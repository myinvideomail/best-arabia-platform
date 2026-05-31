import { ButtonLink } from "@/components/ButtonLink";

export function CTASection() {
  return (
    <section className="bg-best-mist py-20">
      <div className="container-padded rounded-lg bg-best-navy p-8 text-white shadow-premium md:p-12">
        <div className="grid items-center gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-best-gold">Join the future frontier</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Subscribe to BEST Arabia and help build the New Silk Road 2030.</h2>
            <p className="mt-4 max-w-3xl leading-8 text-slate-200">
              Access trade opportunities, investment opportunities, market intelligence, logistics solutions, advisory services, innovation programs, startup acceleration, FinTech solutions, and global networks.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <ButtonLink href="/subscriptions" variant="light">Subscribe Now</ButtonLink>
            <ButtonLink href="/marketplace" variant="secondary">Explore Inter-Trade</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
