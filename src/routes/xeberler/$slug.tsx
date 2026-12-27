import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowUpRight, CalendarDays } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

type Article = {
  id: string; title: string; summary?: string; body: string; url?: string;
  source?: string; sourceName?: string; category?: string; image?: string;
  author?: string; publishedAt: string;
};

export const Route = createFileRoute("/xeberler/$slug")({
  head: () => ({ meta: [{ title: "MILYONCHU | Xəbər" }, { name: "description", content: "MILYONCHU redaksiyasının maliyyə və texnologiya xəbərləri." }, { name: "robots", content: "noindex, follow" }] }),
  component: ArticlePage,
});

function ArticlePage() {
  const { slug } = Route.useParams();
  const { language } = useLanguage();
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const az = language === "az";
  const ru = language === "ru";

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetch(`/api/news/${encodeURIComponent(slug)}`, { cache: "no-store" })
      .then((response) => response.ok ? response.json() : Promise.reject(new Error("Not found")))
      .then((data: { article?: Article }) => { if (active && data.article) setArticle(data.article); else if (active) setError(true); })
      .catch(() => { if (active) setError(true); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [slug]);

  const date = article?.publishedAt ? new Intl.DateTimeFormat(az ? "az-AZ" : ru ? "ru-RU" : "en-US", { dateStyle: "long", timeStyle: "short" }).format(new Date(article.publishedAt)) : "";
  const paragraphs = (article?.body ?? "").split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);

  return <main className="min-h-screen bg-[#f5f5f7] px-5 py-12 text-[#172235] md:px-8 md:py-16">
    <div className="mx-auto max-w-3xl">
      <Link to="/xeberler" className="inline-flex items-center gap-2 text-sm font-semibold text-[#1769c2]"><ArrowLeft size={16}/>{az ? "Xəbər lentinə qayıt" : ru ? "Назад к новостям" : "Back to newsroom"}</Link>
      {loading ? <div className="py-24 text-sm text-[#777]">{az ? "Məqalə yüklənir…" : ru ? "Загрузка статьи…" : "Loading article…"}</div> :
      error || !article ? <section className="py-24"><h1 className="text-3xl font-semibold">{az ? "Məqalə tapılmadı" : ru ? "Статья не найдена" : "Article not found"}</h1><p className="mt-3 text-sm text-[#777]">{az ? "Bu məqalə silinmiş və ya hələ yayımlanmamış ola bilər." : ru ? "Статья удалена или ещё не опубликована." : "This article may have been removed or is not published yet."}</p></section> :
      <article className="mt-9 overflow-hidden rounded-[28px] bg-white shadow-sm">
        {article.image && <img src={article.image} alt="" className="max-h-[420px] w-full object-cover"/>}
        <div className="p-7 md:p-12">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[.14em] text-[#1769c2]"><span>{article.category || "MILYONCHU"}</span><span>·</span><span>{article.author || "MILYONCHU Redaksi"}</span></div>
          <h1 className="mt-5 font-serif text-3xl font-semibold leading-tight md:text-5xl">{article.title}</h1>
          {article.summary && <p className="mt-6 text-lg leading-8 text-[#606a78]">{article.summary}</p>}
          <div className="mt-7 flex flex-wrap items-center gap-2 text-xs text-[#8b929d]"><CalendarDays size={14}/>{date}</div>
          <div className="my-9 h-px bg-[#e8ebef]"/>
          <div className="space-y-6 text-[16px] leading-8 text-[#343d49]">{paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
          <div className="mt-10 rounded-2xl bg-[#f3f6fa] p-5 text-sm leading-6 text-[#687385]">
            {az ? "Redaksi qeydi: Bu səhifə açıq RSS lentindən götürülmüş başlıq və qısa mənbə xülasəsini göstərir. Mətn MILYONCHU tərəfindən yazılmış və ya tərcümə edilmiş məqalə deyil. Tam məlumat üçün ilkin mənbəyə keçin." : ru ? "Примечание редакции: на странице показаны заголовок и краткий фрагмент из открытой RSS-ленты. Это не авторская статья и не перевод MILYONCHU. Полная информация доступна в первоисточнике." : "Editorial note: This page displays a headline and a short excerpt from a public RSS feed. It is not an original MILYONCHU article or translation. Follow the original source for full coverage."}
            {article.url && <a href={article.url} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 font-semibold text-[#1769c2]">{az ? "İlkin mənbə" : ru ? "Первоисточник" : "Original source"}<ArrowUpRight size={15}/></a>}
          </div>
        </div>
      </article>}
    </div>
  </main>;
}
