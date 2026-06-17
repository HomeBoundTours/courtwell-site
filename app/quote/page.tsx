import type { Metadata } from "next";
import QuoteForm from "@/components/QuoteForm";

export const metadata: Metadata = {
  title: "Get a Free Quote",
  description:
    "Request a free backyard site assessment from Courtwell We come to your property, measure everything, and give you a detailed written quote within 48 hours.",
};

export default function QuotePage() {
  return <QuoteForm />;
}
