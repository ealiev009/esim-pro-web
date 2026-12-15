import type { Locale } from "@/lib/i18n";

export type DeviceId = "iphone" | "samsung" | "pixel" | "xiaomi";

export type GuideStep = {
  title: string;
  text: string;
  path?: string[];
};

export type SetupGuide = {
  title: string;
  lead: string;
  devices: { id: DeviceId; label: string }[];
  beforeTitle: string;
  before: string[];
  installTitle: string;
  installLead: string;
  install: Record<DeviceId, GuideStep[]>;
  arrivalTitle: string;
  arrivalLead: string;
  arrival: GuideStep[];
  fixTitle: string;
  fixLead: string;
  fix: GuideStep[];
  moreTitle: string;
  more: { q: string; a: string }[];
  whatsapp: string;
  whatsappMessage: string;
};

const devices = {
  ru: [
    { id: "iphone" as const, label: "iPhone" },
    { id: "samsung" as const, label: "Samsung" },
    { id: "pixel" as const, label: "Pixel" },
    { id: "xiaomi" as const, label: "Xiaomi" },
  ],
  en: [
    { id: "iphone" as const, label: "iPhone" },
    { id: "samsung" as const, label: "Samsung" },
    { id: "pixel" as const, label: "Pixel" },
    { id: "xiaomi" as const, label: "Xiaomi" },
  ],
  az: [
    { id: "iphone" as const, label: "iPhone" },
    { id: "samsung" as const, label: "Samsung" },
    { id: "pixel" as const, label: "Pixel" },
    { id: "xiaomi" as const, label: "Xiaomi" },
  ],
  kz: [
    { id: "iphone" as const, label: "iPhone" },
    { id: "samsung" as const, label: "Samsung" },
    { id: "pixel" as const, label: "Pixel" },
    { id: "xiaomi" as const, label: "Xiaomi" },
  ],
  uz: [
    { id: "iphone" as const, label: "iPhone" },
    { id: "samsung" as const, label: "Samsung" },
    { id: "pixel" as const, label: "Pixel" },
    { id: "xiaomi" as const, label: "Xiaomi" },
  ],
};

