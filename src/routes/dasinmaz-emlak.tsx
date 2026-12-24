import { createFileRoute } from "@tanstack/react-router";
import { TopicPage } from "@/components/site/TopicPage";
import { emlak } from "@/content/emlak";
import { MortgageCalculator } from "@/components/calc/MortgageCalculator";

const TITLE = "Daşınmaz əmlak: qiymətləndirmə və kirayə gəlirliliyi | Kapital və Əmlak";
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
  }),
  component: Page,
});

function Page() {
  return <><TopicPage topic={emlak} /><section id="ipoteka-kalkulyator" className="mx-auto max-w-5xl px-4 py-16"><span className="section-eyebrow">DAŞINMAZ ƏMLAK / İPOTEKA</span><h2 className="mb-6 mt-3 font-display text-3xl font-semibold">İpoteka kalkulyatoru</h2><MortgageCalculator /></section></>;
}
