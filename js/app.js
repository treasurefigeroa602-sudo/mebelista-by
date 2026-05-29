// ==================== MOBILE MENU (slide-in) ====================
var burger = document.getElementById('burger');
var mobileMenu = document.getElementById('mobileMenu');
var mobileOverlay = document.getElementById('mobileOverlay');
var mobileClose = document.getElementById('mobileClose');

function openMobileMenu() {
    burger.classList.add('active');
    mobileMenu.classList.add('active');
    mobileOverlay.classList.add('active');
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
    burger.classList.remove('active');
    mobileMenu.classList.remove('active');
    mobileOverlay.classList.remove('active');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
}

burger.addEventListener('click', function () {
    mobileMenu.classList.contains('active') ? closeMobileMenu() : openMobileMenu();
});

mobileClose.addEventListener('click', closeMobileMenu);
mobileOverlay.addEventListener('click', closeMobileMenu);

// Close menu on link click
mobileMenu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeMobileMenu);
});

// Close on Escape
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        closeMobileMenu();
        closeModal();
    }
});

// ==================== MODAL ====================
function openModal(productName) {
    document.getElementById('leadModal').style.display = 'block';
    document.body.style.overflow = 'hidden';

    // Автозаполнение товара
    var productInput = document.getElementById('leadProduct');
    if (productInput) {
        productInput.value = productName || 'Консультация / Расчёт';
    }

    // Обновление заголовка, если выбран конкретный товар
    var modalHeader = document.querySelector('#leadModal h3');
    if (productName && typeof productName === 'string') {
        modalHeader.textContent = productName;
    } else {
        modalHeader.textContent = 'Рассчитать стоимость';
    }

    // Запуск таймера акции
    startModalTimer();

    // Фокус на поле ввода имени при открытии
    setTimeout(function () {
        var nameInput = document.querySelector('#leadModal input[name="name"]');
        if (nameInput) nameInput.focus();
    }, 100);
}

// Открытие модального окна в режиме "Бесплатный замер"
function openModalZamer() {
    openModal();
    var interest = document.getElementById('leadInterest');
    if (interest) interest.value = 'zamer';
    var modalHeader = document.querySelector('#leadModal h3');
    if (modalHeader) modalHeader.textContent = 'Бесплатный замер и подбор';
    var modalDesc = document.querySelector('#leadModal .modal-header p');
    if (modalDesc) modalDesc.textContent = 'Заполните форму — замерщик приедет в удобное время';
    var modalIcon = document.querySelector('#leadModal .modal-icon i');
    if (modalIcon) { modalIcon.className = 'fas fa-ruler-combined'; }
}

// Таймер обратного отсчета в модальном окне
function startModalTimer() {
    var timerDisplay = document.getElementById('timerValue');
    if (!timerDisplay) return;

    // 15 минут
    var duration = 15 * 60;
    var timer = duration, minutes, seconds;

    if (window.modalTimerInterval) clearInterval(window.modalTimerInterval);

    window.modalTimerInterval = setInterval(function () {
        minutes = parseInt(timer / 60, 10);
        seconds = parseInt(timer % 60, 10);

        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;

        timerDisplay.textContent = minutes + ":" + seconds;

        if (--timer < 0) timer = duration;
    }, 1000);
}

function closeModal() {
    document.getElementById('leadModal').style.display = 'none';
    document.body.style.overflow = '';
}

// Close modal on outside click
window.addEventListener('click', function (event) {
    var modal = document.getElementById('leadModal');
    if (event.target === modal) {
        closeModal();
    }
    var pModal = document.getElementById('productModal');
    if (event.target === pModal) {
        closeProductModal();
    }
});

