import type { Locale } from "@/lib/i18n";

export type LegalBlock = {
  title: string;
  paragraphs: string[];
};

const termsRu: LegalBlock[] = [
  {
    title: "1. Сервис",
    paragraphs: [
      "ESIM PRO — сервис цифровой SIM-карты. Сайт esimpro.pro и мобильное приложение позволяют выбрать пакет мобильного интернета для поездки, оплатить его картой или активировать ваучер турагентства и установить профиль eSIM на совместимый телефон.",
      "Пакет даёт мобильный интернет. Обычные голосовые минуты и SMS в него не входят, если это прямо не указано на экране оплаты.",
    ],
  },
  {
    title: "2. Кто оказывает услугу",
    paragraphs: [
      "Сервис оказывает Concierge Pro MMC, Баку, Азербайджан, VÖEN 1703105141, под брендом ESIM PRO. Эти реквизиты опубликованы в подвале сайта esimpro.pro и направляются по запросу на support@esimpro.pro.",
      "По вопросам заказа, установки и ваучеров пишите на support@esimpro.pro.",
    ],
  },
  {
    title: "3. Кому доступен сервис",
    paragraphs: [
      "Пользоваться сервисом можно с 18 лет либо с согласия законного представителя. Телефон должен поддерживать eSIM и не быть заблокирован для сторонних профилей.",
      "Доступность сети зависит от страны, местного партнёра и модели телефона. Перед оплатой приложение показывает покрытие выбранного пакета.",
    ],
  },
  {
    title: "4. Пакеты, оплата и ваучеры",
    paragraphs: [
      "На сайте указаны стартовые пакеты в долларах США: страна, объём данных в гигабайтах и срок. Итоговая цена и покрытие подтверждаются до списания. Оплата принимается банковскими картами Visa и Mastercard, в том числе через Apple Pay и Google Pay. Платёж проводит банк-эквайер. Мы не храним полный номер карты и CVC.",
      "Ваучер турагентства — код на конкретный пакет. Он одноразовый, если на ваучере не сказано иное. Код нельзя обменять на деньги. Несовместимый или заблокированный телефон не становится совместимым из‑за факта оплаты.",
    ],
  },
  {
    title: "5. Установка",
    paragraphs: [
      "После оплаты или активации ваучера профиль устанавливается из приложения. На части телефонов система попросит подтвердить добавление сотовой линии. Для установки нужен интернет, обычно Wi‑Fi.",
      "Один профиль рассчитан на одно устройство, если в описании пакета не указано иное. Удаление профиля с телефона не возвращает неиспользованный трафик и не переносит его на другой аппарат.",
    ],
  },
  {
    title: "6. Сеть и допустимое использование",
    paragraphs: [
      "Скорость и покрытие зависят от местного оператора, местности, загрузки сети и настроек телефона. Конкретная скорость не гарантируется.",
      "Нельзя перепродавать трафик, использовать пакет как постоянный домашний канал в обход правил пакета, подбирать чужие ваучеры и нарушать закон страны пребывания. Мы можем приостановить профиль, если использование создаёт риск для сети или других клиентов.",
    ],
  },
  {
    title: "7. Возвраты",
    paragraphs: [
      "Неактивированный ваучер и оплаченный пакет, профиль которого ещё не установлен на телефон, можно вернуть. Напишите на support@esimpro.pro в течение 14 дней с покупки.",
      "После успешной установки профиля цифровая услуга считается оказанной, и плата не возвращается. Исключение — установка не удалась по нашей вине, а профиль так и не был использован. Подробный порядок опубликован на https://esimpro.pro/refund. Срок зачисления возврата на карту зависит от банка.",
    ],
  },
  {
    title: "8. Ответственность",
    paragraphs: [
      "Сервис предназначен для поездок и не заменяет экстренную связь. В пределах, которые допускает применимое право, мы не отвечаем за сбои сетей местных операторов, блокировку устройства производителем и убытки из‑за отсутствия интернета.",
      "Эти условия не ограничивают права, от которых нельзя отказаться по закону вашей страны.",
    ],
  },
  {
    title: "9. Изменения и контакты",
    paragraphs: [
      "Новая редакция публикуется на https://esimpro.pro/terms и применяется к покупкам после публикации. К уже оплаченному пакету применяются условия на момент покупки, если изменение не требуется по закону.",
      "Поддержка: support@esimpro.pro. Сайт: https://esimpro.pro.",
    ],
  },
];

const privacyRu: LegalBlock[] = [
  {
    title: "1. Кто отвечает за данные",
    paragraphs: [
      "Оператор персональных данных сервиса ESIM PRO — Concierge Pro MMC, Баку, Азербайджан, VÖEN 1703105141, сайт esimpro.pro. По вопросам данных пишите на support@esimpro.pro. Реквизиты опубликованы в подвале сайта.",
    ],
  },
  {
    title: "2. Какие данные мы обрабатываем",
    paragraphs: [
      "Данные аккаунта: имя, если вы его указали, адрес электронной почты и язык интерфейса. Данные заказа: выбранная страна, пакет, сумма, статус оплаты, код ваучера и служебный номер заказа.",
      "Данные устройства, которые нужны для установки: модель, сведения о поддержке eSIM и идентификаторы профиля, которые сообщает система телефона. EID вы вводите только если сами решили проверить совместимость и отправили его в поддержку. Мы не читаем список контактов, фото и переписку.",
      "Технические данные сайта: IP-адрес, тип браузера, язык и страницы, которые вы открыли. Они нужны, чтобы сайт открывался и чтобы разбирать сбои.",
    ],
  },
  {
    title: "3. Зачем мы это делаем",
    paragraphs: [
      "Чтобы заключить и исполнить договор: продать пакет, принять ваучер, выдать профиль eSIM и ответить в поддержку. Чтобы защитить сервис от мошенничества с кодами. Чтобы выполнить обязанности по учёту платежей, если их возлагает закон.",
      "Письма о статусе заказа относятся к самой услуге. Рекламу без отдельного согласия не отправляем.",
    ],
  },
  {
    title: "4. Платежи",
    paragraphs: [
      "Карту принимает платёжный провайдер. На наших серверах остаются сумма, валюта, статус платежа и маска карты, если провайдер её возвращает. Полный номер карты и CVC мы не храним.",
    ],
  },
  {
    title: "5. Кому передаём данные",
    paragraphs: [
      "Платёжному провайдеру — для списания. Партнёру связи в стране пакета — объём и технические данные профиля, без которых eSIM не заработает. Хостингу и почтовому сервису — чтобы работали сайт, приложение и поддержка.",
      "Данные не продаём. Государственным органам передаём их только если этого требует закон.",
    ],
  },
  {
    title: "6. Срок хранения",
    paragraphs: [
      "Заказ и переписку по нему храним, пока это нужно для услуги, возвратов и бухгалтерских обязанностей, затем удаляем или обезличиваем. Технические журналы сайта храним короче, обычно не дольше 12 месяцев, если более долгий срок не нужен для разбора инцидента.",
    ],
  },
  {
    title: "7. Ваши права",
    paragraphs: [
      "Можно запросить копию данных, исправление, удаление или ограничение обработки, а также возразить против обработки, которая основана на нашем законном интересе. Запрос отправляйте на support@esimpro.pro. Мы можем попросить подтвердить, что ящик принадлежит вам.",
      "Если закон вашей страны даёт право обратиться к надзорному органу, этот путь остаётся открытым.",
    ],
  },
  {
    title: "8. Дети и обновления",
    paragraphs: [
      "Сервис не предназначен для детей младше 18 лет, и мы сознательно не собираем их данные.",
      "Новая редакция политики публикуется на https://esimpro.pro/privacy. Дата редакции указана вверху страницы.",
    ],
  },
];

