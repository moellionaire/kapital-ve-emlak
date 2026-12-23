import { useEffect, useState, type FormEvent } from "react";
import { LockKeyhole, Send, RefreshCw, ExternalLink } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

type Article = { id: string; title: string; summary?: string; body?: string; url: string; source: string; category: string; publishedAt: string; image?: string; author?: string };

export function NewsDesk() {
  const { language } = useLanguage();
  const [articles, setArticles] = useState<Article[]>([]);
  const [publishingEnabled, setPublishingEnabled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState("");
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [body, setBody] = useState("");
  const [url, setUrl] = useState("");
  const [category, setCategory] = useState("Markets & finance");
  const [status, setStatus] = useState("");

  const copy = {
    az: { latest:"SON YENİLİKLƏR", loading:"Xəbərlər yüklənir…", empty:"Hazırda xəbər axınından məlumat alınmadı.", sources:"Mənbə", editorial:"Redaksiya paneli", password:"Redaktor açarı", title:"Məqalə başlığı", summary:"Qısa xülasə", body:"Məqalənin tam mətni", url:"Mənbə linki (HTTPS)", category:"Kateqoriya", publish:"Dərc et", refresh:"Yenilə", protected:"Panel yalnız redaktor açarı ilə açılır. Açar Cloudflare-də NEWS_ADMIN_TOKEN kimi saxlanılır.", published:"Məqalə uğurla dərc edildi.", error:"Dərc etmək mümkün olmadı. Cloudflare KV və NEWS_ADMIN_TOKEN sazlamalarını yoxla.", read:"Məqaləni oxu", noKey:"Dərc sistemi hələ aktivləşdirilməyib." },
    en: { latest:"LATEST UPDATES", loading:"Loading news…", empty:"No items were returned by the news feeds.", sources:"Source", editorial:"Editorial desk", password:"Editor key", title:"Article title", summary:"Short summary", body:"Full article text", url:"Source link (HTTPS)", category:"Category", publish:"Publish", refresh:"Refresh", protected:"The desk requires an editor key stored in Cloudflare as NEWS_ADMIN_TOKEN.", published:"Article published successfully.", error:"Could not publish. Check the Cloudflare KV and NEWS_ADMIN_TOKEN configuration.", read:"Read article", noKey:"Publishing is not configured yet." },
    ru: { latest:"ПОСЛЕДНИЕ ОБНОВЛЕНИЯ", loading:"Загрузка новостей…", empty:"Ленты новостей пока не вернули материалы.", sources:"Источник", editorial:"Редакционная панель", password:"Ключ редактора", title:"Заголовок статьи", summary:"Краткое описание", body:"Полный текст статьи", url:"Ссылка на источник (HTTPS)", category:"Категория", publish:"Опубликовать", refresh:"Обновить", protected:"Для доступа нужен ключ редактора, сохранённый в Cloudflare как NEWS_ADMIN_TOKEN.", published:"Статья успешно опубликована.", error:"Не удалось опубликовать. Проверьте Cloudflare KV и NEWS_ADMIN_TOKEN.", read:"Читать статью", noKey:"Публикация пока не настроена." },
  }[language];

  const load = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/news");
      const data = await response.json() as { articles?: Article[]; publishingEnabled?: boolean };
      setArticles(data.articles ?? []);
      setPublishingEnabled(Boolean(data.publishingEnabled));
    } catch { setArticles([]); }
    finally { setLoading(false); }
  };
  useEffect(() => { void load(); }, []);

  const publish = async (event: FormEvent) => {
    event.preventDefault();
    setStatus("");
    try {
      const response = await fetch("/api/news", { method:"POST", headers:{ "Content-Type":"application/json", Authorization:`Bearer ${token}` }, body:JSON.stringify({ title, summary, body, url, category }) });
      const data = await response.json() as { error?: string };
      if (!response.ok) throw new Error(data.error || copy.error);
      setStatus(copy.published); setTitle(""); setSummary(""); setBody(""); setUrl(""); await load();
    } catch (error) { setStatus(error instanceof Error ? error.message : copy.error); }
  };

  return <div className="mx-auto max-w-6xl px-6 py-16 md:px-12">
    <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-semibold tracking-[.2em] text-[#1769c2]">{copy.latest}</p><h2 className="mt-3 text-4xl font-semibold">MILYONCHU / Newsroom</h2></div><button onClick={()=>void load()} className="inline-flex items-center gap-2 rounded-full border border-[#dfe3e8] px-4 py-2 text-sm font-semibold"><RefreshCw size={15}/>{copy.refresh}</button></div>
    {loading ? <p className="py-10 text-sm text-[#777]">{copy.loading}</p> : articles.length===0 ? <p className="py-10 text-sm text-[#777]">{copy.empty}</p> :
      <div className="mt-8 grid gap-4 md:grid-cols-2">{articles.map(article=><article key={article.id} className="overflow-hidden rounded-2xl border border-[#e5e5e8] bg-white">
        {article.image && <img src={article.image} alt="" className="h-48 w-full object-cover" loading="lazy"/>}
        <div className="p-6"><div className="flex flex-wrap gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#1769c2]"><span>{article.category}</span><span>·</span><span>{article.source}</span></div><h3 className="mt-3 text-xl font-semibold leading-snug">{article.title}</h3>{article.summary && <p className="mt-3 text-sm leading-6 text-[#666]">{article.summary}</p>}{article.body && <details className="mt-4"><summary className="cursor-pointer text-sm font-semibold text-[#1769c2]">{copy.read}</summary><p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-[#4f4f55]">{article.body}</p></details>}<p className="mt-4 text-xs text-[#888]">{new Date(article.publishedAt).toLocaleString(language==="az"?"az-AZ":language==="ru"?"ru-RU":"en-US")}</p>{article.url && <a href={article.url} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#1769c2]">{copy.sources}<ExternalLink size={14}/></a>}</div>
      </article>)}</div>}
    <section className="mt-16 rounded-3xl bg-[#101b2b] p-7 text-white md:p-10"><div className="flex items-center gap-3"><LockKeyhole className="text-[#9fc5f4]"/><div><p className="text-xs font-semibold tracking-[.2em] text-[#9fc5f4]">MILYONCHU / ADMIN</p><h2 className="text-2xl font-semibold">{copy.editorial}</h2></div></div>
      <p className="mt-4 max-w-3xl text-sm leading-6 text-white/65">{copy.protected}</p>
      {!publishingEnabled && <p className="mt-3 text-sm text-amber-200">{copy.noKey}</p>}
      <form onSubmit={publish} className="mt-7 grid gap-4 md:grid-cols-2">
        <label className="text-sm md:col-span-2">{copy.password}<input type="password" autoComplete="current-password" value={token} onChange={e=>setToken(e.target.value)} required className="mt-2 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-white/40" placeholder="••••••••••••"/></label>
        <label className="text-sm md:col-span-2">{copy.title}<input value={title} onChange={e=>setTitle(e.target.value)} required minLength={8} maxLength={180} className="mt-2 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white outline-none"/></label>
        <label className="text-sm md:col-span-2">{copy.summary}<textarea value={summary} onChange={e=>setSummary(e.target.value)} maxLength={500} rows={2} className="mt-2 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white outline-none"/></label>
        <label className="text-sm md:col-span-2">{copy.body}<textarea value={body} onChange={e=>setBody(e.target.value)} required minLength={50} maxLength={30000} rows={7} className="mt-2 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white outline-none"/></label>
        <label className="text-sm">{copy.category}<input value={category} onChange={e=>setCategory(e.target.value)} className="mt-2 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white outline-none"/></label>
        <label className="text-sm">{copy.url}<input type="url" value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://" className="mt-2 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white outline-none"/></label>
        <div className="md:col-span-2"><button type="submit" disabled={!publishingEnabled || !token || title.length<8 || body.length<50} className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#101b2b] disabled:cursor-not-allowed disabled:opacity-40"><Send size={16}/>{copy.publish}</button>{status && <p role="status" className="mt-3 text-sm text-[#cde0fa]">{status}</p>}</div>
      </form>
    </section>
  </div>;
}
