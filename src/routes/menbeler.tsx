import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";
import { useLocalizedContent } from "@/lib/useLocalizedContent";
import { useLanguage } from "@/lib/i18n";
import { DISCLAIMER, REVIEWED, SOURCES } from "@/content/site";

const TITLE = "Mənbələr və hüquqi qeyd | Kapital və Əmlak";
const DESCRIPTION =
  "Faiz, ipoteka şərtləri, vergi və lisenziya tələblərini yoxlamaq üçün rəsmi mənbələr, məzmunun tarix qeydi və hüquqi qeyd.";

export const Route = createFileRoute("/menbeler")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SourcesPage,
});

const sourceLabels = {
  eyebrow:"Dəqiqlik", title:"Mənbələr və hüquqi qeyd",
  intro:"{labels.intro}",
  reviewed:"Məzmun son dəfə nəzərdən keçirilib", check:"Nəyi harada yoxlamalı", legal:"Hüquqi qeyd",
  bullets:[
    "Kalkulyatorların nəticələri daxil etdiyiniz rəqəmlərə əsaslanan riyazi hesablamadır; bank təklifi, qiymətləndirmə rəyi və ya proqnoz deyil.",
    "Saytda heç bir bankın, şirkətin və ya məhsulun reklamı və ya reytinqi yoxdur; nümunələrdəki rəqəmlər şərtidir.",
    "1,2x kimi orientirlər ehtiyatlı təcrübə qaydasıdır, qanuni tələb və ya gəlir zəmanəti deyil.",
    "Hüquqi mövzular ümumi izahdır; konkret vəziyyət üçün qüvvədə olan qanunvericiliyi və hüquqşünas rəyini əsas götürün."
  ]
};
function SourcesPage() {
  const { language } = useLanguage();
  const labels = useLocalizedContent(sourceLabels);
  const sources = useLocalizedContent(SOURCES);
  const disclaimer = useLocalizedContent(DISCLAIMER);
  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="kicker text-olive">{labels.eyebrow}</p>
      <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">{labels.title}</h1>
      <p className="mt-5 max-w-[68ch] text-lg text-muted-foreground">
        Saytda cari faiz, limit və vergi dərəcələri qüvvədə olan fakt kimi göstərilmir, çünki onlar dəyişir. Bütün rəqəmlər nümunə hesablamasıdır. Aşağıdakı rəsmi qurumlar aktual məlumatın əsas mənbəyidir.
      </p>
      <p className="mt-4 text-sm text-muted-foreground">{labels.reviewed}: {REVIEWED}</p>

      <h2 className="mt-12 text-3xl font-semibold">{labels.check}</h2>
      <ul className="mt-6 divide-y divide-border border-y border-border">
        {sources.map((s) => (
          <li key={s.url} className="grid gap-2 py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-6">
            <div>
              <h3 className="text-xl font-semibold">{s.name}</h3>
              <p className="mt-1 text-[0.97rem] text-muted-foreground">{s.what}</p>
            </div>
            <a
              href={s.url}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 font-semibold text-olive hover:underline"
            >
              {s.url.replace("https://www.", "")}
              <ExternalLink className="size-4" aria-hidden />
            </a>
          </li>
        ))}
      </ul>

      <h2 className="mt-12 text-3xl font-semibold">{labels.legal}</h2>
      <p className="mt-4 max-w-[68ch]">{disclaimer}</p>
      <ul className="mt-6 max-w-[68ch] space-y-3">
        {labels.bullets.map((t) => (
          <li key={t} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
            <span className="mt-[0.7em] size-1.5 rounded-full bg-olive" aria-hidden />
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
