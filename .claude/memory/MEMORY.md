# Memory Index — kitchen-landing

- [project_overview.md](project_overview.md) — Общий обзор проекта, стек, структура файлов
- [design_system.md](design_system.md) — CSS переменные, цвета, шрифты, дизайн-система
- [integrations.md](integrations.md) — Telegram бот, Яндекс.Метрика, Google Ads тег (AW-18158895945) — обязателен на всех новых страницах
- [deployment_plan.md](deployment_plan.md) — Финальный деплой на hoster.by, домен .by
- [instagram_marketing.md](instagram_marketing.md) — Instagram продвижение: карусели, reels, контент по кухням — в процессе ресёрча
- [color_linking_pattern.md](color_linking_pattern.md) — Алгоритм блока "Этот товар в других цветах": именование файлов, HTML-шаблон свотчей, чек-лист при добавлении нового цвета
- [articles_rule.md](articles_rule.md) — Правило: новым товарам (не кухням) присваивать следующий порядковый артикул после max в articles.txt, стиль метки фиксирован
- [overlay_lightbox_rules.md](overlay_lightbox_rules.md) — Overlay цветовых образцов: wrap img в positioned div (не position:relative на item). Лайтбокс миниатюр: src до setTimeout + mainContainer.click()
- [main_photo_rule.md](main_photo_rule.md) — Главное фото товара = первое по алфавиту Windows Explorer = кратчайшее имя (sort by len, name). Python sorted() даёт другой порядок.
- [feedback_ftp_deploy.md](feedback_ftp_deploy.md) — **ПРИОРИТЕТ**: FTP-деплой через постоянное соединение (FTPSession), не открывать новое на каждый файл. Пауза 2 сек. Иначе IP-блокировка сервером hoster.by.
- [catalog_card_data_attrs.md](catalog_card_data_attrs.md) — **ПРАВИЛО**: каждая новая карточка каталога (не кухни) сразу должна иметь data-width, data-height, data-price — иначе не участвует в фильтрах.
