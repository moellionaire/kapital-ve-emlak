import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/i18n";
import { ArrowRight, BookOpen, BriefcaseBusiness, Building2, ChartNoAxesCombined, CircleHelp, Cpu, FileText, Landmark, Lightbulb, ShieldCheck, Wallet } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { TOPICS } from "@/content";
import { REVIEWED } from "@/content/site";
import type { Topic } from "@/content/types";
import { BlockView } from "./Blocks";

const SECTION_ICONS = [ChartNoAxesCombined, Landmark, Wallet, Building2, BriefcaseBusiness, Cpu, FileText, ShieldCheck, Lightbulb];
function SectionIcon({ index, className = "" }: { index: number; className?: string }) { const Icon = SECTION_ICONS[index % SECTION_ICONS.length] ?? CircleHelp; return <Icon aria-hidden="true" className={className} size={16} strokeWidth={1.7}/>; }

const LABELS = {
  az: { topics:"mövzu", updated:"Yenilənib", discover:"Mövzuları kəşf et", inThis:"BU BÖLMƏDƏ", overview:"Böyük qərarları", overview2:"kiçik addımlara", overview3:"bölün.", overviewText:"Mövzunu seçin, əsas anlayışları öyrənin və lazım olan yerdə interaktiv hesablamalardan istifadə edin.", subtopics:"Alt mövzular", guide:"ƏTRAFLI BƏLƏDÇİ", key:"Bilməli olduğunuz əsas məqamlar.", faq:"Tez-tez verilən suallar", faqTitle:"Ən çox verilən suallar.", checked:"Məlumatı yoxlayın", checkedText:"Rəqəmlər nümunə xarakterlidir. Faiz, limit, vergi və hüquqi tələblər dəyişə bilər. Məzmun", sources:"Rəsmi mənbələr və hüquqi qeyd", next:"DAVAM EDİN", discoverOther:"Digər mövzuları da kəşf edin." },
  en: { topics:"topics", updated:"Updated", discover:"Explore topics", inThis:"IN THIS SECTION", overview:"Break big decisions", overview2:"into smaller steps", overview3:".", overviewText:"Choose a topic, learn the key concepts and use interactive calculations where useful.", subtopics:"Subtopics", guide:"DETAILED GUIDE", key:"Key points to understand.", faq:"Frequently asked questions", faqTitle:"Common questions.", checked:"Verify the information", checkedText:"Figures are illustrative. Rates, limits, taxes and legal requirements may change. Content reviewed on", sources:"Official sources and legal notice", next:"CONTINUE", discoverOther:"Explore other topics." },
  ru: { topics:"тем", updated:"Обновлено", discover:"Изучить темы", inThis:"В ЭТОМ РАЗДЕЛЕ", overview:"Разделите важные решения", overview2:"на небольшие шаги", overview3:".", overviewText:"Выберите тему, изучите основные понятия и используйте интерактивные расчёты там, где это полезно.", subtopics:"Подтемы", guide:"ПОДРОБНОЕ РУКОВОДСТВО", key:"Главное, что нужно знать.", faq:"Часто задаваемые вопросы", faqTitle:"Популярные вопросы.", checked:"Проверяйте информацию", checkedText:"Цифры приведены для примера. Ставки, лимиты, налоги и законодательные требования могут меняться. Материал проверен", sources:"Официальные источники и правовая информация", next:"ДАЛЕЕ", discoverOther:"Изучите другие темы." }
};

export function TopicPage({ topic }: { topic: Topic }) {
  const { language } = useLanguage();
  const labels = LABELS[language];
  const [displayTopic, setDisplayTopic] = useState<Topic>(topic);
  const [translationReady, setTranslationReady] = useState(language === "az");
  useEffect(() => {
    let active = true;
    if (language === "az") { setDisplayTopic(topic); setTranslationReady(true); return; }
    setTranslationReady(false);
    fetch(`/api/localize?path=${encodeURIComponent(topic.path)}&lang=${language}`)
      .then(response => response.ok ? response.json() : Promise.reject(new Error("Localization unavailable")))
      .then(data => { if (active && data.topic) setDisplayTopic(data.topic as Topic); })
      .catch(() => { if (active) setDisplayTopic(topic); })
      .finally(() => { if (active) setTranslationReady(true); });
    return () => { active = false; };
  }, [topic, language]);
  const current = displayTopic;
  const others = TOPICS.filter(item => item.path !== topic.path);
  return <article className="topic-experience" aria-busy={!translationReady}>
    <header className="topic-hero">
      <img src={current.image} alt={current.imageAlt} width={1536} height={1024} fetchPriority="high"/>
      <div className="topic-hero-shade"/>
      <div className="topic-hero-content">
        <span className="hero-eyebrow">MILYONCHU / {current.number}</span>
        <h1>{current.title}</h1>
        <p>{current.lead}</p>
        <div className="topic-hero-meta"><span>{current.sections.length} {labels.topics}</span><span>{labels.updated}: {REVIEWED}</span></div>
        <a className="pill-button pill-primary" href="#movzular">{labels.discover} <ArrowRight size={17}/></a>
      </div>
    </header>
    <section className="topic-overview">
      <div><span className="section-eyebrow">{labels.inThis}</span><h2>{labels.overview}<br/><em>{labels.overview2}</em>{labels.overview3}</h2></div>
      <p>{labels.overviewText}</p>
    </section>
    <nav id="movzular" aria-label={labels.subtopics} className="topic-chapters">
      {current.sections.map((section,index)=><a key={section.id} href={`#${section.id}`}><span className="topic-chapter-icon"><SectionIcon index={index}/></span><strong>{section.title}</strong><ArrowRight size={16}/></a>)}
      <a href="#faq"><span className="topic-chapter-icon"><CircleHelp size={16}/></span><strong>{labels.faq}</strong><ArrowRight size={16}/></a>
    </nav>
    <div className="topic-body">
      <div className="topic-body-heading"><span className="section-eyebrow">{labels.guide}</span><h2>{labels.key}</h2></div>
      <div className="topic-article">
        {current.sections.map((section,index)=><section key={section.id} id={section.id} className="topic-section">
          <div className="topic-section-number"><SectionIcon index={index}/></div>
          <div><h2>{section.title}</h2><div className="mt-6 space-y-6">{section.blocks.map((block,j)=><BlockView key={`${section.id}-${j}`} block={block} id={`${section.id}-${j}`}/>)}</div></div>
        </section>)}
        <section id="faq" className="topic-faq"><span className="section-eyebrow">FAQ</span><h2>{labels.faqTitle}</h2>
          <Accordion type="single" collapsible className="mt-6">{current.faq.map(item=><AccordionItem key={item.q} value={item.q}><AccordionTrigger className="py-5 text-left text-lg font-semibold">{item.q}</AccordionTrigger><AccordionContent className="text-base leading-relaxed">{item.a}</AccordionContent></AccordionItem>)}</Accordion>
        </section>
        <section className="topic-source-note"><BookOpen/><div><strong>{labels.checked}</strong><p>{labels.checkedText} {REVIEWED}.</p><Link to="/menbeler">{labels.sources} <ArrowRight size={15}/></Link></div></section>
      </div>
    </div>
    <section className="topic-next"><span className="section-eyebrow">{labels.next}</span><h2>{labels.discoverOther}</h2><div>{others.map(item=><Link key={item.path} to={item.path}><span className="topic-chapter-icon"><SectionIcon index={others.indexOf(item)}/></span><strong>{item.title}</strong><p>{item.short}</p><ArrowRight/></Link>)}</div></section>
  </article>;
}
