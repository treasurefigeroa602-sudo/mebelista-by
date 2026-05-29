---
name: Алгоритм перелинковки карточек по цветам
description: Паттерн блока "Этот товар в других цветах" для страниц продуктов — как создавать и связывать страницы разных цветов одной модели
type: project
originSessionId: 9318947e-b42b-40c6-a5ba-788f6f7ab8ab
---
## Алгоритм перелинковки карточек по цветам

### 1. Структура папок с исходниками
Для каждого цвета — отдельная папка с вложенными:
- `Фото Комод/` — фото товара (галерея)
- `Фото Цвета/` — свотчи цветов (grafit.webp, satin.webp, White.webp)
- `Описание.txt`, `Характеристики.txt`, `Цена.txt`

### 2. Именование файлов на сайте
- Главное фото: `{модель}-{цвет}.webp` (например, `mori-grafit.webp`)
- Доп. фото: `{модель}-{цвет}-2.webp`, `-3.webp` и т.д.
- Свотчи цветов: `{модель}-color-{цвет}.webp` (например, `mori-color-grafit.webp`)
- HTML-страница: `product-{модель}-{цвет}.html`

Свотчи копируются один раз из любой папки цвета (они одинаковые).

### 3. Блок "Этот товар в других цветах"
Вставляется **после** `.thumbnails-grid`, **внутри** `.product-gallery`:

```html
<div style="margin-top:16px;">
    <p style="font-size:0.95rem;font-weight:600;color:var(--text-dark);margin:0 0 10px;">Этот комод в других цветах:</p>
    <div style="display:flex;gap:14px;flex-wrap:wrap;align-items:flex-start;">

        <!-- АКТИВНЫЙ цвет (текущая страница) — без ссылки, с рамкой -->
        <div style="text-align:center;">
            <img src="images/catalog/{модель}-color-{цвет}.webp" alt="{Цвет}"
                 style="width:64px;height:64px;object-fit:cover;border-radius:10px;
                        border:2px solid var(--accent-warm);box-shadow:0 0 0 3px rgba(210,140,70,.25);">
            <p style="font-size:0.75rem;color:var(--text-dark);margin:5px 0 0;font-weight:600;">{Цвет}</p>
        </div>

        <!-- ДРУГИЕ цвета — ссылки -->
        <a href="product-{модель}-{другой-цвет}.html" style="text-align:center;text-decoration:none;">
            <img src="images/catalog/{модель}-color-{другой-цвет}.webp" alt="{Другой цвет}"
                 style="width:64px;height:64px;object-fit:cover;border-radius:10px;
                        border:2px solid transparent;box-shadow:0 2px 8px rgba(0,0,0,.08);transition:box-shadow .2s;">
            <p style="font-size:0.75rem;color:var(--text-dark);margin:5px 0 0;">{Другой цвет}</p>
        </a>

    </div>
</div>
```

**Правило:** на каждой странице активный цвет — `<div>` без ссылки и с рамкой `accent-warm`, остальные цвета — `<a href="...">`.

### 4. Раздел "Похожие модели"
На странице каждого цвета в секции "Похожие модели" — карточки всех остальных цветов этой модели.

### 5. Обновление каталога
После создания новой цветовой страницы — добавить карточку в `catalog-{категория}.html` по шаблону существующих карточек.

### 6. Чек-лист при добавлении нового цвета
- [ ] Скопировать фото товара → `images/catalog/`
- [ ] Скопировать свотчи цветов → `images/catalog/` (если ещё нет)
- [ ] Создать `product-{модель}-{цвет}.html` (копия существующей страницы с заменой всех вхождений цвета)
- [ ] Добавить карточку в каталог
- [ ] На всех других страницах этой модели: заменить заглушку Сатина (`opacity:0.5`, `<div>`) на активную ссылку `<a href="...">`

**Why:** Паттерн отработан на комодах Мори (Графит/Белый/Сатин) и шкафах Пальма (Белый/Сатин/Графит).
**How to apply:** Использовать этот алгоритм для любой новой модели с несколькими цветами.
