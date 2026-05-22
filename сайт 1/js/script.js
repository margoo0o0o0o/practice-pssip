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

// Функция для переключения групп фоток в галерее (по 3 штуки за раз)
const gallerySlides = [
    { main: 'img/gallery1.jpg', top: 'img/gallery2.jpg', bot: 'img/gallery3.jpg' },
    { main: 'img/gallery4.jpg', top: 'img/gallery5.jpg', bot: 'img/gallery6.jpg' },
    { main: 'img/gallery7.jpg', top: 'img/gallery8.jpg', bot: 'img/gallery9.jpg' },
    { main: 'img/gallery10.jpg', top: 'img/gallery11.jpg', bot: 'img/gallery12.jpg' },
    { main: 'img/gallery13.jpg', top: 'img/gallery14.jpg', bot: 'img/gallery15.jpg' },
    { main: 'img/gallery16.jpg', top: 'img/gallery17.jpg', bot: 'img/gallery18.jpg' },
    { main: 'img/gallery19.jpg', top: 'img/gallery20.jpg', bot: 'img/gallery21.jpg' },
    { main: 'img/gallery22.jpg', top: 'img/gallery23.jpg', bot: 'img/gallery24.jpg' },
    { main: 'img/gallery25.jpg', top: 'img/gallery26.jpg', bot: 'img/gallery27.jpg' },
    { main: 'img/gallery28.jpg', top: 'img/gallery29.jpg', bot: 'img/gallery30.jpg' },
    { main: 'img/gallery31.jpg', top: 'img/gallery32.jpg', bot: 'img/gallery33.jpg' }
];

let currentGallerySlide = 0;

function changeGallerySlide(direction) {
    currentGallerySlide = (currentGallerySlide + direction + gallerySlides.length) % gallerySlides.length;
    
    document.getElementById('main-img').src = gallerySlides[currentGallerySlide].main;
    document.getElementById('side-top-img').src = gallerySlides[currentGallerySlide].top;
    document.getElementById('side-bot-img').src = gallerySlides[currentGallerySlide].bot;
    document.getElementById('gallery-counter').innerText = `${currentGallerySlide + 1} / ${gallerySlides.length}`;
}

// Плавный аккордеон
function toggleAccordion(header) {
    const item = header.parentElement;
    const isActive = item.classList.contains('active');
    
    document.querySelectorAll('.accordion-item').forEach(function(accordion) {
        accordion.classList.remove('active');
    });
    
    if (!isActive) {
        item.classList.add('active');
    }
}

// Бургер-меню
function toggleMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('active');
}