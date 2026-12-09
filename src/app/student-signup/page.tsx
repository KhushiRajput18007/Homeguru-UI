import type { Metadata } from "next";
import StudentSignupClient from "./StudentSignupClient";

export const metadata: Metadata = {
  title: "Start Learning Today | HomeGuru",
  description: "Create your free student account and book your first 1-on-1 session with a verified tutor on HomeGuru.",
};

export default function StudentSignupPage() {
  return <StudentSignupClient />;
}
