import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/i18n";
import { ArrowRight, BookOpen, Calculator } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { TOPICS } from "@/content";
import { REVIEWED } from "@/content/site";
import type { Topic } from "@/content/types";
import { BlockView } from "./Blocks";

export function TopicPage({ topic }: { topic: Topic }) {
  const { language } = useLanguage();
  const [displayTopic, setDisplayTopic] = useState<Topic>(topic);
  useEffect(() => {
    let active = true;
    if (language === "az") { setDisplayTopic(topic); return; }
    fetch(`/api/localize?path=${encodeURIComponent(current.path)}&lang=${language}`)
      .then(response => response.ok ? response.json() : Promise.reject(new Error("Localization unavailable")))
      .then(data => { if (active && data.topic) setDisplayTopic(data.topic as Topic); })
      .catch(() => { if (active) setDisplayTopic(topic); });
    return () => { active = false; };
  }, [topic, language]);
  const current = displayTopic;
  const copy = {
    az: { topics:"mövzu", updated:"Yenilənib", discover:"{copy.discover}", inThis:"{copy.inThis}", overview:"Böyük qərarları", overview2:"kiçik addımlara", overview3:"bölün.", overviewText:"{copy.overviewText}", subtopics:"Alt mövzular", guide:"{copy.guide}", key:"Bilməli olduğunuz əsas məqamlar.", faq:"{copy.faq}", faqTitle:"{copy.faqTitle}", checked:"{copy.checked}", checkedText:"Rəqəmlər nümunə xarakterlidir. Faiz, limit, vergi və hüquqi tələblər dəyişə bilər. Məzmun", sources:"{copy.sources}", next:"{copy.next}", discoverOther:"Digər mövzuları da kəşf edin." },
    en: { topics:"topics", updated:"Updated", discover:"Explore topics", inThis:"IN THIS SECTION", overview:"Break big decisions", overview2:"into smaller steps", overview3:".", overviewText:"Choose a topic, learn the key concepts and use interactive calculations where useful.", subtopics:"Subtopics", guide:"DETAILED GUIDE", key:"Key points to understand.", faq:"Frequently asked questions", faqTitle:"Common questions.", checked:"Verify the information", checkedText:"Figures are illustrative. Rates, limits, taxes and legal requirements may change. Content reviewed on", sources:"Official sources and legal notice", next:"CONTINUE", discoverOther:"Explore other topics." },
    ru: { topics:"тем", updated:"Обновлено", discover:"Изучить темы", inThis:"В ЭТОМ РАЗДЕЛЕ", overview:"Разделите важные решения", overview2:"на небольшие шаги", overview3:".", overviewText:"Выберите тему, изучите основные понятия и используйте интерактивные расчёты там, где это полезно.", subtopics:"Подтемы", guide:"ПОДРОБНОЕ РУКОВОДСТВО", key:"Главное, что нужно знать.", faq:"Часто задаваемые вопросы", faqTitle:"Популярные вопросы.", checked:"Проверяйте информацию", checkedText:"Цифры приведены для примера. Ставки, лимиты, налоги и законодательные требования могут меняться. Материал проверен", sources:"Официальные источники и правовая информация", next:"ДАЛЕЕ", discoverOther:"Изучите другие темы." }
  }[language];
  const toc = [...current.sections.map((s) => ({ id: s.id, title: s.title })), { id: "faq", title: "Tez-tez verilən suallar" }];
  const others = TOPICS.filter((t) => t.path !== topic.path);
  return <article className="topic-experience">
    <header className="topic-hero">
      <img src={current.image} alt={current.imageAlt} width={1536} height={1024} fetchPriority="high"/>
      <div className="topic-hero-shade"/>
      <div className="topic-hero-content">
        <span className="hero-eyebrow">KAPİTAL VƏ ƏMLAK / {current.number}</span>
        <h1>{current.title}</h1>
        <p>{current.lead}</p>
        <div className="topic-hero-meta"><span>{topic.sections.length} mövzu</span><span>{copy.updated}: {REVIEWED}</span></div>
        <a className="pill-button pill-primary" href="#movzular">Mövzuları kəşf et <ArrowRight size={17}/></a>
      </div>
    </header>

    <section className="topic-overview">
      <div><span className="section-eyebrow">BU BÖLMƏDƏ</span><h2>{copy.overview}<br/><em>{copy.overview2}</em>{copy.overview3}</h2></div>
      <p>Mövzunu seçin, əsas anlayışları öyrənin və lazım olan yerdə interaktiv hesablamalardan istifadə edin.</p>
    </section>
    <nav id="movzular" aria-label={copy.subtopics} className="topic-chapters">
      {topic.sections.map((s,i)=><a key={s.id} href={`#${s.id}`}><span>{String(i+1).padStart(2,"0")}</span><strong>{s.title}</strong><ArrowRight size={16}/></a>)}
      <a href="#faq"><span>↗</span><strong>Tez-tez verilən suallar</strong><ArrowRight size={16}/></a>
    </nav>

    <div className="topic-body">
      <div className="topic-body-heading"><span className="section-eyebrow">ƏTRAFLI BƏLƏDÇİ</span><h2>Bilməli olduğunuz<br/>əsas məqamlar.</h2></div>
      <div className="topic-article">
        {topic.sections.map((section,i)=><section key={section.id} id={section.id} className="topic-section">
          <div className="topic-section-number">{String(i+1).padStart(2,"0")}</div>
          <div><h2>{section.title}</h2><div className="mt-6 space-y-6">{section.blocks.map((block,j)=><BlockView key={`${section.id}-${j}`} block={block} id={`${section.id}-${j}`}/>)}</div></div>
        </section>)}
        <section id="faq" className="topic-faq"><span className="section-eyebrow">FAQ / SUALLAR</span><h2>Ən çox verilən suallar.</h2>
          <Accordion type="single" collapsible className="mt-6">{current.faq.map(item=><AccordionItem key={item.q} value={item.q}><AccordionTrigger className="py-5 text-left text-lg font-semibold">{item.q}</AccordionTrigger><AccordionContent className="text-base leading-relaxed">{item.a}</AccordionContent></AccordionItem>)}</Accordion>
        </section>
        <section className="topic-source-note"><BookOpen/><div><strong>Məlumatı yoxlayın</strong><p>{copy.checkedText} {REVIEWED}.</p><Link to="/menbeler">Rəsmi mənbələr və hüquqi qeyd <ArrowRight size={15}/></Link></div></section>
      </div>
    </div>
    <section className="topic-next"><span className="section-eyebrow">DAVAM EDİN</span><h2>{copy.discoverOther}</h2><div>{others.map(t=><Link key={t.path} to={t.path}><span>{t.number}</span><strong>{t.title}</strong><p>{t.short}</p><ArrowRight/></Link>)}</div></section>
  </article>;
}