const ru: SetupGuide = {
  title: "Установка eSIM",
  lead: "Поставьте профиль дома по Wi‑Fi. Интернет включите уже в стране поездки. Названия пунктов могут чуть отличаться на вашей версии системы.",
  devices: devices.ru,
  beforeTitle: "До поездки",
  before: [
    "Ставьте eSIM по Wi‑Fi, пока вы ещё дома. В аэропорту это делать неудобно.",
    "Срок пакета начинается при первом подключении в стране назначения, а не в момент оплаты.",
    "Дома у новой линии может не быть сети. Это нормально: пакет работает в стране поездки.",
    "QR ставится один раз. Не удаляйте eSIM с телефона: тот же код второй раз не примется.",
    "Звонки и SMS остаются на вашей SIM. eSIM нужна только для интернета.",
    "Следующий пакет той же страны добавляется на эту eSIM. Для другой страны нужна своя карта.",
  ],
  installTitle: "Поставьте eSIM",
  installLead: "Около двух минут. Линию назовите ESIM PRO, а для звонков оставьте свой номер.",
  install: {
    iphone: [
      { title: "Добавьте eSIM", text: "Откройте QR на другом экране и отсканируйте его. Либо в письме на этом iPhone нажмите установку, если телефон её предлагает.", path: ["Настройки", "Сотовая связь", "Добавить eSIM", "Использовать QR-код"] },
      { title: "Назовите линию", text: "Новую линию назовите ESIM PRO. Звонки и сообщения оставьте на своём номере. Переключение сотовых данных выключите, чтобы телефон не ушёл на домашнюю SIM." },
      { title: "Если QR не читается", text: "На экране сканирования выберите ввод вручную и перенесите адрес SM-DP+ и код активации из письма.", path: ["Настройки", "Сотовая связь", "Добавить eSIM", "Ввести данные вручную"] },
    ],
    samsung: [
      { title: "Добавьте eSIM", text: "Отсканируйте QR с другого экрана. Линию назовите ESIM PRO.", path: ["Настройки", "Подключения", "Диспетчер SIM-карт", "Добавить eSIM"] },
      { title: "Оставьте звонки на своём номере", text: "В диспетчере SIM выберите домашнюю SIM для звонков и сообщений. ESIM PRO пока можно не назначать для интернета: это сделаете после прилёта." },
    ],
    pixel: [
      { title: "Скачайте eSIM", text: "Отсканируйте QR. Если телефон предлагает скачать SIM вместо физической карты, выберите скачивание.", path: ["Настройки", "Сеть и интернет", "SIM-карты", "Добавить SIM"] },
      { title: "Назовите линию", text: "Назовите её ESIM PRO. Звонки оставьте на своём номере." },
    ],
    xiaomi: [
      { title: "Добавьте eSIM", text: "На HyperOS и MIUI путь почти один. Отсканируйте QR и подтвердите загрузку.", path: ["Настройки", "Мобильные сети", "eSIM", "Добавить eSIM"] },
      { title: "Назовите линию", text: "Назовите её ESIM PRO. Свой номер оставьте для звонков и SMS." },
    ],
  },
  arrivalTitle: "После прилёта",
  arrivalLead: "Две настройки включают интернет. Пока вы не в стране пакета, сеть может не появиться.",
  arrival: [
    { title: "Выберите ESIM PRO для интернета", text: "Мобильные данные должны идти через ESIM PRO, а не через вашу SIM. Автопереключение данных выключите." },
    { title: "Включите роуминг данных только на eSIM", text: "Местная сеть для eSIM считается роумингом, отдельной платы за это нет. На азербайджанской SIM роуминг данных оставьте выключенным, чтобы оператор ничего не списал." },
    { title: "Подождите минуту-две", text: "Выключите Wi‑Fi и откройте сайт. В аэропорту сеть иногда находится 5–10 минут. В строке состояния должны появиться имя сети и 4G или 5G." },
  ],
  fixTitle: "Если интернета нет",
  fixLead: "Идите по порядку. После каждого шага снова откройте сайт с выключенным Wi‑Fi.",
  fix: [
    { title: "Вы уже в стране пакета?", text: "eSIM подключается только там, куда куплен пакет. Дома и в другой стране сети не будет." },
    { title: "Выключите Wi‑Fi", text: "Пока Wi‑Fi включён, телефон не показывает, работает ли eSIM." },
    { title: "Ещё раз проверьте две настройки", text: "Интернет назначен на ESIM PRO, и роуминг данных включён только на этой линии." },
    { title: "Оставьте APN автоматическим", text: "Телефон обычно прописывает точку доступа сам. Меняйте APN только если поддержка пришлёт значение для вашего пакета." },
    { title: "Выберите сеть вручную", text: "Выключите автоматический выбор и отметьте одну из местных сетей. Если не соединяется, попробуйте соседнюю." },
    { title: "Перезапустите связь", text: "Включите авиарежим на 30 секунд и выключите. Если не помогло, перезагрузите телефон." },
    { title: "Напишите нам", text: "В WhatsApp отправьте номер заказа и снимок экрана сотовых настроек." },
  ],
  moreTitle: "Ещё",
  more: [
    { q: "QR пишет, что уже использован", a: "Код ставится один раз. Сначала проверьте, нет ли линии ESIM PRO уже в списке SIM. Если её нет, напишите в поддержку с номером заказа." },
    { q: "Я удалил eSIM", a: "Тот же QR снова не установится. Напишите номер заказа: посмотрим, можно ли выдать профиль заново." },
    { q: "Трафик заканчивается", a: "Купите следующий пакет той же страны на тот же email. Он добавится на установленную eSIM, новый QR не нужен. Другая страна ставится отдельной картой." },
    { q: "Будут ли звонки на мой номер?", a: "Да, если ваша SIM включена. Плату за входящие в роуминге определяет ваш оператор. Роуминг данных на ней держите выключенным." },
  ],
  whatsapp: "Написать в WhatsApp",
  whatsappMessage: "Здравствуйте! Нужна помощь с установкой ESIM PRO. Номер заказа: ",
};

