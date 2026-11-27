import type { Metadata } from "next";
import { VenuesPageClient } from "@/components/invitation/VenuesPageClient";

export const metadata: Metadata = {
  title: "Venues & Travel Guide",
  description:
    "Venue locations and directions for Sangeeta Banquet Hall and the Barat procession in Patna.",
};

export default function VenuesPage() {
  return <VenuesPageClient />;
}
