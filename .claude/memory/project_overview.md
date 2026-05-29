---
name: Обзор проекта kitchen-landing
description: Структура, файлы, страницы, функционал лендинга кухонь Mebelista
type: project
---

## Рабочая директория
`c:\Users\SAB\Desktop\kitchen-landing\_Archive\mebel-landing\`

## Сайт
Лендинг **Mebelista** — продажа модульных кухонь в Минске.
Телефон: +375 (29) 164-01-92
Адрес: Минск, ТЦ Европа

## Стек
- Чистый HTML / CSS / JS (без фреймворков)
- Деплой: Vercel (vercel.json — static)
- Git репозиторий есть

## HTML-страницы (13 шт)
- `index.html` — главная (квиз, до/после слайдер, отзывы, FAQ, блог, карта)
- `catalog.html` — каталог кухонь с фильтрами (Сурская мебель / ДСВ Мебель)
- `wardrobes.html` — шкафы-купе с калькулятором
- `blog.html` — блог
- `article-matte-vs-glossy.html` — статья
- `kitchens.html`, `dsv-kitchens.html` — страницы кухонь
- `product-albero/viano/garda/grand/imperia/kapri/kvadro/mango/marsel/paola/pero/fenis/fortuna.html` — 13 страниц товаров
- `404.html`

## CSS (3 файла)
- `css/style.css` (48 KB) — основные стили
- `css/kitchen.css` — стили для страниц кухонь
- `css/wardrobe.css` — стили для шкафов

## JS (3 файла)
- `js/app.js` — весь основной функционал
- `js/kitchen.js`
- `js/wardrobe.js`

## Ключевые функции (app.js)
- Мобильное меню (слайд)
- Модальные окна с таймером скидки (15 мин)
- Отправка заявок в Telegram (квиз + обычная форма)
- Reveal-анимации через IntersectionObserver
- Анимированные счётчики
- Фильтрация каталога
- Слайдер до/после
- Quiz (4 шага: форма → размер → бюджет → контакты)
- FAQ аккордион
- Маска телефона +375
- Scroll spy навигации
- Lazy loading карты

## Изображения
- `images/catalog/` — 39 .webp файлов кухонь
- `images/[Название кухни]/Фото кухни/` — фото каждой модели (3-5 шт)
- `images/[Название кухни]/Фото цвета/` — 5 образцов цветов фасадов
- Кухни: Альберо, Виано, Гарда, Гранд, Империя, Капри, Квадро, Манго, Марсель, Паола, Перо, Фенис, Фортуна

## Данные
- `data/sofas.json` — данные диванов (6 товаров)
- `data/tables.json`

## SEO
- Schema Markup: FAQ + LocalBusiness/Organization (JSON-LD)
- robots.txt, sitemap.xml
- OpenGraph теги

## Папка _Archive
Содержит архив предыдущего проекта mebel-landing (полная копия со своим .git)