const termsEn: LegalBlock[] = [
  {
    title: "1. The service",
    paragraphs: [
      "ESIM PRO is a digital SIM service. The website esimpro.pro and the mobile app let you choose a mobile-data plan for a trip, pay by card or redeem a travel-agency voucher, and install an eSIM profile on a compatible phone.",
      "A plan provides mobile data. Regular voice minutes and SMS are not included unless the checkout screen says so.",
    ],
  },
  {
    title: "2. Who provides it",
    paragraphs: [
      "The service is provided by Concierge Pro MMC, Baku, Azerbaijan, VÖEN 1703105141, under the ESIM PRO brand. These details are published in the footer of esimpro.pro and sent on request to support@esimpro.pro.",
      "For orders, installation, and vouchers, email support@esimpro.pro.",
    ],
  },
  {
    title: "3. Who can use it",
    paragraphs: [
      "You may use the service if you are 18 or older, or with the consent of a legal guardian. The phone must support eSIM and must not be locked against third-party profiles.",
      "Network availability depends on the country, the local partner, and the phone model. The app shows the coverage of the selected plan before you pay.",
    ],
  },
  {
    title: "4. Plans, payment, and vouchers",
    paragraphs: [
      "The website shows starter plans in US dollars: country, data allowance in gigabytes, and validity. The final price and coverage are confirmed before you are charged. Payment is accepted by Visa and Mastercard, including Apple Pay and Google Pay. The acquiring bank processes the payment. We do not store the full card number or the CVC.",
      "A travel-agency voucher is a code for a specific plan. It is single-use unless the voucher says otherwise. It cannot be exchanged for cash. Paying does not make an incompatible or locked phone compatible.",
    ],
  },
  {
    title: "5. Installation",
    paragraphs: [
      "After payment or voucher redemption, the profile is installed from the app. Some phones ask you to confirm the new cellular line. Installation needs an internet connection, usually Wi‑Fi.",
      "One profile is meant for one device unless the plan description says otherwise. Deleting the profile does not restore unused data and does not move it to another phone.",
    ],
  },
  {
    title: "6. Network and acceptable use",
    paragraphs: [
      "Speed and coverage depend on the local operator, terrain, network load, and phone settings. A specific speed is not guaranteed.",
      "You may not resell data, use a plan as a permanent home connection in breach of the plan rules, guess other people’s voucher codes, or break the law of the country you are in. We may suspend a profile if the use puts the network or other customers at risk.",
    ],
  },
  {
    title: "7. Refunds",
    paragraphs: [
      "An unused voucher, and a paid plan whose profile has not yet been installed, can be refunded. Email support@esimpro.pro within 14 days of purchase.",
      "Once the profile is installed successfully, the digital service has been provided and the fee is not refunded. The exception is an installation that failed because of us and a profile that was never used. The full procedure is published at https://esimpro.pro/refund. How long the refund takes to appear on the card depends on the bank.",
    ],
  },
  {
    title: "8. Liability",
    paragraphs: [
      "The service is for travel and does not replace emergency calling. To the extent permitted by applicable law, we are not liable for outages on local networks, a lock imposed by the device maker, or loss caused by a lack of internet.",
      "These terms do not limit rights that the law of your country does not allow to be limited.",
    ],
  },
  {
    title: "9. Changes and contact",
    paragraphs: [
      "A new version is published at https://esimpro.pro/terms and applies to purchases made after publication. An already paid plan stays on the terms in force at purchase, unless the law requires a change.",
      "Support: support@esimpro.pro. Website: https://esimpro.pro.",
    ],
  },
];

const privacyEn: LegalBlock[] = [
  {
    title: "1. Who is responsible",
    paragraphs: [
      "The controller for the ESIM PRO service is Concierge Pro MMC, Baku, Azerbaijan, VÖEN 1703105141, website esimpro.pro. For privacy questions, email support@esimpro.pro. These details are published in the site footer.",
    ],
  },
  {
    title: "2. Data we process",
    paragraphs: [
      "Account data: your name if you provide it, email address, and interface language. Order data: country, plan, amount, payment status, voucher code, and the order reference.",
      "Device data needed to install the profile: model, eSIM capability, and the profile identifiers the phone system reports. You send an EID only if you choose to share it with support while checking compatibility. We do not read your contacts, photos, or messages.",
      "Website technical data: IP address, browser type, language, and the pages you open. We use it to serve the site and to investigate faults.",
    ],
  },
  {
    title: "3. Why we process it",
    paragraphs: [
      "To enter and perform the contract: sell a plan, accept a voucher, deliver an eSIM profile, and reply to support. To protect the service against voucher fraud. To meet record-keeping duties where the law imposes them.",
      "Messages about an order are part of the service itself. We do not send marketing without a separate consent.",
    ],
  },
  {
    title: "4. Payments",
    paragraphs: [
      "A payment provider charges the card. We keep the amount, currency, payment status, and a masked card number if the provider returns one. We do not store the full card number or the CVC.",
    ],
  },
  {
    title: "5. Who receives data",
    paragraphs: [
      "The payment provider, to take the payment. The connectivity partner in the plan country, to the extent needed to run the eSIM. Hosting and email providers, so the website, app, and support can operate.",
      "We do not sell personal data. We disclose it to public authorities only when the law requires it.",
    ],
  },
  {
    title: "6. How long we keep it",
    paragraphs: [
      "We keep an order and the related correspondence for as long as the service, refunds, and accounting duties require, then delete or de-identify it. Website logs are kept for a shorter time, usually no longer than 12 months, unless an incident investigation needs longer.",
    ],
  },
  {
    title: "7. Your rights",
    paragraphs: [
      "You may request a copy, a correction, deletion, or restriction, and you may object to processing based on our legitimate interest. Email support@esimpro.pro. We may ask you to confirm that the mailbox is yours.",
      "If the law of your country lets you contact a supervisory authority, that route stays open.",
    ],
  },
  {
    title: "8. Children and updates",
    paragraphs: [
      "The service is not directed at children under 18, and we do not knowingly collect their data.",
      "A new version of this policy is published at https://esimpro.pro/privacy. The revision date is at the top of the page.",
    ],
  },
];

