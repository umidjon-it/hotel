// ===== LUXURY HOTEL JAVASCRIPT =====
const HOTEL_PHONE = '996555123456';
let currentLang = 'ru';
let slideIndex = 0;
let slideTimer;
let selectedRating = 0;
let lightboxIndex = 0;

const galleryImages = [
    'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200&q=80',
    'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80',
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80',
    'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&q=80',
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80',
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80',
    'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80',
    'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200&q=80',
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&q=80'
];

document.addEventListener('DOMContentLoaded', function() {
    initBurger();
    initLanguage();
    initSlideshow();
    initRoomGallery();
    initGalleryFilters();
    initStarRating();
    initReviewForm();
    initSmoothScroll();
});

// Burger Menu
function initBurger() {
    const burger = document.getElementById('burger');
    const navLinks = document.getElementById('navLinks');
    
    if (!burger || !navLinks) return;
    
    burger.addEventListener('click', () => {
        burger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
    
    document.querySelectorAll('.nav a').forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

// Language Switcher
function initLanguage() {
    const langButtons = document.querySelectorAll('.lang-btn');
    
    langButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            if (lang === currentLang) return;
            
            langButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            currentLang = lang;
            updateLanguage(lang);
            localStorage.setItem('hotelLanguage', lang);
        });
    });
    
    const savedLang = localStorage.getItem('hotelLanguage');
    if (savedLang && savedLang !== currentLang) {
        const btn = document.querySelector(`[data-lang="${savedLang}"]`);
        if (btn) btn.click();
    }
}

function updateLanguage(lang) {
    // Update text elements
    document.querySelectorAll('[data-ru][data-kg][data-en]').forEach(el => {
        const text = el.getAttribute(`data-${lang}`);
        if (text) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'BUTTON') {
                if (el.hasAttribute('placeholder')) {
                    const placeholder = el.getAttribute(`data-${lang}-placeholder`);
                    if (placeholder) el.placeholder = placeholder;
                } else {
                    el.textContent = text;
                }
            } else {
                el.textContent = text;
            }
        }
    });
    
    // Update placeholders
    document.querySelectorAll('[data-ru-placeholder]').forEach(el => {
        const placeholder = el.getAttribute(`data-${lang}-placeholder`);
        if (placeholder) el.placeholder = placeholder;
    });
}

// Hero Slideshow
function initSlideshow() {
    showSlide(slideIndex);
    startAutoSlide();
}

function showSlide(n) {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.dot');
    
    if (n >= slides.length) slideIndex = 0;
    if (n < 0) slideIndex = slides.length - 1;
    
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    if (slides[slideIndex]) {
        slides[slideIndex].classList.add('active');
        dots[slideIndex].classList.add('active');
    }
}

function changeSlide(n) {
    clearTimeout(slideTimer);
    slideIndex += n;
    showSlide(slideIndex);
    startAutoSlide();
}

function currentSlide(n) {
    clearTimeout(slideTimer);
    slideIndex = n;
    showSlide(slideIndex);
    startAutoSlide();
}

function startAutoSlide() {
    slideTimer = setTimeout(() => {
        slideIndex++;
        showSlide(slideIndex);
        startAutoSlide();
    }, 6000);
}

// Room Gallery
function initRoomGallery() {
    const thumbs = document.querySelectorAll('.thumb');
    
    thumbs.forEach(thumb => {
        thumb.addEventListener('click', function() {
            const roomType = this.getAttribute('data-room');
            const newImg = this.getAttribute('data-img');
            const mainImg = document.getElementById(`${roomType}-main`);
            
            if (mainImg) {
                mainImg.style.backgroundImage = `url('${newImg}')`;
            }
            
            // Update active thumb
            const allThumbs = document.querySelectorAll(`[data-room="${roomType}"]`);
            allThumbs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// Gallery Filters
function initGalleryFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    item.classList.remove('hide');
                    item.style.animation = 'fadeInUp 0.6s ease';
                } else {
                    item.classList.add('hide');
                }
            });
        });
    });
}

// Lightbox
function openLightbox(index) {
    lightboxIndex = index;
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    
    lightboxImg.src = galleryImages[lightboxIndex];
    lightbox.classList.add('active');
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
}

function lightboxPrev() {
    lightboxIndex--;
    if (lightboxIndex < 0) lightboxIndex = galleryImages.length - 1;
    document.getElementById('lightboxImg').src = galleryImages[lightboxIndex];
}

function lightboxNext() {
    lightboxIndex++;
    if (lightboxIndex >= galleryImages.length) lightboxIndex = 0;
    document.getElementById('lightboxImg').src = galleryImages[lightboxIndex];
}

// Close lightbox on background click
document.getElementById('lightbox')?.addEventListener('click', function(e) {
    if (e.target === this) {
        closeLightbox();
    }
});

// Keyboard navigation for lightbox
document.addEventListener('keydown', function(e) {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox.classList.contains('active')) return;
    
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') lightboxPrev();
    if (e.key === 'ArrowRight') lightboxNext();
});

