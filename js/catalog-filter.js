(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var gallery = document.querySelector('.catalog-gallery');
    if (!gallery) return;

    var cards = Array.from(gallery.querySelectorAll('.catalog-item[data-price]'));
    if (cards.length === 0) return;

    // Запоминаем исходный порядок карточек
    var allCards = Array.from(gallery.querySelectorAll('.catalog-item'));
    allCards.forEach(function(c, i) { c.dataset.origIndex = i; });

    // ── Собрать диапазоны ──────────────────────────────────────────────
    var allW = cards.map(function(c){ return +c.dataset.width; }).filter(Boolean);
    var allH = cards.map(function(c){ return +c.dataset.height; }).filter(Boolean);
    var allP = cards.map(function(c){ return +c.dataset.price; }).filter(Boolean);

    var wMin = Math.min.apply(null, allW), wMax = Math.max.apply(null, allW);
    var hMin = Math.min.apply(null, allH), hMax = Math.max.apply(null, allH);
    var pMin = Math.min.apply(null, allP), pMax = Math.max.apply(null, allP);

    var hasW = allW.length > 0;
    var hasH = allH.length > 0 && hMin !== hMax;
    var hasP = allP.length > 0;

    // Кастомные подписи (для кроватей задаются через data-атрибуты галереи)
    var labelW = gallery.dataset.labelWidth  || 'Ширина, мм';
    var labelH = gallery.dataset.labelHeight || 'Высота, мм';

    // ── Вставить панель фильтров ───────────────────────────────────────
    var panel = document.createElement('div');
    panel.className = 'catalog-filters';
    panel.id = 'catalogFilters';
    panel.innerHTML =
      '<div class="filters-inner">' +
        (hasW ? makeGroup('width',  labelW,     wMin, wMax) : '') +
        (hasH ? makeGroup('height', labelH,     hMin, hMax) : '') +
        (hasP ? makeGroup('price',  'Цена, Br', pMin, pMax) : '') +
        '<div class="filter-status">' +
          '<span class="filter-count"><span id="fc-shown">' + cards.length + '</span> из ' + cards.length + '</span>' +
          '<button class="filter-reset" id="filterReset">Сбросить</button>' +
        '</div>' +
      '</div>';

    gallery.parentNode.insertBefore(panel, gallery);

    // ── Обёртка для sort bar + галерея ────────────────────────────────
    var area = document.createElement('div');
    area.className = 'catalog-gallery-area';
    gallery.parentNode.insertBefore(area, gallery);

    var sortBar = document.createElement('div');
    sortBar.className = 'catalog-sort-bar';
    sortBar.innerHTML =
      '<span class="catalog-sort-label">Сортировка:</span>' +
      '<select class="catalog-sort-select" id="catalogSort">' +
        '<option value="default">По умолчанию</option>' +
        '<option value="asc">По возрастанию цены</option>' +
        '<option value="desc">По убыванию цены</option>' +
      '</select>';

    area.appendChild(sortBar);
    area.appendChild(gallery);

    document.getElementById('catalogSort').addEventListener('change', function () {
      sortCards(this.value);
    });

    function sortCards(order) {
      var items = Array.from(gallery.querySelectorAll('.catalog-item'));
      if (order === 'asc') {
        items.sort(function(a, b) { return (+a.dataset.price || 0) - (+b.dataset.price || 0); });
      } else if (order === 'desc') {
        items.sort(function(a, b) { return (+b.dataset.price || 0) - (+a.dataset.price || 0); });
      } else {
        items.sort(function(a, b) { return (+a.dataset.origIndex || 0) - (+b.dataset.origIndex || 0); });
      }
      items.forEach(function(item) { gallery.appendChild(item); });
    }

    // ── Навесить обработчики на ползунки ──────────────────────────────
    panel.querySelectorAll('input[type=range]').forEach(function(inp){
      inp.addEventListener('input', onRangeInput);
    });

    // ── Навесить обработчики на числовые поля ─────────────────────────
    panel.querySelectorAll('input[type=number]').forEach(function(inp){
      inp.addEventListener('change', onNumberInput);
      inp.addEventListener('input',  onNumberInput);
    });

    document.getElementById('filterReset').addEventListener('click', resetFilters);

    updateFills();
    updateCount();

    // ── Обработчик ползунка → обновить числа ──────────────────────────
    function onRangeInput(e) {
      var grp = e.target.closest('.filter-group');
      var key = grp.dataset.key;
      var lo = grp.querySelector('.r-min');
      var hi = grp.querySelector('.r-max');

      if (+lo.value > +hi.value) {
        if (e.target === lo) lo.value = hi.value;
        else                  hi.value = lo.value;
      }

      grp.querySelector('.val-min').textContent = fmt(+lo.value, key);
      grp.querySelector('.val-max').textContent = fmt(+hi.value, key);
      grp.querySelector('.inp-min').value = lo.value;
      grp.querySelector('.inp-max').value = hi.value;
      updateFill(grp);
      filterCards();
    }

    // ── Обработчик числового поля → обновить ползунок ─────────────────
    function onNumberInput(e) {
      var grp   = e.target.closest('.filter-group');
      var key   = grp.dataset.key;
      var lo    = grp.querySelector('.r-min');
      var hi    = grp.querySelector('.r-max');
      var iMin  = grp.querySelector('.inp-min');
      var iMax  = grp.querySelector('.inp-max');

      var vMin = +iMin.value;
      var vMax = +iMax.value;

      // Зажать в границы
      vMin = Math.max(+lo.min, Math.min(vMin, +hi.max));
      vMax = Math.max(+lo.min, Math.min(vMax, +hi.max));

      // Не допустить пересечения
      if (vMin > vMax) {
        if (e.target === iMin) vMin = vMax;
        else                   vMax = vMin;
      }

      iMin.value = vMin;
      iMax.value = vMax;
      lo.value   = vMin;
      hi.value   = vMax;

      grp.querySelector('.val-min').textContent = fmt(vMin, key);
      grp.querySelector('.val-max').textContent = fmt(vMax, key);
      updateFill(grp);
      filterCards();
    }

    function filterCards() {
      var ranges = {};
      panel.querySelectorAll('.filter-group').forEach(function(grp){
        var key = grp.dataset.key;
        ranges[key] = {
          lo: +grp.querySelector('.r-min').value,
          hi: +grp.querySelector('.r-max').value
        };
      });

      cards.forEach(function(card){
        var show = true;
        Object.keys(ranges).forEach(function(key){
          var val = +card.dataset[key];
          if (val && (val < ranges[key].lo || val > ranges[key].hi)) show = false;
        });
        card.style.display = show ? '' : 'none';
      });
      updateCount();
    }

    function resetFilters() {
      panel.querySelectorAll('.filter-group').forEach(function(grp){
        var lo = grp.querySelector('.r-min');
        var hi = grp.querySelector('.r-max');
        lo.value = lo.min;
        hi.value = hi.max;
        grp.querySelector('.val-min').textContent = fmt(+lo.min, grp.dataset.key);
        grp.querySelector('.val-max').textContent = fmt(+hi.max, grp.dataset.key);
        grp.querySelector('.inp-min').value = lo.min;
        grp.querySelector('.inp-max').value = hi.max;
        updateFill(grp);
      });
      cards.forEach(function(c){ c.style.display = ''; });
      updateCount();
    }

    function updateFills() {
      panel.querySelectorAll('.filter-group').forEach(updateFill);
    }

    function updateFill(grp) {
      var lo   = grp.querySelector('.r-min');
      var hi   = grp.querySelector('.r-max');
      var fill = grp.querySelector('.range-fill');
      var min  = +lo.min, max = +hi.max;
      var pctL = (lo.value - min) / (max - min) * 100;
      var pctR = (hi.value - min) / (max - min) * 100;
      fill.style.left  = pctL + '%';
      fill.style.width = (pctR - pctL) + '%';
    }

    function updateCount() {
      var shown = cards.filter(function(c){ return c.style.display !== 'none'; }).length;
      document.getElementById('fc-shown').textContent = shown;
    }

    function fmt(val, key) {
      return key === 'price' ? val + ' Br' : val + ' мм';
    }

    function makeGroup(key, label, lo, hi) {
      return (
        '<div class="filter-group" data-key="' + key + '">' +
          '<div class="filter-label">' + label + '</div>' +
          '<div class="filter-vals">' +
            '<span class="val-min">' + fmt(lo, key) + '</span>' +
            '<span class="val-sep">—</span>' +
            '<span class="val-max">' + fmt(hi, key) + '</span>' +
          '</div>' +
          '<div class="range-wrap">' +
            '<div class="range-track"></div>' +
            '<div class="range-fill"></div>' +
            '<input type="range" class="r-min" min="' + lo + '" max="' + hi + '" value="' + lo + '" step="1">' +
            '<input type="range" class="r-max" min="' + lo + '" max="' + hi + '" value="' + hi + '" step="1">' +
          '</div>' +
          '<div class="filter-inputs">' +
            '<input type="number" class="inp-min" value="' + lo + '" min="' + lo + '" max="' + hi + '">' +
            '<span class="fi-sep">—</span>' +
            '<input type="number" class="inp-max" value="' + hi + '" min="' + lo + '" max="' + hi + '">' +
          '</div>' +
        '</div>'
      );
    }
  });
})();
