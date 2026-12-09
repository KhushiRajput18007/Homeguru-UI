import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact Us | HomeGuru",
  description: "Reach HomeGuru by phone, WhatsApp or email. We're here to help students, parents and tutors.",
};

export default function ContactPage() {
  return (
    <PageShell>
      <ContactClient />
    </PageShell>
  );
}
