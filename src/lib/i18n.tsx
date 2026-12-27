import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Language = "az" | "en" | "ru";
type Dictionary = Record<string, string>;

const messages: Record<Language, Dictionary> = {
  az: {
    navigation:"Əsas naviqasiya", menuOpen:"Menyunu aç", menuClose:"Menyunu bağla", home:"Ana səhifə", homeTitle:"Kapitalı anlayın. Gələcəyi kəşf edin.", homeSubtitle:"İnvestisiya, texnologiya, biznes və əmlak dünyasına daha aydın baxış.", introTitle:"Dəyişən dünyada daha məlumatlı qərarlar verin.", introText:"Maliyyə və investisiyadan texnologiya və biznesə qədər. Araşdırın, müqayisə edin, öyrənin və ideyaları real qərarlara çevirin.", mortgage:"İpoteka", property:"Daşınmaz əmlak", investing:"İnvestisiya", company:"Şirkət",
    investor:"Investor", calculators:"Kalkulyatorlar", news:"Xəbərlər", architecture:"Memarlıq & dizayn", sources:"Mənbələr",
    explore:"KƏŞF EDİN", tools:"ALƏTLƏR", mortgageCalc:"İpoteka kalkulyatoru", rentalYield:"Kirayə gəlirliliyi",
    projectAnalysis:"NPV / IRR analizi", renovationCalc:"Renovasiya kalkulyatoru", newsroom:"Xəbər mərkəzi",
    footerIntro:"Maliyyə, investisiya, daşınmaz əmlak, memarlıq və texnologiya mövzularında inkişaf edən müstəqil platforma.",
    language:"Dil", disclaimerText:"Bu saytdakı məlumat ümumi maarifləndirmə məqsədi daşıyır; fərdi hüquqi, vergi, maliyyə və investisiya tövsiyəsi deyil.", reviewed:"Məzmun nəzərdən keçirilib",
    investTitle:"Kapitalı anla.", investTitle2:"Gələcəyi araşdır.", investIntro:"İnvestisiya düşüncələri, texnologiya şirkətləri, bazar trendləri və açıq portfel izləmə siyahım.",
    portfolio:"Portfelə bax", latestNews:"Son xəbərlər", focus:"İNVESTİSİYA İSTİQAMƏTLƏRİ",
    portfolioLabel:"AÇIQ PORTFEL / İZLƏMƏ SİYAHISI", myPortfolio:"Mənim investisiya siyahım",
    portfolioNote:"Paylaşdığım aktiv simvolları. Səhm sayı, alış qiyməti və portfeldəki çəki göstərilmir.",
    investorGuide:"İNVESTOR BƏLƏDÇİSİ", research:"Araşdırma üçün əsas istiqamətlər",
    disclaimer:"Bu bölmə maarifləndirmə xarakterlidir. Bazar qiymətləri və şirkət göstəriciləri ayrıca canlı məlumat mənbəyindən gəlir.",
    newsHero:"Dünyada nə baş verir?", newsHero2:"Gələcək haraya gedir?",
    newsIntro:"Bazarları, investorlar üçün əhəmiyyətli hadisələri və texnoloji sıçrayışları izləmək üçün redaksiya mərkəzi.",
    categories:"XƏBƏR İSTİQAMƏTLƏRİ", whatFollow:"Nələri izləyirik", liveSources:"MƏNBƏLƏR",
    followNews:"Xəbərləri haradan izləyirik", editorial:"MILYONCHU REDAKSİYASI",
    publishNews:"Xəbər dərc etmək və analitika", adminOpen:"Redaksiya panelini aç",
    designTitle:"Məkanı düşün.", designTitle2:"Dəyəri yarat.",
    designIntro:"Memarlıq, interyer, renovasiya və daşınmaz əmlak investisiyasını bir layihə prosesində birləşdiririk.",
    studio:"STUDİO İSTİQAMƏTLƏRİ", designToBuild:"Dizayndan icraya qədər",
    buyRenovateSell:"BUY / RENOVATE / SELL", projectProfit:"Əmlak layihəsinin gəlirliliyini hesabla.",
    totalCost:"Ümumi maya", profit:"Təxmini mənfəət", roi:"ROI", workflow:"LAYİHƏ İŞ AXINI",
    projectFlow:"Bir əmlak layihəsi necə idarə olunur?", buy:"Alış", measure:"Ölçü", design:"Dizayn", renovation:"Təmir", sale:"Satış",
    market:"Lokasiya və bazar analizi", plan:"Plan, ölçü və texniki baxış", concept:"Konsept və material seçimi",
    estimate:"Smeta və icra nəzarəti", priceAnalysis:"Qiymət və mənfəət analizi",
    sourceStatus:"Mənbə yoxlanışı və redaksiya təsdiqi prinsipi",
    marketPlatforms:"Texnologiya və platformalar", chips:"Yarımkeçiricilər və AI",
    infrastructure:"Kibertəhlükəsizlik və infrastruktur", otherAssets:"Digər aktivlər",
    etf:"ETF", verify:"İzləmə siyahısı / dəqiqləşdirilməli", aiCompanies:"AI şirkətləri", spaceTech:"Kosmik texnologiyalar", featuredCompanies:"ŞİRKƏTLƏRİN İCMALI",
  },
  en: {
    navigation:"Main navigation", menuOpen:"Open menu", menuClose:"Close menu", home:"Home", homeTitle:"Understand capital. Explore the future.", homeSubtitle:"A clearer view of investing, technology, business and real estate.", introTitle:"Make better-informed decisions in a changing world.", introText:"From finance and investing to technology and business. Explore, compare, learn and turn ideas into informed decisions.", mortgage:"Mortgage", property:"Real Estate", investing:"Investing", company:"Business",
    investor:"Investor", calculators:"Calculators", news:"News", architecture:"Architecture & Design", sources:"Sources",
    explore:"EXPLORE", tools:"TOOLS", mortgageCalc:"Mortgage calculator", rentalYield:"Rental yield",
    projectAnalysis:"NPV / IRR analysis", renovationCalc:"Renovation calculator", newsroom:"Newsroom",
    footerIntro:"An independent platform exploring finance, investing, real estate, architecture and technology.",
    language:"Language", disclaimerText:"Information on this website is for general educational purposes and is not individual legal, tax, financial or investment advice.", reviewed:"Content reviewed",
    investTitle:"Understand capital.", investTitle2:"Explore the future.", investIntro:"Investment ideas, technology companies, market trends and my public watchlist.",
    portfolio:"View portfolio", latestNews:"Latest news", focus:"INVESTMENT THEMES",
    portfolioLabel:"PUBLIC PORTFOLIO / WATCHLIST", myPortfolio:"My investment watchlist",
    portfolioNote:"Publicly shared ticker symbols. Share counts, purchase prices and portfolio weights are not displayed.",
    investorGuide:"INVESTOR GUIDE", research:"Key areas for research",
    disclaimer:"This section is educational. Market prices and company metrics are supplied by a separate live data source.",
    newsHero:"What's happening in the world?", newsHero2:"Where is the future heading?",
    newsIntro:"An editorial hub tracking markets, investor-relevant events and technological breakthroughs.",
    categories:"NEWS CATEGORIES", whatFollow:"What we follow", liveSources:"SOURCES",
    followNews:"Where we follow the news", editorial:"MILYONCHU EDITORIAL",
    publishNews:"Publishing and analysis", adminOpen:"Open editorial desk",
    designTitle:"Think about space.", designTitle2:"Create value.",
    designIntro:"We bring architecture, interiors, renovation and real-estate investment together in one project workflow.",
    studio:"STUDIO FOCUS", designToBuild:"From design to delivery",
    buyRenovateSell:"BUY / RENOVATE / SELL", projectProfit:"Calculate your property project's return.",
    totalCost:"Total cost", profit:"Estimated profit", roi:"ROI", workflow:"PROJECT WORKFLOW",
    projectFlow:"How is a property project managed?", buy:"Acquire", measure:"Survey", design:"Design", renovation:"Renovate", sale:"Sell",
    market:"Location and market analysis", plan:"Plans, measurements and inspection", concept:"Concept and material selection",
    estimate:"Costing and execution oversight", priceAnalysis:"Pricing and profit analysis",
    sourceStatus:"Source verification and editorial review",
    marketPlatforms:"Technology and platforms", chips:"Semiconductors and AI",
    infrastructure:"Cybersecurity and infrastructure", otherAssets:"Other assets",
    etf:"ETF", verify:"Watchlist / verification needed", aiCompanies:"AI companies", spaceTech:"Space technology", featuredCompanies:"COMPANY OVERVIEW",
  },
  ru: {
    navigation:"Основная навигация", menuOpen:"Открыть меню", menuClose:"Закрыть меню", home:"Главная", homeTitle:"Понимайте капитал. Исследуйте будущее.", homeSubtitle:"Более ясный взгляд на инвестиции, технологии, бизнес и недвижимость.", introTitle:"Принимайте более обоснованные решения в меняющемся мире.", introText:"От финансов и инвестиций до технологий и бизнеса. Изучайте, сравнивайте, учитесь и превращайте идеи в осознанные решения.", mortgage:"Ипотека", property:"Недвижимость", investing:"Инвестиции", company:"Бизнес",
    investor:"Инвестор", calculators:"Калькуляторы", news:"Новости", architecture:"Архитектура и дизайн", sources:"Источники",
    explore:"РАЗДЕЛЫ", tools:"ИНСТРУМЕНТЫ", mortgageCalc:"Ипотечный калькулятор", rentalYield:"Доходность аренды",
    projectAnalysis:"Анализ NPV / IRR", renovationCalc:"Калькулятор ремонта", newsroom:"Центр новостей",
    footerIntro:"Независимая платформа о финансах, инвестициях, недвижимости, архитектуре и технологиях.",
    language:"Язык", disclaimerText:"Информация на сайте носит общеобразовательный характер и не является индивидуальной юридической, налоговой, финансовой или инвестиционной рекомендацией.", reviewed:"Дата проверки материалов",
    investTitle:"Понимайте капитал.", investTitle2:"Исследуйте будущее.", investIntro:"Инвестиционные идеи, технологические компании, рыночные тренды и мой открытый список наблюдения.",
    portfolio:"Смотреть портфель", latestNews:"Последние новости", focus:"ИНВЕСТИЦИОННЫЕ НАПРАВЛЕНИЯ",
    portfolioLabel:"ОТКРЫТЫЙ ПОРТФЕЛЬ / СПИСОК НАБЛЮДЕНИЯ", myPortfolio:"Мой инвестиционный список",
    portfolioNote:"Опубликованные тикеры. Количество акций, цены покупки и доли портфеля не отображаются.",
    investorGuide:"ГИД ИНВЕСТОРА", research:"Ключевые направления анализа",
    disclaimer:"Раздел носит образовательный характер. Рыночные цены и показатели компаний поступают из отдельного источника данных.",
    newsHero:"Что происходит в мире?", newsHero2:"Куда движется будущее?",
    newsIntro:"Редакционный центр о рынках, важных для инвесторов событиях и технологических прорывах.",
    categories:"ТЕМЫ НОВОСТЕЙ", whatFollow:"За чем следим", liveSources:"ИСТОЧНИКИ",
    followNews:"Где мы следим за новостями", editorial:"РЕДАКЦИЯ MILYONCHU",
    publishNews:"Публикация новостей и аналитика", adminOpen:"Открыть редакционную панель",
    designTitle:"Продумайте пространство.", designTitle2:"Создавайте ценность.",
    designIntro:"Объединяем архитектуру, интерьеры, ремонт и инвестиции в недвижимость в единый проектный процесс.",
    studio:"НАПРАВЛЕНИЯ СТУДИИ", designToBuild:"От дизайна до реализации",
    buyRenovateSell:"КУПИТЬ / ОБНОВИТЬ / ПРОДАТЬ", projectProfit:"Рассчитайте доходность проекта недвижимости.",
    totalCost:"Полная себестоимость", profit:"Ожидаемая прибыль", roi:"ROI", workflow:"ЭТАПЫ ПРОЕКТА",
    projectFlow:"Как управлять проектом недвижимости?", buy:"Покупка", measure:"Обмер", design:"Дизайн", renovation:"Ремонт", sale:"Продажа",
    market:"Анализ локации и рынка", plan:"План, замеры и технический осмотр", concept:"Концепция и выбор материалов",
    estimate:"Смета и контроль работ", priceAnalysis:"Цена и анализ прибыли",
    sourceStatus:"Проверка источников и редакционное подтверждение",
    marketPlatforms:"Технологии и платформы", chips:"Полупроводники и ИИ",
    infrastructure:"Кибербезопасность и инфраструктура", otherAssets:"Другие активы",
    etf:"ETF", verify:"Список наблюдения / требуется проверка", aiCompanies:"Компании в сфере ИИ", spaceTech:"Космические технологии", featuredCompanies:"ОБЗОР КОМПАНИЙ",
  },
};

type I18nValue = { language: Language; setLanguage: (language: Language) => void; t: (key: string) => string };
const I18nContext = createContext<I18nValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("az");
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("milyonchu-language");
      if (saved === "az" || saved === "en" || saved === "ru") {
        setLanguageState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // Storage can be unavailable in private or restricted browsing contexts.
    }
  }, []);
  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem("milyonchu-language", next);
    } catch {
      // The selected language still works for this session without persistent storage.
    }
  }, []);
  const value = useMemo(() => ({ language, setLanguage, t: (key: string) => messages[language][key] ?? messages.az[key] ?? key }), [language, setLanguage]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useLanguage() {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useLanguage must be used inside LanguageProvider");
  return value;
}
