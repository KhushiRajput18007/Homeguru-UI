import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import StudentSignupClient from "./StudentSignupClient";

export const metadata: Metadata = {
  title: "Student Signup — Start Learning 1-on-1 | HomeGuru",
  description:
    "Create your free HomeGuru student account and get matched with verified 1-on-1 tutors across 100+ subjects.",
};

export default function StudentSignupPage() {
  return (
    <PageShell hideHeader hideFooter>
      <StudentSignupClient />
    </PageShell>
  );
}
