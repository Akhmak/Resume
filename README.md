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

1. Откройте [Settings → Pages](https://github.com/Akhmak/Resume/settings/pages).
2. В блоке **Build and deployment → Source** выберите **Deploy from a branch**.
3. **Branch:** `gh-pages`, папка **`/ (root)`** → **Save**.
4. После первого успешного workflow во вкладке **Actions** сайт будет доступен по ссылке выше.

Если деплой упал с ошибкой `404` / `Failed to create deployment` — Pages ещё не включены; выполните шаги 1–3.

## Стек

- React 19 + TypeScript
- Vite
- React Router 7
