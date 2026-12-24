import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { Activity, ArrowUpRight, Clock3, ExternalLink, LockKeyhole, RefreshCw, Search, Send, Wifi } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

type Article = { id: string; title: string; summary?: string; body?: string; url: string; source: string; category: string; publishedAt: string; image?: string; author?: string };
const REFRESH_MS = 5 * 60 * 1000;

export function NewsDesk() {
  const { language } = useLanguage();
  const [articles, setArticles] = useState<Article[]>([]);
  const [publishingEnabled, setPublishingEnabled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [token, setToken] = useState("");
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [body, setBody] = useState("");
  const [url, setUrl] = useState("");
  const [category, setCategory] = useState("Markets & finance");
  const [status, setStatus] = useState("");

  const copy = {
    az: {
      latest:"SON XƏBƏRLƏR", loading:"Xəbər lentləri yenilənir…", empty:"Bu kateqoriyada hazırda xəbər tapılmadı.",
      editorial:"Redaksiya paneli", password:"Redaktor açarı", title:"Məqalə başlığı", summary:"Qısa xülasə",
      body:"Məqalənin tam mətni", url:"Mənbə linki (HTTPS)", category:"Kateqoriya", publish:"Dərc et",
      refresh:"İndi yenilə", protected:"Panel yalnız redaktor açarı ilə açılır. Açar Cloudflare-də NEWS_ADMIN_TOKEN kimi saxlanılır.",
      published:"Məqalə uğurla dərc edildi.", error:"Dərc etmək mümkün olmadı. Cloudflare KV və NEWS_ADMIN_TOKEN sazlamalarını yoxla.",
      read:"Ətraflı oxu", noKey:"Dərc sistemi hələ aktivləşdirilməyib.", all:"Hamısı", updated:"Son yenilənmə",
      auto:"Xəbərlər hər 5 dəqiqədən bir yenilənir · mənbələrdən yeni materiallar avtomatik yoxlanılır", search:"Xəbərlərdə axtar…", results:"xəbər",
      source:"Mənbə", open:"Orijinal xəbərə keç", live:"CANLI XƏBƏR LENTİ", noResults:"Axtarışa uyğun xəbər tapılmadı.", unavailable:"Xəbər lenti hazırda əlçatan deyil. Bir az sonra yenidən cəhd edin.",
      categories:["Maliyyə və bazarlar","Süni intellekt","Texnologiya və çiplər","Enerji və infrastruktur","Daşınmaz əmlak","Elm və kosmos"]
    },
    en: {
      latest:"LATEST HEADLINES", loading:"Refreshing news feeds…", empty:"No stories are available in this category right now.",
      editorial:"Editorial desk", password:"Editor key", title:"Article title", summary:"Short summary",
      body:"Full article text", url:"Source link (HTTPS)", category:"Category", publish:"Publish",
      protected:"The desk requires an editor key stored in Cloudflare as NEWS_ADMIN_TOKEN.",
      published:"Article published successfully.", error:"Could not publish. Check the Cloudflare KV and NEWS_ADMIN_TOKEN configuration.",
      read:"Read more", noKey:"Publishing is not configured yet.", all:"All", updated:"Last updated",
      refresh:"Refresh now", auto:"The feed refreshes every 5 minutes · new stories are checked automatically", search:"Search headlines…", results:"stories",
      source:"Source", open:"Open original story", live:"LIVE NEWS FEED", noResults:"No stories match your search.", unavailable:"The news feed is temporarily unavailable. Please try again shortly.",
      categories:["Finance & markets","Artificial intelligence","Technology & chips","Energy & infrastructure","Real estate","Science & space"]
    },
    ru: {
      latest:"ПОСЛЕДНИЕ НОВОСТИ", loading:"Обновление новостных лент…", empty:"В этой категории пока нет новостей.",
      editorial:"Редакционная панель", password:"Ключ редактора", title:"Заголовок статьи", summary:"Краткое описание",
      body:"Полный текст статьи", url:"Ссылка на источник (HTTPS)", category:"Категория", publish:"Опубликовать",
      protected:"Для доступа нужен ключ редактора, сохранённый в Cloudflare как NEWS_ADMIN_TOKEN.",
      published:"Статья успешно опубликована.", error:"Не удалось опубликовать. Проверьте Cloudflare KV и NEWS_ADMIN_TOKEN.",
      read:"Подробнее", noKey:"Публикация пока не настроена.", all:"Все", updated:"Последнее обновление",
      refresh:"Обновить сейчас", auto:"Лента обновляется каждые 5 минут · новые публикации автоматически проверяются", search:"Поиск новостей…", results:"новостей",
      source:"Источник", open:"Открыть оригинал", live:"ЛЕНТА НОВОСТЕЙ", noResults:"По вашему запросу ничего не найдено.", unavailable:"Лента новостей временно недоступна. Повторите попытку позже.",
      categories:["Финансы и рынки","Искусственный интеллект","Технологии и чипы","Энергетика и инфраструктура","Недвижимость","Наука и космос"]
    },
  }[language];

  const load = useCallback(async (silent = false) => {
    if (silent) setRefreshing(true); else setLoading(true);
    setError("");
    try {
      const response = await fetch(`/api/news?limit=50&lang=${language}`, { headers: { Accept: "application/json" }, cache: "no-store" });
      if (!response.ok) throw new Error(`News service returned ${response.status}`);
      const data = await response.json() as { articles?: Article[]; publishingEnabled?: boolean };
      setArticles(data.articles ?? []);
      setPublishingEnabled(Boolean(data.publishingEnabled));
      setLastUpdated(new Date());
    } catch {
      setError(copy.unavailable);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [language, copy.unavailable]);

  useEffect(() => {
    void load();
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") void load(true);
    }, REFRESH_MS);
    const onVisible = () => { if (document.visibilityState === "visible") void load(true); };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [load]);

  const filtered = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    return articles.filter((article) => {
      const categoryText = `${article.category} ${article.source}`.toLocaleLowerCase();
      const matchCategory = selectedCategory === "All" || (
        selectedCategory === "Finance & markets" ? /finance|market|business|econom|stock|invest|maliyyə|bazar|iqtisad/i.test(categoryText) :
        selectedCategory === "Artificial intelligence" ? /artificial intelligence|\bai\b|süni intellekt/i.test(categoryText) :
        selectedCategory === "Technology & chips" ? /technology|semiconductor|chip|tech|texnologiya|çip/i.test(categoryText) :
        selectedCategory === "Energy & infrastructure" ? /energy|infrastructure|data cent|enerji|infrastruktur/i.test(categoryText) :
        selectedCategory === "Real estate" ? /real estate|property|housing|daşınmaz|əmlak/i.test(categoryText) :
        /science|space|research|elm|kosmos/i.test(categoryText)
      );
      const matchSearch = !query || `${article.title} ${article.summary ?? ""} ${article.source}`.toLocaleLowerCase().includes(query);
      return matchCategory && matchSearch;
    });
  }, [articles, selectedCategory, search]);

  const publish = async (event: FormEvent) => {
    event.preventDefault();
    setStatus("");
    try {
      const response = await fetch("/api/news", { method:"POST", headers:{ "Content-Type":"application/json", Authorization:`Bearer ${token}` }, body:JSON.stringify({ title, summary, body, url, category }) });
      const data = await response.json() as { error?: string };
      if (!response.ok) throw new Error(data.error || copy.error);
      setStatus(copy.published); setTitle(""); setSummary(""); setBody(""); setUrl("");
      await load(true);
    } catch (error) { setStatus(error instanceof Error ? error.message : copy.error); }
  };

  const dateLabel = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return new Intl.DateTimeFormat(language === "az" ? "az-AZ" : language === "ru" ? "ru-RU" : "en-US", { dateStyle:"medium", timeStyle:"short" }).format(date);
  };
  const featured = filtered[0];
  const articleHref = (article: Article) => article.body ? `/xeberler/${encodeURIComponent(article.id)}` : article.url;

  return <div className="mx-auto max-w-6xl px-6 py-16 md:px-12">
    <div className="flex flex-wrap items-end justify-between gap-5">
      <div><p className="flex items-center gap-2 text-xs font-semibold tracking-[.2em] text-[#1769c2]"><span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500"/>{copy.live}</p><h2 className="mt-3 text-4xl font-semibold">{copy.latest}</h2><p className="mt-3 text-sm text-[#777]">{copy.auto}</p></div>
      <div className="flex flex-wrap items-center gap-3">
        {lastUpdated && <span className="text-xs text-[#85858b]">{copy.updated}: {dateLabel(lastUpdated.toISOString())}</span>}
        <button onClick={()=>void load(true)} disabled={refreshing} className="inline-flex items-center gap-2 rounded-full border border-[#dfe3e8] px-4 py-2.5 text-sm font-semibold transition hover:border-[#1769c2] disabled:opacity-50"><RefreshCw size={15} className={refreshing?"animate-spin":""}/>{copy.refresh}</button>
      </div>
    </div>
    <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-wrap gap-2">{["All","Finance & markets","Artificial intelligence","Technology & chips","Energy & infrastructure","Real estate","Science & space"].map((key,index)=><button key={key} onClick={()=>setSelectedCategory(key)} className={`rounded-full px-4 py-2 text-xs font-semibold transition ${selectedCategory===key?"bg-[#101b2b] text-white":"bg-[#f0f2f5] text-[#555] hover:bg-[#e5e9ef]"}`}>{index===0?copy.all:copy.categories[index-1]}</button>)}</div>
      <label className="flex min-w-[230px] items-center gap-2 rounded-full border border-[#e1e4e8] bg-white px-4 py-2.5"><Search size={16} className="text-[#92969d]"/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder={copy.search} className="w-full bg-transparent text-sm outline-none"/></label>
    </div>
    {loading ? <div className="py-16 text-sm text-[#777]">{copy.loading}</div> : error ? <div className="my-8 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">{error} <button onClick={()=>void load()} className="ml-2 font-semibold underline">{copy.refresh}</button></div> : filtered.length===0 ? <p className="py-16 text-sm text-[#777]">{articles.length===0?copy.empty:copy.noResults}</p> :
      <div className="mt-8">
        {featured && <article className="grid overflow-hidden rounded-[28px] bg-[#101b2b] text-white md:grid-cols-[1.1fr_.9fr]">
          <div className="flex flex-col justify-center p-7 md:p-10"><div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#9fc5f4]"><span>{featured.category}</span><span>·</span><span>{featured.source}</span></div><h3 className="mt-5 text-2xl font-semibold leading-tight md:text-4xl">{featured.title}</h3>{featured.summary&&<p className="mt-4 line-clamp-4 text-sm leading-7 text-white/65">{featured.summary}</p>}<div className="mt-6 flex flex-wrap items-center justify-between gap-4"><span className="flex items-center gap-2 text-xs text-white/50"><Clock3 size={14}/>{dateLabel(featured.publishedAt)}</span><a href={articleHref(featured)} target={featured.body ? undefined : "_blank"} rel={featured.body ? undefined : "noreferrer"} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#101b2b]">{featured.body ? copy.read : copy.open}<ArrowUpRight size={16}/></a></div></div>
          <div className="relative min-h-[230px] bg-gradient-to-br from-[#183b62] via-[#245e91] to-[#0d1724]">{featured.image&&<img src={featured.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-70"/>}<div className="absolute inset-0 bg-gradient-to-t from-[#101b2b]/55 to-transparent"/><div className="absolute bottom-7 left-7 flex items-center gap-2 text-xs font-semibold tracking-[.18em] text-white/80"><Activity size={16}/> MILYONCHU / NEWS</div></div>
        </article>}
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {filtered.slice(1).map(article=><article key={article.id} className="group flex min-h-[220px] flex-col rounded-2xl border border-[#e5e5e8] bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#b9cce3] hover:shadow-lg hover:shadow-[#14253b]/5">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#1769c2]"><span>{article.category}</span><span>·</span><span>{article.source}</span></div>
            <h3 className="mt-3 text-xl font-semibold leading-snug">{article.title}</h3>{article.summary&&<p className="mt-3 line-clamp-3 text-sm leading-6 text-[#696a70]">{article.summary}</p>}
            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5"><span className="text-xs text-[#92949a]">{dateLabel(article.publishedAt)}</span><a href={articleHref(article)} target={article.body ? undefined : "_blank"} rel={article.body ? undefined : "noreferrer"} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1769c2]">{article.body ? copy.read : copy.open}<ExternalLink size={14}/></a></div>
          </article>)}
        </div>
        <p className="mt-5 text-xs text-[#92949a]">{filtered.length} {copy.results}</p>
      </div>}
    <section className="mt-16 rounded-3xl bg-[#101b2b] p-7 text-white md:p-10"><div className="flex items-center gap-3"><LockKeyhole className="text-[#9fc5f4]"/><div><p className="text-xs font-semibold tracking-[.2em] text-[#9fc5f4]">MILYONCHU / ADMIN</p><h2 className="text-2xl font-semibold">{copy.editorial}</h2></div></div>
      <p className="mt-4 max-w-3xl text-sm leading-6 text-white/65">{copy.protected}</p>{!publishingEnabled&&<p className="mt-3 text-sm text-amber-200">{copy.noKey}</p>}
      <form onSubmit={publish} className="mt-7 grid gap-4 md:grid-cols-2">
        <label className="text-sm md:col-span-2">{copy.password}<input type="password" autoComplete="current-password" value={token} onChange={e=>setToken(e.target.value)} required className="mt-2 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white outline-none"/></label>
        <label className="text-sm md:col-span-2">{copy.title}<input value={title} onChange={e=>setTitle(e.target.value)} required minLength={8} maxLength={180} className="mt-2 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white outline-none"/></label>
        <label className="text-sm md:col-span-2">{copy.summary}<textarea value={summary} onChange={e=>setSummary(e.target.value)} maxLength={500} rows={2} className="mt-2 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white outline-none"/></label>
        <label className="text-sm md:col-span-2">{copy.body}<textarea value={body} onChange={e=>setBody(e.target.value)} required minLength={50} maxLength={30000} rows={7} className="mt-2 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white outline-none"/></label>
        <label className="text-sm">{copy.category}<input value={category} onChange={e=>setCategory(e.target.value)} className="mt-2 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white outline-none"/></label>
        <label className="text-sm">{copy.url}<input type="url" value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://" className="mt-2 w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white outline-none"/></label>
        <div className="md:col-span-2"><button type="submit" disabled={!publishingEnabled||!token||title.length<8||body.length<50} className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#101b2b] disabled:cursor-not-allowed disabled:opacity-40"><Send size={16}/>{copy.publish}</button>{status&&<p role="status" className="mt-3 text-sm text-[#cde0fa]">{status}</p>}</div>
      </form>
    </section>
  </div>;
}