const termsAz: LegalBlock[] = [
  {
    title: "1. Xidmət",
    paragraphs: [
      "ESIM PRO rəqəmsal SIM xidmətidir. esimpro.pro saytı və mobil tətbiq səyahət üçün mobil internet paketi seçməyə, onu kartla ödəməyə və ya turagentlik vauçerini aktiv etməyə, sonra eSIM profilini uyğun telefona quraşdırmağa imkan verir.",
      "Paket mobil internet verir. Adi səs dəqiqələri və SMS, ödəniş ekranında birbaşa yazılmayıbsa, pakete daxil deyil.",
    ],
  },
  {
    title: "2. Xidməti kim göstərir",
    paragraphs: [
      "Xidməti Concierge Pro MMC, Bakı, Azərbaycan, VÖEN 1703105141, ESIM PRO brendi altında göstərir. Bu rekvizitlər esimpro.pro saytının altbilgisində dərc olunur və sorğu ilə support@esimpro.pro ünvanına göndərilir.",
      "Sifariş, quraşdırma və vauçerlər barədə support@esimpro.pro ünvanına yazın.",
    ],
  },
  {
    title: "3. Kim istifadə edə bilər",
    paragraphs: [
      "Xidmətdən 18 yaşından istifadə etmək olar, yaxud qanuni nümayəndənin razılığı ilə. Telefon eSIM dəstəkləməli və kənar profillərə kilidli olmamalıdır.",
      "Şəbəkənin mövcudluğu ölkədən, yerli tərəfdaşdan və telefon modelindən asılıdır. Ödənişdən əvvəl tətbiq seçilmiş paketin əhatəsini göstərir.",
    ],
  },
  {
    title: "4. Paketlər, ödəniş və vauçerlər",
    paragraphs: [
      "Saytda ABŞ dolları ilə başlanğıc paketlər göstərilir: ölkə, gigabaytla data həcmi və müddət. Yekun qiymət və əhatə pul silinməzdən əvvəl təsdiqlənir. Ödəniş Visa və Mastercard bank kartları ilə, o cümlədən Apple Pay və Google Pay ilə qəbul edilir. Ödənişi ekvayr bank aparır. Kartın tam nömrəsini və CVC-ni saxlamırıq.",
      "Turagentlik vauçeri konkret paket üçün koddur. Vauçerdə başqa hal yazılmayıbsa, kod bir dəfəlikdir. Kodu pula dəyişmək olmaz. Ödəniş uyğunsuz və ya kilidli telefonu uyğun etmir.",
    ],
  },
  {
    title: "5. Quraşdırma",
    paragraphs: [
      "Ödənişdən və ya vauçerin aktivindən sonra profil tətbiqdən quraşdırılır. Bəzi telefonlar yeni mobil xətti təsdiq etməyi istəyir. Quraşdırma üçün internet, adətən Wi‑Fi lazımdır.",
      "Paketdə başqa hal yazılmayıbsa, bir profil bir cihaz üçündür. Profili silmək istifadə olunmamış trafiki qaytarmır və onu başqa aparata keçirmir.",
    ],
  },
  {
    title: "6. Şəbəkə və yol verilən istifadə",
    paragraphs: [
      "Sürət və əhatə yerli operatordan, relyefdən, şəbəkənin yüklənməsindən və telefonun ayarlarından asılıdır. Konkret sürət vəd edilmir.",
      "Trafiki yenidən satmaq, paketi qaydaları pozaraq daimi ev kanalı kimi işlətmək, başqasının vauçerini yoxlamaq və olduğunuz ölkənin qanununu pozmaq olmaz. İstifadə şəbəkə və ya digər müştərilər üçün risk yaradırsa, profili dayandıra bilərik.",
    ],
  },
  {
    title: "7. Geri qaytarma",
    paragraphs: [
      "Aktiv edilməmiş vauçeri və profili hələ telefona quraşdırılmamış ödənilmiş paketi qaytarmaq olar. Alışdan sonra 14 gün ərzində support@esimpro.pro ünvanına yazın.",
      "Profil uğurla quraşdırıldıqdan sonra rəqəmsal xidmət göstərilmiş sayılır və haqq qaytarılmır. İstisna: quraşdırma bizim təqsirimizdən alınmayıb və profildən istifadə olunmayıb. Ətraflı qayda https://esimpro.pro/refund ünvanında dərc olunub. Vəsaitin karta qayıtma müddətini bank müəyyən edir.",
    ],
  },
  {
    title: "8. Məsuliyyət",
    paragraphs: [
      "Xidmət səyahət üçündür və təcili əlaqəni əvəz etmir. Tətbiq olunan hüququn yol verdiyi həddə yerli şəbəkələrin kəsilməsinə, istehsalçının cihaz kilidinə və internetin olmamasından yaranan ziyana görə məsuliyyət daşımırıq.",
      "Bu şərtlər ölkənizin qanununun məhdudlaşdırmağa icazə vermədiyi hüquqları məhdudlaşdırmır.",
    ],
  },
  {
    title: "9. Dəyişikliklər və əlaqə",
    paragraphs: [
      "Yeni redaksiya https://esimpro.pro/terms ünvanında dərc olunur və dərcdən sonrakı alışlara şamil edilir. Artıq ödənilmiş paketə, qanun dəyişiklik tələb etmirsə, alış anındakı şərtlər şamil olunur.",
      "Dəstək: support@esimpro.pro. Sayt: https://esimpro.pro.",
    ],
  },
];

