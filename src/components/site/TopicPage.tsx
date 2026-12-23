import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Calculator } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { TOPICS } from "@/content";
import { REVIEWED } from "@/content/site";
import type { Topic } from "@/content/types";
import { BlockView } from "./Blocks";

export function TopicPage({ topic }: { topic: Topic }) {
  const toc = [...topic.sections.map((s) => ({ id: s.id, title: s.title })), { id: "faq", title: "Tez-tez verilən suallar" }];
  const others = TOPICS.filter((t) => t.path !== topic.path);
  return <article className="topic-experience">
    <header className="topic-hero">
      <img src={topic.image} alt={topic.imageAlt} width={1536} height={1024} fetchPriority="high"/>
      <div className="topic-hero-shade"/>
      <div className="topic-hero-content">
        <span className="hero-eyebrow">KAPİTAL VƏ ƏMLAK / {topic.number}</span>
        <h1>{topic.title}</h1>
        <p>{topic.lead}</p>
        <div className="topic-hero-meta"><span>{topic.sections.length} mövzu</span><span>Yenilənib: {REVIEWED}</span></div>
        <a className="pill-button pill-primary" href="#movzular">Mövzuları kəşf et <ArrowRight size={17}/></a>
      </div>
    </header>

    <section className="topic-overview">
      <div><span className="section-eyebrow">BU BÖLMƏDƏ</span><h2>Böyük qərarları<br/><em>kiçik addımlara</em> bölün.</h2></div>
      <p>Mövzunu seçin, əsas anlayışları öyrənin və lazım olan yerdə interaktiv hesablamalardan istifadə edin.</p>
    </section>
    <nav id="movzular" aria-label="Alt mövzular" className="topic-chapters">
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
          <Accordion type="single" collapsible className="mt-6">{topic.faq.map(item=><AccordionItem key={item.q} value={item.q}><AccordionTrigger className="py-5 text-left text-lg font-semibold">{item.q}</AccordionTrigger><AccordionContent className="text-base leading-relaxed">{item.a}</AccordionContent></AccordionItem>)}</Accordion>
        </section>
        <section className="topic-source-note"><BookOpen/><div><strong>Məlumatı yoxlayın</strong><p>Rəqəmlər nümunə xarakterlidir. Faiz, limit, vergi və hüquqi tələblər dəyişə bilər. Məzmun {REVIEWED} tarixində nəzərdən keçirilib.</p><Link to="/menbeler">Rəsmi mənbələr və hüquqi qeyd <ArrowRight size={15}/></Link></div></section>
      </div>
    </div>
    <section className="topic-next"><span className="section-eyebrow">DAVAM EDİN</span><h2>Digər mövzuları da<br/>kəşf edin.</h2><div>{others.map(t=><Link key={t.path} to={t.path}><span>{t.number}</span><strong>{t.title}</strong><p>{t.short}</p><ArrowRight/></Link>)}</div></section>
  </article>;
}
