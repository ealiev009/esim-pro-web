# ESIM PRO

Маркетинговый сайт [esimpro.pro](https://esimpro.pro): одностраничный лендинг на Next.js (App Router) и Tailwind CSS, плюс страницы `/terms` и `/privacy` для карточек App Store и Google Play.

Языки интерфейса: RU (по умолчанию), EN, AZ, KZ (қазақша), UZ (o‘zbekcha, лотин). Для прямой ссылки добавьте `?lang=en`, `?lang=az`, `?lang=kz` или `?lang=uz`, например `https://esimpro.pro/privacy?lang=kz`.

## Локальный запуск

```bash
npm install
npm run dev
```

Сайт откроется на [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm run start
```

## Переменные окружения

Скопируйте `.env.example` в `.env.local` для локальной работы и задайте те же переменные в Vercel:

| Переменная | Назначение |
| --- | --- |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Номер WhatsApp, только цифры, без `+`. По умолчанию `994552559000` |
| `NEXT_PUBLIC_APK_URL` | Прямая ссылка на Android APK. Файл можно положить в `public/esimpro.apk` и указать `/esimpro.apk` |

Телефон поддержки: `+994 55 255 90 00` (`tel:+994552559000`), WhatsApp: `https://wa.me/994552559000`. Пока ссылка на APK пустая, кнопка объясняет, что сборку можно запросить в поддержке.

Юридический адрес и VÖEN указаны на `/about`, `/contact`, `/terms` и `/privacy`.

## GitHub и Vercel

1. Создайте пустой репозиторий на GitHub.
2. В этой папке:

```bash
git remote add origin https://github.com/<owner>/<repo>.git
git push -u origin main
```

3. В [Vercel](https://vercel.com/new) импортируйте репозиторий. Framework Preset: Next.js. Root Directory оставьте корнем проекта.
4. Добавьте переменные окружения и задеплойте.
5. В настройках проекта Vercel подключите домен `esimpro.pro` и пропишите DNS у регистратора так, как покажет Vercel.

Цены на сайте — стартовые пакеты в USD. Итоговая цена и покрытие подтверждаются в приложении до оплаты.
