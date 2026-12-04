import type { Locale } from "@/lib/i18n";

export type InfoKind = "about" | "contact" | "terms" | "privacy" | "refund";

export type InfoSection = {
  title: string;
  paragraphs: string[];
};

export type InfoPage = {
  title: string;
  lead: string;
  sections: InfoSection[];
};

export type ContactLabels = {
  company: string;
  email: string;
  phone: string;
  address: string;
  hours: string;
  name: string;
  message: string;
  send: string;
  sent: string;
};

const pages: Record<Locale, Record<InfoKind, InfoPage>> = {
  az: {
    about: {
      title: "Haqqımızda",
      lead: "eSIM Pro (esimpro.pro) beynəlxalq səyahətçilər üçün yüksəksürətli və sərfəli mobil internet (eSIM) həlləri təqdim edən rəqəmsal platformadır.",
      sections: [
        {
          title: "Məqsədimiz",
          paragraphs: [
            "Məqsədimiz istifadəçilərə dünyanın 190-dan çox ölkəsində rouminq xərclərinə qənaət edərək fiziki SİM-kart dəyişmədən, bir neçə dəqiqə ərzində internetə qoşulmaq imkanı yaratmaqdır.",
          ],
        },
        {
          title: "Rəsmi Hüquqi Məlumatlar",
          paragraphs: [
            "Hüquqi şəxsin adı: \"Concierge Pro\" Məhdud Məsuliyyətli Cəmiyyəti (Concierge Pro MMC).",
            "VÖEN: 1703105141.",
            "Fəaliyyət sahəsi: Rəqəmsal telekommunikasiya xidmətləri və beynəlxalq eSIM paketlərinin onlayn satışı.",
          ],
        },
      ],
    },
    contact: {
      title: "Əlaqə",
      lead: "Hər hansı sualınız, texniki dəstək ehtiyacınız və ya əməkdaşlıq təklifiniz varsa, bizimlə aşağıdakı vasitələrlə əlaqə saxlaya bilərsiniz.",
      sections: [],
    },
    terms: {
      title: "İstifadəçi Şərtləri və Çatdırılma Qaydaları",
      lead: "Bu şərtlər esimpro.pro vasitəsilə eSIM paketlərinin satışı və istifadəsini tənzimləyir.",
      sections: [
        {
          title: "1. Ümumi müddəalar",
          paragraphs: [
            "Bu şərtlər esimpro.pro veb-saytı vasitəsilə Concierge Pro MMC (VÖEN: 1703105141) tərəfindən təqdim olunan eSIM (rəqəmsal SİM-kart) paketlərinin satışı və istifadəsi qaydalarını tənzimləyir. Saytdan istifadə etməklə və sifariş verməklə istifadəçi bu şərtlərlə razılaşmış hesab olunur.",
          ],
        },
        {
          title: "2. Xidmətin təsviri və istifadə şərtləri",
          paragraphs: [
            "eSIM yalnız eSIM texnologiyasını dəstəkləyən və operator kilidi (SIM-lock) olmayan cihazlarda işləyir. Cihazın uyğunluğunu yoxlamaq istifadəçinin məsuliyyətidir. Təqdim olunan paketlər seçilmiş ölkə və ya region üzrə müəyyən edilmiş internet trafiki (GB) və etibarlılıq müddətini əhatə edir.",
          ],
        },
        {
          title: "3. Çatdırılma Şərtləri (Rəqəmsal Çatdırılma)",
          paragraphs: [
            "esimpro.pro platformasında satılan bütün məhsullar tam rəqəmsaldır; fiziki çatdırılma (kuryer və ya poçt) həyata keçirilmir. Ödəniş uğurla tamamlandıqdan dərhal sonra (1–5 dəqiqə ərzində) eSIM aktivləşdirmə QR-kodu və quraşdırma təlimatı istifadəçinin şəxsi kabinetində görünür və qeyd etdiyi e-poçt ünvanına avtomatik göndərilir.",
          ],
        },
      ],
    },
    privacy: {
      title: "Məxfilik Siyasəti",
      lead: "Concierge Pro MMC istifadəçilərin şəxsi məlumatlarının məxfiliyinə hörmətlə yanaşır.",
      sections: [
        {
          title: "1. Məlumatların toplanması və istifadəsi",
          paragraphs: [
            "Concierge Pro MMC (VÖEN: 1703105141) istifadəçilərin şəxsi məlumatlarının məxfiliyinə hörmətlə yanaşır. Sifarişin icrası, eSIM QR-kodunun göndərilməsi və müştəri dəstəyinin təmin edilməsi məqsədilə yalnız zəruri məlumatlar (ad, soyad, e-poçt ünvanı və əlaqə nömrəsi) toplanır və üçüncü tərəflərə ötürülmür (qanunvericiliklə nəzərdə tutulmuş hallar istisna olmaqla).",
          ],
        },
        {
          title: "2. Ödəniş Təhlükəsizliyi və Kart Məlumatları",
          paragraphs: [
            "Onlayn ödənişlər rəsmi və lisenziyalı ödəniş prosessinqi tərəfdaşı (Odero / OderoPay) vasitəsilə beynəlxalq PCI DSS təhlükəsizlik standartlarına uyğun şəkildə həyata keçirilir. İstifadəçinin kart məlumatları sayt tərəfdə saxlanılmır, emal edilmir və toplanılmır. Bütün bank kartı məlumatları birbaşa şifrələnmiş kanalla ödəniş şlüzünə ötürülür.",
          ],
        },
      ],
    },
    refund: {
      title: "Qaytarılma və Dəyişdirilmə Şərtləri",
      lead: "eSIM rəqəmsal məhsuldur. Qaytarılma yalnız aşağıdakı hallarda mümkündür.",
      sections: [
        {
          title: "1. Rəqəmsal məhsulların qaytarılması",
          paragraphs: [
            "eSIM rəqəmsal telekommunikasiya məhsulu olduğu üçün QR-kod istifadəçiyə təqdim edildikdən və cihazda aktivləşdirildikdən (quraşdırıldıqdan) sonra sifarişin ləğvi və ya ödənişin geri qaytarılması mümkün deyil.",
          ],
        },
        {
          title: "2. Geri ödəniş (Refund) mümkün olan hallar",
          paragraphs: [
            "Aşağıdakı hallarda istifadəçi ödənişin tam geri qaytarılmasını və ya eSIM-in yenisi ilə əvəz olunmasını tələb edə bilər:",
            "Ödəniş çıxıldığı halda texniki xəta səbəbindən eSIM QR-kodu istifadəçiyə təqdim edilmədikdə.",
            "Təqdim olunan eSIM paketi aktivləşdirilməyibsə və operator/sistem tərəfindən texniki nasazlıq səbəbindən internet bağlantısı təmin olunmursa (dəstək xidməti tərəfindən təsdiqləndikdən sonra).",
          ],
        },
        {
          title: "3. Müraciət qaydası",
          paragraphs: [
            "Geri ödəniş sorğuları sifariş tarixindən etibarən 14 gün ərzində sifariş nömrəsi qeyd olunmaqla support@esimpro.pro ünvanına göndərilməlidir. Təsdiqlənmiş geri ödənişlər 5–10 iş günü ərzində ödəniş edilən bank kartına geri qaytarılır.",
          ],
        },
      ],
    },
  },
  ru: {
    about: {
      title: "О нас",
      lead: "eSIM Pro (esimpro.pro) — цифровая платформа скоростного и доступного мобильного интернета (eSIM) для международных поездок.",
      sections: [
        {
          title: "Наша цель",
          paragraphs: [
            "Мы помогаем подключаться к интернету за несколько минут более чем в 190 странах, без смены физической SIM-карты и без расходов на роуминг.",
          ],
        },
        {
          title: "Официальные сведения",
          paragraphs: [
            "Юридическое лицо: общество с ограниченной ответственностью «Concierge Pro» (Concierge Pro MMC).",
            "VÖEN: 1703105141.",
            "Деятельность: цифровые телекоммуникационные услуги и онлайн-продажа международных пакетов eSIM.",
          ],
        },
      ],
    },
    contact: {
      title: "Контакты",
      lead: "Если есть вопрос, нужна помощь с установкой или предложение о сотрудничестве, свяжитесь с нами.",
      sections: [],
    },
    terms: {
      title: "Условия использования и доставка",
      lead: "Эти условия регулируют продажу и использование пакетов eSIM на esimpro.pro.",
      sections: [
        {
          title: "1. Общие положения",
          paragraphs: [
            "Условия регулируют продажу и использование пакетов eSIM (цифровой SIM-карты), которые Concierge Pro MMC (VÖEN: 1703105141) предоставляет через сайт esimpro.pro. Пользуясь сайтом и оформляя заказ, пользователь принимает эти условия.",
          ],
        },
        {
          title: "2. Описание услуги",
          paragraphs: [
            "eSIM работает только на устройствах с поддержкой eSIM и без блокировки оператора (SIM-lock). Проверить совместимость устройства должен пользователь. Пакет включает указанный объём трафика (ГБ) и срок действия для выбранной страны или региона.",
          ],
        },
        {
          title: "3. Доставка (цифровая)",
          paragraphs: [
            "Все продукты esimpro.pro полностью цифровые. Физическая доставка курьером или почтой не выполняется. После успешной оплаты, обычно в течение 1–5 минут, QR-код активации eSIM и инструкция по установке появляются в личном кабинете и автоматически отправляются на указанный email.",
          ],
        },
      ],
    },
    privacy: {
      title: "Политика конфиденциальности",
      lead: "Concierge Pro MMC бережно относится к персональным данным пользователей.",
      sections: [
        {
          title: "1. Какие данные мы собираем",
          paragraphs: [
            "Concierge Pro MMC (VÖEN: 1703105141) собирает только данные, нужные для выполнения заказа, отправки QR-кода eSIM и поддержки: имя, фамилия, email и контактный номер. Эти данные не передаются третьим лицам, кроме случаев, прямо предусмотренных законом.",
          ],
        },
        {
          title: "2. Безопасность оплаты и данные карты",
          paragraphs: [
            "Онлайн-оплата проходит через лицензированного платёжного партнёра (Odero / OderoPay) по стандарту PCI DSS. Данные карты не хранятся, не обрабатываются и не собираются на стороне сайта. Реквизиты карты передаются в платёжный шлюз по защищённому каналу.",
          ],
        },
      ],
    },
    refund: {
      title: "Условия возврата и замены",
      lead: "eSIM — цифровой продукт. Возврат возможен только в случаях ниже.",
      sections: [
        {
          title: "1. Возврат цифрового продукта",
          paragraphs: [
            "После того как QR-код передан пользователю и eSIM активирована (установлена) на устройстве, отмена заказа и возврат оплаты невозможны.",
          ],
        },
        {
          title: "2. Когда возврат или замена возможны",
          paragraphs: [
            "Пользователь может запросить полный возврат или замену eSIM, если:",
            "оплата прошла, но из-за технической ошибки QR-код eSIM не был предоставлен;",
            "пакет не активирован и по подтверждённой поддержкой технической неисправности оператора или системы интернет не предоставляется.",
          ],
        },
        {
          title: "3. Как подать запрос",
          paragraphs: [
            "Запрос на возврат нужно отправить в течение 14 дней с даты заказа на support@esimpro.pro и указать номер заказа. Подтверждённый возврат поступает на ту же банковскую карту в течение 5–10 рабочих дней.",
          ],
        },
      ],
    },
  },
  en: {
    about: {
      title: "About",
      lead: "eSIM Pro (esimpro.pro) is a digital platform for fast, affordable mobile data (eSIM) for international travellers.",
      sections: [
        {
          title: "Our purpose",
          paragraphs: [
            "We help people get online in a few minutes in more than 190 countries, without swapping a physical SIM and without roaming charges.",
          ],
        },
        {
          title: "Official details",
          paragraphs: [
            "Legal entity: Concierge Pro Limited Liability Company (Concierge Pro MMC).",
            "VÖEN: 1703105141.",
            "Activity: digital telecommunications services and online sale of international eSIM plans.",
          ],
        },
      ],
    },
    contact: {
      title: "Contact",
      lead: "For a question, technical help, or a partnership proposal, contact us using the details below.",
      sections: [],
    },
    terms: {
      title: "Terms of use and delivery",
      lead: "These terms govern the sale and use of eSIM plans on esimpro.pro.",
      sections: [
        {
          title: "1. General",
          paragraphs: [
            "These terms govern the sale and use of eSIM (digital SIM) plans provided by Concierge Pro MMC (VÖEN: 1703105141) through esimpro.pro. By using the site and placing an order, the user accepts these terms.",
          ],
        },
        {
          title: "2. The service",
          paragraphs: [
            "An eSIM works only on devices that support eSIM and are not carrier-locked (SIM-lock). Checking device compatibility is the user’s responsibility. A plan covers the stated data allowance (GB) and validity period for the selected country or region.",
          ],
        },
        {
          title: "3. Delivery (digital)",
          paragraphs: [
            "Every product on esimpro.pro is fully digital. There is no courier or postal delivery. After a successful payment, usually within 1–5 minutes, the eSIM activation QR code and install instructions appear in the account and are sent automatically to the email address provided.",
          ],
        },
      ],
    },
    privacy: {
      title: "Privacy Policy",
      lead: "Concierge Pro MMC respects the privacy of personal information.",
      sections: [
        {
          title: "1. What we collect",
          paragraphs: [
            "Concierge Pro MMC (VÖEN: 1703105141) collects only the details needed to fulfil an order, send the eSIM QR code, and provide support: name, surname, email address, and contact number. These details are not passed to third parties except where the law requires it.",
          ],
        },
        {
          title: "2. Payment security and card data",
          paragraphs: [
            "Online payments are processed by the licensed payment partner Odero / OderoPay under the PCI DSS standard. Card details are not stored, processed, or collected on the website. Card data is sent to the payment gateway over an encrypted channel.",
          ],
        },
      ],
    },
    refund: {
      title: "Refund and replacement policy",
      lead: "An eSIM is a digital product. A refund is available only in the cases below.",
      sections: [
        {
          title: "1. Digital products",
          paragraphs: [
            "Once the QR code has been delivered and the eSIM has been activated (installed) on a device, the order cannot be cancelled and the payment cannot be refunded.",
          ],
        },
        {
          title: "2. When a refund or replacement is possible",
          paragraphs: [
            "The user may request a full refund or a replacement eSIM if:",
            "payment was taken but a technical error meant the eSIM QR code was not delivered;",
            "the plan was not activated and, after support confirms a technical fault on the operator or system side, a data connection cannot be provided.",
          ],
        },
        {
          title: "3. How to request it",
          paragraphs: [
            "Refund requests must be sent within 14 days of the order date to support@esimpro.pro and include the order number. A confirmed refund is returned to the same bank card within 5–10 business days.",
          ],
        },
      ],
    },
  },
  kz: {
    about: {
      title: "Біз туралы",
      lead: "eSIM Pro (esimpro.pro) — халықаралық сапарларға арналған жылдам әрі қолжетімді мобильді интернет (eSIM) платформасы.",
      sections: [
        {
          title: "Мақсатымыз",
          paragraphs: [
            "190-дан астам елде физикалық SIM-картаны ауыстырмай және роуминг шығынынсыз бірнеше минутта интернетке қосылуға көмектесеміз.",
          ],
        },
        {
          title: "Ресми мәліметтер",
          paragraphs: [
            "Заңды тұлға: «Concierge Pro» жауапкершілігі шектеулі қоғамы (Concierge Pro MMC).",
            "VÖEN: 1703105141.",
            "Қызметі: цифрлық телекоммуникация қызметтері және халықаралық eSIM пакеттерін онлайн сату.",
          ],
        },
      ],
    },
    contact: {
      title: "Байланыс",
      lead: "Сұрағыңыз, техникалық қолдау немесе ынтымақтастық ұсынысы болса, төмендегі арналар арқылы хабарласыңыз.",
      sections: [],
    },
    terms: {
      title: "Пайдалану және жеткізу шарттары",
      lead: "Бұл шарттар esimpro.pro сайтындағы eSIM пакеттерінің сатылуы мен пайдаланылуын реттейді.",
      sections: [
        {
          title: "1. Жалпы ережелер",
          paragraphs: [
            "Шарттар Concierge Pro MMC (VÖEN: 1703105141) esimpro.pro арқылы ұсынатын eSIM (цифрлық SIM) пакеттеріне қолданылады. Сайтты пайдаланып, тапсырыс берген адам осы шарттарды қабылдайды.",
          ],
        },
        {
          title: "2. Қызмет сипаттамасы",
          paragraphs: [
            "eSIM тек eSIM қолдайтын және оператор құлпы (SIM-lock) жоқ құрылғыда жұмыс істейді. Үйлесімділікті тексеру пайдаланушының жауапкершілігі. Пакет таңдалған ел немесе аймақ үшін көрсетілген трафик (ГБ) пен мерзімді қамтиды.",
          ],
        },
        {
          title: "3. Жеткізу (цифрлық)",
          paragraphs: [
            "esimpro.pro өнімдері толық цифрлық. Курьер немесе пошта арқылы физикалық жеткізу жоқ. Төлем сәтті өткен соң, әдетте 1–5 минут ішінде, eSIM QR-коды мен орнату нұсқаулығы жеке кабинетте көрінеді және көрсетілген email-ге автоматты жіберіледі.",
          ],
        },
      ],
    },
    privacy: {
      title: "Құпиялылық саясаты",
      lead: "Concierge Pro MMC пайдаланушылардың жеке деректерінің құпиялылығын сақтайды.",
      sections: [
        {
          title: "1. Қандай дерек жинаймыз",
          paragraphs: [
            "Concierge Pro MMC (VÖEN: 1703105141) тапсырысты орындау, eSIM QR-кодын жіберу және қолдау үшін тек қажетті деректерді жинайды: аты, тегі, email және байланыс нөмірі. Заңда көрсетілген жағдайлардан басқа, бұл деректер үшінші тұлғаларға берілмейді.",
          ],
        },
        {
          title: "2. Төлем қауіпсіздігі және карта деректері",
          paragraphs: [
            "Онлайн төлем лицензияланған серіктес Odero / OderoPay арқылы PCI DSS стандартымен өтеді. Карта деректері сайтта сақталмайды, өңделмейді және жиналмайды. Олар төлем шлюзіне шифрланған арнамен жіберіледі.",
          ],
        },
      ],
    },
    refund: {
      title: "Қайтару және ауыстыру шарттары",
      lead: "eSIM — цифрлық өнім. Қайтару тек төмендегі жағдайларда мүмкін.",
      sections: [
        {
          title: "1. Цифрлық өнімді қайтару",
          paragraphs: [
            "QR-код пайдаланушыға беріліп, eSIM құрылғыда белсендірілгеннен (орнатылғаннан) кейін тапсырысты болдырмау және төлемді қайтару мүмкін емес.",
          ],
        },
        {
          title: "2. Қайтару немесе ауыстыру мүмкін болатын кез",
          paragraphs: [
            "Пайдаланушы толық қайтаруды немесе жаңа eSIM-ді сұрай алады, егер:",
            "төлем алынса да, техникалық қате себебінен eSIM QR-коды берілмесе;",
            "пакет белсендірілмесе және қолдау растаған оператор немесе жүйе ақауынан интернет қосылмаса.",
          ],
        },
        {
          title: "3. Өтініш тәртібі",
          paragraphs: [
            "Қайтару өтінішін тапсырыс күнінен бастап 14 күн ішінде тапсырыс нөмірін көрсете отырып support@esimpro.pro адресіне жіберу керек. Расталған қайтарым 5–10 жұмыс күні ішінде сол банк картасына түседі.",
          ],
        },
      ],
    },
  },
  uz: {
    about: {
      title: "Biz haqimizda",
      lead: "eSIM Pro (esimpro.pro) xalqaro sayohatchilar uchun tez va arzon mobil internet (eSIM) taqdim etadigan raqamli platforma.",
      sections: [
        {
          title: "Maqsadimiz",
          paragraphs: [
            "190 dan ortiq mamlakatda jismoniy SIM-kartani almashtirmasdan va rouming xarajatisiz bir necha daqiqada internetga chiqish imkonini beramiz.",
          ],
        },
        {
          title: "Rasmiy ma’lumotlar",
          paragraphs: [
            "Yuridik shaxs: «Concierge Pro» mas’uliyati cheklangan jamiyati (Concierge Pro MMC).",
            "VÖEN: 1703105141.",
            "Faoliyat: raqamli telekommunikatsiya xizmatlari va xalqaro eSIM paketlarini onlayn sotish.",
          ],
        },
      ],
    },
    contact: {
      title: "Aloqa",
      lead: "Savol, texnik yordam yoki hamkorlik taklifi bo‘lsa, quyidagi yo‘llar bilan bog‘laning.",
      sections: [],
    },
    terms: {
      title: "Foydalanish va yetkazib berish shartlari",
      lead: "Bu shartlar esimpro.pro orqali eSIM paketlarini sotish va ulardan foydalanishni tartibga soladi.",
      sections: [
        {
          title: "1. Umumiy qoidalar",
          paragraphs: [
            "Shartlar Concierge Pro MMC (VÖEN: 1703105141) esimpro.pro orqali taqdim etadigan eSIM (raqamli SIM) paketlariga tatbiq etiladi. Saytdan foydalanish va buyurtma berish ushbu shartlarni qabul qilish hisoblanadi.",
          ],
        },
        {
          title: "2. Xizmat tavsifi",
          paragraphs: [
            "eSIM faqat eSIM qo‘llab-quvvatlaydigan va operator qulfi (SIM-lock) bo‘lmagan qurilmalarda ishlaydi. Moslikni tekshirish foydalanuvchi zimmasida. Paket tanlangan mamlakat yoki hudud uchun belgilangan trafik (GB) va amal qilish muddatini o‘z ichiga oladi.",
          ],
        },
        {
          title: "3. Yetkazib berish (raqamli)",
          paragraphs: [
            "esimpro.pro dagi barcha mahsulotlar to‘liq raqamli. Kuryer yoki pochta orqali jismoniy yetkazib berish yo‘q. To‘lov muvaffaqiyatli o‘tgach, odatda 1–5 daqiqa ichida, eSIM QR-kodi va o‘rnatish yo‘riqnomasi shaxsiy kabinetda chiqadi va ko‘rsatilgan emailga avtomatik yuboriladi.",
          ],
        },
      ],
    },
    privacy: {
      title: "Maxfiylik siyosati",
      lead: "Concierge Pro MMC foydalanuvchilarning shaxsiy ma’lumotlari maxfiyligini hurmat qiladi.",
      sections: [
        {
          title: "1. Qanday ma’lumot yig‘iladi",
          paragraphs: [
            "Concierge Pro MMC (VÖEN: 1703105141) buyurtmani bajarish, eSIM QR-kodini yuborish va qo‘llab-quvvatlash uchun faqat zarur ma’lumotlarni yig‘adi: ism, familiya, email va aloqa raqami. Qonunda nazarda tutilgan hollardan tashqari, bu ma’lumotlar uchinchi shaxslarga berilmaydi.",
          ],
        },
        {
          title: "2. To‘lov xavfsizligi va karta ma’lumotlari",
          paragraphs: [
            "Onlayn to‘lovlar litsenziyali hamkor Odero / OderoPay orqali PCI DSS standartiga muvofiq o‘tadi. Karta ma’lumotlari saytda saqlanmaydi, qayta ishlanmaydi va yig‘ilmaydi. Ular to‘lov shlyuziga shifrlangan kanal orqali yuboriladi.",
          ],
        },
      ],
    },
    refund: {
      title: "Qaytarish va almashtirish shartlari",
      lead: "eSIM raqamli mahsulot. Qaytarish faqat quyidagi hollarda mumkin.",
      sections: [
        {
          title: "1. Raqamli mahsulotni qaytarish",
          paragraphs: [
            "QR-kod foydalanuvchiga berilgach va eSIM qurilmada faollashtirilgach (o‘rnatilgach), buyurtmani bekor qilish va to‘lovni qaytarish mumkin emas.",
          ],
        },
        {
          title: "2. Qaytarish yoki almashtirish mumkin bo‘lgan hollar",
          paragraphs: [
            "Foydalanuvchi to‘liq qaytarishni yoki yangi eSIM ni so‘rashi mumkin, agar:",
            "to‘lov yechilgan bo‘lsa-da, texnik xato tufayli eSIM QR-kodi berilmagan bo‘lsa;",
            "paket faollashtirilmagan bo‘lsa va qo‘llab-quvvatlash tasdiqlagan operator yoki tizim nosozligi sababli internet ulanmasa.",
          ],
        },
        {
          title: "3. Murojaat tartibi",
          paragraphs: [
            "Qaytarish so‘rovi buyurtma sanasidan boshlab 14 kun ichida buyurtma raqami ko‘rsatilgan holda support@esimpro.pro manziliga yuborilishi kerak. Tasdiqlangan qaytarish 5–10 ish kuni ichida o‘sha bank kartasiga qaytadi.",
          ],
        },
      ],
    },
  },
};

