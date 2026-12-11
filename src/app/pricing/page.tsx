import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import PricingClient from "./PricingClient";

export const metadata: Metadata = {
  title: "Pricing — Transparent 1-on-1 Tutoring Plans | HomeGuru",
  description:
    "Explore HomeGuru 1-on-1 tutoring plans for CBSE, ICSE, IB, IGCSE, JEE, NEET & skills. Book a free demo class first.",
};

export default function PricingPage() {
  return (
    <PageShell>
      <PricingClient />
    </PageShell>
  );
}
