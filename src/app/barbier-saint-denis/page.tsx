import type { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
import { services } from "@/data/services";

const p = services.barbierSaintDenis;

export const metadata: Metadata = {
  title: p.metaTitle,
  description: p.metaDescription,
  alternates: { canonical: "/barbier-saint-denis" },
};

export default function Page() {
  return <ServicePage {...p} />;
}
