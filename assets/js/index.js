var htmlElement = document.documentElement;
var bodyElement = document.body;

var navLinks = document.querySelectorAll('.nav-links a');
var sections = document.querySelectorAll('main section[id]');
var themeToggleBtn = document.getElementById('theme-toggle-button');

var portfolioFilters = document.querySelectorAll('.portfolio-filter');
var portfolioItems = document.querySelectorAll('.portfolio-item');

var testimonialsCarousel = document.getElementById('testimonials-carousel');
var testimonialCards = document.querySelectorAll('.testimonial-card');
var nextTestimonialBtn = document.getElementById('next-testimonial');
var prevTestimonialBtn = document.getElementById('prev-testimonial');
var carouselIndicators = document.querySelectorAll('.carousel-indicator');
var currentSlide = 0;

var settingsToggleBtn = document.getElementById('settings-toggle');
var settingsSidebar = document.getElementById('settings-sidebar');
var closeSettingsBtn = document.getElementById('close-settings');
var resetSettingsBtn = document.getElementById('reset-settings');
var fontOptions = document.querySelectorAll('.font-option');
var themeColorsGrid = document.getElementById('theme-colors-grid');

var scrollToTopBtn = document.getElementById('scroll-to-top');

var themeColors = [
    { name: 'Purple', primary: '#6366f1', secondary: '#8b5cf6', accent: '#a855f7' },
    { name: 'Blue', primary: '#3b82f6', secondary: '#0ea5e9', accent: '#06b6d4' },
    { name: 'Emerald', primary: '#10b981', secondary: '#059669', accent: '#14b8a6' },
    { name: 'Rose', primary: '#f43f5e', secondary: '#ec4899', accent: '#fb7185' },
    { name: 'Amber', primary: '#f59e0b', secondary: '#ea580c', accent: '#eab308' },
    { name: 'Cyan', primary: '#06b6d4', secondary: '#3b82f6', accent: '#22d3ee' },
    { name: 'Indigo', primary: '#4f46e5', secondary: '#7c3aed', accent: '#818cf8' },
    { name: 'Teal', primary: '#14b8a6', secondary: '#10b981', accent: '#2dd4bf' }
];

if (localStorage.getItem('theme') != null) {
    if (localStorage.getItem('theme') === 'light') {
        htmlElement.classList.remove('dark');
        themeToggleBtn.setAttribute('aria-pressed', 'false');
    } else {
        htmlElement.classList.add('dark');
        themeToggleBtn.setAttribute('aria-pressed', 'true');
    }
} else {
    htmlElement.classList.add('dark');
    themeToggleBtn.setAttribute('aria-pressed', 'true');
}

if (localStorage.getItem('selectedFont') != null) {
    applyFont(localStorage.getItem('selectedFont'));
} else {
    applyFont('tajawal');
}

displayColorSwatches();

if (localStorage.getItem('selectedColorIndex') != null) {
    applyColorTheme(parseInt(localStorage.getItem('selectedColorIndex')));
} else {
    applyColorTheme(0);
}

updateScrollSpy();
updateCarousel();

window.addEventListener('scroll', function () {
    updateScrollSpy();
    toggleScrollToTopBtn();
});

window.addEventListener('resize', updateCarousel);