const privacyAz: LegalBlock[] = [
  {
    title: "1. Məlumatlara kim cavabdehdir",
    paragraphs: [
      "ESIM PRO xidmətinin fərdi məlumat operatoru Concierge Pro MMC-dir, Bakı, Azərbaycan, VÖEN 1703105141, sayt esimpro.pro. Məlumat məsələləri üçün support@esimpro.pro ünvanına yazın. Rekvizitlər saytın altbilgisində dərc olunur.",
    ],
  },
  {
    title: "2. Hansı məlumatları emal edirik",
    paragraphs: [
      "Hesab məlumatları: ad, əgər onu yazmısınızsa, e-poçt və interfeys dili. Sifariş məlumatları: ölkə, paket, məbləğ, ödəniş statusu, vauçer kodu və sifariş nömrəsi.",
      "Profili quraşdırmaq üçün lazım olan cihaz məlumatları: model, eSIM dəstəyi və telefon sisteminin bildirdiyi profil identifikatorları. EID-i yalnız uyğunluğu yoxlayarkən özünüz dəstəyə göndərsəniz görürük. Əlaqə siyahısını, fotoları və yazışmanı oxumuruq.",
      "Saytın texniki məlumatları: IP ünvanı, brauzer növü, dil və açdığınız səhifələr. Saytın açılması və nasazlıqların araşdırılması üçün lazımdır.",
    ],
  },
  {
    title: "3. Bunu nə üçün edirik",
    paragraphs: [
      "Müqaviləni bağlamaq və icra etmək üçün: paket satmaq, vauçer qəbul etmək, eSIM profili vermək və dəstəyə cavab yazmaq. Kodlarla fırıldaqçılıqdan qorunmaq üçün. Qanun ödəniş uçotu tələb edirsə, həmin vəzifəni yerinə yetirmək üçün.",
      "Sifariş statusu barədə məktublar xidmətin özünə aiddir. Ayrı razılıq olmadan reklam göndərmirik.",
    ],
  },
  {
    title: "4. Ödənişlər",
    paragraphs: [
      "Kartı ödəniş provayderi qəbul edir. Bizdə məbləğ, valyuta, ödəniş statusu və provayder qaytarırsa kartın maskalanmış nömrəsi qalır. Kartın tam nömrəsini və CVC-ni saxlamırıq.",
    ],
  },
  {
    title: "5. Məlumatları kimə ötürürük",
    paragraphs: [
      "Ödənişi silmək üçün ödəniş provayderinə. eSIM-in işləməsi üçün paket ölkəsindəki əlaqə tərəfdaşına. Sayt, tətbiq və dəstək işləsin deyə hostinq və poçt xidmətinə.",
      "Məlumatları satmırıq. Dövlət orqanlarına yalnız qanun tələb edəndə veririk.",
    ],
  },
  {
    title: "6. Saxlama müddəti",
    paragraphs: [
      "Sifarişi və onunla bağlı yazışmanı xidmət, geri qaytarma və mühasibat vəzifələri bitənədək saxlayır, sonra silir və ya şəxsiyyətsizləşdiririk. Sayt jurnallarını daha qısa, adətən 12 aydan çox olmayan müddətə saxlayırıq, insidentin araşdırılması uzun müddət tələb etmirsə.",
    ],
  },
  {
    title: "7. Hüquqlarınız",
    paragraphs: [
      "Məlumatların surətini, düzəlişi, silinməsini və ya məhdudlaşdırılmasını istəyə, qanuni maraq üzərində qurulan emala etiraz edə bilərsiniz. Sorğunu support@esimpro.pro ünvanına göndərin. Poçtun sizə aid olduğunu təsdiq etməyinizi xahiş edə bilərik.",
      "Ölkənizin qanunu nəzarət orqanına müraciət hüququ verirsə, bu yol açıq qalır.",
    ],
  },
  {
    title: "8. Uşaqlar və yeniləmələr",
    paragraphs: [
      "Xidmət 18 yaşından kiçik uşaqlar üçün nəzərdə tutulmayıb və onların məlumatını bilərəkdən toplamırıq.",
      "Siyasətin yeni redaksiyası https://esimpro.pro/privacy ünvanında dərc olunur. Redaksiya tarixi səhifənin yuxarısındadır.",
    ],
  },
];

const refundRu: LegalBlock[] = [
  {
    title: "1. Что можно вернуть",
    paragraphs: [
      "Цифровой пакет eSIM — это профиль мобильного интернета. Деньги возвращаются, если профиль ещё не активирован и не был использован: трафик не расходовался и профиль не установлен на телефон.",
      "Срок обращения — 14 календарных дней с даты оплаты. Письмо на support@esimpro.pro должно содержать номер заказа, email или идентификатор аккаунта и причину.",
    ],
  },
  {
    title: "2. Когда возврат не делается",
    paragraphs: [
      "После успешной установки профиля на устройство услуга считается оказанной. Возврат также не делается, если пакет уже активировался в сети, часть трафика израсходована, истёк срок действия или профиль удалён после установки.",
      "Оплата не делает несовместимый или заблокированный телефон совместимым с eSIM. Если несовместимость была указана до оплаты, это не основание для возврата после установки.",
    ],
  },
  {
    title: "3. Как рассматривается обращение",
    paragraphs: [
      "Concierge Pro MMC, Баку, Азербайджан, VÖEN 1703105141, рассматривает обращение в течение 10 рабочих дней. Мы проверяем статус профиля у поставщика связи: не установлен, не активирован и без расхода трафика.",
      "Одобренный возврат отправляется на ту же банковскую карту, которой оплачен заказ. Срок зачисления определяет банк-эмитент, обычно до 10 рабочих дней после нашего подтверждения. Напишите на support@esimpro.pro, если срок прошёл, а суммы на карте нет.",
    ],
  },
  {
    title: "4. Отмена до установки",
    paragraphs: [
      "До установки профиля заказ можно отменить тем же письмом. Неактивированный ваучер турагентства возвращается в пределах тех же 14 дней, если код ещё не был погашен.",
      "Эта политика опубликована на https://esimpro.pro/refund и действует вместе с условиями использования.",
    ],
  },
];

const refundEn: LegalBlock[] = [
  {
    title: "1. What can be refunded",
    paragraphs: [
      "An eSIM data plan is a digital profile. The fee is refunded when the profile has not been activated and has not been used: no data was consumed and the profile was not installed on a phone.",
      "The request window is 14 calendar days from the payment date. Email support@esimpro.pro with the order number, the account email or ID, and the reason.",
    ],
  },
  {
    title: "2. When there is no refund",
    paragraphs: [
      "After the profile is installed on a device, the digital service has been provided. There is also no refund if the plan has already attached to a network, any data has been used, the validity has ended, or the profile was deleted after installation.",
      "Paying does not make an incompatible or locked phone support eSIM. Incompatibility that was shown before payment is not a refund reason after installation.",
    ],
  },
  {
    title: "3. How a request is reviewed",
    paragraphs: [
      "Concierge Pro MMC, Baku, Azerbaijan, VÖEN 1703105141, reviews the request within 10 business days. We check the profile with the connectivity partner: not installed, not activated, and with no data used.",
      "An approved refund is sent to the same bank card that paid for the order. The card issuer sets the posting time, usually up to 10 business days after our confirmation. Email support@esimpro.pro if that time has passed and the amount is not on the card.",
    ],
  },
  {
    title: "4. Cancellation before installation",
    paragraphs: [
      "Before the profile is installed, the order can be cancelled by the same email. An unused travel-agency voucher is refunded within the same 14 days if the code has not been redeemed.",
      "This policy is published at https://esimpro.pro/refund and applies together with the Terms of Use.",
    ],
  },
];