const en: SetupGuide = {
  title: "Install the eSIM",
  lead: "Install the profile at home over Wi‑Fi. Turn the data on in the destination country. Menu names can differ slightly on your system version.",
  devices: devices.en,
  beforeTitle: "Before the trip",
  before: [
    "Install the eSIM over Wi‑Fi while you are still at home. An airport is a poor place for it.",
    "The plan starts at the first connection in the destination country, not when you pay.",
    "The new line may show no service at home. That is normal: the plan works in the trip country.",
    "A QR code installs once. Do not delete the eSIM: the same code will not be accepted again.",
    "Calls and SMS stay on your SIM. The eSIM is only for data.",
    "The next plan for the same country is added to this eSIM. A different country needs its own card.",
  ],
  installTitle: "Install the eSIM",
  installLead: "About two minutes. Name the line ESIM PRO and keep your own number for calls.",
  install: {
    iphone: [
      { title: "Add the eSIM", text: "Open the QR on another screen and scan it. Or, in the email on this iPhone, tap the install button if the phone offers it.", path: ["Settings", "Cellular", "Add eSIM", "Use QR Code"] },
      { title: "Name the line", text: "Name the new line ESIM PRO. Leave calls and messages on your own number. Turn off Allow Cellular Data Switching so the phone does not fall back to your home SIM." },
      { title: "If the QR will not scan", text: "On the scan screen choose manual entry and copy the SM-DP+ address and activation code from the email.", path: ["Settings", "Cellular", "Add eSIM", "Enter Details Manually"] },
    ],
    samsung: [
      { title: "Add the eSIM", text: "Scan the QR from another screen. Name the line ESIM PRO.", path: ["Settings", "Connections", "SIM manager", "Add eSIM"] },
      { title: "Keep calls on your number", text: "In SIM manager, choose your home SIM for calls and messages. You can leave mobile data unset until you land." },
    ],
    pixel: [
      { title: "Download the eSIM", text: "Scan the QR. If the phone offers to download a SIM instead of using a physical card, choose download.", path: ["Settings", "Network & internet", "SIMs", "Add SIM"] },
      { title: "Name the line", text: "Name it ESIM PRO. Leave calls on your own number." },
    ],
    xiaomi: [
      { title: "Add the eSIM", text: "On HyperOS and MIUI the path is almost the same. Scan the QR and confirm the download.", path: ["Settings", "Mobile networks", "eSIM", "Add eSIM"] },
      { title: "Name the line", text: "Name it ESIM PRO. Keep your number for calls and SMS." },
    ],
  },
  arrivalTitle: "After you land",
  arrivalLead: "Two settings turn the data on. Until you are in the plan country, the network may not appear.",
  arrival: [
    { title: "Choose ESIM PRO for data", text: "Mobile data should go through ESIM PRO, not your SIM. Turn off automatic data switching." },
    { title: "Turn on data roaming only on the eSIM", text: "The local network counts as roaming for the eSIM, and there is no extra charge for that. Leave data roaming off on your Azerbaijan SIM so the operator does not bill you." },
    { title: "Wait a minute or two", text: "Turn Wi‑Fi off and open a site. At an airport the network can take 5–10 minutes. The status bar should show a network name and 4G or 5G." },
  ],
  fixTitle: "If there is no internet",
  fixLead: "Follow the steps in order. After each one, open a site again with Wi‑Fi off.",
  fix: [
    { title: "Are you in the plan country?", text: "The eSIM connects only where the plan was bought. At home, and in a different country, there will be no service." },
    { title: "Turn Wi‑Fi off", text: "While Wi‑Fi is on, the phone does not show whether the eSIM works." },
    { title: "Check the two settings again", text: "Data is assigned to ESIM PRO, and data roaming is on only for that line." },
    { title: "Leave the APN on automatic", text: "The phone usually fills the access point itself. Change the APN only if support sends a value for your plan." },
    { title: "Pick a network by hand", text: "Turn off automatic selection and choose one local network. If it does not connect, try the next one." },
    { title: "Restart the connection", text: "Turn airplane mode on for 30 seconds, then off. If that fails, restart the phone." },
    { title: "Write to us", text: "On WhatsApp send the order number and a screenshot of the cellular settings." },
  ],
  moreTitle: "More",
  more: [
    { q: "The QR says it was already used", a: "The code installs once. First check whether an ESIM PRO line is already in the SIM list. If it is not, write to support with the order number." },
    { q: "I deleted the eSIM", a: "The same QR will not install again. Send the order number and we will see whether a new profile can be issued." },
    { q: "The data is running out", a: "Buy the next plan for the same country with the same email. It is added to the installed eSIM. A new QR is not needed. A different country is a separate card." },
    { q: "Will calls still reach my number?", a: "Yes, if your SIM is on. Your operator sets the price of incoming roaming calls. Keep data roaming off on that SIM." },
  ],
  whatsapp: "Message on WhatsApp",
  whatsappMessage: "Hello! I need help installing ESIM PRO. Order number: ",
};