scrollToTopBtn.addEventListener('click', function () {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

themeToggleBtn.addEventListener('click', toggleTheme);
nextTestimonialBtn.addEventListener('click', nextSlide);
prevTestimonialBtn.addEventListener('click', prevSlide);
settingsToggleBtn.addEventListener('click', openSettingsSidebar);
closeSettingsBtn.addEventListener('click', closeSettingsSidebar);
resetSettingsBtn.addEventListener('click', resetSettings);

for (var i = 0; i < portfolioFilters.length; i++) {
    portfolioFilters[i].addEventListener('click', function () {
        var filterValue = this.getAttribute('data-filter');

        for (var j = 0; j < portfolioFilters.length; j++) {
            portfolioFilters[j].classList.remove('active', 'bg-linear-to-r', 'from-primary', 'to-secondary', 'text-white', 'hover:shadow-lg', 'hover:shadow-primary/50');
            portfolioFilters[j].classList.add('bg-white', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300', 'border', 'border-slate-300', 'dark:border-slate-700');
            portfolioFilters[j].setAttribute('aria-pressed', 'false');
        }

        this.classList.add('active', 'bg-linear-to-r', 'from-primary', 'to-secondary', 'text-white', 'hover:shadow-lg', 'hover:shadow-primary/50');
        this.classList.remove('bg-white', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300', 'border', 'border-slate-300', 'dark:border-slate-700');
        this.setAttribute('aria-pressed', 'true');

        filterPortfolioItems(filterValue);
    });
}

for (var k = 0; k < carouselIndicators.length; k++) {
    carouselIndicators[k].addEventListener('click', function () {
        currentSlide = parseInt(this.getAttribute('data-index'));
        updateCarousel();
    });
}

for (var f = 0; f < fontOptions.length; f++) {
    fontOptions[f].addEventListener('click', function () {
        var selectedFont = this.getAttribute('data-font');
        applyFont(selectedFont);
        localStorage.setItem('selectedFont', selectedFont);
    });
}

function updateScrollSpy() {
    var scrollPos = window.scrollY + 150;

    for (var i = 0; i < sections.length; i++) {
        var section = sections[i];
        var sectionTop = section.offsetTop;
        var sectionHeight = section.offsetHeight;
        var sectionId = section.getAttribute('id');

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            for (var j = 0; j < navLinks.length; j++) {
                var link = navLinks[j];
                if (link.getAttribute('href') === '#' + sectionId) {
                    link.classList.add('text-primary', 'font-bold');
                    link.classList.remove('text-slate-600', 'dark:text-slate-300');
                } else {
                    link.classList.remove('text-primary', 'font-bold');
                    link.classList.add('text-slate-600', 'dark:text-slate-300');
                }
            }
        }
    }
}

function toggleScrollToTopBtn() {
    if (window.scrollY > 300) {
        scrollToTopBtn.classList.remove('opacity-0', 'invisible');
        scrollToTopBtn.classList.add('opacity-100', 'visible');
    } else {
        scrollToTopBtn.classList.add('opacity-0', 'invisible');
        scrollToTopBtn.classList.remove('opacity-100', 'visible');
    }
}

function toggleTheme() {
    if (htmlElement.classList.contains('dark')) {
        htmlElement.classList.remove('dark');
        themeToggleBtn.setAttribute('aria-pressed', 'false');
        localStorage.setItem('theme', 'light');
    } else {
        htmlElement.classList.add('dark');
        themeToggleBtn.setAttribute('aria-pressed', 'true');
        localStorage.setItem('theme', 'dark');
    }
}

function filterPortfolioItems(category) {
    for (var i = 0; i < portfolioItems.length; i++) {
        var item = portfolioItems[i];
        var itemCategory = item.getAttribute('data-category');

        if (category === 'all' || itemCategory === category) {
            item.classList.remove('hidden');
        } else {
            item.classList.add('hidden');
        }
    }
}

function getVisibleCardsCount() {
    if (window.innerWidth >= 1024) {
        return 3;
    } else if (window.innerWidth >= 640) {
        return 2;
    }
    return 1;
}

function updateCarousel() {
    var visibleCards = getVisibleCardsCount();
    var maxSlide = testimonialCards.length - visibleCards;

    if (currentSlide > maxSlide) {
        currentSlide = 0;
    }
    if (currentSlide < 0) {
        currentSlide = maxSlide;
    }

    var translatePercentage = currentSlide * (100 / visibleCards);
    testimonialsCarousel.style.transform = 'translateX(' + translatePercentage + '%)';

    for (var i = 0; i < carouselIndicators.length; i++) {
        if (i === currentSlide) {
            carouselIndicators[i].classList.add('bg-accent');
            carouselIndicators[i].classList.remove('dark:bg-slate-600');
            carouselIndicators[i].setAttribute('aria-selected', 'true');
        } else {
            carouselIndicators[i].classList.remove('bg-accent');
            carouselIndicators[i].classList.add('dark:bg-slate-600');
            carouselIndicators[i].setAttribute('aria-selected', 'false');
        }
    }
}

function nextSlide() {
    currentSlide++;
    updateCarousel();
}

function prevSlide() {
    currentSlide--;
    updateCarousel();
}

function openSettingsSidebar() {
    settingsSidebar.classList.remove('translate-x-full');
    settingsSidebar.setAttribute('aria-hidden', 'false');
    settingsToggleBtn.setAttribute('aria-expanded', 'true');
}

function closeSettingsSidebar() {
    settingsSidebar.classList.add('translate-x-full');
    settingsSidebar.setAttribute('aria-hidden', 'true');
    settingsToggleBtn.setAttribute('aria-expanded', 'false');
}

function applyFont(fontName) {
    bodyElement.classList.remove('font-alexandria', 'font-tajawal', 'font-cairo');
    bodyElement.classList.add('font-' + fontName);

    for (var i = 0; i < fontOptions.length; i++) {
        if (fontOptions[i].getAttribute('data-font') === fontName) {
            fontOptions[i].classList.add('active', 'border-primary');
            fontOptions[i].setAttribute('aria-checked', 'true');
        } else {
            fontOptions[i].classList.remove('active', 'border-primary');
            fontOptions[i].setAttribute('aria-checked', 'false');
        }
    }
}

function displayColorSwatches() {
    var cartona = '';
    for (var i = 0; i < themeColors.length; i++) {
        cartona += `
            <button
                type="button"
                onclick="selectColor(${i})"
                class="color-swatch w-10 h-10 rounded-full border-2 border-white dark:border-slate-800 shadow-md hover:scale-110 transition-transform cursor-pointer"
                style="background: linear-gradient(135deg, ${themeColors[i].primary}, ${themeColors[i].secondary})"
                title="${themeColors[i].name}"
                aria-label="اختيار لون ${themeColors[i].name}"
            ></button>
        `;
    }
    themeColorsGrid.innerHTML = cartona;
}

function selectColor(index) {
    applyColorTheme(index);
    localStorage.setItem('selectedColorIndex', index);
}

function applyColorTheme(index) {
    var color = themeColors[index] || themeColors[0];
    htmlElement.style.setProperty('--color-primary', color.primary);
    htmlElement.style.setProperty('--color-secondary', color.secondary);
    htmlElement.style.setProperty('--color-accent', color.accent);

    var swatches = document.querySelectorAll('.color-swatch');
    for (var i = 0; i < swatches.length; i++) {
        if (i === index) {
            swatches[i].classList.add('ring-2', 'ring-offset-2', 'ring-primary');
        } else {
            swatches[i].classList.remove('ring-2', 'ring-offset-2', 'ring-primary');
        }
    }
}

function resetSettings() {
    localStorage.removeItem('selectedFont');
    localStorage.removeItem('selectedColorIndex');
    applyFont('tajawal');
    applyColorTheme(0);
}
