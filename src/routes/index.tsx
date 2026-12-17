import { createFileRoute } from "@tanstack/react-router";

import { ClinicPage } from "@/components/site/ClinicPage";
import { en } from "@/lib/clinic";

const title = "Clinique Chiropratique Atwater — Chiropractor in Montreal";
const description =
  "Dr. Simon Tanguay helps Montreal patients break free from pain with modern chiropractic, biomechanics and applied kinesiology. Book your consultation.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <ClinicPage c={en} />,
});
