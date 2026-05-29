(function () {
  'use strict';

  var CART_KEY  = 'mebelista_cart';
  var BOT_TOKEN = '8631251520:AAEOdY9pltIQmhduKL180x-A_bTHjHtmwH8';
  var CHAT_ID   = '8763695183';

  // ── Хранилище ──────────────────────────────────────────────────────────────
  function getCart() {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
    catch (e) { return []; }
  }

  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    refreshBadge();
  }

  // ── Бейдж-счётчик в шапке ─────────────────────────────────────────────────
  function refreshBadge() {
    var count = getCart().reduce(function (s, i) { return s + i.qty; }, 0);
    document.querySelectorAll('.cart-badge').forEach(function (b) {
      b.textContent = count;
      b.style.display = count > 0 ? 'flex' : 'none';
    });
  }

  // ── Добавить в корзину (вызывается на странице товара) ────────────────────
  function addToCart() {
    var titleEl = document.querySelector('h1.product-title');
    var priceEl = document.querySelector('.price-value');
    var imgEl   = document.querySelector('.main-image-container img');
    if (!titleEl || !priceEl) return;

    var name  = titleEl.textContent.trim();
    var price = parseInt(priceEl.textContent.replace(/\D/g, ''), 10) || 0;
    var img   = imgEl ? imgEl.getAttribute('src') : '';
    var id    = window.location.pathname.split('/').pop().replace('.html', '');

    var cart = getCart();
    var existing = cart.find(function (i) { return i.id === id; });
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id: id, name: name, price: price, img: img, qty: 1 });
    }
    saveCart(cart);

    var btn = document.querySelector('.product-cart-btn');
    if (btn) {
      var orig = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-check"></i> Добавлено';
      btn.disabled = true;
      setTimeout(function () { btn.innerHTML = orig; btn.disabled = false; }, 1800);
    }
  }

  // ── Изменить кол-во / удалить ──────────────────────────────────────────────
  function removeFromCart(id) {
    saveCart(getCart().filter(function (i) { return i.id !== id; }));
    renderCartPage();
  }

  function changeQty(id, delta) {
    var cart = getCart();
    var item = cart.find(function (i) { return i.id === id; });
    if (!item) return;
    item.qty = Math.max(1, item.qty + delta);
    saveCart(cart);
    renderCartPage();
  }

  // ── Инъекция иконки корзины в шапку ───────────────────────────────────────
  function injectCartIcon() {
    var burger = document.querySelector('.burger');
    if (!burger || document.querySelector('.cart-icon-btn')) return;
    var a = document.createElement('a');
    var onCartPage = window.location.pathname.indexOf('korzina.html') !== -1;
    if (onCartPage) {
      // Повторное нажатие → назад
      a.href = '#';
      a.addEventListener('click', function (e) { e.preventDefault(); history.back(); });
    } else {
      a.href = 'korzina.html';
    }
    a.className = 'cart-icon-btn';
    a.setAttribute('aria-label', 'Корзина');
    a.innerHTML = '<i class="fas fa-shopping-cart"></i>'
                + '<span class="cart-badge" style="display:none">0</span>';
    burger.parentNode.insertBefore(a, burger);
  }

  // ── Инъекция кнопки "В корзину" рядом с "Купить" ─────────────────────────
  function injectCartButton() {
    var ctaBtn = document.querySelector('.product-cta-btn');
    if (!ctaBtn || document.querySelector('.product-cart-btn')) return;

    var row = document.createElement('div');
    row.className = 'product-cta-row';
    ctaBtn.parentNode.insertBefore(row, ctaBtn);
    row.appendChild(ctaBtn);
    ctaBtn.style.marginTop = '0';

    var cartBtn = document.createElement('button');
    cartBtn.type = 'button';
    cartBtn.className = 'btn btn-cart product-cart-btn';
    cartBtn.innerHTML = '<i class="fas fa-shopping-cart"></i> В корзину';
    cartBtn.addEventListener('click', addToCart);
    row.appendChild(cartBtn);
  }

  // ── Отрисовка страницы корзины ────────────────────────────────────────────
  function renderCartPage() {
    var container = document.getElementById('cart-items');
    if (!container) return;

    var cart     = getCart();
    var totalEl  = document.getElementById('cart-total');
    var orderBtn = document.getElementById('cart-order-btn');
    var formWrap = document.getElementById('cart-form-wrap');

    if (cart.length === 0) {
      container.innerHTML =
        '<div class="cart-empty">'
        + '<i class="fas fa-shopping-cart"></i>'
        + '<p>Корзина пуста</p>'
        + '<a href="catalog.html" class="btn btn-primary">Перейти в каталог</a>'
        + '</div>';
      if (totalEl)  totalEl.textContent = '0 Br';
      if (orderBtn) orderBtn.style.display = 'none';
      if (formWrap) formWrap.style.display = 'none';
      return;
    }

    if (orderBtn) orderBtn.style.display = '';
    if (formWrap) formWrap.style.display = '';

    var html = '';
    cart.forEach(function (item) {
      html +=
        '<div class="cart-item">'
        + '<img src="' + item.img + '" alt="' + item.name + '" onerror="this.style.display=\'none\'">'
        + '<div class="cart-item-info">'
        +   '<div class="cart-item-name">' + item.name + '</div>'
        +   '<div class="cart-item-price">' + item.price + ' Br / шт.</div>'
        + '</div>'
        + '<div class="cart-item-qty">'
        +   '<button class="qty-btn" onclick="cartChangeQty(\'' + item.id + '\',-1)">−</button>'
        +   '<span class="qty-val">' + item.qty + '</span>'
        +   '<button class="qty-btn" onclick="cartChangeQty(\'' + item.id + '\',1)">+</button>'
        + '</div>'
        + '<div class="cart-item-sum">' + (item.price * item.qty) + ' Br</div>'
        + '<button class="cart-item-remove" onclick="cartRemove(\'' + item.id + '\')" aria-label="Удалить">'
        +   '<i class="fas fa-times"></i>'
        + '</button>'
        + '</div>';
    });
    container.innerHTML = html;

    var total = cart.reduce(function (s, i) { return s + i.price * i.qty; }, 0);
    if (totalEl) totalEl.textContent = total + ' Br';
  }

  // ── Отправка заказа в Telegram ────────────────────────────────────────────
  function submitOrder(e) {
    e.preventDefault();
    var cart = getCart();
    if (!cart.length) return;

    var name    = document.getElementById('order-name').value.trim();
    var phone   = document.getElementById('order-phone').value.trim();
    var comment = (document.getElementById('order-comment').value || '').trim();
    var total   = cart.reduce(function (s, i) { return s + i.price * i.qty; }, 0);

    var lines = cart.map(function (i) {
      return '— ' + i.name + ' × ' + i.qty + ' = ' + (i.price * i.qty) + ' Br';
    }).join('\n');

    var msg = '🛒 Заказ из корзины\n\n'
            + '📦 Состав:\n' + lines + '\n\n'
            + '💰 Итого: ' + total + ' Br\n\n'
            + '👤 Имя: ' + name + '\n'
            + '📞 Телефон: ' + phone
            + (comment ? '\n💬 Комментарий: ' + comment : '');

    var btn = document.getElementById('cart-submit-btn');
    btn.disabled = true;
    btn.textContent = 'Отправляем...';

    fetch('https://api.telegram.org/bot' + BOT_TOKEN + '/sendMessage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: CHAT_ID, text: msg })
    })
    .then(function (r) { return r.json(); })
    .then(function (data) {
      if (!data.ok) throw new Error();
      saveCart([]);
      document.getElementById('cart-form-wrap').innerHTML =
        '<div class="cart-success">'
        + '<i class="fas fa-check-circle"></i>'
        + '<h3>Заказ принят!</h3>'
        + '<p>Мы свяжемся с вами в ближайшее время.</p>'
        + '<a href="catalog.html" class="btn btn-primary">Продолжить покупки</a>'
        + '</div>';
      renderCartPage();
    })
    .catch(function () {
      btn.disabled = false;
      btn.textContent = 'Оформить заказ';
      alert('Ошибка отправки. Позвоните нам: +375 (29) 164-01-92');
    });
  }

  // ── Инициализация ─────────────────────────────────────────────────────────
  document.addEventListener('DOMContentLoaded', function () {
    injectCartIcon();
    injectCartButton();
    refreshBadge();

    if (document.getElementById('cart-items')) {
      renderCartPage();
      var form = document.getElementById('cart-order-form');
      if (form) form.addEventListener('submit', submitOrder);
    }
  });

  // Глобальные хелперы для inline-onclick в korzina.html
  window.cartRemove    = removeFromCart;
  window.cartChangeQty = changeQty;
})();
