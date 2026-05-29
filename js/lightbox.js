// ==================== УНИВЕРСАЛЬНЫЙ ЛАЙТБОКС ====================
// Не меняет структуру DOM — только добавляет обработчики кликов
(function () {
    var currentIndex = 0;
    var currentGroup = [];

    // Создаём DOM лайтбокса один раз и вставляем в body
    function createLightboxDOM() {
        var lb = document.createElement('div');
        lb.id = 'uLightbox';
        lb.className = 'u-lightbox';
        lb.innerHTML =
            '<button class="u-lb-close" aria-label="Закрыть">&times;</button>' +
            '<button class="u-lb-btn u-lb-prev" aria-label="Предыдущее"><i class="fas fa-chevron-left"></i></button>' +
            '<button class="u-lb-btn u-lb-next" aria-label="Следующее"><i class="fas fa-chevron-right"></i></button>' +
            '<div class="u-lb-wrap"><img id="uLbImg" src="" alt=""></div>' +
            '<div class="u-lb-counter" id="uLbCounter"></div>' +
            '<a class="u-lb-link" id="uLbLink" href="#" style="display:none">Перейти к товару &rarr;</a>';
        document.body.appendChild(lb);

        lb.querySelector('.u-lb-close').addEventListener('click', closeLightbox);
        lb.querySelector('.u-lb-prev').addEventListener('click', function () { navLightbox(-1); });
        lb.querySelector('.u-lb-next').addEventListener('click', function () { navLightbox(1); });
        lb.addEventListener('click', function (e) {
            if (e.target === lb) closeLightbox();
        });
    }

    function openLightbox(group, index) {
        currentGroup = group;
        currentIndex = index;
        updateLightbox();
        document.getElementById('uLightbox').classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        var lb = document.getElementById('uLightbox');
        if (lb) lb.classList.remove('active');
        document.body.style.overflow = '';
    }

    function navLightbox(dir) {
        currentIndex = (currentIndex + dir + currentGroup.length) % currentGroup.length;
        updateLightbox();
    }

    function updateLightbox() {
        var item = currentGroup[currentIndex];
        document.getElementById('uLbImg').src = item.src;
        document.getElementById('uLbImg').alt = item.alt || '';

        var counter = document.getElementById('uLbCounter');
        counter.textContent = currentGroup.length > 1
            ? (currentIndex + 1) + ' / ' + currentGroup.length
            : '';

        var link = document.getElementById('uLbLink');
        if (item.link) {
            link.href = item.link;
            link.style.display = 'inline-block';
        } else {
            link.style.display = 'none';
        }

        var prevBtn = document.querySelector('.u-lb-prev');
        var nextBtn = document.querySelector('.u-lb-next');
        if (prevBtn) prevBtn.style.display = currentGroup.length > 1 ? 'flex' : 'none';
        if (nextBtn) nextBtn.style.display = currentGroup.length > 1 ? 'flex' : 'none';
    }

    document.addEventListener('DOMContentLoaded', function () {
        createLightboxDOM();

        // ---- 1. КАТАЛОГ: клик по img, DOM не меняем ----
        var catalogItems = document.querySelectorAll('.catalog-item');
        if (catalogItems.length > 0) {
            var catalogGroup = [];
            catalogItems.forEach(function (item) {
                var img = item.querySelector('img');
                if (!img) return;
                catalogGroup.push({
                    src: img.src,
                    alt: img.alt || '',
                    link: item.getAttribute('href') || null
                });
            });

            catalogItems.forEach(function (item, i) {
                var img = item.querySelector('img');
                if (!img) return;

                // Клик строго на img — stopPropagation не даёт сработать openProductModal из app.js
                img.style.cursor = 'zoom-in';
                img.addEventListener('click', function (e) {
                    e.preventDefault();
                    e.stopPropagation();
                    openLightbox(catalogGroup, i);
                });
            });
        }

        // ---- 2. СТРАНИЦЫ ТОВАРОВ: цвета фасадов ----
        // Оборачиваем <img> в positioned-контейнер и кладём overlay туда,
        // чтобы он был ограничен границами изображения, а не всего item'а.
        var colorItems = document.querySelectorAll('.color-sample-item');
        if (colorItems.length > 0) {
            var colorGroup = [];
            colorItems.forEach(function (item) {
                var img = item.querySelector('img');
                var label = item.querySelector('.color-sample-label');
                if (!img) return;
                colorGroup.push({
                    src: img.src,
                    alt: label ? label.textContent : (img.alt || '')
                });
            });

            colorItems.forEach(function (item, i) {
                var img = item.querySelector('img');
                if (!img) return;
                item.style.cursor = 'pointer';

                // Оборачиваем img в div с position:relative — overlay будет строго внутри него
                var wrap = document.createElement('div');
                wrap.className = 'u-lb-img-wrap';
                wrap.style.cssText = 'position:relative;display:block;line-height:0;border-radius:inherit;overflow:hidden;';
                img.parentNode.insertBefore(wrap, img);
                wrap.appendChild(img);

                var overlay = document.createElement('div');
                overlay.className = 'u-lb-overlay';
                overlay.innerHTML = '<i class="fas fa-expand-alt"></i>';
                wrap.appendChild(overlay);

                item.addEventListener('click', function () {
                    openLightbox(colorGroup, i);
                });
            });
        }

        // ---- 3. СТРАНИЦЫ ТОВАРОВ: главное фото кухни ----
        var mainProductImg = document.getElementById('main-product-image');
        if (mainProductImg) {
            var thumbs = document.querySelectorAll('.thumb-img');
            var photoGroup = [];

            if (thumbs.length > 0) {
                thumbs.forEach(function (t) {
                    photoGroup.push({ src: t.src, alt: t.alt || '' });
                });
            } else {
                photoGroup = [{ src: mainProductImg.src, alt: mainProductImg.alt || '' }];
            }

            var mainContainer = mainProductImg.parentElement;
            mainContainer.style.cursor = 'zoom-in';

            // Оверлей поверх главного фото
            var mainOverlay = document.createElement('div');
            mainOverlay.className = 'u-lb-overlay u-lb-overlay--main';
            mainOverlay.innerHTML = '<i class="fas fa-expand-alt"></i>';
            mainContainer.style.position = 'relative';
            mainContainer.appendChild(mainOverlay);

            mainContainer.addEventListener('click', function () {
                var currentSrc = mainProductImg.src;
                var idx = 0;
                photoGroup.forEach(function (p, j) {
                    if (p.src === currentSrc) idx = j;
                });
                openLightbox(photoGroup, idx);
            });
        }
    });

    // Управление клавиатурой
    document.addEventListener('keydown', function (e) {
        var lb = document.getElementById('uLightbox');
        if (!lb || !lb.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') navLightbox(-1);
        if (e.key === 'ArrowRight') navLightbox(1);
    });
})();