// ==================== FORM SUBMISSION ====================
function submitLead(event) {
    event.preventDefault();

    var form = event.target;
    var submitBtn = form.querySelector('button[type="submit"]');
    var originalText = submitBtn.textContent;

    // Валидация полей
    var name = form.name.value.trim();
    var phone = form.phone.value.trim();

    if (!name) {
        showNotification('Пожалуйста, введите ваше имя');
        form.name.focus();
        return;
    }

    if (!phone || phone.length < 7) {
        showNotification('Введите корректный номер телефона');
        form.phone.focus();
        return;
    }

    // Telegram Bot API
    var TELEGRAM_BOT_TOKEN = '8631251520:AAEOdY9pltIQmhduKL180x-A_bTHjHtmwH8';
    var TELEGRAM_CHAT_ID = '8763695183';

    var product = form.product_name ? form.product_name.value : '';
    var interest = form.interest ? form.interest.value : '';
    var details = product || interest || '—';

    var message = '🔥 Новая заявка с сайта!\n\n'
        + '👤 Имя: ' + name + '\n'
        + '📞 Телефон: ' + phone + '\n'
        + '🛒 Интересует: ' + details + '\n'
        + '📅 Дата: ' + new Date().toLocaleString('ru-RU') + '\n'
        + '🌐 Страница: ' + window.location.pathname;

    submitBtn.disabled = true;
    submitBtn.textContent = 'Отправка...';

    var telegramUrl = 'https://api.telegram.org/bot' + TELEGRAM_BOT_TOKEN + '/sendMessage';

    fetch(telegramUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            chat_id: TELEGRAM_CHAT_ID,
            text: message,
            parse_mode: 'HTML'
        })
    })
        .then(function (response) {
            if (response.ok) {
                submitBtn.textContent = 'Отправлено!';
                submitBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
                form.reset();

                setTimeout(function () {
                    closeModal();
                    showNotification('Спасибо, мы скоро перезвоним!');
                    if (typeof ym === 'function') {
                        ym(107705328, 'reachGoal', 'LEAD');
                    }
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.background = '';
                }, 2000);
            } else {
                throw new Error('Telegram API error');
            }
        })
        .catch(function () {
            alert('Ошибка отправки. Пожалуйста, позвоните нам: +375 (29) 164-01-92');
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            submitBtn.style.background = '';
        });
}

// ==================== NOTIFICATION ====================
function showNotification(message) {
    var notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText =
        'position:fixed;top:100px;right:20px;background:#1e293b;color:white;' +
        'padding:1rem 1.5rem;border-radius:12px;box-shadow:0 10px 25px rgba(0,0,0,0.15);' +
        'z-index:3000;font-weight:600;font-family:inherit;font-size:0.9375rem;' +
        'transform:translateX(120%);transition:transform 0.3s cubic-bezier(0,0,0.2,1);';

    document.body.appendChild(notification);

    // Trigger animation
    requestAnimationFrame(function () {
        notification.style.transform = 'translateX(0)';
    });

    setTimeout(function () {
        notification.style.transform = 'translateX(120%)';
        setTimeout(function () {
            document.body.removeChild(notification);
        }, 300);
    }, 4000);
}

// ==================== SMOOTH SCROLL ====================
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
        var href = this.getAttribute('href');
        if (href === '#') return;
        e.preventDefault();
        var target = document.querySelector(href);
        if (target) {
            var headerOffset = 80;
            var elementPosition = target.offsetTop;
            var offsetPosition = elementPosition - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ==================== HEADER SCROLL EFFECT ====================
var header = document.querySelector('.header');

window.addEventListener('scroll', function () {
    if (window.pageYOffset > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ==================== SCROLL REVEAL (IntersectionObserver) ====================
document.addEventListener('DOMContentLoaded', function () {
    var revealItems = document.querySelectorAll('.reveal-item');

    if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -40px 0px'
        });

        revealItems.forEach(function (item) {
            observer.observe(item);
        });
    } else {
        // Fallback: show all
        revealItems.forEach(function (item) {
            item.classList.add('visible');
        });
    }
});

// ==================== ANIMATED COUNTERS ====================
document.addEventListener('DOMContentLoaded', function () {
    var counters = document.querySelectorAll('.proof-number');
    var countersAnimated = false;

    function easeOutExpo(t) {
        return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
    }

    function animateCounter(el) {
        var target = parseFloat(el.dataset.target);
        var decimals = parseInt(el.dataset.decimals) || 0;
        var duration = 2000;
        var startTime = null;

        function update(currentTime) {
            if (!startTime) startTime = currentTime;
            var elapsed = currentTime - startTime;
            var progress = Math.min(elapsed / duration, 1);
            var easedProgress = easeOutExpo(progress);
            var current = easedProgress * target;

            el.textContent = decimals > 0
                ? current.toFixed(decimals)
                : Math.floor(current);

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    }

    if ('IntersectionObserver' in window) {
        var proofBar = document.querySelector('.proof-bar');
        if (proofBar) {
            var counterObserver = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting && !countersAnimated) {
                        countersAnimated = true;
                        counters.forEach(function (counter) {
                            animateCounter(counter);
                        });
                        counterObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });

            counterObserver.observe(proofBar);
        }
    } else {
        counters.forEach(function (counter) {
            counter.textContent = counter.dataset.target;
        });
    }
});

