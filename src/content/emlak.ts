import type { Topic } from "./types";
import image from "@/assets/emlak.jpg.asset.json";
import { ipoteka } from "./ipoteka";

export const emlak: Topic = {
  path: "/dasinmaz-emlak",
  number: "02",
  title: "Daşınmaz əmlak",
  short: "Qiymətləndirmə, alqı-satqı, kirayə gəliri və xalis pul axını.",
  lead: "Daşınmaz əmlakda nəticəni elan qiyməti yox, sənədlər, lokasiya və xərclərdən sonra əlinizdə qalan pul müəyyən edir. Bu bölmə əmlakı alıcı, satıcı və kirayə verən baxışı ilə soyuqqanlı qiymətləndirməyə kömək edir.",
  image: image.url,
  imageAlt: "Eyvanlı müasir yaşayış binasının fasadı",
  sections: [
    {
      id: "novler",
      title: "Əmlak növləri: mənzil, torpaq, kommersiya",
      blocks: [
        {
          t: "table",
          head: ["Növ", "Gəlir mənbəyi", "Güclü tərəfi", "Əsas risklər"],
          rows: [
            ["Mənzil", "Kirayə və dəyər artımı", "Geniş alıcı və kirayəçi bazası, nisbətən asan satış", "Boş qalma, təmir, binanın vəziyyəti"],
            ["Fərdi ev", "Kirayə və dəyər artımı", "Torpaq payı, genişlənmə imkanı", "Saxlama xərci yüksək, satış müddəti uzun"],
            ["Torpaq", "Əsasən dəyər artımı", "Aşınma yoxdur, saxlama xərci az", "Cari gəlir yoxdur, təyinat və kommunikasiya məhdudiyyətləri"],
            ["Kommersiya (obyekt, ofis)", "Kirayə", "Daha uzun müqavilələr mümkündür", "Kirayəçi tapmaq çətin, iqtisadi dövrə həssaslıq"],
          ],
        },
        {
          t: "p",
          text: "Torpaqda ən vacib sual onun təyinatıdır: yaşayış, kənd təsərrüfatı və ya digər təyinatlı torpaqda nə tikmək olar, hansı icazələr lazımdır. Kommersiya əmlakında isə obyektin özündən çox kirayəçinin keyfiyyəti və müqavilə müddəti dəyər yaradır.",
        },
      ],
    },
    {
      id: "alqi-satqi",
      title: "Alqı-satqı və kirayə",
      blocks: [
        {
          t: "p",
          text: "Alqı-satqıda əsas məqsəd mülkiyyət hüququnun təmiz və mübahisəsiz keçməsidir. Proses adətən bu ardıcıllıqla gedir.",
        },
        {
          t: "list",
          items: [
            "Əmlakın seçilməsi və oxşar obyektlərlə qiymət müqayisəsi.",
            "Sənədlərin yoxlanması: reyestrdən çıxarış, mülkiyyətçilər, yüklülük və məhdudiyyətlər.",
            "Qiymət və şərtlərin razılaşdırılması; beh verilirsə, onun yazılı rəsmiləşdirilməsi.",
            "Alqı-satqı müqaviləsinin notariat qaydasında təsdiqi və ödənişin təhlükəsiz üsulla aparılması.",
            "Mülkiyyət hüququnun dövlət reyestrində qeydiyyatı və yeni çıxarışın alınması.",
            "Təhvil-təslim: sayğac göstəriciləri, kommunal borcların yoxlanması, açarların verilməsi.",
          ],
        },
        {
          t: "p",
          text: "Kirayədə isə risk mülkiyyətin deyil, münasibətin idarə olunmasındadır. Yazılı müqavilə, depozit, əmlakın vəziyyətini təsvir edən təhvil-təslim aktı və ödəniş tarixləri sonrakı mübahisələrin qarşısını alır. Kirayə gəliri vergi öhdəliyi yaradır; qüvvədə olan dərəcə və qaydanı Dövlət Vergi Xidmətindən yoxlayın.",
        },
      ],
    },
    {
      id: "qiymetlendirme",
      title: "Bazar qiymətləndirilməsi və kvadratmetr qiyməti",
      blocks: [
        {
          t: "terms",
          items: [
            {
              term: "Müqayisəli yanaşma",
              en: "sales comparison",
              def: "Eyni ərazidə, oxşar sahə, mərtəbə və vəziyyətdə olan obyektlərin real sövdələşmə qiymətləri ilə müqayisə. Mənzillər üçün ən çox istifadə olunan üsuldur.",
            },
            {
              term: "Gəlir yanaşması",
              en: "income approach",
              def: "Əmlakın dəyəri onun gətirdiyi xalis gəlirə görə müəyyən edilir. Kirayə məqsədli və kommersiya obyektləri üçün əsas üsuldur.",
              formula: "Dəyər ≈ illik xalis əməliyyat gəliri (NOI) ÷ kapitallaşma dərəcəsi (Cap Rate)",
            },
            {
              term: "Xərc yanaşması",
              en: "cost approach",
              def: "Torpağın dəyəri üstəgəl eyni tikilini yenidən tikməyin xərci, köhnəlmə çıxılmaqla. Fərdi evlər və xüsusi obyektlər üçün faydalıdır.",
            },
            {
              term: "Kvadratmetr qiyməti",
              en: "price per m²",
              def: "Müqayisə üçün ən sadə göstərici. Sənəddəki ümumi sahəni əsas götürün; eyvan, zirzəmi və ya sənədsiz əlavə sahələr hesablamanı təhrif edə bilər.",
              formula: "1 m² qiyməti = əmlakın qiyməti ÷ sənəd üzrə ümumi sahə",
            },
          ],
        },
        {
          t: "note",
          kind: "info",
          title: "Elan qiyməti sövdələşmə qiyməti deyil",
          text: "Elan saytlarındakı rəqəmlər satıcının istəyidir. Real mənzərə üçün eyni binada və ya küçədə son vaxtlar bağlanmış sövdələşmələri soruşun, elanın nə qədər müddətdir aktiv olduğuna baxın və endirim payını nəzərə alın. Nümunə hesablaması: 90 m² mənzil 180 000 ₼-a təklif olunursa, 1 m² qiyməti 2 000 ₼ edir – bu, yalnız hesablama nümunəsidir, bazar göstəricisi deyil.",
        },
      ],
    },
    {
      id: "amiller",
      title: "Qiymətə təsir edən amillər",
      blocks: [
        {
          t: "table",
          head: ["Amil", "Təsiri", "Yoxlama sualı"],
          rows: [
            ["Lokasiya", "Ən güclü və dəyişdirilə bilməyən amil; həm qiyməti, həm kirayə tələbini müəyyən edir", "Metro, yol, iş mərkəzlərinə məsafə nə qədərdir?"],
            ["Bina yaşı və konstruksiya", "Köhnə binalarda kommunikasiya və lift xərcləri, yeni binalarda idarəetmə haqqı fərqlənir", "Bina nə vaxt tikilib, əsaslı təmir olunubmu?"],
            ["Təmir vəziyyəti", "Keyfiyyətli təmir satışı sürətləndirir, lakin xərcin hamısı qiymətə qayıtmır", "Təmirin yaşı, gizli işlər (elektrik, santexnika) necədir?"],
            ["Mərtəbə və plan", "İlk və son mərtəbələr adətən endirimlə satılır; plan və işıqlanma likvidliyə təsir edir", "Lift, dam örtüyü, rütubət problemi varmı?"],
            ["Sənədlər", "Çıxarışı olmayan və ya mübahisəli əmlak ipotekaya yaramır və ucuz qiymətləndirilir", "Çıxarış var? Sahə sənədlə faktiki eynidirmi?"],
            ["İnfrastruktur", "Məktəb, bağça, park, dayanacaq gündəlik rahatlığı və tələbi artırır", "Ərazidə planlaşdırılan tikinti və ya yol layihəsi varmı?"],
          ],
        },
        {
          t: "p",
          text: "Sənəd amili digərlərindən fərqlidir: o, qiyməti azaltmaqla kifayətlənmir, bəzən sövdələşməni tamamilə mümkünsüz edir. Çıxarışsız əmlak ipoteka ilə alına bilmir, deməli gələcəkdə onu sizdən almaq istəyən alıcıların dairəsi də daralır.",
        },
      ],
    },
    {
      id: "yoxlama",
      title: "Alıcı və satıcı üçün yoxlama siyahısı",
      blocks: [
        {
          t: "check",
          title: "Alıcı üçün",
          items: [
            "Dövlət reyestrindən yeni tarixli çıxarışı görmüşəm; mülkiyyətçi satıcının özüdür.",
            "Yüklülük, girov, həbs və ya məhkəmə mübahisəsinin olmadığını yoxlamışam.",
            "Bütün mülkiyyətçilərin, lazım gəldikdə həyat yoldaşının razılığı var.",
            "Sənəddəki sahə və plan faktiki vəziyyətlə uyğundur; icazəsiz yenidənqurma yoxdur.",
            "Mənzildə qeydiyyatda olan şəxslər və onların çıxma şərtləri məlumdur.",
            "Kommunal və binanın idarəetmə haqqı üzrə borc yoxdur.",
            "Binanın vəziyyətinə, liftə, dama, zirzəmiyə və qonşuluğa baxmışam.",
            "Qiyməti ən azı bir neçə oxşar obyektlə müqayisə etmişəm.",
            "Ödəniş üsulu təhlükəsizdir və müqavilədə real məbləğ göstərilir.",
          ],
        },
        {
          t: "check",
          title: "Satıcı üçün",
          items: [
            "Çıxarış və şəxsiyyət sənədləri hazırdır, sahə və ünvan düzgündür.",
            "Mövcud ipoteka və ya yüklülük varsa, bağlanma qaydasını bankla dəqiqləşdirmişəm.",
            "Kommunal borcları bağlamışam və arayışları almışam.",
            "Qiyməti real sövdələşmələrə əsasən müəyyən etmişəm, yalnız elanlara görə yox.",
            "Kiçik qüsurları aradan qaldırmışam, mənzil təmiz və işıqlı təqdim olunur.",
            "Satışdan yarana biləcək vergi öhdəliyini əvvəlcədən yoxlamışam.",
            "Beh, ödəniş və təhvil tarixlərini yazılı razılaşdırıram.",
          ],
        },
      ],
    },
    {
      id: "kiraye-geliri",
      title: "Kirayə gəliri və xalis pul axını",
      blocks: [
        {
          t: "p",
          text: "Kirayə müqaviləsində yazılan məbləğ ümumi kirayədir (gross rent). Sizin real gəliriniz isə bütün xərclərdən sonra qalan xalis kirayədir (net rent). İki rəqəm arasındakı fərq çox vaxt gözləniləndən böyük olur.",
        },
        {
          t: "table",
          head: ["Xərc", "Mahiyyəti", "Hesablamada necə nəzərə alınır"],
          rows: [
            ["Boş qalma", "Kirayəçilər arasında mənzilin boş qaldığı aylar", "İllik kirayənin faizi kimi (məsələn, ildə bir ay ≈ 8%)"],
            ["Təmir və ehtiyat", "Cari təmir, texnika, mebelin yenilənməsi", "Kirayənin faizi kimi hər ay ayrılan ehtiyat"],
            ["Vergi", "Kirayə gəlirindən ödənilən vergi", "Qüvvədə olan dərəcə ilə; rəsmi mənbədən yoxlanmalıdır"],
            ["Sığorta", "Əmlak sığortası", "İllik haqqın aylıq payı"],
            ["İdarəetmə", "İdarəçi şirkətin haqqı və ya öz vaxtınızın dəyəri", "Yığılan kirayənin faizi kimi"],
            ["Bina və kommunal", "Mülkiyyətçinin üzərində qalan ödənişlər", "Sabit aylıq məbləğ"],
          ],
        },
        {
          t: "terms",
          items: [
            {
              term: "Xalis aylıq gəlir",
              en: "net rent / NOI",
              def: "İpoteka ödənişindən əvvəlki, əməliyyat xərclərindən sonrakı gəlir.",
              formula: "Xalis kirayə = yığılan kirayə − vergi − təmir ehtiyatı − idarəetmə − sığorta və digər",
            },
            {
              term: "Xalis gəlirlilik",
              en: "net yield",
              def: "Əmlakın qiymətinə nisbətdə illik xalis gəlir. Müxtəlif obyektləri müqayisə etməyə imkan verir.",
              formula: "Net yield = illik xalis kirayə ÷ alış qiyməti",
            },
            {
              term: "Pul axını",
              en: "cash flow",
              def: "Xalis kirayədən ipoteka ödənişi çıxıldıqdan sonra hər ay cibinizdə qalan və ya cibinizdən çıxan məbləğ.",
              formula: "Aylıq fərq = xalis kirayə − ipoteka ödənişi",
            },
            {
              term: "Qoyulan kapitala gəlir",
              en: "cash-on-cash return",
              def: "Öz vəsaitinizə nisbətdə illik pul axını. Kreditin gəlirliliyə təsirini göstərir.",
              formula: "Cash-on-cash = illik pul axını ÷ qoyulan öz kapital",
            },
          ],
        },
      ],
    },
    {
      id: "kiraye-ipoteka",
      title: "“Kirayə ipotekanı ödəyir” – tənqidi baxış",
      blocks: [
        {
          t: "p",
          text: "“Mənzili ipoteka ilə alıram, kirayə krediti özü ödəyəcək” fikri cəlbedicidir, lakin çox vaxt ümumi kirayə ilə aylıq ödənişin sadə müqayisəsinə əsaslanır. Bu müqayisə səhvdir: bank ödənişi hər ay tam məbləğdə və vaxtında tələb olunur, kirayə isə boş aylar, təmir, vergi və idarəetmə xərclərindən sonra azalır.",
        },
        {
          t: "terms",
          items: [
            {
              term: "Örtmə nisbəti",
              en: "net rent / mortgage payment",
              def: "Xalis kirayənin ipoteka ödənişinə nisbəti. 1.0x o deməkdir ki, bütün xərclərdən sonra kirayə ödənişi ancaq-ancaq örtür və heç bir ehtiyat qalmır.",
              formula: "Örtmə nisbəti = xalis aylıq kirayə ÷ aylıq ipoteka ödənişi",
            },
          ],
        },
        {
          t: "note",
          kind: "warn",
          title: "1.2x – ehtiyatlı orientirdir, zəmanət deyil",
          text: "Xalis kirayənin ipoteka ödənişindən təxminən 20% çox olması (1.2x) gözlənilməz xərclər və kirayənin azalması üçün müəyyən ehtiyat payı yaradır. Bu, təcrübədə istifadə olunan ehtiyatlı bir orientirdir: nə qanuni tələbdir, nə də gəlirin təminatı. 1.2x-dən yuxarı nisbət də uzun boş qalma, böyük təmir və ya faizin artması halında kifayət etməyə bilər.",
        },
        {
          t: "list",
          items: [
            "Hesablamanı ümumi kirayə ilə deyil, bütün xərclərdən sonrakı xalis kirayə ilə aparın.",
            "Kirayəni elanlardakı ən yüksək rəqəmlə deyil, real bağlanan müqavilələrlə qiymətləndirin.",
            "Nisbət 1.0x-dən aşağıdırsa, fərqi hər ay öz gəlirinizdən ödəyəcəksiniz – bunu şüurlu qərar kimi qəbul edin.",
            "Bir neçə aylıq ipoteka ödənişinə bərabər ehtiyat saxlayın.",
            "Bankın kirayəyə yazılı razılığı olmadan bu modeli qurmayın.",
          ],
        },
      ],
    },
    {
      id: "kalkulyator",
      title: "Kirayə gəlirliliyi kalkulyatoru",
      blocks: [{ t: "widget", name: "rental" }],
    },
    {
      id: "idareetme",
      title: "Əmlak idarəçiliyi",
      blocks: [
        {
          t: "p",
          text: "Əmlak idarəçiliyi kirayə gəlirini sabit saxlamaq və əmlakın dəyərini qorumaq üçün görülən gündəlik işdir. O, kirayəçi tapmaqdan daha genişdir.",
        },
        {
          t: "list",
          items: [
            "Bazara çıxarma: düzgün kirayə qiyməti, keyfiyyətli foto və elan.",
            "Kirayəçinin seçimi: ödəmə qabiliyyəti, əvvəlki kirayə təcrübəsi, yaşayacaq şəxslərin sayı.",
            "Müqavilə və depozit, inventar siyahısı ilə təhvil-təslim aktı.",
            "Ödənişlərin izlənməsi və gecikmələrə vaxtında reaksiya.",
            "Cari təmir, usta və podratçıların koordinasiyası, xərclərin sənədləşdirilməsi.",
            "Mülkiyyətçiyə müntəzəm hesabat: gəlir, xərc, boş günlər.",
            "Müqavilə bitdikdə əmlakın yoxlanması və depozitin hesablaşması.",
          ],
        },
        {
          t: "table",
          caption: "Özünüz idarə etmək və idarəçiyə həvalə etmək",
          head: ["Meyar", "Özünüz", "İdarəçi şirkət"],
          rows: [
            ["Xərc", "Birbaşa haqq yoxdur, lakin vaxtınız gedir", "Kirayədən faiz və ya sabit haqq"],
            ["Vaxt", "Zənglər, baxışlar, təmir sizin üzərinizdədir", "Minimal iştirak"],
            ["Nəzarət", "Tam", "Müqavilə və hesabatlar vasitəsilə"],
            ["Uyğundur", "Bir-iki obyekt, yaxın məsafə", "Bir neçə obyekt, xaricdə yaşayan mülkiyyətçi"],
          ],
        },
      ],
    },
  ],
  sections: [...[], ...ipoteka.sections.map((section) => ({ ...section, id: `ipoteka-${section.id}`, title: `İpoteka / ${section.title}` }))],
  faq: [
    ...ipoteka.faq,
    {
      q: "Ümumi gəlirlilik (gross yield) ilə xalis gəlirlilik (net yield) arasında fərq nə qədər ola bilər?",
      a: "Bu, boş qalma, vergi, təmir və idarəetmə xərclərindən asılıdır. Kalkulyatorda öz rəqəmlərinizi daxil etsəniz, hər iki göstəricini yan-yana görəcəksiniz. Qərar üçün əsas xalis göstəricidir.",
    },
    {
      q: "1.2x nisbətinə çatmayan mənzil pis investisiyadır?",
      a: "Mütləq yox. 1.2x ehtiyatlı orientirdir. Nisbət aşağıdırsa, aylıq fərqi öz gəlirinizdən ödəyəcəksiniz və bu halda qərar dəyər artımı gözləntisinə söykənir – bu isə daha yüksək riskdir. Yuxarı nisbət də zəmanət deyil.",
    },
    {
      q: "Kvadratmetr qiymətini nəyə görə hesablamalıyam?",
      a: "Sənəddə göstərilən ümumi sahəyə görə. Faktiki sahə sənəddən fərqlənirsə, həm fərqin səbəbini, həm də bunun gələcək satışa təsirini araşdırın.",
    },
    {
      q: "Kirayə gəlirindən hansı vergi ödənilir?",
      a: "Vergi dərəcəsi və bəyannamə qaydası qanunvericiliklə müəyyən edilir və dəyişə bilər. Kalkulyatorda vergi faizini özünüz daxil edirsiniz; qüvvədə olan dərəcəni Dövlət Vergi Xidmətindən yoxlayın.",
    },
    {
      q: "Çıxarışı olmayan əmlakı almaq olarmı?",
      a: "Belə əmlakda mülkiyyət hüququnun qeydiyyatı, ipoteka ilə alış və sonrakı satış ciddi çətinlik yarada bilər. Qərardan əvvəl hüquqşünasla məsləhətləşmək və sənədləşdirmə imkanını rəsmi qurumdan yoxlamaq lazımdır.",
    },
  ],
};
