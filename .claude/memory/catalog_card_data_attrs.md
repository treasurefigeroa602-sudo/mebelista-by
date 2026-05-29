---
name: catalog_card_data_attrs
description: "Правило: каждая карточка каталога (не кухни) обязана иметь data-width, data-height, data-price при создании"
metadata: 
  node_type: memory
  type: feedback
  originSessionId: c782a97e-f1d4-48da-a391-fc6d91d922db
---

Каждая новая карточка в каталоге (шкафы, комоды, кровати, тумбы, столы, прихожие, гостиные, спальни) **при создании** должна сразу содержать атрибуты:

```html
data-width="ШИР"   <!-- ширина из Габаритов (ШхВхГ), первое число -->
data-height="ВЫС"  <!-- высота из Габаритов (ШхВхГ), второе число -->
data-price="ЦЕНА"  <!-- цена числом, без "Br" -->
```

Пример:
```html
<a href="..." class="catalog-item reveal-item"
   style="display:block;text-decoration:none;position:relative;"
   data-width="800" data-height="2200" data-price="335">
```

**Почему:** на сайте работает `js/catalog-filter.js` — он ищет карточки по `[data-price]` и фильтрует по трём критериям (ширина / высота / цена). Карточка без этих атрибутов невидима для фильтра.

**Как применять:** при генерации HTML любой новой карточки каталога (скрипт, ручной ввод, шаблон) — заполнять все три атрибута сразу. Раздел кухни (`catalog-kuhni.html`) — исключение, там фильтр не подключён.
