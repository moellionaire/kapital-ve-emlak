import type { Topic } from "./types";
import image from "@/assets/sirket.jpg.asset.json";

export const sirket: Topic = {
  path: "/sirket",
  number: "04",
  title: "Şirkət və biznes modeli",
  short: "Xidmət xətləri, bir MMC və qrup modeli, təsisçi rolları və hüquqi sərhədlər.",
  lead: "Daşınmaz əmlak ətrafında brokerlik, idarəçilik, memarlıq və təmir xidmətlərini bir araya gətirən şirkətin necə qurula biləcəyini, tərəfdaşlar arasında nəyin yazılı razılaşdırılmalı olduğunu və hansı fəaliyyətlərin ayrıca hüquqi yoxlama tələb etdiyini izah edirik.",
  image: image.url,
  imageAlt: "Memarlıq studiyasında planlar, material nümunələri və bina maketi",
  sections: [
    {
      id: "istiqametler",
      title: "Fəaliyyət istiqamətləri",
      blocks: [
        {
          t: "table",
          head: ["İstiqamət", "Müştəri üçün dəyər", "Gəlir modeli", "Əsas risk"],
          rows: [
            ["Daşınmaz əmlak brokerliyi", "Alıcı və satıcını, kirayəçi və mülkiyyətçini tapmaq, sövdələşməni müşayiət etmək", "Sövdələşmədən komissiya", "Gəlir qeyri-sabitdir, sövdələşmə baş tutmaya bilər"],
            ["Əmlak idarəçiliyi", "Kirayəçi, ödəniş, təmir və hesabatın mülkiyyətçi adından aparılması", "Kirayədən faiz və ya aylıq sabit haqq", "Müştəri pulu ilə iş, xidmət keyfiyyətinə görə məsuliyyət"],
            ["Memarlıq və interyer", "Layihə, planlaşdırma, vizualizasiya, material seçimi", "Layihə haqqı (sahəyə və ya mərhələyə görə)", "Müəllif hüquqları, dəyişikliklərin həcmi, ödəniş gecikməsi"],
            ["Təmir layihələrinin koordinasiyası", "Podratçıların seçimi, cədvəl, büdcə və keyfiyyətə nəzarət", "Koordinasiya haqqı və ya razılaşdırılmış marja", "Büdcə aşımı, gecikmə, keyfiyyət və təhlükəsizlik məsuliyyəti"],
            ["Alıb-təmir edib satmaq (gələcək istiqamət)", "Əmlakın dəyərinin təmirlə artırılması", "Satış qiyməti ilə ümumi xərc arasındakı fərq", "Öz kapitalı riskə atır; bazar, müddət və vergi riski"],
          ],
        },
        {
          t: "p",
          text: "Bu istiqamətlər bir-birini qidalandırır: broker müştərisi təmirə ehtiyac duyur, təmir etdirən müştəri sonradan idarəçilik istəyir, idarə olunan mənzilin sahibi satış üçün yenə brokerə qayıdır. Eyni zamanda maraqlar toqquşması yarana bilər – məsələn, şirkət həm alıcını təmsil edir, həm də təmirdən qazanır. Bunu müştəriyə açıq bildirmək etibarı qoruyur.",
        },
        {
          t: "p",
          text: "Alıb-təmir edib satmaq digər dördündən mahiyyətcə fərqlidir: o, xidmət deyil, şirkətin öz kapitalı ilə risk götürməsidir. Buna görə xidmət gəlirlərindən ayrı uçota alınmalı və hər layihə üzrə rentabellik ayrıca hesablanmalıdır.",
        },
      ],
    },
    {
      id: "bir-mmc",
      title: "Başlanğıc modeli: bir MMC daxilində xidmət xətləri",
      blocks: [
        {
          t: "p",
          text: "Başlanğıcda bütün istiqamətləri bir məhdud məsuliyyətli cəmiyyət (MMC) daxilində ayrı xidmət xətləri kimi aparmaq ən sadə quruluşdur. Bir hüquqi şəxs, bir mühasibat, bir bank hesabı və bir brend var; xidmət xətləri isə daxili uçotda ayrılır.",
        },
        {
          t: "list",
          items: [
            "Hər xidmət xətti üzrə gəlir və birbaşa xərclər ayrıca izlənilir – hansının pul qazandığı, hansının subsidiya olunduğu görünür.",
            "Hər xətt üçün standart müqavilə şablonu və qiymət prinsipi olur.",
            "Müştəriyə məxsus pullar (depozit, kirayə, material avansı) şirkətin öz vəsaitindən ayrı uçota alınır.",
            "Hər xəttin bir məsul şəxsi var, lakin müştəri şirkətlə tək pəncərədən işləyir.",
            "Nizamnamədə və qeydiyyatda fəaliyyət növləri real görülən işlərə uyğun göstərilir.",
          ],
        },
        {
          t: "note",
          kind: "info",
          title: "Zəif tərəfi",
          text: "Bir MMC-də bütün xətlər eyni “çətir” altındadır: təmir layihəsindəki ciddi iddia və ya borc bütün şirkətin aktivlərinə, o cümlədən brokerlik və idarəçilik gəlirlərinə təsir edə bilər. Vergi rejiminin seçimi də bütün fəaliyyətə birlikdə tətbiq olunur; uyğun rejimi mühasib və Dövlət Vergi Xidmətinin qüvvədə olan qaydaları ilə yoxlayın.",
        },
      ],
    },
    {
      id: "qrup-modeli",
      title: "Ayrıca şirkətlər və qrup modeli",
      blocks: [
        {
          t: "p",
          text: "Sonradan fəaliyyətləri ayrı hüquqi şəxslərə bölmək və ya onları bir ana şirkətin altında qrup kimi qurmaq mümkündür. Bu, məqsəd deyil, alətdir; yalnız konkret problemi həll etdikdə mənalıdır.",
        },
        {
          t: "table",
          head: ["Meyar", "Bir MMC, xidmət xətləri", "Ayrı şirkətlər / qrup"],
          rows: [
            ["Riskin ayrılması", "Bütün risklər bir yerdədir", "Bir şirkətin problemi digərinə daha az keçir"],
            ["İnzibati yük", "Bir mühasibat, bir hesabat", "Hər şirkət üçün ayrı uçot, hesabat və xərc"],
            ["Tərəfdaşlıq çevikliyi", "Paylar bütün fəaliyyətə aiddir", "Hər istiqamətə fərqli tərəfdaş və pay bölgüsü mümkündür"],
            ["Vergi və lisenziya", "Bir rejim, ümumi tələblər", "Hər fəaliyyətə uyğun rejim; şirkətlərarası əməliyyatlar diqqət tələb edir"],
            ["Müştəri təcrübəsi", "Tək müqavilə tərəfi", "Bir neçə müqavilə; brend vahid qalmalıdır"],
            ["Satış və ya investor cəlbi", "Yalnız bütöv şirkət", "Ayrı istiqaməti satmaq və ya ona investor cəlb etmək asandır"],
          ],
        },
        {
          t: "list",
          items: [
            "Bir istiqamətin riski digərlərindən xeyli yüksək olduqda (məsələn, tikinti-təmir işləri və ya öz hesabına alış-satış).",
            "Bir istiqamətə yalnız ona maraqlı olan yeni tərəfdaş daxil olduqda.",
            "Fəaliyyət ayrıca icazə, lisenziya və ya peşə sertifikatı tələb etdikdə.",
            "Əmlakın mülkiyyətini əməliyyat fəaliyyətindən ayırmaq istədikdə.",
          ],
        },
        {
          t: "p",
          text: "Yuxarıdakı hallar bölünməni düşünməyə əsas verən əlamətlərdir. Əks halda əlavə şirkətlər yalnız xərc və qarışıqlıq yaradır.",
        },
      ],
    },
    {
      id: "rollar",
      title: "Təsisçi və tərəfdaş rolları",
      blocks: [
        {
          t: "p",
          text: "Rolların aydın bölünməsi “hamı hər şeyə cavabdehdir” vəziyyətinin qarşısını alır. Aşağıdakı bölgü üç funksional sahəni göstərir; kiçik komandada bir şəxs bir neçə sahəni daşıya bilər, lakin hər sahənin bir yekun məsulu olmalıdır.",
        },
        {
          t: "table",
          head: ["Sahə", "Məsuliyyətlər", "Nəticə göstəriciləri"],
          rows: [
            ["Maliyyə və biznes", "Maliyyə, büdcə, qiymətləndirmə, layihə rentabelliyi, müştəri münasibətləri, müqavilələr", "Pul axını, layihə marjası, debitor borcların müddəti"],
            ["Memarlıq və dizayn", "Memarlıq, interyer, vizualizasiya, layihə sənədləri, müəllif nəzarəti, layihə koordinasiyası", "Layihənin vaxtında təhvili, dəyişikliklərin sayı, müştəri məmnunluğu"],
            ["İcra və tikinti", "Podratçılar, texniki nəzarət, satınalma, cədvəl, əməyin təhlükəsizliyi", "Büdcəyə və müddətə uyğunluq, qüsurların sayı, təhlükəsizlik hadisələri"],
          ],
        },
        {
          t: "p",
          text: "Təsisçi (pay sahibi) olmaq və şirkətdə işləmək fərqli rollardır. Pay mənfəətdə iştirak hüququ verir; gündəlik iş isə əməkhaqqı ilə ödənilməlidir. Bu ikisi qarışdırıldıqda, daha çox işləyən tərəfdaş özünü haqsızlığa uğramış hiss edir.",
        },
      ],
    },
    {
      id: "maliyye",
      title: "Maliyyə, büdcə və layihə rentabelliyi",
      blocks: [
        {
          t: "terms",
          items: [
            {
              term: "Smeta və büdcə",
              en: "estimate & budget",
              def: "Hər layihə üçün işlərin və materialların siyahısı, miqdarı və qiyməti. Müştəri ilə razılaşdırılmış smeta sonrakı mübahisələrin əsas sənədidir.",
            },
            {
              term: "Gözlənilməz xərclər ehtiyatı",
              en: "contingency",
              def: "Xüsusilə köhnə binalarda gizli problemlər üçün büdcəyə əlavə edilən pay. Müştəri ilə əvvəlcədən razılaşdırılmalıdır.",
            },
            {
              term: "Layihə marjası",
              en: "project margin",
              def: "Layihənin bütün birbaşa xərcləri çıxıldıqdan sonra qalan hissənin gəlirə nisbəti.",
              formula: "Marja = (layihə gəliri − birbaşa xərclər) ÷ layihə gəliri",
            },
            {
              term: "Qiymətləndirmə",
              en: "pricing",
              def: "Xidmətin qiyməti xərc üstəgəl marja, bazar qiyməti və müştəri üçün yaradılan dəyər arasında tarazlıqdır. Sabit qiymət riski şirkətə, “xərc üstəgəl haqq” modeli isə müştəriyə keçirir.",
            },
          ],
        },
        {
          t: "list",
          items: [
            "Ödənişləri mərhələlərə bağlayın: avans, aralıq aktlar, yekun təhvil.",
            "Əlavə işləri yalnız yazılı dəyişiklik sifarişi ilə başlayın.",
            "Müştəridən alınan material avansını şirkətin gəliri kimi xərcləməyin.",
            "Hər layihə bitdikdən sonra plan və fakt rentabelliyini müqayisə edin.",
            "Müştəri münasibətlərini tək kanalda aparın: razılaşmalar yazılı, hesabatlar müntəzəm olsun.",
          ],
        },
      ],
    },
    {
      id: "icra",
      title: "Podratçılar, texniki nəzarət, satınalma və əməyin təhlükəsizliyi",
      blocks: [
        {
          t: "list",
          items: [
            "Podratçılar: seçim meyarları (əvvəlki işlər, sənədlər, komanda), yazılı müqavilə, iş həcmi, müddət, zəmanət öhdəliyi və cərimələr.",
            "Texniki nəzarət: gizli işlərin (elektrik, santexnika, hidroizolyasiya) bağlanmadan əvvəl yoxlanması və aktlaşdırılması, foto-sənədləşdirmə.",
            "Satınalma: materialın spesifikasiyası, ən azı iki-üç təklifin müqayisəsi, çatdırılma cədvəli, qəbul və qaytarma qaydası.",
            "Əməyin təhlükəsizliyi: təlimatlandırma, fərdi mühafizə vasitələri, hündürlükdə və elektriklə işlərə nəzarət, obyektə giriş qaydası.",
            "Məsuliyyətin bölgüsü: obyektdə təhlükəsizliyə kimin cavabdeh olduğu müqavilədə açıq yazılmalıdır.",
          ],
        },
        {
          t: "note",
          kind: "verify",
          title: "Məsuliyyəti yoxlayın",
          text: "İşçilərin rəsmiləşdirilməsi, əməyin mühafizəsi və istehsalat qəzaları ilə bağlı tələblər əmək qanunvericiliyi ilə müəyyən edilir. Koordinator şirkətin və podratçının məsuliyyət sərhədlərini hüquqşünasla dəqiqləşdirin.",
        },
      ],
    },
    {
      id: "razilasma",
      title: "Təsisçilər arasında yazılı razılaşma",
      blocks: [
        {
          t: "p",
          text: "Dostluq və etimad üzərində qurulan tərəfdaşlıqlar ən çox yazılmayan məsələlərə görə dağılır. Nizamnamədən əlavə, tərəfdaşlar arasında ayrıca yazılı razılaşma aşağıdakı mövzuları əhatə etməlidir.",
        },
        {
          t: "check",
          title: "Yazılı razılaşdırılmalı məsələlər",
          items: [
            "Pay bölgüsü: kim nə qədər pay alır və bu pay nəyə görə verilir (kapital, əmək, müştəri bazası, ixtisas).",
            "Kapital qoyuluşu: kim nə qədər vəsait qoyur, əlavə maliyyə lazım olduqda necə hərəkət edilir.",
            "Əməkhaqqı: şirkətdə işləyən tərəfdaşların maaşı paydan ayrı müəyyən olunur.",
            "Mənfəətin bölgüsü: nə vaxt, hansı hissə paylanır, hansı hissə şirkətdə saxlanılır.",
            "Qərarvermə: gündəlik qərarlar kimin səlahiyyətindədir, hansı qərarlar yekdillik tələb edir.",
            "Müəllif hüquqları: layihə, çertyoj və vizualizasiyaların hüquqları şirkətə, yoxsa müəllifə məxsusdur; tərəfdaş ayrıldıqda necə istifadə olunur.",
            "Rəqabət və məxfilik: tərəfdaşın paralel layihələri və müştəri bazasından istifadə qaydası.",
            "Mübahisələrin həlli: danışıqlar, mediasiya, məhkəmə ardıcıllığı və dalana dirəndikdə həll mexanizmi.",
            "Çıxış şərtləri: tərəfdaş ayrılmaq istədikdə payın qiymətləndirilməsi, digərlərinin üstün alış hüququ, ödəniş müddəti.",
            "Fövqəladə hallar: tərəfdaşın uzun müddət işləyə bilməməsi və ya vəfatı halında payın taleyi.",
          ],
        },
        {
          t: "note",
          kind: "info",
          title: "Hüquqşünasla rəsmiləşdirin",
          text: "Bu siyahı müzakirə üçün əsasdır. Razılaşmanın hüquqi qüvvəsi onun forması və qüvvədə olan qanunvericiliyə uyğunluğundan asılıdır, buna görə mətn hüquqşünas tərəfindən hazırlanmalıdır.",
        },
      ],
    },
    {
      id: "investisiya-sirketi",
      title: "“İnvestisiya şirkəti” ifadəsi: diqqətli olun",
      blocks: [
        {
          t: "p",
          text: "Gündəlik danışıqda “investisiya şirkəti” əmlak alıb-satan hər hansı biznesə deyilir. Lakin Azərbaycanda bu ifadə tənzimlənən maliyyə fəaliyyəti mənasını da daşıyır: qiymətli kağızlar bazarında investisiya xidmətləri göstərən və bunun üçün lisenziya alan şirkətlər məhz belə adlanır və onlara Mərkəzi Bank nəzarət edir.",
        },
        {
          t: "table",
          head: ["", "Öz əmlakına investisiya edən adi biznes", "Lisenziyalı investisiya şirkəti"],
          rows: [
            ["Kimin pulu ilə işləyir", "Təsisçilərin və şirkətin öz vəsaiti, bank krediti", "Müştərilərin vəsaiti və aktivləri"],
            ["Nə edir", "Əmlak alır, təmir edir, kirayə verir və ya satır", "Qiymətli kağızlarla vasitəçilik, portfelin idarə olunması, investisiya məsləhəti"],
            ["Tənzimləmə", "Ümumi mülki, vergi və tikinti qanunvericiliyi", "Qiymətli kağızlar bazarı qanunvericiliyi, lisenziya və nəzarət"],
            ["Adlandırma", "“Daşınmaz əmlak şirkəti”, “əmlak və layihə şirkəti” kimi neytral adlar daha təhlükəsizdir", "“İnvestisiya şirkəti” ifadəsi məhz bu fəaliyyətə aiddir"],
          ],
        },
        {
          t: "note",
          kind: "warn",
          title: "Bu fəaliyyətlərdən əvvəl hüquqi və Mərkəzi Bank (CBA) yoxlaması lazımdır",
          text: "Kənar şəxslərdən pul toplamaq, başqalarının vəsaitini və ya portfelini idarə etmək, qiymətli kağızlar üzrə məsləhət vermək, pay və ya gəlir vədi ilə vəsait cəlb etmək tənzimlənən fəaliyyət sayıla bilər. Belə addımlardan əvvəl hüquqşünasla məsləhətləşin və Azərbaycan Respublikası Mərkəzi Bankının tələblərini yoxlayın. Şirkətin adında və reklamında “investisiya şirkəti”, “zəmanətli gəlir” kimi ifadələrdən yalnız hüquqi əsas olduqda istifadə edin.",
        },
        {
          t: "p",
          text: "Tanışın və ya müştərinin pulu ilə birlikdə əmlak almaq da sadə görünsə də, hüquqi cəhətdən diqqət tələb edir: bu, borc, birgə mülkiyyət, yoxsa şirkətdə pay kimi rəsmiləşdirilir? Hər variantın hüquqi və vergi nəticəsi fərqlidir.",
        },
      ],
    },
    {
      id: "icazeler",
      title: "Tikinti icazələri və lisenziya tələbləri",
      blocks: [
        {
          t: "p",
          text: "“Təmir üçün icazə lazımdırmı?” sualının tək cavabı yoxdur. Tələblər görülən işin növündən, torpağın təyinatından və obyektin sinfindən asılıdır.",
        },
        {
          t: "table",
          head: ["Amil", "Niyə vacibdir", "Soruşulacaq sual"],
          rows: [
            ["İşin növü", "Kosmetik təmir, yenidənplanlaşdırma, yenidənqurma və yeni tikinti fərqli rejimlərə düşür", "Yükdaşıyan konstruksiyalara, fasada və ya ümumi kommunikasiyalara toxunulurmu?"],
            ["Torpağın təyinatı", "Torpaqda nə tikmək və necə istifadə etmək olar, təyinatdan asılıdır", "Təyinat nəzərdə tutulan obyektə uyğundurmu?"],
            ["Obyektin sinfi və ölçüsü", "Mərtəbə sayı, sahə və təyinat icazə, yoxsa məlumatlandırma icraatının tətbiqini müəyyən edir", "Obyekt hansı kateqoriyaya aiddir?"],
            ["İcraçının statusu", "Bəzi layihələndirmə və tikinti işləri xüsusi icazə, lisenziya və ya ixtisas tələb edə bilər", "Podratçının və layihəçinin tələb olunan sənədləri varmı?"],
          ],
        },
        {
          t: "note",
          kind: "verify",
          title: "Hər obyekt üçün ayrıca yoxlayın",
          text: "Qüvvədə olan tələbləri Şəhərsalma və Tikinti Məcəlləsinin aktual redaksiyasından, Dövlət Şəhərsalma və Arxitektura Komitəsindən və yerli icra orqanından dəqiqləşdirin. Çoxmənzilli binada yenidənplanlaşdırma üçün binanın idarəçisinin və digər mülkiyyətçilərin razılığı da tələb oluna bilər.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "Başlanğıcda hər xidmət üçün ayrı şirkət açmaq lazımdırmı?",
      a: "Adətən yox. Bir MMC daxilində ayrı uçotu aparılan xidmət xətləri daha sadə və ucuzdur. Ayrı şirkətlər risklərin ayrılması, yeni tərəfdaş və ya lisenziya tələbi kimi konkret ehtiyac yarandıqda mənalı olur.",
    },
    {
      q: "Şirkətimizi “investisiya şirkəti” adlandıra bilərikmi?",
      a: "Bu ifadə Azərbaycanda lisenziyalı maliyyə fəaliyyətini bildirə bilər. Öz əmlakına investisiya edən biznes üçün neytral ad seçmək və ad məsələsini qeydiyyatdan əvvəl hüquqşünasla yoxlamaq daha təhlükəsizdir.",
    },
    {
      q: "Tanışlardan pul toplayıb birlikdə əmlak ala bilərikmi?",
      a: "Bu, necə rəsmiləşdirildiyindən asılıdır və bəzi formalar tənzimlənən fəaliyyət sayıla bilər. Gəlir vədi ilə vəsait cəlb etməzdən əvvəl hüquqi məsləhət alın və Mərkəzi Bankın tələblərini yoxlayın.",
    },
    {
      q: "Layihə və vizualizasiyaların müəllif hüququ kimə məxsusdur?",
      a: "Bu, əmək və ya xidmət müqaviləsinin şərtlərindən asılıdır. Təsisçi-memar üçün bu məsələ tərəfdaşlıq razılaşmasında ayrıca yazılmalıdır, xüsusilə ayrılma halı üçün.",
    },
    {
      q: "Mənzildə təmir üçün icazə lazımdırmı?",
      a: "Kosmetik işlər üçün adətən ayrıca icazə tələb olunmur, lakin planın dəyişdirilməsi, yükdaşıyan elementlərə və ümumi kommunikasiyalara müdaxilə fərqli qaydaya düşür. Hər obyekt üçün qüvvədə olan tələbi rəsmi qurumdan yoxlayın.",
    },
  ],
};