// ==================== STICKY MOBILE CTA ====================
document.addEventListener('DOMContentLoaded', function () {
    var stickyCta = document.getElementById('stickyCta');
    if (!stickyCta) return;

    var heroSection = document.querySelector('.hero');

    if ('IntersectionObserver' in window && heroSection) {
        var stickyObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    stickyCta.classList.remove('visible');
                } else {
                    stickyCta.classList.add('visible');
                }
            });
        }, { threshold: 0 });

        stickyObserver.observe(heroSection);
    }
});

// ==================== PHONE FORMATTING ====================
document.addEventListener('DOMContentLoaded', function () {
    var phoneInputs = document.querySelectorAll('input[type="tel"]');

    phoneInputs.forEach(function (input) {
        input.addEventListener('input', function (e) {
            var value = e.target.value.replace(/\D/g, '');

            if (value.length > 0 && value[0] === '3' && value[1] === '7' && value[2] === '5') {
                if (value.length <= 12) {
                    value = value.replace(/(\d{3})(\d{2})(\d{3})(\d{2})(\d{2})/, '+$1 ($2) $3-$4-$5');
                }
            }

            e.target.value = value;
        });
    });
});
document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const catalogItems = document.querySelectorAll('.catalog-item');
    const blogItems = document.querySelectorAll('.blog-card');

    if (filterButtons.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                // Фильтрация каталога
                catalogItems.forEach(item => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });

                // Фильтрация блога
                blogItems.forEach(item => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.style.display = 'flex';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }
});

