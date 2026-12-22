import { createFileRoute } from "@tanstack/react-router";
import { TopicPage } from "@/components/site/TopicPage";
import { ipoteka } from "@/content/ipoteka";

const TITLE = "İpoteka: növlər, şərtlər və kalkulyator | Kapital və Əmlak";
const DESCRIPTION = "Azərbaycanda ipoteka növləri, ilkin ödəniş, faiz, annuitet, əlavə xərclər, bank təkliflərinin müqayisəsi və interaktiv ipoteka kalkulyatoru.";

export const Route = createFileRoute("/ipoteka")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <TopicPage topic={ipoteka} />;
}