const az: SetupGuide = {
  ...en,
  title: "eSIM quraşdırılması",
  lead: "Profili evdə Wi‑Fi ilə quraşdırın. İnterneti səfər ölkəsində yandırın. Menyuların adı sistem versiyanızda bir az fərqli ola bilər.",
  devices: devices.az,
  beforeTitle: "Səfərdən əvvəl",
  before: [
    "eSIM-i hələ evdəykən Wi‑Fi ilə quraşdırın. Hava limanında bunu etmək əlverişsizdir.",
    "Paket müddəti ödəniş anında yox, təyinat ölkəsində ilk qoşulmada başlayır.",
    "Evdə yeni xəttin şəbəkəsi olmaya bilər. Bu normaldır: paket səfər ölkəsində işləyir.",
    "QR bir dəfə qurulur. eSIM-i telefondan silməyin: həmin kod ikinci dəfə qəbul olunmur.",
    "Zəng və SMS sizin SIM-də qalır. eSIM yalnız internet üçündür.",
    "Eyni ölkənin növbəti paketi bu eSIM-ə əlavə olunur. Başqa ölkə üçün öz kartı lazımdır.",
  ],
  installTitle: "eSIM-i quraşdırın",
  installLead: "Təxminən iki dəqiqə. Xətti ESIM PRO adlandırın, zənglər üçün öz nömrənizi saxlayın.",
  install: {
    iphone: [
      { title: "eSIM əlavə edin", text: "QR-kodu başqa ekranda açıb skan edin. Və ya bu iPhone-dakı məktubda telefon təklif edirsə, quraşdırma düyməsini basın.", path: ["Ayarlar", "Mobil şəbəkə", "eSIM əlavə et", "QR-kod istifadə et"] },
      { title: "Xətti adlandırın", text: "Yeni xətti ESIM PRO adlandırın. Zəng və mesajları öz nömrənizdə saxlayın. Mobil datanın avtomatik keçidini söndürün." },
      { title: "QR oxunmursa", text: "Skan ekranında əl ilə daxil etməni seçin və məktubdakı SM-DP+ ünvanını və aktivləşdirmə kodunu köçürün.", path: ["Ayarlar", "Mobil şəbəkə", "eSIM əlavə et", "Məlumatı əl ilə daxil et"] },
    ],
    samsung: [
      { title: "eSIM əlavə edin", text: "QR-kodu başqa ekrandan skan edin. Xətti ESIM PRO adlandırın.", path: ["Ayarlar", "Bağlantılar", "SIM meneceri", "eSIM əlavə et"] },
      { title: "Zəngləri öz nömrənizdə saxlayın", text: "SIM menecerində zəng və mesajlar üçün öz SIM-inizi seçin. İnterneti enişdən sonra təyin edə bilərsiniz." },
    ],
    pixel: [
      { title: "eSIM-i yükləyin", text: "QR-kodu skan edin. Telefon fiziki kart əvəzinə SIM yükləməyi təklif edirsə, yükləməni seçin.", path: ["Ayarlar", "Şəbəkə və internet", "SIM-lər", "SIM əlavə et"] },
      { title: "Xətti adlandırın", text: "Onu ESIM PRO adlandırın. Zəngləri öz nömrənizdə saxlayın." },
    ],
    xiaomi: [
      { title: "eSIM əlavə edin", text: "HyperOS və MIUI-də yol demək olar eynidir. QR-kodu skan edin və yükləməni təsdiqləyin.", path: ["Ayarlar", "Mobil şəbəkələr", "eSIM", "eSIM əlavə et"] },
      { title: "Xətti adlandırın", text: "Onu ESIM PRO adlandırın. Zəng və SMS üçün öz nömrənizi saxlayın." },
    ],
  },
  arrivalTitle: "Enişdən sonra",
  arrivalLead: "İnterneti iki ayar yandırır. Paket ölkəsində olmayanda şəbəkə görünməyə bilər.",
  arrival: [
    { title: "İnternet üçün ESIM PRO seçin", text: "Mobil data ESIM PRO-dan getməlidir, sizin SIM-dən yox. Avtomatik keçidi söndürün." },
    { title: "Data rouminqi yalnız eSIM-də yandırın", text: "Yerli şəbəkə eSIM üçün rouminq sayılır və buna görə əlavə haqq yoxdur. Azərbaycan SIM-ində data rouminqini söndürülmüş saxlayın." },
    { title: "Bir-iki dəqiqə gözləyin", text: "Wi‑Fi-ı söndürün və sayt açın. Hava limanında şəbəkə bəzən 5–10 dəqiqəyə tapılır. Status sətrində şəbəkə adı və 4G və ya 5G görünməlidir." },
  ],
  fixTitle: "İnternet yoxdursa",
  fixLead: "Sırayla gedin. Hər addımdan sonra Wi‑Fi söndürülmüş halda saytı yenidən açın.",
  fix: [
    { title: "Paket ölkəsindəsiniz?", text: "eSIM yalnız paketin alındığı yerdə qoşulur. Evdə və başqa ölkədə şəbəkə olmayacaq." },
    { title: "Wi‑Fi-ı söndürün", text: "Wi‑Fi yanılı olanda telefon eSIM-in işlədiyini göstərmir." },
    { title: "İki ayarı yenidən yoxlayın", text: "İnternet ESIM PRO-ya təyin olunub və data rouminqi yalnız bu xəttdə yanılıdır." },
    { title: "APN-i avtomatik saxlayın", text: "Telefon giriş nöqtəsini adətən özü yazır. APN-i yalnız dəstək paketiniz üçün dəyər göndərəndə dəyişin." },
    { title: "Şəbəkəni əl ilə seçin", text: "Avtomatik seçimi söndürün və yerli şəbəkələrdən birini işarələyin. Qoşulmasa, qonşusunu yoxlayın." },
    { title: "Bağlantını yenidən başladın", text: "Təyyarə rejimini 30 saniyə yandırın, sonra söndürün. Kömək etməsə, telefonu yenidən başladın." },
    { title: "Bizə yazın", text: "WhatsApp-da sifariş nömrəsini və mobil ayarların şəklini göndərin." },
  ],
  moreTitle: "Əlavə",
  more: [
    { q: "QR artıq istifadə olunduğunu yazır", a: "Kod bir dəfə qurulur. Əvvəlcə SIM siyahısında ESIM PRO xətti olub-olmadığına baxın. Yoxdursa, sifariş nömrəsi ilə dəstəyə yazın." },
    { q: "eSIM-i sildim", a: "Eyni QR yenidən qurulmayacaq. Sifariş nömrəsini yazın, profili yenidən vermək olub-olmadığına baxarıq." },
    { q: "Trafik bitir", a: "Eyni ölkənin növbəti paketini eyni email ilə alın. O, qurulmuş eSIM-ə əlavə olunur, yeni QR lazım deyil. Başqa ölkə ayrı kartdır." },
    { q: "Zənglər nömrəmə gələcək?", a: "Bəli, SIM-iniz yanılıdırsa. Rouminqdə gələn zənglərin haqqını operatorunuz müəyyən edir. Həmin SIM-də data rouminqini söndürülmüş saxlayın." },
  ],
  whatsapp: "WhatsApp-da yazın",
  whatsappMessage: "Salam! ESIM PRO quraşdırılması üçün kömək lazımdır. Sifariş nömrəsi: ",
};

