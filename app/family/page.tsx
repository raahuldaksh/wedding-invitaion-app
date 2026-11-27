import type { Metadata } from "next";
import { FamilyPageClient } from "@/components/invitation/FamilyPageClient";

export const metadata: Metadata = {
  title: "Families & Blessings",
  description:
    "Family introductions, hosts, and well-wishers for the wedding of Abhishek Kumar and Divya Bharti.",
};

export default function FamilyPage() {
  return <FamilyPageClient />;
}
