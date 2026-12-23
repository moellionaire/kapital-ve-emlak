import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Calculator, CalendarCheck, Search, ShieldAlert } from "lucide-react";
import hero from "@/assets/hero.jpg.asset.json";
import { MortgageCalculator } from "@/components/calc/MortgageCalculator";
import { TOPICS } from "@/content";

const TITLE = "Kapital və Əmlak – ipoteka, daşınmaz əmlak, investisiya və şirkət";
const DESCRIPTION =
  "İpoteka, daşınmaz əmlak, investisiya və şirkət modeli haqqında Azərbaycan dilində izahlı bələdçi: işləyən kalkulyatorlar, müqayisə cədvəlləri və yoxlama siyahıları.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const TOOLS = [
  { to: "/ipoteka", hash: "kalkulyator", title: "İpoteka kalkulyatoru", text: "Aylıq ödəniş, ümumi faiz, geri ödəniş və ilkin xərclər." },
  { to: "/ipoteka", hash: "muqayise", title: "Bank təkliflərinin müqayisəsi", text: "İki təklifin faiz, komissiya və sığorta ilə ümumi xərci." },
  { to: "/dasinmaz-emlak", hash: "kalkulyator", title: "Kirayə gəlirliliyi", text: "Xalis gəlir, net yield, cash-on-cash və 1,2x nisbəti." },
  { to: "/investisiya", hash: "layihe-tehlili", title: "NPV, IRR və ssenarilər", text: "Layihənin pessimist, baza və optimist nəticəsi." },
] as const;

const PRINCIPLES = [
  { Icon: CalendarCheck, title: "Rəqəmlər tarixlə yoxlanır", text: "Faiz, limit və vergi dərəcələri dəyişir. Onları fakt kimi vermirik – rəsmi mənbəyə yönləndiririk." },
  { Icon: Calculator, title: "Hər hesablama nümunədir", text: "Kalkulyatorlar sizin rəqəmlərinizlə işləyir və nəticəni dərhal göstərir." },
  { Icon: ShieldAlert, title: "Tövsiyə və vəd yoxdur", text: "Fərdi investisiya tövsiyəsi və zəmanətli gəlir vədi vermirik." },
] as const;

function Index() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy-deep text-primary-foreground">
        <img
          src={hero.url}
          alt="Axşam çağı Bakı şəhərinin və Xəzər sahilinin görünüşü"
          width={1792}
          height={1008}
          fetchPriority="high"
          className="absolute inset-0 -z-20 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-navy-deep via-navy-deep/75 to-navy-deep/35" />
        <div className="mx-auto flex min-h-[78svh] max-w-6xl flex-col justify-end px-4 pb-12 pt-28 sm:px-6 sm:pb-16">
          <p className="kicker animate-rise text-olive-bright">İpoteka · Daşınmaz əmlak · İnvestisiya · Şirkət</p>
          <h1 className="animate-rise mt-4 max-w-4xl text-[2.6rem] font-semibold sm:text-6xl lg:text-7xl">
            Kapital və əmlak qərarları üçün aydın bələdçi
          </h1>
          <p className="animate-rise mt-5 max-w-2xl text-lg leading-relaxed text-primary-foreground/85 sm:text-xl">
            İpotekanın real xərcindən kirayə gəlirliliyinə, investisiya göstəricilərindən şirkət quruluşuna qədər – izahlı mətnlər, işləyən kalkulyatorlar və yoxlama siyahıları.
          </p>
          <div className="animate-rise mt-8 flex flex-wrap gap-3">
            <Link
              to="/ipoteka"
              hash="kalkulyator"
              className="inline-flex h-12 items-center gap-2 rounded-md bg-olive-bright px-5 font-semibold text-primary hover:bg-primary-foreground"
            >
              İpotekanı hesabla <ArrowRight className="size-4" aria-hidden />
            </Link>
            <a
              href="#bolmeler"
              className="inline-flex h-12 items-center rounded-md border border-primary-foreground/40 px-5 font-semibold hover:bg-primary-foreground/10"
            >
              Bölmələrə bax
            </a>
          </div>
        </div>
      </section>

      <section id="bolmeler" className="reveal-on-scroll mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-20">
        <p className="kicker text-olive">Dörd əsas mövzu</p>
        <h2 className="mt-2 max-w-2xl text-3xl font-semibold sm:text-4xl">Hər bölmə alt mövzular, cədvəllər və suallarla</h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {TOPICS.map((t) => (
            <li key={t.path}>
              <Link
                to={t.path}
                className="group grid h-full overflow-hidden rounded-md border border-border bg-card transition-shadow hover:shadow-soft sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)]"
              >
                <div className="overflow-hidden">
                  <img
                    src={t.image}
                    alt={t.imageAlt}
                    width={1536}
                    height={1024}
                    loading="lazy"
                    className="aspect-[3/2] size-full object-cover transition-transform duration-500 group-hover:scale-105 sm:aspect-auto"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <p className="kicker text-olive">{t.number}</p>
                  <h3 className="mt-1 text-2xl font-semibold group-hover:text-olive">{t.title}</h3>
                  <p className="mt-2 text-[0.95rem] text-muted-foreground">{t.short}</p>
                  <ul className="mt-4 space-y-1 text-sm">
                    {t.sections.slice(0, 4).map((s) => (
                      <li key={s.id} className="truncate border-t border-border pt-1">
                        {s.title}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-olive">
                    {t.sections.length} alt mövzu <ArrowRight className="size-4" aria-hidden />
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="reveal-on-scroll border-y border-border bg-secondary">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <p className="kicker text-olive">İnteraktiv alətlər</p>
          <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Rəqəmi dəyişin – nəticə dərhal yenilənir</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TOOLS.map((tool) => (
              <li key={tool.title}>
                <Link to={tool.to} hash={tool.hash} className="group block h-full rounded-md border border-border bg-card p-5 hover:border-olive">
                  <Calculator className="size-6 text-olive" aria-hidden />
                  <h3 className="mt-3 text-xl font-semibold group-hover:text-olive">{tool.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{tool.text}</p>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <MortgageCalculator />
          </div>
        </div>
      </section>

      <section className="reveal-on-scroll mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <p className="kicker text-olive">Yanaşmamız</p>
            <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Dəqiqlik rəqəmdən əvvəl gəlir</h2>
            <p className="mt-4 text-muted-foreground">
              Menyudakı <Search className="inline size-4 align-[-2px]" aria-hidden /> axtarışla istənilən termini bütün bölmələrdə tapa bilərsiniz.
            </p>
            <Link to="/menbeler" className="mt-5 inline-flex items-center gap-1.5 font-semibold text-olive hover:underline">
              Rəsmi mənbələr və hüquqi qeyd <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <ul className="space-y-6">
            {PRINCIPLES.map((p) => (
              <li key={p.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 border-t border-border pt-6">
                <p.Icon className="mt-1 size-6 text-olive" aria-hidden />
                <div>
                  <h3 className="text-xl font-semibold">{p.title}</h3>
                  <p className="mt-1 text-muted-foreground">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
