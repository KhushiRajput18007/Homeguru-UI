import type { Metadata } from "next";
import BecomeTutorClient from "./BecomeTutorClient";

export const metadata: Metadata = {
  title: "Become a Tutor | HomeGuru",
  description: "Teach any subject online 1-on-1, set your own schedule, and earn ₹500–₹2,000 per session on HomeGuru.",
};

// No PageShell — the component renders its own full-screen split layout
export default function BecomeTutorPage() {
  return <BecomeTutorClient />;
}
