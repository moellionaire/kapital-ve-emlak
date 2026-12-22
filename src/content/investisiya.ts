import type { Topic } from "./types";
import image from "@/assets/investisiya.jpg.asset.json";

export const investisiya: Topic = {
  path: "/investisiya",
  number: "03",
  title: "İnvestisiya",
  short: "Risk və gəlir, aktiv sinifləri, ROI-dən IRR-ə göstəricilər və ssenari analizi.",
  lead: "İnvestisiya “hara pul qoyum” sualından əvvəl “nəyi qorumaq və nə qədər riskə dözmək istəyirəm” sualıdır. Bu bölmə anlayışları və təhlil alətlərini izah edir; fərdi tövsiyə vermir və heç bir gəlir vəd etmir.",
  image: image.url,
  imageAlt: "Masa üzərində qrafik çəkilmiş dəftər, kalkulyator və ev maketi",
  sections: [
    {
      id: "meqsed",
      title: "Kapitalın qorunması və artırılması",
      blocks: [
        {
          t: "p",
          text: "İnvestisiyanın iki fərqli məqsədi var. Kapitalın qorunması – pulun alıcılıq qabiliyyətini itirməməsi, yəni ən azı inflyasiya qədər gəlir gətirməsidir. Kapitalın artırılması – inflyasiyadan yuxarı real gəlir əldə etməkdir və bunun üçün daha çox risk və daha uzun müddət qəbul olunmalıdır.",
        },
        {
          t: "terms",
          items: [
            {
              term: "Real gəlir",
              en: "real return",
              def: "İnflyasiya çıxıldıqdan sonrakı gəlir. Nominal gəlir müsbət olsa da, real gəlir mənfi ola bilər.",
              formula: "Real gəlir ≈ nominal gəlir − inflyasiya",
            },
            {
              term: "Mürəkkəb faiz",
              en: "compounding",
              def: "Əldə olunan gəlirin yenidən investisiya edilməsi nəticəsində gəlirin özünün də gəlir gətirməsi. Təsiri müddət uzandıqca güclənir.",
            },
            {
              term: "İnvestisiya üfüqü",
              en: "time horizon",
              def: "Pula nə vaxt ehtiyacınız olacağı. Qısa üfüqdə dəyəri kəskin dəyişən aktivlər uyğun olmaya bilər.",
            },
          ],
        },
        {
          t: "p",
          text: "Praktik ardıcıllıq adətən belədir: əvvəl bir neçə aylıq xərcə bərabər ehtiyat fondu, sonra bahalı borcların azaldılması, yalnız bundan sonra uzunmüddətli investisiya. Ehtiyatsız investor ilk çətinlikdə aktivi əlverişsiz qiymətə satmağa məcbur qalır.",
        },
      ],
    },
    {
      id: "risk-gelir",
      title: "Risk və gəlir balansı",
      blocks: [
        {
          t: "p",
          text: "Daha yüksək gözlənilən gəlir daha yüksək qeyri-müəyyənliklə gəlir. “Yüksək gəlir, risksiz” təklifi ya riskin gizlədildiyini, ya da gəlirin real olmadığını göstərir. Risk yalnız pul itirmək deyil; lazım olan vaxt pula çata bilməmək də riskdir.",
        },
        {
          t: "table",
          head: ["Risk növü", "Mahiyyəti", "Nümunə"],
          rows: [
            ["Bazar riski", "Aktivin qiymətinin ümumi bazarla birlikdə düşməsi", "Səhm bazarının geriləməsi, əmlak qiymətlərinin enməsi"],
            ["Kredit riski", "Borcalanın öhdəliyini yerinə yetirməməsi", "İstiqraz emitentinin ödəniş edə bilməməsi"],
            ["Likvidlik riski", "Aktivi lazım olan vaxt ədalətli qiymətə sata bilməmək", "Mənzilin aylarla alıcı tapmaması"],
            ["İnflyasiya riski", "Gəlirin qiymət artımından geri qalması", "Aşağı faizli uzunmüddətli əmanət"],
            ["Valyuta riski", "Məzənnə dəyişməsi nəticəsində dəyərin dəyişməsi", "Xarici valyutada aktiv və ya borc"],
            ["Təmərküzləşmə riski", "Kapitalın bir aktivdə və ya bir sahədə cəmlənməsi", "Bütün vəsaitin bir mənzildə olması"],
            ["Borc (leverec) riski", "Borc vəsaiti həm qazancı, həm itkini böyüdür", "İpoteka ilə alınan əmlakın dəyərinin düşməsi"],
          ],
        },
      ],
    },
    {
      id: "prinsipler",
      title: "Diversifikasiya, likvidlik və inflyasiya",
      blocks: [
        {
          t: "terms",
          items: [
            {
              term: "Diversifikasiya",
              en: "diversification",
              def: "Kapitalın bir-birindən fərqli davranan aktivlər, sektorlar, valyutalar və müddətlər arasında bölünməsi. Məqsəd gəliri maksimuma çatdırmaq deyil, tək bir hadisənin bütün kapitala zərbə vurmasının qarşısını almaqdır.",
            },
            {
              term: "Likvidlik",
              en: "liquidity",
              def: "Aktivin nə qədər tez və nə qədər az itki ilə pula çevrilə bilməsi. Daşınmaz əmlak aşağı likvidli aktivdir: satış həftələr və ya aylar çəkir, xərclidir və hissə-hissə satıla bilmir.",
            },
            {
              term: "İnflyasiya",
              en: "inflation",
              def: "Qiymətlərin ümumi səviyyəsinin artması. Nağd pul və aşağı faizli alətlər inflyasiyaya ən həssas olanlardır; rəsmi göstəriciləri Dövlət Statistika Komitəsi və Mərkəzi Bank dərc edir.",
            },
          ],
        },
        {
          t: "p",
          text: "Bu üç anlayış birlikdə işləyir: yalnız daşınmaz əmlakdan ibarət portfel inflyasiyaya qarşı müəyyən qoruma verə bilər, lakin həm diversifikasiya, həm likvidlik baxımından zəifdir. Əksinə, yalnız nağd pul likviddir, lakin real dəyərini itirir.",
        },
      ],
    },
    {
      id: "aktivler",
      title: "Aktiv sinifləri: ümumi icmal",
      blocks: [
        {
          t: "table",
          caption: "Maarifləndirici müqayisə – tövsiyə deyil",
          head: ["Aktiv sinfi", "Gəlir mənbəyi", "Likvidlik", "Əsas risk və xüsusiyyət"],
          rows: [
            ["Daşınmaz əmlak", "Kirayə və dəyər artımı", "Aşağı", "Böyük ilkin məbləğ, saxlama xərci, lokasiyaya bağlılıq; borcla alına bilir"],
            ["Səhmlər", "Dəyər artımı və dividend", "Adətən yüksək", "Qiymət kəskin dəyişə bilər; uzun üfüq tələb edir"],
            ["İstiqrazlar", "Kupon (faiz) və nominalın qaytarılması", "Orta – yüksək", "Emitentin kredit riski, faiz dərəcələrinin dəyişməsinə həssaslıq"],
            ["Əmanət və pul bazarı", "Faiz", "Yüksək", "İnflyasiyadan geri qala bilər; bankın etibarlılığı və sığorta şərtləri"],
            ["Qızıl və əmtəələr", "Yalnız qiymət dəyişməsi", "Orta – yüksək", "Cari gəlir yaratmır, qiymət dalğalıdır"],
            ["Fondlar (o cümlədən ETF)", "Fondun daxilindəki aktivlərdən", "Fondun növündən asılı", "Hazır diversifikasiya; idarəetmə haqqı və fondun strukturu"],
            ["Öz biznesində pay", "Mənfəət və biznesin dəyəri", "Çox aşağı", "Yüksək təmərküzləşmə, şəxsi əməkdən asılılıq"],
          ],
        },
        {
          t: "note",
          kind: "verify",
          title: "Vasitəçini yoxlayın",
          text: "Qiymətli kağızlarla əməliyyatlar yalnız müvafiq lisenziyası olan vasitəçilər üzərindən aparılmalıdır. Lisenziyalı investisiya şirkətlərinin siyahısını Azərbaycan Respublikası Mərkəzi Bankının rəsmi reyestrindən yoxlayın. Zəmanətli yüksək gəlir vəd edən təkliflər əsas xəbərdarlıq əlamətidir.",
        },
      ],
    },
    {
      id: "uslublar",
      title: "İnvestisiya üslubları: kapital artımı və dividend",
      blocks: [
        {
          t: "p",
          text: "Səhm investisiyasında iki geniş yayılmış üslub var. Kapital artımı (growth) yanaşması gəlirini yenidən biznesə yatıran və sürətlə böyüməsi gözlənilən şirkətlərə yönəlir. Dividend (income) yanaşması isə mənfəətinin bir hissəsini müntəzəm paylayan, adətən daha yetkin şirkətlərə yönəlir. Aşağıdakı cədvəl hansının “daha yaxşı” olduğunu yox, nə ilə fərqləndiyini göstərir.",
        },
        {
          t: "table",
          head: ["Meyar", "Kapital artımı (growth)", "Dividend (income)"],
          rows: [
            ["Gəlirin forması", "Əsasən səhmin qiymətinin artması", "Müntəzəm pul ödənişləri və daha mülayim qiymət artımı"],
            ["Mənfəətin istifadəsi", "Şirkət daxilində yenidən investisiya", "Səhmdarlara paylanır"],
            ["Qiymət dalğalanması", "Adətən daha yüksək", "Adətən daha aşağı, lakin zəmanətsiz"],
            ["Uyğun üfüq", "Uzun müddət; cari gəlirə ehtiyac olmadıqda", "Cari pul axınına ehtiyac olduqda"],
            ["Əsas risk", "Gözləntilər doğrulmadıqda kəskin düşüş", "Dividendin azaldılması və ya dayandırılması"],
            ["Vergi və xərclər", "Vergi adətən satış anında yaranır", "Hər ödənişdə vergi yarana bilər"],
          ],
        },
        {
          t: "p",
          text: "Uzun üfüqü olan və cari gəlirə ehtiyac duymayan investorlar üçün kapital artımı yanaşması maraqlı görünə bilər, çünki mürəkkəb faizin təsiri şirkətin daxilində işləyir. Lakin bu üslub daha böyük eniş-yoxuşlara dözümlülük tələb edir və keçmiş nəticələr gələcəyə zəmanət vermir. Seçim şəxsi məqsəd, üfüq və risk dözümündən asılıdır; bu müqayisə fərdi tövsiyə deyil.",
        },
      ],
    },
    {
      id: "gostericiler",
      title: "Əsas göstəricilər: ROI, ROE, Cap Rate, NOI, DCF, NPV, IRR",
      blocks: [
        {
          t: "terms",
          items: [
            {
              term: "ROI",
              en: "Return on Investment",
              def: "Qoyulan vəsaitə nisbətdə ümumi qazanc. Sadədir, lakin zamanı nəzərə almır: 5 ildə 30% ilə 1 ildə 30% eyni görünür.",
              formula: "ROI = (əldə olunan məbləğ − qoyulan məbləğ) ÷ qoyulan məbləğ",
            },
            {
              term: "ROE",
              en: "Return on Equity",
              def: "Öz kapitala nisbətdə mənfəət. Borc istifadə olunduqda ROE ROI-dən yüksək görünə bilər, lakin risk də artır.",
              formula: "ROE = xalis mənfəət ÷ öz kapital",
            },
            {
              term: "NOI",
              en: "Net Operating Income",
              def: "Əmlakın əməliyyat xərclərindən sonrakı, borc ödənişindən əvvəlki illik gəliri.",
              formula: "NOI = yığılan kirayə − əməliyyat xərcləri",
            },
            {
              term: "Cap Rate",
              en: "Capitalization Rate",
              def: "Əmlakın borcsuz gəlirliliyi. Eyni bazarda obyektləri müqayisə etmək üçün istifadə olunur.",
              formula: "Cap Rate = NOI ÷ əmlakın bazar dəyəri",
            },
            {
              term: "Pul axını",
              en: "cash flow",
              def: "Müəyyən dövrdə faktiki daxil olan və çıxan pulun fərqi. Mənfəət kağız üzərində ola bilər; pul axını isə hesabınızdakı real hərəkətdir.",
            },
            {
              term: "DCF",
              en: "Discounted Cash Flow",
              def: "Gələcək pul axınlarının bugünkü dəyərə gətirilməsi üsulu. Əsas fikir: bu gün əldə olan 1 manat gələcəkdəki 1 manatdan dəyərlidir.",
              formula: "Bugünkü dəyər = gələcək məbləğ ÷ (1 + diskont dərəcəsi)^il",
            },
            {
              term: "NPV",
              en: "Net Present Value",
              def: "Bütün gələcək pul axınlarının bugünkü dəyərinin cəmi, ilkin investisiya çıxılmaqla. Müsbət NPV layihənin seçilmiş diskont dərəcəsindən yuxarı gəlir gətirdiyini göstərir.",
              formula: "NPV = Σ pul axını ÷ (1 + r)^t − ilkin investisiya",
            },
            {
              term: "IRR",
              en: "Internal Rate of Return",
              def: "NPV-ni sıfıra bərabər edən diskont dərəcəsi – layihənin illik daxili gəlirliliyi. Müxtəlif müddətli layihələri müqayisə etməyə imkan verir, lakin fərziyyələrə çox həssasdır.",
            },
          ],
        },
        {
          t: "note",
          kind: "info",
          title: "Göstərici qərar deyil",
          text: "Bütün bu rəqəmlər daxil etdiyiniz fərziyyələrin keyfiyyəti qədər etibarlıdır. Optimist kirayə və satış qiyməti ilə hesablanmış yüksək IRR heç nə sübut etmir.",
        },
      ],
    },
    {
      id: "layihe-tehlili",
      title: "İnvestisiya layihəsinin təhlili",
      blocks: [
        {
          t: "list",
          items: [
            "Məqsədi müəyyən edin: cari gəlir, dəyər artımı, yoxsa hər ikisi.",
            "Bütün ilkin xərcləri toplayın: alış, rəsmiləşdirmə, təmir, mebel, boş qalacaq ilk aylar.",
            "İllik pul axınını xalis əsasda proqnozlaşdırın: gəlir − bütün xərclər.",
            "Çıxış ssenarisini düşünün: nə vaxt və təxminən hansı qiymətə satmaq olar, satış xərcləri nə qədərdir.",
            "Diskont dərəcəsini seçin: bu pulu oxşar riskli alternativə qoysaydınız gözlədiyiniz gəlir.",
            "NPV və IRR hesablayın, sonra fərziyyələri pisləşdirərək nəticənin necə dəyişdiyinə baxın.",
          ],
        },
        { t: "widget", name: "project" },
      ],
    },
    {
      id: "ssenari",
      title: "Ssenari və həssaslıq analizi",
      blocks: [
        {
          t: "p",
          text: "Tək bir proqnoz yanıldıcıdır. Ssenari analizində eyni layihə ən azı üç fərziyyə dəsti ilə hesablanır: pessimist, baza və optimist. Həssaslıq analizində isə yalnız bir parametr dəyişdirilir və nəticənin ona nə qədər bağlı olduğu ölçülür.",
        },
        {
          t: "table",
          head: ["Parametr", "Pessimist", "Baza", "Optimist"],
          rows: [
            ["Kirayə və ya gəlir", "Gözləniləndən aşağı", "Real müqavilələrə əsaslanan", "Bazarın yuxarı həddi"],
            ["Boş qalma", "Uzun", "Orta", "Qısa"],
            ["Xərclər", "Gözlənilməz təmir daxil", "Planlaşdırılan", "Minimal"],
            ["Çıxış qiyməti", "Alış qiymətinə yaxın və ya aşağı", "Mülayim artım", "Yüksək artım"],
            ["Maliyyələşmə", "Faiz artır", "Dəyişmir", "Yenidən maliyyələşmə ilə azalır"],
          ],
        },
        {
          t: "p",
          text: "Sağlam qayda: layihə pessimist ssenaridə sizi maliyyə çətinliyinə salmamalıdır. Əgər nəticə yalnız optimist ssenaridə məqbuldursa, bu, investisiyadan çox mərcdir. Yuxarıdakı kalkulyator üç ssenarini avtomatik göstərir.",
        },
        {
          t: "note",
          kind: "warn",
          title: "Zəmanətli gəlir yoxdur",
          text: "Heç bir hesablama, keçmiş nəticə və ya orientir gələcək gəliri təmin etmir. Bu sayt fərdi investisiya tövsiyəsi vermir; öz vəziyyətiniz üçün lisenziyalı mütəxəssislə məsləhətləşin.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Daşınmaz əmlak inflyasiyadan qoruyurmu?",
      a: "Uzun müddətdə əmlak qiymətləri və kirayələr çox vaxt qiymət artımı ilə birlikdə hərəkət edir, lakin bu, hər obyekt və hər dövr üçün keçərli deyil. Lokasiya, alış qiyməti və xərclər nəticəni dəyişə bilər.",
    },
    {
      q: "ROI ilə IRR arasında əsas fərq nədir?",
      a: "ROI ümumi qazancı göstərir və zamanı nəzərə almır. IRR isə pulun nə vaxt daxil olduğunu hesaba qatır və illik gəlirlilik verir, buna görə fərqli müddətli layihələri müqayisə etmək üçün daha uyğundur.",
    },
    {
      q: "Diskont dərəcəsini necə seçməliyəm?",
      a: "Ümumi yanaşma: eyni riskli alternativdən gözlədiyiniz illik gəlir. Daha riskli layihə üçün daha yüksək dərəcə götürülür. Dəqiq “düzgün” rəqəm yoxdur, ona görə bir neçə dərəcə ilə yoxlamaq faydalıdır.",
    },
    {
      q: "Kapital artımı yanaşması dividenddən daha yaxşıdır?",
      a: "Bu, məqsəddən asılıdır. Kapital artımı uzun üfüq və dalğalanmaya dözüm tələb edir; dividend yanaşması cari pul axını verir. Sayt bu üslubları müqayisə edir, heç birini tövsiyə etmir.",
    },
    {
      q: "Borcla investisiya gəlirliliyi artırırmı?",
      a: "Borc öz kapitala düşən gəliri artıra bilər, lakin itkini də eyni dərəcədə böyüdür və sabit ödəniş öhdəliyi yaradır. Cash-on-cash göstəricisinə baxarkən pessimist ssenarini də hesablayın.",
    },
  ],
};