// ==================== SCROLL SPY ====================
window.addEventListener('scroll', function () {
    var scrollPosition = window.scrollY;
    var sections = document.querySelectorAll('section, footer');
    var navLinks = document.querySelectorAll('.desktop-nav a, .mobile-menu-links a');

    var currentSection = '';

    sections.forEach(function (section) {
        var sectionTop = section.offsetTop;
        // Отступ 100px, чтобы подсветка переключалась чуть раньше, чем секция доедет до самого верха
        if (scrollPosition >= (sectionTop - 100)) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(function (link) {
        link.classList.remove('active');
        if (currentSection && link.getAttribute('href') === '#' + currentSection) {
            link.classList.add('active');
        }
    });
});

// ==================== CATALOG IMAGE HOVER ====================
document.addEventListener('DOMContentLoaded', () => {
    const catalogItems = document.querySelectorAll('.catalog-item[data-hover-image]');

    // Preload hover images to prevent flicker on first hover
    const hoverImages = [];
    catalogItems.forEach(item => {
        const hoverSrc = item.dataset.hoverImage;
        if (hoverSrc) {
            const img = new Image();
            img.src = hoverSrc;
            hoverImages.push(img);
        }
    });

    catalogItems.forEach(item => {
        const imgElement = item.querySelector('img');
        const hoverSrc = item.dataset.hoverImage;
        if (!imgElement || !hoverSrc) return;

        const originalSrc = imgElement.src;

        item.addEventListener('mouseenter', () => { imgElement.src = hoverSrc; });
        item.addEventListener('mouseleave', () => { imgElement.src = originalSrc; });
    });
});

// ==================== PRODUCT MODAL LOGIC ====================
let currentSlideIndex = 0;

function openProductModal(item) {
    const modal = document.getElementById('productModal');
    const sliderContainer = document.getElementById('modalSlider');
    const dotsContainer = document.getElementById('modalDots');
    const title = item.querySelector('.catalog-name').textContent;
    const price = item.querySelector('.catalog-price').textContent;
    const style = item.querySelector('.catalog-style').textContent;
    const desc = item.dataset.description || 'Описание уточняйте у менеджера.';

    // Get images from data attribute or fallback to src + hover
    let images = [];
    if (item.dataset.images) {
        images = item.dataset.images.split(',');
    } else {
        const mainImg = item.querySelector('img').src;
        images.push(mainImg);
        if (item.dataset.hoverImage) images.push(item.dataset.hoverImage);
    }

    // Build slider HTML
    sliderContainer.innerHTML = '';
    dotsContainer.innerHTML = '';
    images.forEach((imgSrc, index) => {
        const img = document.createElement('img');
        img.src = imgSrc.trim();
        img.className = index === 0 ? 'modal-slide active' : 'modal-slide';
        sliderContainer.appendChild(img);

        const dot = document.createElement('button');
        dot.className = index === 0 ? 'slider-dot active' : 'slider-dot';
        dot.setAttribute('aria-label', `Slide ${index + 1}`);
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });
    currentSlideIndex = 0;

    // Hide controls if only one image
    const showControls = images.length > 1;
    document.querySelector('.slider-btn.prev').style.display = showControls ? 'flex' : 'none';
    document.querySelector('.slider-btn.next').style.display = showControls ? 'flex' : 'none';
    dotsContainer.style.display = showControls ? 'flex' : 'none';

    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalPrice').textContent = price;
    document.getElementById('modalStyle').textContent = style;
    document.getElementById('modalDesc').textContent = desc;

    // Обновляем кнопку "Рассчитать", чтобы она открывала форму с названием товара
    const ctaBtn = document.querySelector('.product-modal-info .btn-primary');
    ctaBtn.onclick = function () {
        openModal(title); // Передаем название товара
        closeProductModal();
    };

    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeProductModal() {
    document.getElementById('productModal').style.display = 'none';
    document.body.style.overflow = '';
}

function moveSlide(n) {
    const slides = document.querySelectorAll('.modal-slide');
    const dots = document.querySelectorAll('.slider-dot');
    if (slides.length <= 1) return;

    slides[currentSlideIndex].classList.remove('active');
    if (dots.length > 0) dots[currentSlideIndex].classList.remove('active');

    currentSlideIndex = (currentSlideIndex + n + slides.length) % slides.length;

    slides[currentSlideIndex].classList.add('active');
    if (dots.length > 0) dots[currentSlideIndex].classList.add('active');
}

function goToSlide(index) {
    const slides = document.querySelectorAll('.modal-slide');
    const dots = document.querySelectorAll('.slider-dot');
    if (slides.length <= 1 || index === currentSlideIndex) return;

    slides[currentSlideIndex].classList.remove('active');
    dots[currentSlideIndex].classList.remove('active');

    currentSlideIndex = index;

    slides[currentSlideIndex].classList.add('active');
    dots[currentSlideIndex].classList.add('active');
}

// Attach click event to catalog items (excluding buttons inside if any)
document.addEventListener('DOMContentLoaded', () => {
    const catalogItems = document.querySelectorAll('.catalog-item');
    catalogItems.forEach(item => {
        item.addEventListener('click', (e) => {
            openProductModal(item);
        });
    });

    // Swipe support for slider
    const slider = document.getElementById('modalSlider');
    if (slider) {
        let touchStartX = 0;
        let touchEndX = 0;

        slider.addEventListener('touchstart', e => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        slider.addEventListener('touchend', e => {
            touchEndX = e.changedTouches[0].screenX;
            if (touchEndX < touchStartX - 50) moveSlide(1); // Свайп влево -> Вперед
            if (touchEndX > touchStartX + 50) moveSlide(-1); // Свайп вправо -> Назад
        }, { passive: true });
    }
});

// ==================== LAZY LOAD MAP ====================
document.addEventListener('DOMContentLoaded', function () {
    var lazyMap = document.querySelector('.lazy-map');
    if (!lazyMap) return;

    if ('IntersectionObserver' in window) {
        var mapObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    var iframe = entry.target;
                    iframe.src = iframe.dataset.src;
                    mapObserver.unobserve(iframe);
                }
            });
        }, {
            rootMargin: '300px 0px' // Начинаем загрузку за 300px до появления
        });

        mapObserver.observe(lazyMap);
    } else {
        // Fallback для очень старых браузеров
        lazyMap.src = lazyMap.dataset.src;
    }
});