// Star Rating
function initStarRating() {
    const stars = document.querySelectorAll('.star');
    
    stars.forEach(star => {
        star.addEventListener('click', function() {
            selectedRating = parseInt(this.getAttribute('data-rating'));
            
            stars.forEach((s, index) => {
                if (index < selectedRating) {
                    s.classList.add('active');
                    s.textContent = '★';
                } else {
                    s.classList.remove('active');
                    s.textContent = '☆';
                }
            });
        });
        
        star.addEventListener('mouseenter', function() {
            const rating = parseInt(this.getAttribute('data-rating'));
            stars.forEach((s, index) => {
                if (index < rating) {
                    s.textContent = '★';
                } else {
                    s.textContent = '☆';
                }
            });
        });
    });
    
    const starRating = document.getElementById('starRating');
    if (starRating) {
        starRating.addEventListener('mouseleave', () => {
            stars.forEach((s, index) => {
                if (index < selectedRating) {
                    s.textContent = '★';
                } else {
                    s.textContent = '☆';
                }
            });
        });
    }
}

// Review Form
function initReviewForm() {
    const reviewForm = document.getElementById('reviewForm');
    
    if (reviewForm) {
        reviewForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('reviewName').value;
            const text = document.getElementById('reviewText').value;
            
            if (!name || !text || selectedRating === 0) {
                showNotification(getText('fillAllFields'), 'error');
                return;
            }
            
            addReview(name, text, selectedRating);
            
            // Reset form
            reviewForm.reset();
            selectedRating = 0;
            document.querySelectorAll('.star').forEach(s => {
                s.classList.remove('active');
                s.textContent = '☆';
            });
            
            showNotification(getText('reviewSuccess'), 'success');
        });
    }
}

function addReview(name, text, rating) {
    const reviewsGrid = document.getElementById('reviewsGrid');
    const date = new Date().toLocaleDateString('ru-RU');
    
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase();
    const stars = '★'.repeat(rating);
    
    const reviewCard = document.createElement('div');
    reviewCard.className = 'review-card';
    reviewCard.style.animation = 'fadeInUp 0.6s ease';
    reviewCard.innerHTML = `
        <div class="review-header">
            <div class="review-avatar">${initials}</div>
            <div class="review-info">
                <h4>${name}</h4>
                <div class="review-stars">${stars}</div>
            </div>
        </div>
        <p class="review-text">"${text}"</p>
        <div class="review-date">${date}</div>
    `;
    
    reviewsGrid.insertBefore(reviewCard, reviewsGrid.firstChild);
}

// Book Room via WhatsApp
function bookRoom(roomName, price) {
    const message = `🏨 *БРОНИРОВАНИЕ НОМЕРА - GRAND PALACE*\n\n` +
                   `🛏️ *Номер:* ${roomName}\n` +
                   `💰 *Цена:* ${price} сом/ночь\n\n` +
                   `Здравствуйте! Хочу забронировать этот номер. Когда можно заселиться?`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${HOTEL_PHONE}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
    showNotification(getText('redirectingToWhatsApp'), 'success');
}

// Notification System
function showNotification(message, type = 'success') {
    const old = document.querySelector('.notification');
    if (old) old.remove();
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 25px;
        background: ${type === 'success' ? '#D4AF37' : '#D32F2F'};
        color: ${type === 'success' ? '#1A1A1A' : 'white'};
        padding: 1.3rem 2.5rem;
        border-radius: 50px;
        box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        animation: slideIn 0.5s ease;
        font-weight: 600;
        font-size: 1rem;
        border: 2px solid ${type === 'success' ? '#B8932F' : '#B71C1C'};
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.5s ease';
        setTimeout(() => notification.remove(), 500);
    }, 3500);
}

// Translations
function getText(key) {
    const texts = {
        'fillAllFields': {
            'ru': 'Заполните все поля и поставьте оценку!',
            'kg': 'Бардык талааларды толтуруп, баа коюңуз!',
            'en': 'Fill all fields and rate!'
        },
        'reviewSuccess': {
            'ru': 'Спасибо за отзыв!',
            'kg': 'Пикир үчүн рахмат!',
            'en': 'Thank you for your review!'
        },
        'redirectingToWhatsApp': {
            'ru': 'Переходим в WhatsApp...',
            'kg': 'WhatsApp ка өтүп жатабыз...',
            'en': 'Opening WhatsApp...'
        }
    };
    
    return texts[key] ? texts[key][currentLang] : key;
}

// Smooth Scroll
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                const headerHeight = document.getElementById('header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '0';
            entry.target.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                entry.target.style.transition = 'all 0.8s ease';
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, 100);
            
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.room-card, .advantage-card, .review-card, .gallery-item').forEach(el => {
    observer.observe(el);
});

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

console.log('%c👑 GRAND PALACE HOTEL', 'color: #D4AF37; font-size: 28px; font-weight: bold; font-family: Georgia;');
console.log('%c✨ Роскошь и комфорт с 2010 года', 'color: #B8932F; font-size: 16px; font-family: Georgia;');