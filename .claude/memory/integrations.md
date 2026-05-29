---
name: Интеграции kitchen-landing
description: Telegram бот, аналитика, хостинг, Google Ads тег
type: project
originSessionId: 9cbdb2c0-27a3-4664-930e-cfac266d23c9
---
## Telegram (отправка заявок)
- Bot Token: `8631251520:AAEOdY9pltIQmhduKL180x-A_bTHjHtmwH8`
- Chat ID: `8763695183`
- Используется в: обычная форма заявки + квиз (submitLead, submitQuiz в app.js)

## Хостинг
- hoster.by + FTP, домен mebelista.by (основной)
- Vercel проект mebelistaby — УДАЛЁН 26 апреля 2026 (дублировал SEO)
- GitHub аккаунт: treasurefigeroa602-sudo

## Соцсети
- Instagram: @mebelistaby (бизнес-аккаунт, создан апрель 2026)
- Facebook страница: Mebelista (привязана к Instagram)
- Meta Business Suite: подключён через Instagram

## Google Ads тег (обязательно на всех страницах)
Тег добавляется сразу после `<head>` на КАЖДОЙ новой HTML-странице (карточки товаров, разделы каталога, статьи и т.д.):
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
**Правило:** при генерации любого нового HTML-файла для сайта — тег обязателен. Используется для Google Ads конверсий.

## Google Ads конверсия звонка (обязательно на всех страницах)
На каждой новой HTML-странице перед `</head>` добавлять функцию отслеживания звонка:
```html
<script>
function gtag_report_conversion(url) {
  var callback = function () {
    if (typeof(url) != 'undefined') {
      window.location = url;
    }
  };
  gtag('event', 'conversion', {
      'send_to': 'AW-18158895945/6g9xCMyf5q0cEMmG69JD',
      'value': 1.0,
      'currency': 'USD',
      'event_callback': callback
  });
  return false;
}
</script>
```
И на обе телефонные ссылки добавлять `onclick="return gtag_report_conversion()"`:
- Навигационная: `<a href="tel:+375291640192" class="phone" onclick="return gtag_report_conversion()">`
- Плавающая кнопка: `<a href="tel:+375291640192" class="social-btn phone" onclick="return gtag_report_conversion()">`

**Правило:** при создании любой новой карточки товара, раздела каталога или другой HTML-страницы — оба блока (base tag + conversion function + onclick на телефоне) обязательны.

## Яндекс.Метрика
- Счётчик: `107705328`, подключён на всех страницах

## Карта
- Яндекс.Карты (iframe, lazy load через IntersectionObserver)
- Адрес: Минск, ТЦ Европа
