---
name: overlay_lightbox_rules
description: Правила overlay для цветовых образцов и лайтбокс для миниатюр — обязательно при добавлении новых карточек товаров
type: feedback
---

## Overlay для цветовых образцов (.color-sample-item)

**Проблема:** `.product-gallery` имеет класс `reveal-item` с `transform: translateY(0)`. Трансформация создаёт новый containing block для `position: absolute` потомков. Если overlay лежит в `.color-sample-item` без своего positioned-предка, он растягивается на всю галерею и затемняет ВСЕ блоки при наведении на один.

**Решение в lightbox.js:** При инициализации `.color-sample-item` — оборачивать `<img>` в `<div style="position:relative;display:block;overflow:hidden;">` и класть overlay ТУДА, а не в сам item.

```javascript
var wrap = document.createElement('div');
wrap.className = 'u-lb-img-wrap';
wrap.style.cssText = 'position:relative;display:block;line-height:0;border-radius:inherit;overflow:hidden;';
img.parentNode.insertBefore(wrap, img);
wrap.appendChild(img);
var overlay = document.createElement('div');
overlay.className = 'u-lb-overlay';
overlay.innerHTML = '<i class="fas fa-expand-alt"></i>';
wrap.appendChild(overlay);
```

CSS-селектор `.color-sample-item:hover .u-lb-overlay` продолжает работать через descendant — ничего менять не нужно.

**НЕ ДЕЛАТЬ:** добавлять `position: relative` на `.color-sample-item` через CSS — это не помогает из-за трансформации родителя.

---

## Лайтбокс при клике на миниатюры (.thumb-img)

**Проблема:** Стандартный обработчик thumbnail ставит `mainImage.src` внутри `setTimeout`, а потом не вызывает лайтбокс. Нажатие на миниатюру только переключает главное фото.

**Правильный паттерн** для inline-скрипта в каждой странице товара:

```javascript
thumbs.forEach(function (thumb) {
    thumb.addEventListener('click', function () {
        mainImage.style.opacity = '0';
        mainImage.src = thumb.src;  // ← сразу, ДО setTimeout
        setTimeout(function () { mainImage.style.opacity = '1'; }, 150);
        thumbs.forEach(function (t) { t.classList.remove('active'); });
        thumb.classList.add('active');
        mainImage.parentElement.click();  // ← открывает лайтбокс с нужным фото
    });
});
```

**Почему src до setTimeout:** lightbox.js читает `mainProductImg.src` в момент клика на mainContainer, чтобы найти нужный индекс в photoGroup. Если src ещё не обновлён — лайтбокс откроется со старым фото.

**Why:** Проблема обнаружена на страницах комодов Ланс, затем исправлена массово — 118 страниц товаров через Python-скрипт с regex.

**How to apply:** Каждый новый генератор страниц товара (gen_*.py, add_*.py) должен использовать этот паттерн в inline `<script>` блоке страницы.