const kz: SetupGuide = {
  ...en,
  title: "eSIM орнату",
  lead: "Профильді үйде Wi‑Fi арқылы орнатыңыз. Интернетті сапар елінде қосыңыз. Мәзір атаулары жүйе нұсқаңызда сәл өзгеше болуы мүмкін.",
  devices: devices.kz,
  beforeTitle: "Сапар алдында",
  before: [
    "eSIM-ді әлі үйде жүргенде Wi‑Fi арқылы орнатыңыз. Әуежайда мұны істеу ыңғайсыз.",
    "Пакет мерзімі төлем кезінде емес, баратын елдегі алғашқы қосылуда басталады.",
    "Үйде жаңа желінің байланысы болмауы мүмкін. Бұл қалыпты: пакет сапар елінде жұмыс істейді.",
    "QR бір рет орнатылады. eSIM-ді телефоннан жоймаңыз: сол код екінші рет қабылданбайды.",
    "Қоңырау мен SMS өз SIM-іңізде қалады. eSIM тек интернетке керек.",
    "Сол елдің келесі пакеті осы eSIM-ге қосылады. Басқа елге өз картасы керек.",
  ],
  installTitle: "eSIM-ді орнатыңыз",
  installLead: "Шамамен екі минут. Желіні ESIM PRO деп атаңыз, қоңырау үшін өз нөміріңізді қалдырыңыз.",
  install: {
    iphone: [
      { title: "eSIM қосыңыз", text: "QR-кодты басқа экранда ашып сканерлеңіз. Немесе осы iPhone-дағы хатта телефон ұсынса, орнату түймесін басыңыз.", path: ["Баптаулар", "Ұялы байланыс", "eSIM қосу", "QR-кодты пайдалану"] },
      { title: "Желіні атаңыз", text: "Жаңа желіні ESIM PRO деп атаңыз. Қоңырау мен хабарларды өз нөміріңізде қалдырыңыз. Деректердің автоматты ауысуын өшіріңіз." },
      { title: "QR оқылмаса", text: "Сканерлеу экранында қолмен енгізуді таңдап, хаттағы SM-DP+ мекенжайы мен белсендіру кодын көшіріңіз.", path: ["Баптаулар", "Ұялы байланыс", "eSIM қосу", "Деректерді қолмен енгізу"] },
    ],
    samsung: [
      { title: "eSIM қосыңыз", text: "QR-кодты басқа экраннан сканерлеңіз. Желіні ESIM PRO деп атаңыз.", path: ["Баптаулар", "Қосылымдар", "SIM менеджері", "eSIM қосу"] },
      { title: "Қоңырауды өз нөміріңізде қалдырыңыз", text: "SIM менеджерінде қоңырау мен хабар үшін өз SIM-іңізді таңдаңыз. Интернетті қонғаннан кейін тағайындауға болады." },
    ],
    pixel: [
      { title: "eSIM-ді жүктеңіз", text: "QR-кодты сканерлеңіз. Телефон физикалық карта орнына SIM жүктеуді ұсынса, жүктеуді таңдаңыз.", path: ["Баптаулар", "Желі және интернет", "SIM карталар", "SIM қосу"] },
      { title: "Желіні атаңыз", text: "Оны ESIM PRO деп атаңыз. Қоңырауды өз нөміріңізде қалдырыңыз." },
    ],
    xiaomi: [
      { title: "eSIM қосыңыз", text: "HyperOS және MIUI-де жол шамамен бірдей. QR-кодты сканерлеп, жүктеуді растаңыз.", path: ["Баптаулар", "Ұялы желілер", "eSIM", "eSIM қосу"] },
      { title: "Желіні атаңыз", text: "Оны ESIM PRO деп атаңыз. Қоңырау мен SMS үшін өз нөміріңізді қалдырыңыз." },
    ],
  },
  arrivalTitle: "Қонғаннан кейін",
  arrivalLead: "Интернетті екі баптау қосады. Пакет елінде болмасаңыз, желі көрінбеуі мүмкін.",
  arrival: [
    { title: "Интернет үшін ESIM PRO таңдаңыз", text: "Мобильді дерек ESIM PRO арқылы өтуі керек, өз SIM-іңіз арқылы емес. Автоматты ауысуды өшіріңіз." },
    { title: "Дерек роумингін тек eSIM-де қосыңыз", text: "Жергілікті желі eSIM үшін роуминг саналады, бұған қосымша төлем жоқ. Әзербайжан SIM-інде дерек роумингін өшірулі қалдырыңыз." },
    { title: "Бір-екі минут күтіңіз", text: "Wi‑Fi-ды өшіріп, сайт ашыңыз. Әуежайда желі кейде 5–10 минутта табылады. Күй жолағында желі аты және 4G не 5G көрінуі керек." },
  ],
  fixTitle: "Интернет болмаса",
  fixLead: "Ретімен орындаңыз. Әр қадамнан кейін Wi‑Fi өшірулі күйде сайтты қайта ашыңыз.",
  fix: [
    { title: "Пакет еліндесіз бе?", text: "eSIM тек пакет алынған жерде қосылады. Үйде және басқа елде желі болмайды." },
    { title: "Wi‑Fi-ды өшіріңіз", text: "Wi‑Fi қосулы кезде телефон eSIM жұмыс істеп тұрғанын көрсетпейді." },
    { title: "Екі баптауды қайта тексеріңіз", text: "Интернет ESIM PRO-ға тағайындалған және дерек роумингі тек осы желіде қосулы." },
    { title: "APN-ді автоматты қалдырыңыз", text: "Телефон кіру нүктесін әдетте өзі жазады. APN-ді тек қолдау пакетіңізге мән жібергенде өзгертіңіз." },
    { title: "Желіні қолмен таңдаңыз", text: "Автоматты таңдауды өшіріп, жергілікті желілердің бірін белгілеңіз. Қосылмаса, келесісін байқап көріңіз." },
    { title: "Байланысты қайта іске қосыңыз", text: "Ұшақ режимін 30 секунд қосып, өшіріңіз. Көмектеспесе, телефонды қайта қосыңыз." },
    { title: "Бізге жазыңыз", text: "WhatsApp-та тапсырыс нөмірін және ұялы баптаулардың суретін жіберіңіз." },
  ],
  moreTitle: "Тағы",
  more: [
    { q: "QR бұрын қолданылғанын жазады", a: "Код бір рет орнатылады. Алдымен SIM тізімінде ESIM PRO желісі бар-жоғын тексеріңіз. Жоқ болса, тапсырыс нөмірімен қолдауға жазыңыз." },
    { q: "eSIM-ді жойып алдым", a: "Сол QR қайта орнатылмайды. Тапсырыс нөмірін жазыңыз, профильді қайта беруге болатынын қараймыз." },
    { q: "Трафик бітіп барады", a: "Сол елдің келесі пакетін сол email-мен алыңыз. Ол орнатылған eSIM-ге қосылады, жаңа QR керек емес. Басқа ел — бөлек карта." },
    { q: "Қоңырау нөміріме келе ме?", a: "Иә, SIM қосулы болса. Роумингтегі кіріс қоңыраудың ақысын операторыңыз белгілейді. Сол SIM-де дерек роумингін өшірулі ұстаңыз." },
  ],
  whatsapp: "WhatsApp-қа жазу",
  whatsappMessage: "Сәлеметсіз бе! ESIM PRO орнатуға көмек керек. Тапсырыс нөмірі: ",
};

