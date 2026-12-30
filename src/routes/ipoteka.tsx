import { createFileRoute, redirect } from "@tanstack/react-router";
import { mortgageSectionHash } from "@/lib/anchors";

export const Route = createFileRoute("/ipoteka")({
  beforeLoad: ({ location }) => {
    throw redirect({
      to: "/dasinmaz-emlak",
      hash: mortgageSectionHash(location.hash),
    });
  },
});