// ==================== BEFORE / AFTER SLIDER ====================
document.addEventListener('DOMContentLoaded', function () {
    const container = document.getElementById('baContainer');
    const slider = container ? container.querySelector('.ba-slider') : null;

    if (container && slider) {
        slider.addEventListener('input', (e) => {
            container.style.setProperty('--position', `${e.target.value}%`);
        });
    }
});

// ==================== HIDE FLOATING BUTTONS ON FOOTER ====================
document.addEventListener('DOMContentLoaded', function () {
    var socialFloat = document.querySelector('.social-float');
    var footer = document.querySelector('.footer');

    if (socialFloat && footer && 'IntersectionObserver' in window) {
        var footerObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    socialFloat.classList.add('hidden');
                } else {
                    socialFloat.classList.remove('hidden');
                }
            });
        }, { rootMargin: '0px', threshold: 0 });

        footerObserver.observe(footer);
    }
});

// ==================== QUIZ LOGIC ====================
let currentQuizStep = 1;
const totalQuizSteps = 4;

function changeQuizStep(direction) {
    const newStep = currentQuizStep + direction;

    // Validation for Next
    if (direction > 0) {
        const currentStepEl = document.querySelector(`.quiz-step[data-step="${currentQuizStep}"]`);

        // Check radios
        const radios = currentStepEl.querySelectorAll('input[type="radio"]');
        if (radios.length > 0) {
            let valid = false;
            radios.forEach(r => { if (r.checked) valid = true; });
            if (!valid) {
                showNotification('Выберите вариант ответа');
                return;
            }
        } else {
            // Check text inputs (last step)
            const textInputs = currentStepEl.querySelectorAll('input[type="text"], input[type="tel"]');
            let allFilled = true;
            textInputs.forEach(input => {
                if (!input.value.trim()) allFilled = false;
            });
            if (!allFilled) {
                showNotification('Заполните все поля');
                return;
            }
        }
    }

    if (newStep < 1 || newStep > totalQuizSteps) return;

    // Hide current
    document.querySelector(`.quiz-step[data-step="${currentQuizStep}"]`).classList.remove('active');

    // Show new
    currentQuizStep = newStep;
    document.querySelector(`.quiz-step[data-step="${currentQuizStep}"]`).classList.add('active');

    // Update UI
    updateQuizUI();
}

function updateQuizUI() {
    // Progress
    const progressPercent = (currentQuizStep / totalQuizSteps) * 100;

    document.getElementById('quizProgress').style.width = `${progressPercent}%`;
    document.getElementById('quizStepNum').textContent = currentQuizStep;

    // Buttons
    const prevBtn = document.getElementById('quizPrev');
    const nextBtn = document.getElementById('quizNext');
    const submitBtn = document.getElementById('quizSubmit');

    prevBtn.style.display = currentQuizStep === 1 ? 'none' : 'inline-block';

    if (currentQuizStep === totalQuizSteps) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'inline-block';
    } else {
        nextBtn.style.display = 'inline-block';
        submitBtn.style.display = 'none';
    }
}

