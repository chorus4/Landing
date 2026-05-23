# Chorus — лендинг-визитка

Статический сайт на React (Vite). Хостинг: GitHub Pages + домен [chorusthedev.xyz](https://chorusthedev.xyz).

## Локальная разработка

```bash
npm install
npm run dev
```

## Сборка

```bash
npm run build
npm run preview
```

## Деплой

При пуше в `main` GitHub Actions собирает статику (`npm run build`) и публикует на Pages.

### Один раз в настройках репозитория

1. **Settings → Pages → Build and deployment → Source**: **GitHub Actions**
2. **Settings → Pages → Custom domain**: `chorusthedev.xyz`, включить HTTPS

Файл `public/CNAME` задаёт домен при сборке.

### Ручной деплой (опционально)

```bash
npm run deploy
```

### DNS (у регистратора домена)

| Тип | Имя | Значение |
|-----|-----|----------|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `<username>.github.io` |

В **Settings → Pages → Custom domain** укажи `chorusthedev.xyz` и включи HTTPS.

## Контакты

- Telegram: https://t.me/chorusDev
- GitHub: https://github.com/chorus4
- Lolzteam: https://lolz.live/members/9438753/
