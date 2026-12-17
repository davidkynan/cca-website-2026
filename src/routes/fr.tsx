import { createFileRoute } from "@tanstack/react-router";

import { ClinicPage } from "@/components/site/ClinicPage";
import { fr } from "@/lib/clinic.fr";

const title = "Clinique Chiropratique Atwater — Chiropraticien à Montréal";
const description =
  "Le Dr Simon Tanguay aide les patients montréalais à se libérer de la douleur grâce à la chiropratique moderne, la biomécanique et la kinésiologie appliquée.";

export const Route = createFileRoute("/fr")({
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
  component: () => <ClinicPage c={fr} />,
});
