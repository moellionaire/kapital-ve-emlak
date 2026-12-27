import { createFileRoute } from "@tanstack/react-router";
import { TopicPage } from "@/components/site/TopicPage";
import { investisiya } from "@/content/investisiya";

const TITLE = "İnvestisiya: risk, aktiv sinifləri, NPV və IRR | MILYONCHU";
const DESCRIPTION = "Risk və gəlir balansı, diversifikasiya, aktiv sinifləri, ROI, Cap Rate, NOI, DCF, NPV, IRR və ssenari analizi – maarifləndirici izah.";

export const Route = createFileRoute("/investisiya")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://milyonchu.pages.dev/investisiya" }],
  }),
  component: Page,
});

function Page() {
  return <TopicPage topic={investisiya} />;
}
