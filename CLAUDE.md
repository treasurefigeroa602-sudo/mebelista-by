# CLAUDE.md — Mebelista.by

Инструкции для Claude Code при работе с этим проектом.

---

## Проект

Сайт **mebelista.by** — продажа модульных кухонь и корпусной мебели в Минске.
Телефон: +375 (29) 164-01-92

**Рабочая директория:** `_Archive/mebel-landing/`
**Стек:** чистый HTML / CSS / JS, без фреймворков
**Деплой:** FTP на hoster.by (Python-скрипт `deploy_fixes.py`)
**Git:** github.com/treasurefigeroa602-sudo/mebelista-by

---

## Правила работы

- Отвечать на русском языке
- Сначала план — потом код
- Всегда показывать diff перед изменением файлов
- Комментарии в коде — на русском
- Мобильная версия обязательна для всех страниц
- Использовать CSS-переменные для цветов

---

## Git — начало каждой сессии

Перед выполнением первой задачи — автоматически проверять состояние проекта:
```
git -C "_Archive/mebel-landing" status --short
git -C "_Archive/mebel-landing" log --oneline -3
```
Если есть незакоммиченные изменения — сообщить пользователю. После завершения работы предлагать закоммитить и запушить.

---

## Деплой (FTP на hoster.by)

- Хост: `87.232.64.14`
- Логин: `h206788`
- Пароль: `pZ0kB7xE8i`
- Папка на сервере: `/www/mebelista.by/`
- Скрипт: `deploy_fixes.py` в корне `kitchen-landing/`

**ВАЖНО:** использовать класс `FTPSession` с постоянным соединением — не открывать новое соединение на каждый файл (иначе IP-блокировка hoster.by). Пауза между файлами — 2 сек. **Не вызывать `ftp.quit()` в конце скрипта** — пусть сервер сам разрывает соединение.

---

## Интеграции (обязательны на каждой новой HTML-странице)

### Google Ads — сразу после `<head>`:
```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=AW-18158895945"></script>
<script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'AW-18158895945');
</script>
```

### Google Ads конверсия звонка — перед `</head>`:
```html
<script>
function gtag_report_conversion(url) {
  var callback = function () {
    if (typeof(url) != 'undefined') { window.location = url; }
  };
  gtag('event', 'conversion', {
      'send_to': 'AW-18158895945/6g9xCMyf5q0cEMmG69JD',
      'value': 1.0, 'currency': 'USD', 'event_callback': callback
  });
  return false;
}
</script>
```
На телефонные ссылки добавлять `onclick="return gtag_report_conversion()"`.

### Яндекс.Метрика: счётчик `107705328`

### Telegram (заявки):
- Bot Token: `8631251520:AAEOdY9pltIQmhduKL180x-A_bTHjHtmwH8`
- Chat ID: `8763695183`

---

## Карточки каталога (не кухни) — обязательные data-атрибуты

Каждая карточка шкафов, комодов, кроватей, тумб, столов, прихожих, гостиных, спален **обязана** иметь:
```html
data-width="ШИР"    <!-- ширина в мм -->
data-height="ВЫС"   <!-- высота в мм -->
data-price="ЦЕНА"   <!-- цена числом, без "Br" -->
```
Без этих атрибутов карточка не участвует в фильтрах (`catalog-filter.js`).
Раздел кухни — исключение, там фильтр не подключён.

---

## Артикулы товаров

Новым товарам (не кухням) присваивать следующий порядковый артикул после максимального в `articles.txt`.
Стиль: `font-size:0.82rem` (карточка) / `0.92rem` (страница), `color:#1C1917`, `background:#fff`, `border-radius:4px`, `padding:3px 10px`, `display:inline-block`, `font-weight:500`.

---

## Главное фото товара

Главное фото = первое по алфавиту **Windows Explorer** (= кратчайшее имя файла).
В Python-скриптах сортировать по `(len(f), f)` — это совпадает с порядком Windows Explorer.
Применяется к: og:image, JSON-LD image, первой миниатюре, карточкам каталога.

---

## Перелинковка цветов товара

Блок «Этот товар в других цветах» вставляется после `.thumbnails-grid` внутри `.product-gallery`:
- Активный цвет: `<div>` без ссылки, рамка `border: 2px solid var(--accent-warm)`
- Другие цвета: `<a href="product-{модель}-{цвет}.html">` со свотчем 64×64px
- Именование свотчей: `images/catalog/{модель}-color-{цвет}.webp`

---

## Overlay и лайтбокс

**Overlay цветовых образцов:** оборачивать `<img>` в positioned `<div class="u-lb-img-wrap">` — НЕ добавлять `position:relative` на `.color-sample-item` напрямую (не работает из-за transform родителя).

**Лайтбокс при клике на миниатюры:** устанавливать `mainImage.src` ДО `setTimeout`, потом вызывать `mainContainer.click()` для открытия лайтбокса с нужным фото.

---

## Бренды на сайте

- **ДСВ Мебель** — кухни, комоды, шкафы, кровати, тумбы
- **МК-Стиль** — кухни (8 коллекций: Вегас, Инталия, Кант, Кантри, Модерн, Мыло, Прованс, Соренто)

Подпись на карточках и в поиске всегда показывает **производителя** (`brand`), не категорию.
В `search-index.json` каждый товар имеет поле `brand`.