const refundAz: LegalBlock[] = [
  {
    title: "1. Nəyi qaytarmaq olar",
    paragraphs: [
      "eSIM paketi rəqəmsal profildir. Vəsait profil hələ aktiv edilməyibsə və istifadə olunmayıbsa qaytarılır: trafik sərf edilməyib və profil telefona quraşdırılmayıb.",
      "Müraciət müddəti ödəniş tarixindən 14 təqvim günüdür. support@esimpro.pro ünvanına sifariş nömrəsi, hesabın emaili və ya ID-si və səbəb yazın.",
    ],
  },
  {
    title: "2. Nə vaxt qaytarılmır",
    paragraphs: [
      "Profil cihaza uğurla quraşdırıldıqdan sonra rəqəmsal xidmət göstərilmiş sayılır. Plan artıq şəbəkəyə qoşulubsa, trafikin bir hissəsi sərf olunubsa, müddət bitibsə və ya profil quraşdırmadan sonra silinibsə, vəsait qaytarılmır.",
      "Ödəniş uyğunsuz və ya kilidli telefonu eSIM-ə uyğun etmir. Ödənişdən əvvəl göstərilmiş uyğunsuzluq quraşdırmadan sonra geri qaytarma əsası deyil.",
    ],
  },
  {
    title: "3. Müraciət necə baxılır",
    paragraphs: [
      "Concierge Pro MMC, Bakı, Azərbaycan, VÖEN 1703105141, müraciətə 10 iş günü ərzində baxır. Profilin statusunu əlaqə tərəfdaşında yoxlayırıq: quraşdırılmayıb, aktiv edilməyib və trafik sərf olunmayıb.",
      "Təsdiqlənmiş geri qaytarma sifarişi ödəmiş həmin bank kartına göndərilir. Karta düşmə müddətini emitent bank müəyyən edir, adətən təsdiqimizdən sonra 10 iş gününədək. Müddət keçibsə və məbləğ kartda yoxdursa, support@esimpro.pro ünvanına yazın.",
    ],
  },
  {
    title: "4. Quraşdırmadan əvvəl ləğv",
    paragraphs: [
      "Profil quraşdırılmamışdan əvvəl sifarişi eyni məktubla ləğv etmək olar. İstifadə olunmamış turagentlik vauçeri, kod hələ bağlanmayıbsa, eyni 14 gün ərzində qaytarılır.",
      "Bu siyasət https://esimpro.pro/refund ünvanında dərc olunur və istifadə şərtləri ilə birlikdə qüvvədədir.",
    ],
  },
];

const termsKz: LegalBlock[] = [
  {
    title: "1. Қызмет",
    paragraphs: [
      "ESIM PRO — цифрлық SIM-карта қызметі. esimpro.pro сайты мен мобильді қолданба сапарға мобильді интернет пакетін таңдауға, оны картамен төлеуге немесе турагенттік ваучерін іске қосуға және eSIM профилін үйлесімді телефонға орнатуға мүмкіндік береді.",
      "Пакет мобильді интернет береді. Қарапайым дауыстық минуттар мен SMS, төлем экранында тікелей көрсетілмесе, пакетке кірмейді.",
    ],
  },
  {
    title: "2. Қызметті кім көрсетеді",
    paragraphs: [
      "Қызметті Concierge Pro MMC, Баку, Әзірбайжан, VÖEN 1703105141, ESIM PRO брендімен көрсетеді. Бұл деректемелер esimpro.pro сайтының төменгі бөлігінде жарияланған және сұрау бойынша support@esimpro.pro мекенжайына жіберіледі.",
      "Тапсырыс, орнату және ваучерлер бойынша support@esimpro.pro мекенжайына жазыңыз.",
    ],
  },
  {
    title: "3. Қызмет кімге қолжетімді",
    paragraphs: [
      "Қызметті 18 жастан бастап немесе заңды өкілдің келісімімен пайдалануға болады. Телефон eSIM-ді қолдауы және бөгде профильдерге бұғатталмауы тиіс.",
      "Желінің қолжетімділігі елге, жергілікті серіктеске және телефон моделіне байланысты. Төлем алдында қолданба таңдалған пакеттің қамтуын көрсетеді.",
    ],
  },
  {
    title: "4. Пакеттер, төлем және ваучерлер",
    paragraphs: [
      "Сайтта АҚШ долларымен бастапқы пакеттер көрсетілген: ел, гигабайтпен деректер көлемі және мерзім. Қорытынды баға мен қамту ақша алынбай тұрып расталады. Төлем Visa және Mastercard банк карталарымен, соның ішінде Apple Pay және Google Pay арқылы қабылданады. Төлемді эквайер-банк жүргізеді. Біз картаның толық нөмірін және CVC-ті сақтамаймыз.",
      "Турагенттік ваучері — нақты пакетке арналған код. Ваучерде басқаша айтылмаса, код бір реттік. Кодты ақшаға айырбастауға болмайды. Үйлесімсіз немесе бұғатталған телефон төлем фактісінен үйлесімді бола алмайды.",
    ],
  },
  {
    title: "5. Орнату",
    paragraphs: [
      "Төлемнен немесе ваучерді іске қосқаннан кейін профиль қолданбадан орнатылады. Кейбір телефондар ұялы желіні қосуды растауды сұрайды. Орнату үшін интернет, әдетте Wi‑Fi керек.",
      "Пакет сипаттамасында басқаша көрсетілмесе, бір профиль бір құрылғыға арналған. Профильді телефоннан жою пайдаланылмаған трафикті қайтармайды және оны басқа аппаратқа көшірмейді.",
    ],
  },
  {
    title: "6. Желі және рұқсат етілген пайдалану",
    paragraphs: [
      "Жылдамдық пен қамту жергілікті операторға, жергілікті жерге, желі жүктемесіне және телефон баптауларына байланысты. Нақты жылдамдыққа кепілдік берілмейді.",
      "Трафикті қайта сатуға, пакетті ережелерді айналып өтіп тұрақты үй арнасы ретінде пайдалануға, бөтен ваучерлерді іріктеуге және болу елінің заңын бұзуға болмайды. Пайдалану желіге немесе басқа клиенттерге қауіп төндірсе, профильді тоқтата аламыз.",
    ],
  },
  {
    title: "7. Қайтару",
    paragraphs: [
      "Іске қосылмаған ваучерді және профилі телефонға әлі орнатылмаған төленген пакетті қайтаруға болады. Сатып алғаннан кейін 14 күн ішінде support@esimpro.pro мекенжайына жазыңыз.",
      "Профиль сәтті орнатылғаннан кейін цифрлық қызмет көрсетілді деп есептеледі және төлем қайтарылмайды. Ерекшелік — орнату біздің кінәмізден сәтсіз болып, профиль пайдаланылмаған жағдай. Толық тәртіп https://esimpro.pro/refund бетінде жарияланған. Қайтарымның картаға түсу мерзімі банкке байланысты.",
    ],
  },
  {
    title: "8. Жауапкершілік",
    paragraphs: [
      "Қызмет сапарларға арналған және шұғыл байланысты алмастырмайды. Қолданылатын құқық рұқсат ететін шекте біз жергілікті операторлар желісінің іркілісіне, өндірушінің құрылғыны бұғаттауына және интернеттің болмауынан болған залалға жауап бермейміз.",
      "Бұл шарттар еліңіздің заңы бойынша бас тартуға болмайтын құқықтарды шектемейді.",
    ],
  },
  {
    title: "9. Өзгерістер және байланыс",
    paragraphs: [
      "Жаңа редакция https://esimpro.pro/terms бетінде жарияланады және жарияланғаннан кейінгі сатып алуларға қолданылады. Заң өзгерісті талап етпесе, төленіп қойған пакетке сатып алу кезіндегі шарттар қолданылады.",
      "Қолдау: support@esimpro.pro. Сайт: https://esimpro.pro.",
    ],
  },
];

