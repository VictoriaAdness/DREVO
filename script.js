document.addEventListener('DOMContentLoaded', () => {
    
    // =========================================
    // 1. ЛОГИКА ДЛЯ ВКЛАДОК КАТАЛОГА
    // =========================================
    const tabButtons = document.querySelectorAll('.tab-btn');
    const productCards = document.querySelectorAll('.product-card');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            const targetCategory = button.getAttribute('data-category');

            productCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                if (targetCategory === 'all' || cardCategory.includes(targetCategory)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // ==========================================
    // 2. Логика слайдера отзывов
    // ==========================================
    const prevBtn = document.querySelector('.slider-btn--prev');
    const nextBtn = document.querySelector('.slider-btn--next');
    const viewport = document.querySelector('.slider-viewport');
    const progressBar = document.querySelector('.slider-progress__bar');

    if (viewport && prevBtn && nextBtn) {
        
        // Прокрутка ВПЕРЕД
        nextBtn.addEventListener('click', () => {
            const card = document.querySelector('.review-card');
            const gap = 20; // Отступ из CSS
            const scrollAmount = card.offsetWidth + gap;
            viewport.scrollBy({ left: scrollAmount, behavior: 'smooth' }); 
        });

        // Прокрутка НАЗАД
        prevBtn.addEventListener('click', () => {
            const card = document.querySelector('.review-card');
            const gap = 20;
            const scrollAmount = card.offsetWidth + gap;
            viewport.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });

        // Обновление полоски прогресса (без задержек)
        viewport.addEventListener('scroll', () => {
            if (progressBar) {
                const maxScroll = viewport.scrollWidth - viewport.clientWidth;
                const progress = maxScroll > 0 ? viewport.scrollLeft / maxScroll : 0;
                const visibleWidth = (viewport.clientWidth / viewport.scrollWidth) * 100;
                
                progressBar.style.width = `${visibleWidth}%`;
                progressBar.style.left = `${progress * (100 - visibleWidth)}%`;
            }
        }, { passive: true }); // passive: true ускоряет работу скролла

        // СБРОС СЛАЙДЕРА ПРИ КЛИКЕ ПО МЕНЮ
        const navLinks = document.querySelectorAll('.nav__list a, .footer__nav a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                viewport.scrollLeft = 0; // Мгновенный сброс в начало
            });
        });
    }



        // ==========================================
    // 3. Кнопка "Показать ещё" (Пуленепробиваемая версия)
    // ==========================================
    const checkReadMore = () => {
        const reviewCards = document.querySelectorAll('.review-card');
        reviewCards.forEach(card => {
            const text = card.querySelector('.review-text');
            const btn = card.querySelector('.read-more-btn');
            
            if (text && btn) {
                // Если текст уже раскрыт пользователем, мы его не трогаем
                if (text.classList.contains('expanded')) return;

                // Проверяем, обрезан ли текст. 
                // Разница в 2px нужна, чтобы браузер не глючил из-за долей пикселя
                if (text.scrollHeight - text.clientHeight > 2) { 
                    btn.style.display = 'block'; // Текст не влезает — показываем кнопку
                } else {
                    btn.style.display = 'none';  // Текст влезает полностью — прячем
                }
            }
        });
    };

    // 1. Проверяем при полной загрузке страницы
    window.addEventListener('load', checkReadMore);

    // 2. Проверяем при изменении размера окна (чтобы работало в DevTools)
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        // Ждем 250 миллисекунд, пока CSS применит новые размеры, и проверяем
        resizeTimer = setTimeout(checkReadMore, 250); 
    });

    // 3. И на всякий случай проверяем один раз через полсекунды после старта
    setTimeout(checkReadMore, 500);


    // ==========================================
    // 4. Обработчик клика по кнопке "Показать ещё"
    // ==========================================
    const readMoreButtons = document.querySelectorAll('.read-more-btn');
    
    readMoreButtons.forEach(function(btn) {
        btn.addEventListener('click', function(e) {
            // Останавливаем, чтобы слайдер не перехватывал клик
            e.stopPropagation();
            e.preventDefault();

            // Находим карточку и текст внутри неё
            const card = this.closest('.review-card');
            const text = card.querySelector('.review-text');
            
            if (text) {
                // Переключаем класс expanded (он и раскрывает текст в CSS)
                text.classList.toggle('expanded');
                
                // Меняем текст на самой кнопке
                if (text.classList.contains('expanded')) {
                    this.textContent = 'Скрыть';
                } else {
                    this.textContent = 'Показать ещё';
                }
            }
        });
    });

    // ==========================================
    // 4. Мобильное меню (Бургер)
    // ==========================================
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav');

    if (burger && nav) {
        burger.addEventListener('click', () => {
            burger.classList.toggle('active');
            nav.classList.toggle('active');
        });
    }

    // ==========================================
    // 5. Модальное окно
    // ==========================================
    const form = document.querySelector('.consult-form');
    const modal = document.getElementById('successModal');
    const closeBtn = document.querySelector('.close-btn');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault(); 
            modal.style.display = 'flex'; 
            form.reset(); 
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            modal.style.display = 'none';
        });
    }

    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // ==========================================
    // 6. Маска для телефона
    // ==========================================
    const phoneInput = document.querySelector('input[type="tel"]');

    if (phoneInput) {
        phoneInput.setAttribute('inputmode', 'numeric'); 
        
        phoneInput.addEventListener('input', function(e) {
            let digits = this.value.replace(/\D/g, '');
            if (digits.length > 0 && digits[0] !== '7') {
                digits = '7' + digits;
            }
            digits = digits.slice(0, 11);
            
            let formatted = '+7';
            if (digits.length > 1) formatted += ` (${digits.slice(1, 4)}`;
            if (digits.length >= 4) formatted += ')';
            if (digits.length > 4) formatted += ` ${digits.slice(4, 7)}`;
            if (digits.length > 7) formatted += `-${digits.slice(7, 9)}`;
            if (digits.length > 9) formatted += `-${digits.slice(9, 11)}`;
            
            this.value = formatted;
        });

        phoneInput.addEventListener('blur', function() {
            const digits = this.value.replace(/\D/g, '');
            if (digits.length > 0 && digits.length < 11) {
                this.setCustomValidity('Введите полный номер телефона (11 цифр)');
            } else {
                this.setCustomValidity(''); 
            }
        });
    }
});