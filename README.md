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
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Номер WhatsApp для блока партнёров, только цифры, без `+` |
| `NEXT_PUBLIC_APK_URL` | Прямая ссылка на Android APK. Файл можно положить в `public/esimpro.apk` и указать `/esimpro.apk` |

Пока номер WhatsApp пустой, кнопка открывает письмо на `support@esimpro.pro`. Пока ссылка на APK пустая, кнопка объясняет, что сборку можно запросить в поддержке.

Перед модерацией приложений добавьте в `/terms` и `/privacy` юридический адрес и регистрационный номер. Сейчас они выдаются по запросу на `support@esimpro.pro`.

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