const privacyKz: LegalBlock[] = [
  {
    title: "1. Деректерге кім жауапты",
    paragraphs: [
      "ESIM PRO қызметінің дербес деректер операторы — Concierge Pro MMC, Баку, Әзірбайжан, VÖEN 1703105141, сайт esimpro.pro. Деректер бойынша support@esimpro.pro мекенжайына жазыңыз. Деректемелер сайттың төменгі бөлігінде жарияланған.",
    ],
  },
  {
    title: "2. Қандай деректерді өңдейміз",
    paragraphs: [
      "Аккаунт деректері: аты-жөніңіз, егер көрсетсеңіз, электрондық пошта және интерфейс тілі. Тапсырыс деректері: ел, пакет, сома, төлем мәртебесі, ваучер коды және тапсырыс нөмірі.",
      "Орнатуға қажет құрылғы деректері: модель, eSIM қолдауы туралы мәлімет және телефон жүйесі хабарлайтын профиль идентификаторлары. EID-ді тек үйлесімділікті өзіңіз тексеріп, қолдауға жіберсеңіз көреміз. Контактілер тізімін, фотоларды және хат алмасуды оқымаймыз.",
      "Сайттың техникалық деректері: IP-мекенжай, браузер түрі, тіл және ашқан беттеріңіз. Олар сайттың ашылуы және ақауларды талдау үшін керек.",
    ],
  },
  {
    title: "3. Мұны не үшін істейміз",
    paragraphs: [
      "Шартты жасау және орындау үшін: пакетті сату, ваучерді қабылдау, eSIM профилін беру және қолдауға жауап беру. Кодтармен алаяқтықтан қорғау үшін. Заң төлем есебін талап етсе, сол міндетті орындау үшін.",
      "Тапсырыс мәртебесі туралы хаттар қызметтің өзіне жатады. Жеке келісімсіз жарнама жібермейміз.",
    ],
  },
  {
    title: "4. Төлемдер",
    paragraphs: [
      "Картаны төлем провайдері қабылдайды. Біздің серверлерде сома, валюта, төлем мәртебесі және провайдер қайтарса, карта маскасы қалады. Картаның толық нөмірін және CVC-ті сақтамаймыз.",
    ],
  },
  {
    title: "5. Деректерді кімге береміз",
    paragraphs: [
      "Төлем провайдеріне — есептен шығару үшін. Пакет еліндегі байланыс серіктесіне — eSIM-сіз жұмыс істемейтін көлем мен профильдің техникалық деректері. Хостинг пен пошта қызметіне — сайт, қолданба және қолдау жұмыс істеуі үшін.",
      "Деректерді сатпаймыз. Мемлекеттік органдарға тек заң талап етсе береміз.",
    ],
  },
  {
    title: "6. Сақтау мерзімі",
    paragraphs: [
      "Тапсырыс пен оған қатысты хат алмасуды қызмет, қайтару және бухгалтерлік міндеттер аяқталғанша сақтаймыз, содан кейін жоямыз немесе иесіздендіреміз. Сайт журналдарын қысқарақ, әдетте 12 айдан аспайтын мерзімге сақтаймыз, егер инцидентті талдау ұзағырақ мерзімді қажет етпесе.",
    ],
  },
  {
    title: "7. Сіздің құқықтарыңыз",
    paragraphs: [
      "Деректердің көшірмесін, түзетуді, жоюды немесе өңдеуді шектеуді сұрауға, сондай-ақ заңды мүддемізге негізделген өңдеуге қарсылық білдіруге болады. Сұрауды support@esimpro.pro мекенжайына жіберіңіз. Жәшіктің сіздікі екенін растауыңызды сұрауымыз мүмкін.",
      "Еліңіздің заңы қадағалау органына жүгіну құқығын берсе, бұл жол ашық қалады.",
    ],
  },
  {
    title: "8. Балалар және жаңартулар",
    paragraphs: [
      "Қызмет 18 жасқа толмаған балаларға арналмаған және олардың деректерін әдейі жинамаймыз.",
      "Саясаттың жаңа редакциясы https://esimpro.pro/privacy бетінде жарияланады. Редакция күні беттің жоғарғы жағында көрсетілген.",
    ],
  },
];

const refundKz: LegalBlock[] = [
  {
    title: "1. Нені қайтаруға болады",
    paragraphs: [
      "eSIM цифрлық пакеті — мобильді интернет профилі. Профиль әлі іске қосылмаған және пайдаланылмаған болса, ақша қайтарылады: трафик жұмсалмаған және профиль телефонға орнатылмаған.",
      "Өтініш мерзімі — төлем күнінен бастап 14 күнтізбелік күн. support@esimpro.pro мекенжайына жазылған хатта тапсырыс нөмірі, аккаунт email-і немесе идентификаторы және себебі болуы тиіс.",
    ],
  },
  {
    title: "2. Қайтару қашан жасалмайды",
    paragraphs: [
      "Профиль құрылғыға сәтті орнатылғаннан кейін қызмет көрсетілді деп есептеледі. Пакет желіге қосылып үлгерсе, трафиктің бір бөлігі жұмсалса, мерзім өтіп кетсе немесе профиль орнатылғаннан кейін жойылса, қаражат қайтарылмайды.",
      "Төлем үйлесімсіз немесе бұғатталған телефонды eSIM-ге үйлесімді етпейді. Төлемге дейін көрсетілген үйлесімсіздік орнатқаннан кейін қайтаруға негіз бола алмайды.",
    ],
  },
  {
    title: "3. Өтініш қалай қаралады",
    paragraphs: [
      "Concierge Pro MMC, Баку, Әзірбайжан, VÖEN 1703105141, өтінішті 10 жұмыс күні ішінде қарайды. Профиль мәртебесін байланыс жеткізушісінен тексереміз: орнатылмаған, іске қосылмаған және трафик жұмсалмаған.",
      "Мақұлданған қайтарым тапсырысты төлеген сол банк картасына жіберіледі. Картаға түсу мерзімін эмитент-банк белгілейді, әдетте біздің растауымыздан кейін 10 жұмыс күніне дейін. Мерзім өтіп, сома картада болмаса, support@esimpro.pro мекенжайына жазыңыз.",
    ],
  },
  {
    title: "4. Орнатқанға дейін болдырмау",
    paragraphs: [
      "Профиль орнатылмай тұрып тапсырысты сол хатпен болдырмауға болады. Іске қосылмаған турагенттік ваучері, код әлі өтелмесе, сол 14 күн ішінде қайтарылады.",
      "Бұл саясат https://esimpro.pro/refund бетінде жарияланған және пайдалану шарттарымен бірге қолданылады.",
    ],
  },
];

