# Portfolio — John, Creative Technologist

Веб-приложение по макету Figma (Home, Works, детальные страницы проектов) с клиентским роутингом на React Router.

## Маршруты

| Страница | URL |
|----------|-----|
| Home | `/` |
| Works (список) | `/works` |
| Work Detail | `/works/:id` |

Примеры детальных страниц:

- `/works/designing-dashboards`
- `/works/vibrant-portraits`
- `/works/malayalam-type`
- `/works/components`

## Ссылки

- **GitHub-репозиторий:** https://github.com/Akhmak/Resume
- **GitHub Pages (опубликованное приложение):** https://akhmak.github.io/Resume/

## Локальный запуск

```bash
npm install
npm run dev
```

## Сборка

```bash
npm run build
npm run preview
```

## Публикация на GitHub Pages

1. В репозитории откройте **Settings → Pages** и выберите источник **GitHub Actions**.
2. При пуше в ветку `main` workflow `.github/workflows/deploy.yml` соберёт и опубликует сайт.

## Стек

- React 19 + TypeScript
- Vite
- React Router 7