const contactLabels: Record<Locale, ContactLabels> = {
  az: {
    company: "Şirkət",
    email: "E-poçt",
    phone: "Telefon / WhatsApp",
    address: "Ofis ünvanı",
    hours: "Dəstək saatları: Hər gün, 24/7 onlayn dəstək",
    name: "Ad",
    message: "Mesaj",
    send: "Göndər",
    sent: "Məktub pəncərəsi açıldı. Mesajı dəstək ünvanına göndərin.",
  },
  ru: {
    company: "Компания",
    email: "Эл. почта",
    phone: "Телефон / WhatsApp",
    address: "Адрес офиса",
    hours: "Поддержка: каждый день, онлайн 24/7",
    name: "Имя",
    message: "Сообщение",
    send: "Отправить",
    sent: "Открылось окно письма. Отправьте сообщение в поддержку.",
  },
  en: {
    company: "Company",
    email: "Email",
    phone: "Phone / WhatsApp",
    address: "Office address",
    hours: "Support hours: every day, online 24/7",
    name: "Name",
    message: "Message",
    send: "Send",
    sent: "Your email app opened. Send the message to support.",
  },
  kz: {
    company: "Компания",
    email: "Эл. пошта",
    phone: "Телефон / WhatsApp",
    address: "Кеңсе мекенжайы",
    hours: "Қолдау: күн сайын, онлайн 24/7",
    name: "Аты",
    message: "Хабар",
    send: "Жіберу",
    sent: "Хат терезесі ашылды. Хабарды қолдауға жіберіңіз.",
  },
  uz: {
    company: "Kompaniya",
    email: "Email",
    phone: "Telefon / WhatsApp",
    address: "Ofis manzili",
    hours: "Qo‘llab-quvvatlash: har kuni, onlayn 24/7",
    name: "Ism",
    message: "Xabar",
    send: "Yuborish",
    sent: "Xat oynasi ochildi. Xabarni qo‘llab-quvvatlashga yuboring.",
  },
};

export function infoPage(locale: Locale, kind: InfoKind) {
  return pages[locale][kind];
}

export function contactCopy(locale: Locale) {
  return contactLabels[locale];
}
