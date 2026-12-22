import type { Topic } from "./types";
import image from "@/assets/ipoteka.jpg.asset.json";

export const ipoteka: Topic = {
  path: "/ipoteka",
  number: "01",
  title: "İpoteka",
  short: "Növlər, şərtlər, xərclər, annuitet və bank təkliflərinin müqayisəsi.",
  lead: "İpoteka mənzil almağın ən geniş yayılmış yolu, eyni zamanda ailə büdcəsinin ən uzunmüddətli öhdəliyidir. Burada şərtlərin necə oxunduğunu, aylıq ödənişin necə yarandığını və qərardan əvvəl nəyi yoxlamalı olduğunuzu izah edirik.",
  image: image.url,
  imageAlt: "Yeni mənzildə masa üzərində açarlar və sənəd qovluğu",
  sections: [
    {
      id: "nedir",
      title: "İpoteka nədir və necə işləyir",
      blocks: [
        {
          t: "p",
          text: "İpoteka krediti daşınmaz əmlakın girov qoyulması ilə verilən uzunmüddətli kreditdir. Bank və ya kredit təşkilatı əmlakın dəyərinin bir hissəsini maliyyələşdirir, qalan hissəni isə alıcı ilkin ödəniş şəklində öz vəsaiti ilə ödəyir. Borc tam bağlanana qədər əmlak üzərində yüklülük (ipoteka) qeydə alınır.",
        },
        {
          t: "p",
          text: "Praktik nəticə belədir: mənzil sizin mülkiyyətinizdə olur, lakin onu satmaq, bağışlamaq, yenidən girov qoymaq və çox vaxt kirayəyə vermək üçün kreditorun razılığı tələb olunur. Ödənişlər uzun müddət gecikdirilərsə, kreditor tələbini girov hesabına ödətdirmək hüququna malikdir.",
        },
        {
          t: "list",
          items: [
            "Borcalan – krediti götürən və aylıq ödənişi edən şəxs.",
            "Kreditor – bank və ya digər kredit təşkilatı.",
            "Girov predmeti – alınan (bəzən isə artıq mövcud olan) daşınmaz əmlak.",
            "Qiymətləndirici – əmlakın bazar dəyərini müəyyən edən müstəqil mütəxəssis.",
            "Sığortaçı – əmlakı və bəzi hallarda borcalanın həyatını sığortalayan şirkət.",
          ],
        },
      ],
    },
    {
      id: "novler",
      title: "Azərbaycanda ipoteka növləri",
      blocks: [
        {
          t: "p",
          text: "Azərbaycanda ipoteka əsasən üç istiqamətdə təklif olunur: dövlət vəsaiti hesabına verilən adi ipoteka, dövlət vəsaiti hesabına verilən güzəştli ipoteka və bankların öz vəsaiti hesabına təklif etdiyi daxili (kommersiya) ipoteka. Dövlət xətti ilə verilən kreditlər İpoteka və Kredit Zəmanət Fondunun müəyyən etdiyi qaydalar əsasında müvəkkil banklar vasitəsilə rəsmiləşdirilir.",
        },
        {
          t: "table",
          caption: "İpoteka növlərinin keyfiyyət müqayisəsi (rəqəmsiz)",
          head: ["Meyar", "Adi ipoteka (dövlət xətti)", "Güzəştli ipoteka (dövlət xətti)", "Bankın daxili ipotekası"],
          rows: [
            ["Vəsait mənbəyi", "Dövlət ipoteka fondu, müvəkkil banklar vasitəsilə", "Dövlət ipoteka fondu, müvəkkil banklar vasitəsilə", "Bankın öz vəsaiti"],
            ["Kimlər üçün", "Ümumi tələblərə cavab verən vətəndaşlar", "Qanunvericiliklə müəyyən edilən kateqoriyalar", "Bankın öz meyarlarına uyğun müştərilər"],
            ["Faiz", "Qaydalarla müəyyən edilən yuxarı hədd daxilində", "Adi ipotekadan aşağı olması nəzərdə tutulur", "Bazar şərtləri; adətən daha yüksək"],
            ["Məbləğ və müddət", "Qaydalarla məhdudlaşdırılır", "Qaydalarla məhdudlaşdırılır", "Bank özü müəyyən edir"],
            ["Əlçatanlıq", "Fondun vəsait limitindən asılı ola bilər", "Limit və kateqoriya tələbi daha sərtdir", "Daha çevik, lakin daha baha ola bilər"],
          ],
        },
        {
          t: "note",
          kind: "verify",
          title: "Şərtlər yalnız tarixlə birlikdə mənalıdır",
          text: "Adi və güzəştli ipotekanın faiz dərəcəsi, maksimum məbləği, müddəti, minimum ilkin ödənişi və güzəşt hüququ olan kateqoriyaların siyahısı dəfələrlə dəyişib və yenə dəyişə bilər. Bu səbəbdən burada konkret rəqəm vermirik. Qərardan əvvəl İpoteka və Kredit Zəmanət Fondunun rəsmi saytında və müraciət etdiyiniz bankda qüvvədə olan şərtləri, yoxladığınız tarixi qeyd etməklə, təsdiqləyin.",
        },
        {
          t: "p",
          text: "Bundan əlavə, tikinti şirkətlərinin təklif etdiyi “daxili kredit” və ya hissə-hissə ödəniş ipoteka deyil: bu, satıcı ilə alıcı arasında ayrıca müqavilədir, hüquqi mahiyyəti və riskləri fərqlidir. Dövlət proqramları çərçivəsində güzəştli mənzil və icarə yolu ilə satınalma mexanizmləri də mövcud ola bilər; onların şərtlərini müvafiq qurumun rəsmi məlumatından yoxlamaq lazımdır.",
        },
      ],
    },
    {
      id: "sertler",
      title: "Əsas şərtlər: ilkin ödəniş, faiz, müddət, aylıq ödəniş",
      blocks: [
        {
          t: "terms",
          items: [
            {
              term: "İlkin ödəniş",
              en: "down payment",
              def: "Əmlakın qiymətinin öz vəsaitinizlə ödədiyiniz hissəsi. İlkin ödəniş nə qədər böyükdürsə, kredit məbləği, aylıq ödəniş və ümumi faiz xərci o qədər azalır; bankın riski də aşağı düşür.",
            },
            {
              term: "İllik faiz dərəcəsi",
              en: "interest rate",
              def: "Qalıq borca tətbiq olunan illik faiz. Sabit faiz müddət boyu dəyişmir; dəyişən faiz isə müqavilədə göstərilən göstəriciyə bağlı olaraq yenilənə bilər.",
            },
            {
              term: "Faktiki illik faiz dərəcəsi",
              en: "APR",
              def: "Faizlə yanaşı komissiya, sığorta və kreditlə bağlı digər məcburi xərcləri də nəzərə alan göstərici. Təklifləri müqayisə edərkən nominal faizə deyil, məhz bu göstəriciyə baxmaq daha düzgündür.",
            },
            {
              term: "Müddət",
              en: "term",
              def: "Kreditin qaytarılma müddəti. Uzun müddət aylıq ödənişi azaldır, lakin ümumi ödənilən faizi əhəmiyyətli dərəcədə artırır.",
            },
            {
              term: "Aylıq ödəniş",
              en: "monthly payment",
              def: "Əsas borc və faizdən ibarət müntəzəm ödəniş. Büdcə planlaşdırarkən bunun üzərinə sığorta, kommunal və binanın saxlanma xərclərini də əlavə edin.",
            },
            {
              term: "Borc yükü",
              en: "debt-to-income",
              def: "Bütün kredit ödənişlərinizin aylıq rəsmi gəlirinizə nisbəti. Banklar bu nisbətə hədd qoyur; hədd tənzimləyici qaydalardan və bankın daxili siyasətindən asılıdır.",
              formula: "Borc yükü = aylıq kredit ödənişlərinin cəmi ÷ aylıq xalis gəlir",
            },
          ],
        },
        {
          t: "p",
          text: "Bu dörd parametr bir-birinə bağlıdır. Eyni mənzil üçün ilkin ödənişi artırmaq, müddəti uzatmaq və ya daha aşağı faiz tapmaq aylıq ödənişi azaldır, lakin hər birinin öz qiyməti var: birincisi likvid ehtiyatınızı azaldır, ikincisi ümumi faizi artırır, üçüncüsü isə adətən daha sərt tələblərlə gəlir.",
        },
      ],
    },
    {
      id: "xercler",
      title: "Sığorta, komissiya və əlavə xərclər",
      blocks: [
        {
          t: "p",
          text: "Mənzilin elan qiyməti və ilkin ödəniş ümumi xərcin yalnız bir hissəsidir. Sövdələşmə günü və ondan sonra aşağıdakı xərclər yarana bilər; onların məbləği bankdan, sığortaçıdan, əmlakın dəyərindən və qüvvədə olan tariflərdən asılıdır.",
        },
        {
          t: "table",
          head: ["Xərc", "Nə vaxt ödənilir", "Nəyə diqqət etməli"],
          rows: [
            ["Əmlakın qiymətləndirilməsi", "Müraciət mərhələsində, birdəfəlik", "Bankın qəbul etdiyi qiymətləndiricilər siyahısı"],
            ["Kreditin verilməsi üzrə komissiya", "Rəsmiləşdirmə zamanı, birdəfəlik", "Faizlə, yoxsa sabit məbləğlə hesablanır"],
            ["Notariat xərcləri və dövlət rüsumu", "Müqavilələr təsdiqlənərkən", "Alqı-satqı və ipoteka müqaviləsi ayrı hesablana bilər"],
            ["Reyestrdə qeydiyyat və çıxarış", "Mülkiyyət hüququ qeydə alınarkən", "Müddət və sürətli icra üçün əlavə haqq"],
            ["Əmlak sığortası", "Hər il", "Sığorta məbləği qalıq borca, yoxsa əmlakın dəyərinə bağlıdır"],
            ["Həyat sığortası", "Hər il (tələb olunarsa)", "Yaşa və qalıq borca görə dəyişir"],
            ["Hesabın aparılması, köçürmələr", "Aylıq və ya əməliyyat üzrə", "Kiçik görünsə də, müddət boyu toplanır"],
            ["Vaxtından əvvəl ödəniş şərtləri", "Borcu erkən bağlayarkən", "Cərimə və ya məhdudiyyət olub-olmaması"],
            ["Gecikmə cərimələri", "Ödəniş gecikdikdə", "Hesablama qaydası və kredit tarixçəsinə təsiri"],
          ],
        },
        {
          t: "note",
          kind: "info",
          title: "Praktik qayda",
          text: "Bankdan bütün xərclərin yazılı siyahısını və ödəniş cədvəlini istəyin. Kalkulyatorda birdəfəlik xərcləri “ilkin xərclər”ə, təkrarlanan sığorta və xidmət haqlarını isə “əlavə aylıq xərclər”ə daxil edin.",
        },
      ],
    },
    {
      id: "annuitet",
      title: "Annuitet ödəniş necə hesablanır",
      blocks: [
        {
          t: "p",
          text: "Annuitet ödənişdə aylıq məbləğ müddət boyu eyni qalır. İlk illərdə ödənişin böyük hissəsi faizə, kiçik hissəsi əsas borca gedir; zaman keçdikcə bu nisbət tərsinə dəyişir. Buna görə ilk illərdə qalıq borc gözlədiyinizdən yavaş azalır.",
        },
        {
          t: "terms",
          items: [
            {
              term: "Annuitet düsturu",
              en: "annuity formula",
              def: "K – kredit məbləği, r – aylıq faiz (illik faiz ÷ 12 ÷ 100), n – ayların sayı.",
              formula: "Aylıq ödəniş = K × r ÷ (1 − (1 + r)^−n)",
            },
          ],
        },
        {
          t: "table",
          caption: "Annuitet və azalan (differensial) ödənişin müqayisəsi",
          head: ["Meyar", "Annuitet", "Azalan ödəniş"],
          rows: [
            ["Aylıq məbləğ", "Sabit", "Əvvəl yüksək, sonra azalır"],
            ["İlk illərdə yük", "Daha yüngül", "Daha ağır"],
            ["Ümumi faiz xərci", "Daha yüksək", "Daha aşağı"],
            ["Büdcə planlaması", "Sadə", "Dəyişən məbləğə görə daha çətin"],
          ],
        },
        {
          t: "p",
          text: "Vaxtından əvvəl ödəniş annuitetdə xüsusilə ilk illərdə təsirlidir, çünki əsas borcu azaldaraq sonrakı ayların faizini kəsir. Müqavilədə erkən ödənişin müddəti azaltdığını, yoxsa aylıq məbləği azaltdığını və bunun üçün haqq tutulub-tutulmadığını yoxlayın.",
        },
      ],
    },
    {
      id: "kalkulyator",
      title: "İpoteka kalkulyatoru",
      blocks: [{ t: "widget", name: "mortgage" }],
    },
    {
      id: "muqayise",
      title: "Bank təkliflərinin müqayisəsi",
      blocks: [
        {
          t: "p",
          text: "İki təklifi yalnız faizə görə müqayisə etmək yanıldıcıdır. Aşağı faizli təklif yüksək komissiya və bahalı sığorta ilə birlikdə daha baha başa gələ bilər. Müqayisəni eyni kredit məbləği və eyni tarix üçün aparın.",
        },
        {
          t: "check",
          title: "Hər bankdan yazılı soruşulacaq suallar",
          items: [
            "Nominal illik faiz və faktiki illik faiz dərəcəsi neçədir?",
            "Faiz sabitdir, yoxsa dəyişən? Dəyişəndirsə, hansı göstəriciyə bağlıdır və nə vaxt yenilənir?",
            "Birdəfəlik komissiyalar və rəsmiləşdirmə xərclərinin tam siyahısı nədir?",
            "Hansı sığortalar məcburidir, sığortaçını özüm seçə bilərəmmi, illik haqq nə qədərdir?",
            "Vaxtından əvvəl tam və ya qismən ödəniş üçün şərt və ya haqq varmı?",
            "Gecikmə zamanı cərimə necə hesablanır?",
            "Mənzili kirayəyə vermək və ya yenidən planlaşdırmaq üçün razılıq qaydası necədir?",
            "Təklif hansı tarixə qədər qüvvədədir?",
          ],
        },
        { t: "widget", name: "offers" },
      ],
    },
    {
      id: "kiraye-raziligi",
      title: "İpotekalı mənzilin kirayəyə verilməsi: bankın yazılı razılığı",
      blocks: [
        {
          t: "p",
          text: "İpoteka ilə alınan mənzil borc bağlanana qədər girovdadır. İpoteka müqavilələrində adətən girov predmetinin üçüncü şəxslərin istifadəsinə verilməsi, o cümlədən kirayəyə verilməsi kreditorun razılığına bağlanır. Buna görə “mənzil mənimdir, istədiyim kimi kirayə verərəm” yanaşması müqaviləni pozmaq riski yaradır.",
        },
        {
          t: "list",
          items: [
            "Əvvəlcə öz ipoteka və kredit müqavilənizdə kirayə, istifadəyə vermə və girovsaxlayanın razılığı ilə bağlı bəndləri oxuyun.",
            "Banka yazılı müraciət edin və razılığı da yazılı şəkildə alın; şifahi “problem yoxdur” cavabı sübut deyil.",
            "Razılığın müddətini və şərtlərini (kirayə müqaviləsinin forması, kirayəçilərin sayı, sığorta) dəqiqləşdirin.",
            "Sığorta müqaviləsinin kirayə halını əhatə edib-etmədiyini soruşun.",
            "Kirayə müqaviləsini yazılı bağlayın və kirayə gəliri üzrə vergi öhdəliyinizi Dövlət Vergi Xidmətinin qüvvədə olan qaydalarına əsasən yerinə yetirin.",
          ],
        },
        {
          t: "note",
          kind: "warn",
          title: "Güzəştli və dövlət xətli ipotekada əlavə məhdudiyyət ola bilər",
          text: "Dövlət vəsaiti hesabına verilən kreditlərdə mənzildən istifadə ilə bağlı əlavə şərtlər tətbiq oluna bilər. Kirayə planınız varsa, bunu kredit götürməzdən əvvəl bankdan və Fondun qaydalarından yoxlayın. Razılıqsız kirayə müqavilə pozuntusu sayıla və kreditorun sanksiya tətbiq etməsinə əsas verə bilər.",
        },
      ],
    },
    {
      id: "riskler",
      title: "Risklər",
      blocks: [
        {
          t: "table",
          head: ["Risk", "Necə yaranır", "Necə azaltmaq olar"],
          rows: [
            ["Gəlirin azalması", "İş itkisi, xəstəlik, biznesdə geriləmə", "Bir neçə aylıq ödənişə bərabər ehtiyat fondu saxlamaq"],
            ["Faizin dəyişməsi", "Dəyişən faizli müqavilələrdə", "Sabit faizi üstün tutmaq və ya artım ssenarisini əvvəlcədən hesablamaq"],
            ["Valyuta riski", "Gəlir və kredit fərqli valyutada olduqda", "Krediti gəlir əldə etdiyiniz valyutada götürmək"],
            ["Əmlakın dəyərinin düşməsi", "Bazar geriləməsi, binanın problemləri", "Həddindən artıq qiymətə almamaq, likvid lokasiya seçmək"],
            ["Tikinti və sənəd riski", "Yarımçıq tikili, mübahisəli sənədlər", "Yalnız çıxarışı olan və yüklülüyü yoxlanmış əmlak"],
            ["Həddindən artıq borc yükü", "Bir neçə kreditin üst-üstə düşməsi", "Bütün öhdəlikləri birlikdə hesablamaq, limitə qədər borclanmamaq"],
          ],
        },
        {
          t: "p",
          text: "Ən çox rast gəlinən səhv bankın təsdiqlədiyi maksimum məbləği “rahat ödəyə biləcəyim məbləğ” kimi qəbul etməkdir. Bankın hesablaması sizin gələcək planlarınızı, uşaq xərclərini və ya gəlirinizin sabitliyini tam əks etdirmir.",
        },
      ],
    },
    {
      id: "uygunluq",
      title: "Uyğunluq meyarları",
      blocks: [
        {
          t: "p",
          text: "Dəqiq tələblər proqramdan və bankdan asılıdır, lakin qiymətləndirmə adətən aşağıdakı istiqamətlər üzrə aparılır.",
        },
        {
          t: "list",
          items: [
            "Rəsmi və sənədlə təsdiqlənən gəlir, onun sabitliyi və iş stajı.",
            "Kredit tarixçəsi: əvvəlki gecikmələr və mövcud öhdəliklər.",
            "Borc yükü: bütün kredit ödənişlərinin gəlirə nisbəti.",
            "Yaş: kreditin bitmə tarixində borcalanın yaşı üzrə məhdudiyyət ola bilər.",
            "İlkin ödənişin mövcudluğu və mənbəyi.",
            "Birgə borcalan və ya zaminin iştirakı (tələb olunarsa).",
            "Əmlakın özü: reyestrdən çıxarış, yüklülüyün olmaması, binanın vəziyyəti və qiymətləndirmə nəticəsi.",
          ],
        },
        {
          t: "check",
          title: "Müraciətdən əvvəl özünüzü yoxlayın",
          items: [
            "Aylıq ödəniş və bütün əlavə xərclər gəlirimin rahat ödəyə biləcəyim hissəsindədir.",
            "İlkin ödənişdən sonra ən azı bir neçə aylıq ehtiyatım qalır.",
            "Kredit tarixçəmi yoxlamışam və açıq gecikməm yoxdur.",
            "Birdəfəlik xərclərin siyahısını bankdan yazılı almışam.",
            "Faizin artması və gəlirimin azalması ssenarisini hesablamışam.",
            "Seçdiyim əmlakın sənədlərini müstəqil yoxlatmışam.",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      q: "Güzəştli ipotekanın hazırkı faizi və limiti nə qədərdir?",
      a: "Bu rəqəmlər vaxtaşırı dəyişdiyinə görə burada göstərmirik. Qüvvədə olan faizi, maksimum məbləği, müddəti və güzəşt hüququ olan kateqoriyaları İpoteka və Kredit Zəmanət Fondunun rəsmi saytından və müvəkkil bankdan yoxlayın.",
    },
    {
      q: "İlkin ödənişi artırmaq, yoxsa müddəti uzatmaq daha sərfəlidir?",
      a: "İlkin ödənişi artırmaq ümumi faiz xərcini azaldır, lakin ehtiyatınızı kiçildir. Müddəti uzatmaq aylıq yükü yüngülləşdirir, lakin ümumi faizi artırır. Kalkulyatorda hər iki variantı öz rəqəmlərinizlə yoxlayın və ehtiyat fondunu sıfıra endirməyin.",
    },
    {
      q: "Annuitet ödənişdə niyə ilk illərdə borc yavaş azalır?",
      a: "Çünki faiz qalıq borca hesablanır və başlanğıcda qalıq borc ən böyük həddədir. Sabit ödənişin böyük hissəsi faizə gedir, əsas borca düşən pay isə tədricən artır.",
    },
    {
      q: "İpotekalı mənzili bankdan soruşmadan kirayəyə versəm nə olar?",
      a: "Müqavilənizdə razılıq tələbi varsa, bu, müqavilənin pozulması sayıla bilər və kreditora müqavilədə nəzərdə tutulan tədbirləri görmək hüququ verə bilər. Təhlükəsiz yol yazılı razılıq almaqdır.",
    },
    {
      q: "Kalkulyatorun nəticəsi bankın hesablaması ilə niyə fərqlənə bilər?",
      a: "Kalkulyator annuitet düsturuna əsaslanan nümunə hesablamasıdır. Bank faizin hesablanma günlərini, ilk ödənişin tarixini, komissiya və sığortanı fərqli nəzərə ala bilər. Yekun rəqəm yalnız bankın təqdim etdiyi ödəniş cədvəlidir.",
    },
  ],
};
