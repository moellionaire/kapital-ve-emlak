import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/ipoteka")({ beforeLoad: () => { throw redirect({ to: "/dasinmaz-emlak", hash: "ipoteka-nedir" }); } });