function submitQuiz(event) {
    event.preventDefault();
    const form = event.target;
    const submitBtn = document.getElementById('quizSubmit');

    const phone = form.phone.value;
    if (phone.length < 7) {
        showNotification('Введите корректный номер');
        return;
    }

    // 1. Настройки Telegram (ЗАМЕНИТЕ НА СВОИ ДАННЫЕ)
    const BOT_TOKEN = 'ВАШ_ТОКЕН'; // Например: 5566778899:AAG...
    const CHAT_ID = 'ВАШ_CHAT_ID'; // Например: 123456789

    // 2. Формирование сообщения
    const message = `
<b>🔥 Новая заявка (Квиз)</b>

<b>👤 Имя:</b> ${form.name.value}
<b>📞 Телефон:</b> ${form.phone.value}

<b>⚙️ Параметры кухни:</b>
• Форма: ${form.shape.value}
• Размер: ${form.size.value}
• Бюджет: ${form.budget.value}
`;

    submitBtn.disabled = true;
    submitBtn.textContent = 'Отправка...';

    // 3. Отправка в Telegram
    fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            chat_id: CHAT_ID,
            text: message,
            parse_mode: 'HTML'
        })
    })
        .then(response => {
            if (response.ok) {
                submitBtn.textContent = 'Отправлено!';
                submitBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
                showNotification('Спасибо! Расчёт будет готов через 15 минут');
                if (typeof ym === 'function') {
                    ym(107705328, 'reachGoal', 'QUIZ_LEAD');
                }
            } else {
                throw new Error('Telegram Error');
            }
        })
        .catch(error => {
            console.error(error);
            showNotification('Ошибка отправки. Свяжитесь с нами по телефону.');
            submitBtn.disabled = false;
            submitBtn.textContent = 'Попробовать снова';
        });
}
// ==================== SCROLL REAVEAL (Intersection Observer) ====================
document.addEventListener('DOMContentLoaded', function () {
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // observer.unobserve(entry.target); // Оставляем, если хотим разовое появление
            }
        });
    }, revealOptions);

    const itemsToReveal = document.querySelectorAll('.reveal-item, .advantage-card, .step, .catalog-item, .gallery-item');
    itemsToReveal.forEach(item => {
        item.classList.add('reveal-item'); // Убедимся, что у всех есть базовый класс
        revealObserver.observe(item);
    });
});

// ==================== FAQ ACCORDION LOGIC ====================
document.addEventListener('DOMContentLoaded', function () {
    const accordionHeaders = document.querySelectorAll('.faq-accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', function () {
            const item = this.parentElement;
            const isActive = item.classList.contains('active');

            // Close all other items
            document.querySelectorAll('.faq-accordion-item').forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-accordion-header').setAttribute('aria-expanded', 'false');
            });

            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
                this.setAttribute('aria-expanded', 'true');
            }
        });
    });
});

// ==================== FAQ ACCORDION (Catalog Page) ====================
document.addEventListener('DOMContentLoaded', function () {
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(function (question) {
        question.addEventListener('click', function () {
            const item = this.closest('.faq-item');
            const isActive = item.classList.contains('active');

            // Close all other items
            document.querySelectorAll('.faq-item').forEach(function (otherItem) {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
            });

            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
                this.setAttribute('aria-expanded', 'true');
            }
        });
    });
});

// ==================== ЦЕЛИ ЯНДЕКС.МЕТРИКИ ====================
document.addEventListener('DOMContentLoaded', function () {
    // Клик по телефону — цель PHONE_CLICK
    document.querySelectorAll('a[href^="tel:"]').forEach(function (link) {
        link.addEventListener('click', function () {
            if (typeof ym === 'function') {
                ym(107705328, 'reachGoal', 'PHONE_CLICK');
            }
        });
    });
});

// ==================== ПОИСК ====================
var searchToggle  = document.getElementById('searchToggle');
var searchOverlay = document.getElementById('searchOverlay');
var searchOverlayClose = document.getElementById('searchOverlayClose');
var searchOverlayInput = document.getElementById('searchOverlayInput');

if (searchToggle && searchOverlay) {
    searchToggle.addEventListener('click', function () {
        searchOverlay.classList.toggle('active');
        if (searchOverlay.classList.contains('active') && searchOverlayInput) {
            searchOverlayInput.focus();
        }
    });
}
if (searchOverlayClose && searchOverlay) {
    searchOverlayClose.addEventListener('click', function () {
        searchOverlay.classList.remove('active');
    });
}
// Клик по тёмному фону (не по форме) — закрываем поиск
if (searchOverlay) {
    searchOverlay.addEventListener('click', function (e) {
        if (!e.target.closest('.search-overlay-form')) {
            searchOverlay.classList.remove('active');
        }
    });
}
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && searchOverlay) {
        searchOverlay.classList.remove('active');
    }
});

// Блокируем отправку пустого поиска (десктоп и мобиль)
document.querySelectorAll('.header-search, .search-overlay-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
        var input = form.querySelector('input[name="q"]');
        if (input && !input.value.trim()) {
            e.preventDefault();
            input.focus();
        }
    });
});
