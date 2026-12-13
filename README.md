# Full Stack Learning Hub

Личная интерактивная карта обучения full-stack-разработке: основы веба, Python и backend, базы данных, тесты, инструменты и первые шаги в AI.

**Сайт:** [devsvyatoslav.github.io/fullstack-learning-2026](https://devsvyatoslav.github.io/fullstack-learning-2026/)

**Основной профиль:** [@DevSvyatoslav](https://github.com/DevSvyatoslav) · **Другой аккаунт:** [@Svyatoslav-33](https://github.com/Svyatoslav-33)

> Аккаунты GitHub не объединены технически. Сайт связывает их профили, проекты и публичные issue-репорты в одном месте, но исходная история активности остаётся у каждого аккаунта.

## Что есть на сайте

- Пошаговый маршрут: основы веба → Python/backend → тестирование и запуск → AI и агентные системы.
- Поиск и фильтры по темам в подборке бесплатных ресурсов.
- Отметки изученных материалов с сохранением прогресса в браузере.
- Адаптивная вёрстка для телефона и компьютера.
- Ресурсы собраны в [`site/resources.json`](site/resources.json); текстовый список — в [`resources.md`](resources.md).

## Запуск локально

Страница загружает список ресурсов отдельным JSON-файлом, поэтому запускай её через локальный сервер, а не открывай HTML двойным кликом:

```bash
python -m http.server 8000 --directory site
```

Открой <http://localhost:8000>.

## Публикация

GitHub Actions автоматически проверяет JavaScript и список ресурсов, а после push в `main` публикует папку `site/` в GitHub Pages. В настройках репозитория в **Settings → Pages → Build and deployment** выбери **GitHub Actions**.

## Как пополнять подборку

Добавь ресурс в `site/resources.json`, укажи уникальный `id`, описание, категорию и ссылку. Если добавляется новая категория, обнови фильтры в `site/index.html` и названия категорий в `site/app.js`. Список ресурсов для чтения поддерживается отдельно в [`resources.md`](resources.md).

## Авторские профили

- [DevSvyatoslav](https://github.com/DevSvyatoslav) — основной аккаунт и текущие проекты.
- [Svyatoslav-33](https://github.com/Svyatoslav-33) — более ранний аккаунт с частью проектов и публичных issue-репортов.

## Лицензия

MIT. См. [`LICENSE`](LICENSE).