const termsUz: LegalBlock[] = [
  {
    title: "1. Xizmat",
    paragraphs: [
      "ESIM PRO — raqamli SIM-karta xizmati. esimpro.pro sayti va mobil ilova sayohat uchun mobil internet paketini tanlash, uni karta bilan to‘lash yoki turagentlik vaucherini faollashtirish va eSIM profilini mos telefonga o‘rnatish imkonini beradi.",
      "Paket mobil internet beradi. Oddiy ovozli daqiqalar va SMS, to‘lov ekranida to‘g‘ridan-to‘g‘ri yozilmagan bo‘lsa, paketga kirmaydi.",
    ],
  },
  {
    title: "2. Xizmatni kim ko‘rsatadi",
    paragraphs: [
      "Xizmatni Concierge Pro MMC, Boku, Ozarbayjon, VÖEN 1703105141, ESIM PRO brendi ostida ko‘rsatadi. Bu rekvizitlar esimpro.pro saytining pastki qismida e’lon qilingan va so‘rov bo‘yicha support@esimpro.pro manziliga yuboriladi.",
      "Buyurtma, o‘rnatish va vaucherlar bo‘yicha support@esimpro.pro manziliga yozing.",
    ],
  },
  {
    title: "3. Xizmat kim uchun ochiq",
    paragraphs: [
      "Xizmatdan 18 yoshdan yoki qonuniy vakil roziligi bilan foydalanish mumkin. Telefon eSIM-ni qo‘llab-quvvatlashi va begona profillarga qulflanmagan bo‘lishi kerak.",
      "Tarmoq mavjudligi mamlakat, mahalliy hamkor va telefon modeliga bog‘liq. To‘lovdan oldin ilova tanlangan paket qamrovini ko‘rsatadi.",
    ],
  },
  {
    title: "4. Paketlar, to‘lov va vaucherlar",
    paragraphs: [
      "Saytda AQSH dollaridagi boshlang‘ich paketlar ko‘rsatilgan: mamlakat, gigabaytdagi ma’lumot hajmi va muddat. Yakuniy narx va qamrov mablag‘ yechilishidan oldin tasdiqlanadi. To‘lov Visa va Mastercard bank kartalari bilan, jumladan Apple Pay va Google Pay orqali qabul qilinadi. To‘lovni ekvayer-bank o‘tkazadi. Biz karta to‘liq raqami va CVC-ni saqlamaymiz.",
      "Turagentlik vaucheri — aniq paket uchun kod. Vaucherda boshqacha aytilmagan bo‘lsa, kod bir martalik. Kodni pulga almashtirib bo‘lmaydi. Mos kelmaydigan yoki qulflangan telefon to‘lov fakti tufayli mos bo‘lib qolmaydi.",
    ],
  },
  {
    title: "5. O‘rnatish",
    paragraphs: [
      "To‘lov yoki vaucher faollashtirilgandan keyin profil ilovadan o‘rnatiladi. Ayrim telefonlar uyali liniyani qo‘shishni tasdiqlashni so‘raydi. O‘rnatish uchun internet, odatda Wi‑Fi kerak.",
      "Paket tavsifida boshqacha ko‘rsatilmagan bo‘lsa, bitta profil bitta qurilma uchun. Profilni telefondan o‘chirish foydalanilmagan trafikni qaytarmaydi va uni boshqa apparatga ko‘chirmaydi.",
    ],
  },
  {
    title: "6. Tarmoq va ruxsat etilgan foydalanish",
    paragraphs: [
      "Tezlik va qamrov mahalliy operator, joy, tarmoq yuklamasi va telefon sozlamalariga bog‘liq. Aniq tezlikka kafolat berilmaydi.",
      "Trafikni qayta sotish, paketni qoidalarni chetlab o‘tib doimiy uy kanali sifatida ishlatish, begona vaucherlarni taxmin qilish va bo‘lib turgan mamlakat qonunini buzish mumkin emas. Foydalanish tarmoq yoki boshqa mijozlar uchun xavf tug‘dirsa, profilni to‘xtatishimiz mumkin.",
    ],
  },
  {
    title: "7. Qaytarish",
    paragraphs: [
      "Faollashtirilmagan vaucher va profili hali telefonga o‘rnatilmagan to‘langan paketni qaytarish mumkin. Xariddan keyin 14 kun ichida support@esimpro.pro manziliga yozing.",
      "Profil muvaffaqiyatli o‘rnatilgandan so‘ng raqamli xizmat ko‘rsatilgan hisoblanadi va to‘lov qaytarilmaydi. Istisno — o‘rnatish bizning aybimiz bilan amalga oshmagan va profil umuman ishlatilmagan. To‘liq tartib https://esimpro.pro/refund sahifasida e’lon qilingan. Qaytarmaning kartaga tushish muddati bankka bog‘liq.",
    ],
  },
  {
    title: "8. Javobgarlik",
    paragraphs: [
      "Xizmat sayohatlar uchun mo‘ljallangan va favqulodda aloqani almashtirmaydi. Qo‘llaniladigan huquq ruxsat bergan doirada mahalliy operatorlar tarmog‘ining uzilishi, ishlab chiqaruvchining qurilmani qulflashi va internet yo‘qligidan kelib chiqqan zarar uchun javob bermaymiz.",
      "Bu shartlar mamlakatingiz qonuni bo‘yicha voz kechib bo‘lmaydigan huquqlarni cheklamaydi.",
    ],
  },
  {
    title: "9. O‘zgarishlar va aloqa",
    paragraphs: [
      "Yangi tahrir https://esimpro.pro/terms sahifasida e’lon qilinadi va e’londan keyingi xaridlarga tatbiq etiladi. Qonun o‘zgarishni talab qilmasa, allaqachon to‘langan paketga xarid paytidagi shartlar tatbiq etiladi.",
      "Qo‘llab-quvvatlash: support@esimpro.pro. Sayt: https://esimpro.pro.",
    ],
  },
];

