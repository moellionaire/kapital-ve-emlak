import { createFileRoute } from "@tanstack/react-router";
import { TopicPage } from "@/components/site/TopicPage";
import { sirket } from "@/content/sirket";

const TITLE = "Şirkət və biznes modeli | Kapital və Əmlak";
const DESCRIPTION = "Brokerlik, əmlak idarəçiliyi, memarlıq və təmir xidmətləri: bir MMC və qrup modeli, təsisçi rolları, yazılı razılaşma və hüquqi sərhədlər.";

export const Route = createFileRoute("/sirket")({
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
  return <TopicPage topic={sirket} />;
}
