import type { Metadata } from "next";
import { ComingSoonMarquee } from "@/components/pages/comingSoon/ComingSoonMarquee";

export const metadata: Metadata = {
  title: "Coming Soon | CTF Terminal",
  description: "It will be ready soon"
};

export default function ComingSoonPage() {
  return <ComingSoonMarquee />;
}
