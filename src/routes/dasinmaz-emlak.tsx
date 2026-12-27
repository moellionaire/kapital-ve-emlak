import { createFileRoute } from "@tanstack/react-router";
import { TopicPage } from "@/components/site/TopicPage";
import { emlak } from "@/content/emlak";

const TITLE = "Daşınmaz əmlak: qiymətləndirmə və kirayə gəlirliliyi | MILYONCHU";
const DESCRIPTION = "Əmlakın qiymətləndirilməsi, alıcı və satıcı üçün yoxlama siyahısı, xalis kirayə gəliri və kirayə gəlirliliyi kalkulyatoru.";

export const Route = createFileRoute("/dasinmaz-emlak")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://milyonchu.pages.dev/dasinmaz-emlak" }],
  }),
  component: Page,
});

function Page() {
  return <TopicPage topic={emlak} />;
}
