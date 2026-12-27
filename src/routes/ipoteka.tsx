import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/ipoteka")({
  beforeLoad: ({ location }) => {
    throw redirect({
      to: "/dasinmaz-emlak",
      hash: location.hash || "ipoteka-nedir",
    });
  },
});