const privacyUz: LegalBlock[] = [
  {
    title: "1. Ma’lumotlar uchun kim javobgar",
    paragraphs: [
      "ESIM PRO xizmatining shaxsiy ma’lumotlar operatori — Concierge Pro MMC, Boku, Ozarbayjon, VÖEN 1703105141, sayt esimpro.pro. Ma’lumotlar bo‘yicha support@esimpro.pro manziliga yozing. Rekvizitlar saytning pastki qismida e’lon qilingan.",
    ],
  },
  {
    title: "2. Qanday ma’lumotlarni qayta ishlaymiz",
    paragraphs: [
      "Hisob ma’lumotlari: ismingiz, agar ko‘rsatgan bo‘lsangiz, elektron pochta va interfeys tili. Buyurtma ma’lumotlari: mamlakat, paket, summa, to‘lov holati, vaucher kodi va buyurtma raqami.",
      "O‘rnatish uchun kerak qurilma ma’lumotlari: model, eSIM qo‘llab-quvvatlashi haqidagi ma’lumot va telefon tizimi xabar qiladigan profil identifikatorlari. EID-ni faqat moslikni o‘zingiz tekshirib, qo‘llab-quvvatlashga yuborganingizda ko‘ramiz. Kontaktlar ro‘yxati, suratlar va yozishmalarni o‘qimaymiz.",
      "Saytning texnik ma’lumotlari: IP-manzil, brauzer turi, til va ochgan sahifalaringiz. Ular sayt ochilishi va nosozliklarni tahlil qilish uchun kerak.",
    ],
  },
  {
    title: "3. Buni nima uchun qilamiz",
    paragraphs: [
      "Shartnomani tuzish va bajarish uchun: paket sotish, vaucherni qabul qilish, eSIM profilini berish va qo‘llab-quvvatlashga javob yozish. Kodlar bilan firibgarlikdan himoya qilish uchun. Qonun to‘lov hisobini talab qilsa, shu majburiyatni bajarish uchun.",
      "Buyurtma holati haqidagi xatlar xizmatning o‘ziga tegishli. Alohida roziliksiz reklama yubormaymiz.",
    ],
  },
  {
    title: "4. To‘lovlar",
    paragraphs: [
      "Kartani to‘lov provayderi qabul qiladi. Bizning serverlarimizda summa, valyuta, to‘lov holati va provayder qaytarsa, karta niqobi qoladi. Karta to‘liq raqami va CVC-ni saqlamaymiz.",
    ],
  },
  {
    title: "5. Ma’lumotlarni kimga beramiz",
    paragraphs: [
      "To‘lov provayderiga — yechib olish uchun. Paket mamlakatidagi aloqa hamkoriga — eSIM-siz ishlamaydigan hajm va profilning texnik ma’lumotlari. Xosting va pochta xizmatiga — sayt, ilova va qo‘llab-quvvatlash ishlashi uchun.",
      "Ma’lumotlarni sotmaymiz. Davlat organlariga faqat qonun talab qilsa beramiz.",
    ],
  },
  {
    title: "6. Saqlash muddati",
    paragraphs: [
      "Buyurtma va unga oid yozishmani xizmat, qaytarish va buxgalteriya majburiyatlari tugaguncha saqlaymiz, so‘ng o‘chiramiz yoki shaxssizlantiramiz. Sayt jurnallarini qisqaroq, odatda 12 oydan oshmaydigan muddat saqlaymiz, agar hodisani tahlil qilish uzoqroq muddatni talab qilmasa.",
    ],
  },
  {
    title: "7. Sizning huquqlaringiz",
    paragraphs: [
      "Ma’lumotlar nusxasini, tuzatishni, o‘chirishni yoki qayta ishlashni cheklashni so‘rashingiz, shuningdek qonuniy manfaatimizga asoslangan qayta ishlashga e’tiroz bildirish mumkin. So‘rovni support@esimpro.pro manziliga yuboring. Qutining sizga tegishli ekanini tasdiqlashingizni so‘rashimiz mumkin.",
      "Mamlakatingiz qonuni nazorat organiga murojaat huquqini bersa, bu yo‘l ochiq qoladi.",
    ],
  },
  {
    title: "8. Bolalar va yangilanishlar",
    paragraphs: [
      "Xizmat 18 yoshga to‘lmagan bolalar uchun mo‘ljallanmagan va ularning ma’lumotlarini ataylab yig‘maymiz.",
      "Siyosatning yangi tahriri https://esimpro.pro/privacy sahifasida e’lon qilinadi. Tahrir sanasi sahifaning yuqori qismida ko‘rsatilgan.",
    ],
  },
];

const refundUz: LegalBlock[] = [
  {
    title: "1. Nimani qaytarish mumkin",
    paragraphs: [
      "eSIM raqamli paketi — mobil internet profili. Profil hali faollashtirilmagan va ishlatilmagan bo‘lsa, pul qaytariladi: trafik sarflanmagan va profil telefonga o‘rnatilmagan.",
      "Murojaat muddati — to‘lov sanasidan 14 kalendar kun. support@esimpro.pro manziliga yozilgan xatda buyurtma raqami, hisob emaili yoki identifikatori va sabab bo‘lishi kerak.",
    ],
  },
  {
    title: "2. Qachon qaytarilmaydi",
    paragraphs: [
      "Profil qurilmaga muvaffaqiyatli o‘rnatilgandan so‘ng xizmat ko‘rsatilgan hisoblanadi. Paket allaqachon tarmoqqa ulangan bo‘lsa, trafikning bir qismi sarflangan bo‘lsa, muddat tugagan bo‘lsa yoki profil o‘rnatilgandan keyin o‘chirilgan bo‘lsa, mablag‘ qaytarilmaydi.",
      "To‘lov mos kelmaydigan yoki qulflangan telefonni eSIM-ga mos qilmaydi. To‘lovdan oldin ko‘rsatilgan mos kelmaslik o‘rnatishdan keyin qaytarish uchun asos emas.",
    ],
  },
  {
    title: "3. Murojaat qanday ko‘rib chiqiladi",
    paragraphs: [
      "Concierge Pro MMC, Boku, Ozarbayjon, VÖEN 1703105141, murojaatni 10 ish kuni ichida ko‘rib chiqadi. Profil holatini aloqa yetkazib beruvchisida tekshiramiz: o‘rnatilmagan, faollashtirilmagan va trafik sarflanmagan.",
      "Tasdiqlangan qaytarma buyurtmani to‘lagan o‘sha bank kartasiga yuboriladi. Kartaga tushish muddatini emitent-bank belgilaydi, odatda tasdig‘imizdan keyin 10 ish kunigacha. Muddat o‘tib, summa kartada bo‘lmasa, support@esimpro.pro manziliga yozing.",
    ],
  },
  {
    title: "4. O‘rnatishdan oldin bekor qilish",
    paragraphs: [
      "Profil o‘rnatilmasidan oldin buyurtmani o‘sha xat bilan bekor qilish mumkin. Faollashtirilmagan turagentlik vaucheri, kod hali ishlatilmagan bo‘lsa, o‘sha 14 kun ichida qaytariladi.",
      "Bu siyosat https://esimpro.pro/refund sahifasida e’lon qilingan va foydalanish shartlari bilan birga amal qiladi.",
    ],
  },
];

export const legalDocuments: Record<Locale, { terms: LegalBlock[]; privacy: LegalBlock[]; refund: LegalBlock[] }> = {
  ru: { terms: termsRu, privacy: privacyRu, refund: refundRu },
  en: { terms: termsEn, privacy: privacyEn, refund: refundEn },
  az: { terms: termsAz, privacy: privacyAz, refund: refundAz },
  kz: { terms: termsKz, privacy: privacyKz, refund: refundKz },
  uz: { terms: termsUz, privacy: privacyUz, refund: refundUz },
};