const uz: SetupGuide = {
  ...en,
  title: "eSIM o‘rnatish",
  lead: "Profilni uyda Wi‑Fi orqali o‘rnating. Internetni safar mamlakatida yoqing. Menyu nomlari tizim versiyangizda biroz farq qilishi mumkin.",
  devices: devices.uz,
  beforeTitle: "Safardan oldin",
  before: [
    "eSIM-ni hali uyda bo‘lganingizda Wi‑Fi orqali o‘rnating. Aeroportda buni qilish noqulay.",
    "Paket muddati to‘lov paytida emas, boriladigan mamlakatdagi birinchi ulanishda boshlanadi.",
    "Uyda yangi liniyaning tarmog‘i bo‘lmasligi mumkin. Bu normal: paket safar mamlakatida ishlaydi.",
    "QR bir marta o‘rnatiladi. eSIM-ni telefondan o‘chirmang: o‘sha kod ikkinchi marta qabul qilinmaydi.",
    "Qo‘ng‘iroq va SMS o‘z SIM-ingizda qoladi. eSIM faqat internet uchun.",
    "Shu mamlakatning keyingi paketi shu eSIM-ga qo‘shiladi. Boshqa mamlakatga o‘z kartasi kerak.",
  ],
  installTitle: "eSIM-ni o‘rnating",
  installLead: "Taxminan ikki daqiqa. Liniyani ESIM PRO deb nomlang, qo‘ng‘iroq uchun o‘z raqamingizni qoldiring.",
  install: {
    iphone: [
      { title: "eSIM qo‘shing", text: "QR-kodni boshqa ekranda ochib skanerlang. Yoki shu iPhone’dagi xatda telefon taklif qilsa, o‘rnatish tugmasini bosing.", path: ["Sozlamalar", "Uyali aloqa", "eSIM qo‘shish", "QR-koddan foydalanish"] },
      { title: "Liniyani nomlang", text: "Yangi liniyani ESIM PRO deb nomlang. Qo‘ng‘iroq va xabarlarni o‘z raqamingizda qoldiring. Ma’lumotning avtomatik almashishini o‘chiring." },
      { title: "QR o‘qilmasa", text: "Skanerlash ekranida qo‘lda kiritishni tanlang va xatdagi SM-DP+ manzili hamda faollashtirish kodini ko‘chiring.", path: ["Sozlamalar", "Uyali aloqa", "eSIM qo‘shish", "Ma’lumotni qo‘lda kiritish"] },
    ],
    samsung: [
      { title: "eSIM qo‘shing", text: "QR-kodni boshqa ekrandan skanerlang. Liniyani ESIM PRO deb nomlang.", path: ["Sozlamalar", "Ulanishlar", "SIM menejeri", "eSIM qo‘shish"] },
      { title: "Qo‘ng‘iroqni o‘z raqamingizda qoldiring", text: "SIM menejerida qo‘ng‘iroq va xabar uchun o‘z SIM-ingizni tanlang. Internetni qo‘nganingizdan keyin belgilash mumkin." },
    ],
    pixel: [
      { title: "eSIM-ni yuklang", text: "QR-kodni skanerlang. Telefon jismoniy karta o‘rniga SIM yuklashni taklif qilsa, yuklashni tanlang.", path: ["Sozlamalar", "Tarmoq va internet", "SIM-lar", "SIM qo‘shish"] },
      { title: "Liniyani nomlang", text: "Uni ESIM PRO deb nomlang. Qo‘ng‘iroqni o‘z raqamingizda qoldiring." },
    ],
    xiaomi: [
      { title: "eSIM qo‘shing", text: "HyperOS va MIUI’da yo‘l deyarli bir xil. QR-kodni skanerlang va yuklashni tasdiqlang.", path: ["Sozlamalar", "Mobil tarmoqlar", "eSIM", "eSIM qo‘shish"] },
      { title: "Liniyani nomlang", text: "Uni ESIM PRO deb nomlang. Qo‘ng‘iroq va SMS uchun o‘z raqamingizni qoldiring." },
    ],
  },
  arrivalTitle: "Qo‘nganingizdan so‘ng",
  arrivalLead: "Internetni ikki sozlama yoqadi. Paket mamlakatida bo‘lmasangiz, tarmoq ko‘rinmasligi mumkin.",
  arrival: [
    { title: "Internet uchun ESIM PRO ni tanlang", text: "Mobil internet ESIM PRO orqali o‘tishi kerak, o‘z SIM-ingiz orqali emas. Avtomatik almashishni o‘chiring." },
    { title: "Ma’lumot roumingini faqat eSIM’da yoqing", text: "Mahalliy tarmoq eSIM uchun rouming hisoblanadi va buning uchun qo‘shimcha to‘lov yo‘q. Ozarbayjon SIM’ida ma’lumot roumingini o‘chiq qoldiring." },
    { title: "Bir-ikki daqiqa kuting", text: "Wi‑Fi ni o‘chiring va sayt oching. Aeroportda tarmoq ba’zan 5–10 daqiqada topiladi. Holat qatorida tarmoq nomi va 4G yoki 5G ko‘rinishi kerak." },
  ],
  fixTitle: "Internet bo‘lmasa",
  fixLead: "Tartib bilan yuring. Har bir qadamdan keyin Wi‑Fi o‘chiq holda saytni qayta oching.",
  fix: [
    { title: "Paket mamlakatidasizmi?", text: "eSIM faqat paket olingan joyda ulanadi. Uyda va boshqa mamlakatda tarmoq bo‘lmaydi." },
    { title: "Wi‑Fi ni o‘chiring", text: "Wi‑Fi yoniq bo‘lsa, telefon eSIM ishlayotganini ko‘rsatmaydi." },
    { title: "Ikki sozlamani qayta tekshiring", text: "Internet ESIM PRO ga biriktirilgan va ma’lumot roumigi faqat shu liniyada yoniq." },
    { title: "APN ni avtomatik qoldiring", text: "Telefon kirish nuqtasini odatda o‘zi yozadi. APN ni faqat qo‘llab-quvvatlash paketingiz uchun qiymat yuborganda o‘zgartiring." },
    { title: "Tarmoqni qo‘lda tanlang", text: "Avtomatik tanlovni o‘chirib, mahalliy tarmoqlardan birini belgilang. Ulanmasa, keyingisini sinang." },
    { title: "Ulanishni qayta ishga tushiring", text: "Samolyot rejimini 30 soniya yoqing, so‘ng o‘chiring. Yordam bermasa, telefonni qayta ishga tushiring." },
    { title: "Bizga yozing", text: "WhatsApp’da buyurtma raqami va uyali sozlamalar suratini yuboring." },
  ],
  moreTitle: "Yana",
  more: [
    { q: "QR allaqachon ishlatilganini yozadi", a: "Kod bir marta o‘rnatiladi. Avval SIM ro‘yxatida ESIM PRO liniyasi bor-yo‘qligini tekshiring. Yo‘q bo‘lsa, buyurtma raqami bilan qo‘llab-quvvatlashga yozing." },
    { q: "eSIM-ni o‘chirib yubordim", a: "O‘sha QR qayta o‘rnatilmaydi. Buyurtma raqamini yozing, profilni qayta berish mumkinligini ko‘ramiz." },
    { q: "Trafik tugayapti", a: "Shu mamlakatning keyingi paketini shu email bilan oling. U o‘rnatilgan eSIM-ga qo‘shiladi, yangi QR shart emas. Boshqa mamlakat — alohida karta." },
    { q: "Qo‘ng‘iroqlar raqamimga keladimi?", a: "Ha, SIM yoniq bo‘lsa. Roumingdagi kiruvchi qo‘ng‘iroq narxini operatoringiz belgilaydi. O‘sha SIM’da ma’lumot roumingini o‘chiq tuting." },
  ],
  whatsapp: "WhatsApp orqali yozish",
  whatsappMessage: "Salom! ESIM PRO o‘rnatishga yordam kerak. Buyurtma raqami: ",
};

const guides: Record<Locale, SetupGuide> = { ru, en, az, kz, uz };

export function setupGuide(locale: Locale) {
  return guides[locale];
}
