// Функция для перелистывания фоток в карточках номеров
function changeSlide(btn, direction) {
    const container = btn.parentElement;
    const images = Array.from(container.querySelectorAll('img:not(.room-nav-btn img)'));
    let activeIndex = images.findIndex(img => img.classList.contains('active'));
    
    if (activeIndex === -1) activeIndex = 0;
    
    images[activeIndex].classList.remove('active');
    
    let newIndex = activeIndex + direction;
    
    if (newIndex >= images.length) newIndex = 0;
    if (newIndex < 0) newIndex = images.length - 1;
    
    images[newIndex].classList.add('active');
}

// Инициализация
document.addEventListener('DOMContentLoaded', function() {
    // ===== TOOLTIPS (Виджет 5) =====
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function(el) {
        return new bootstrap.Tooltip(el);
    });
    
    // ===== POPOVERS (Виджет 6) =====
    const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    popoverTriggerList.map(function(el) {
        return new bootstrap.Popover(el);
    });
    
    // ===== ГАЛЕРЕЯ - ТОЛЬКО КНОПКАМИ =====
    const carouselElement = document.getElementById('galleryCarousel');
    if (carouselElement) {
        const carousel = new bootstrap.Carousel(carouselElement, {
            interval: false,
            wrap: true,
            ride: false
        });
        
        const counter = document.getElementById('galleryCounter');
        const totalSlides = document.querySelectorAll('#galleryCarousel .carousel-item').length;
        
        function updateCounter() {
            const activeIndex = Array.from(carouselElement.querySelectorAll('.carousel-item')).findIndex(item => item.classList.contains('active'));
            if (counter) {
                counter.textContent = (activeIndex + 1) + ' / ' + totalSlides;
            }
        }
        
        carouselElement.addEventListener('slid.bs.carousel', updateCounter);
        
        const prevBtn = document.getElementById('galleryPrevBtn');
        const nextBtn = document.getElementById('galleryNextBtn');
        
        if (prevBtn) {
            prevBtn.addEventListener('click', function() { carousel.prev(); });
        }
        if (nextBtn) {
            nextBtn.addEventListener('click', function() { carousel.next(); });
        }
        
        updateCounter();
    }
    
    // ===== ФОРМА СО СПИННЕРОМ (Виджет 10) =====
    const form = document.getElementById('bookingForm');
    const submitBtn = document.getElementById('submitBtn');
    const btnText = document.getElementById('btnText');
    const spinner = document.getElementById('spinner');
    
    if (form && submitBtn) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nameInput = this.querySelector('input[placeholder="Имя"]');
            const phoneInput = this.querySelector('input[placeholder="Телефон"]');
            const dateIn = this.querySelector('input[placeholder="Дата заезда"]');
            const dateOut = this.querySelector('input[placeholder="Дата выезда"]');
            
            if (!nameInput.value.trim()) {
                alert('Пожалуйста, введите ваше имя');
                nameInput.focus();
                return;
            }
            
            if (!phoneInput.value.trim()) {
                alert('Пожалуйста, введите номер телефона');
                phoneInput.focus();
                return;
            }
            
            if (!dateIn.value.trim()) {
                alert('Пожалуйста, укажите дату заезда');
                dateIn.focus();
                return;
            }
            
            if (!dateOut.value.trim()) {
                alert('Пожалуйста, укажите дату выезда');
                dateOut.focus();
                return;
            }
            
            if (spinner && btnText) {
                btnText.classList.add('d-none');
                spinner.classList.remove('d-none');
                submitBtn.disabled = true;
            }
            
            setTimeout(() => {
                if (spinner && btnText) {
                    spinner.classList.add('d-none');
                    btnText.classList.remove('d-none');
                    submitBtn.disabled = false;
                }
                alert('✅ Спасибо! Ваша заявка принята.');
                form.reset();
                
                const modal = bootstrap.Modal.getInstance(document.getElementById('bookingModal'));
                if (modal) modal.hide();
            }, 2000);
        });
    }
    
    // ===== ПЛАВНАЯ ПРОКРУТКА К ЯКОРЯМ =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // Пропускаем пустые ссылки
            if (targetId === '#' || targetId === '' || targetId === '#!' || targetId === '#0') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                // Плавная прокрутка
                targetElement.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Закрываем offcanvas если открыт
                const offcanvas = document.getElementById('mobileMenu');
                if (offcanvas && offcanvas.classList.contains('show')) {
                    const bsOffcanvas = bootstrap.Offcanvas.getInstance(offcanvas);
                    if (bsOffcanvas) bsOffcanvas.hide();
                }
                
                // Закрываем dropdown если открыт
                const dropdowns = document.querySelectorAll('.dropdown-menu.show');
                dropdowns.forEach(dropdown => {
                    const parent = dropdown.closest('.dropdown');
                    if (parent) {
                        const btn = parent.querySelector('[data-bs-toggle="dropdown"]');
                        if (btn) {
                            const bsDropdown = bootstrap.Dropdown.getInstance(btn);
                            if (bsDropdown) bsDropdown.hide();
                        }
                    }
                });
                
                // Делаем отступ от шапки после прокрутки
                setTimeout(() => {
                    const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 70;
                    const currentScroll = window.scrollY;
                    const targetTop = targetElement.getBoundingClientRect().top + window.scrollY;
                    
                    window.scrollTo({
                        top: targetTop - navbarHeight - 10,
                        behavior: 'smooth'
                    });
                }, 10);
            }
        });
    });
    
    console.log('✅ Все виджеты инициализированы!');
});