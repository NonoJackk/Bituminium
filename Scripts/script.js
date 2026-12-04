// 1. Mobile Menu Toggle
const btn = document.getElementById('mobile-menu-btn');
const menu = document.getElementById('mobile-menu');
const icon = document.getElementById('mobile-menu-icon');


btn.addEventListener('click', () => {
    // Toggle Animation Classes
    // Logic: remove 'opacity-0 invisible -translate-y-4' to show, add them to hide
    if (menu.classList.contains('opacity-0')) {
        // Open Menu
        menu.classList.remove('opacity-0', 'invisible', '-translate-y-4');
        icon.classList.replace('fa-bars', 'fa-xmark');
        icon.classList.add('rotate-90');
    } else {
        // Close Menu
        menu.classList.add('opacity-0', 'invisible', '-translate-y-4');
        icon.classList.replace('fa-xmark', 'fa-bars');
        icon.classList.remove('rotate-90');
    }
});

// 2. Intersection Observer for Fade-in Animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target); // Animacja tylko raz
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in-section').forEach(section => {
    observer.observe(section);
});

// 3. Navbar background change on scroll (Dynamic Transparent Logic)
const navbar = document.getElementById('navbar');
const mobile = document.getElementById('mobile-menu');
const inner = document.getElementById('mobile-menu-inner');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        // Scrolled state: Solid White
        navbar.classList.add('bg-white', 'text-black', 'shadow-lg', 'py-4');
        navbar.classList.remove('bg-transparent', 'text-white', 'py-6');
        /*        mobile.classList.add('bg-white')*/
        mobile.classList.remove('rounded-t-2xl')
    } else {
        // Top state: Transparent with Gradient
        navbar.classList.remove('bg-white', 'text-black', 'shadow-lg', 'py-4');
        navbar.classList.add('bg-transparent', 'text-white', 'py-6');
        /*        mobile.classList.remove('bg-white')*/
        mobile.classList.add('rounded-t-2xl')
    }
});

// 4. Skrypt ładujący wideo na żądanie(Lazy Loading)
function loadVideo(container, videoUrl) {
    // Wyczyść zawartość kontenera (usuń obrazek i przycisk play)
    container.innerHTML = '';

    // Stwórz iframe
    const iframe = document.createElement('iframe');
    iframe.className = 'absolute top-0 left-0 w-full h-full';
    iframe.src = videoUrl;
    iframe.title = 'YouTube video player';
    iframe.frameborder = '0';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allowFullscreen = true;

    // Dodaj iframe do kontenera
    container.appendChild(iframe);

    // Usuń obsługę kliknięcia i klasy hover, żeby nie dublować iframów
    container.onclick = null;
    container.classList.remove('cursor-pointer', 'group');
}

// 5. Logika modala kalkulatora
const calcModal = document.getElementById('calc-modal');
const calcModalContent = document.getElementById('calc-modal-content');

function openCalcModal() {
    calcModal.classList.remove('hidden');
    setTimeout(() => {
        calcModalContent.classList.remove('scale-95', 'opacity-0');
        calcModalContent.classList.add('scale-100', 'opacity-100');
    }, 10);
}

function closeCalcModal() {
    calcModalContent.classList.remove('scale-100', 'opacity-100');
    calcModalContent.classList.add('scale-95', 'opacity-0');
    setTimeout(() => {
        calcModal.classList.add('hidden');
        document.getElementById('calc-result-box').classList.add('hidden'); // reset wyniku po zamknięciu
    }, 300);
}

// 6. Logika wyliczania tonażu
function calculateTonnage() {
    const materialSelect = document.getElementById('calc-material');
    const density = parseFloat(materialSelect.options[materialSelect.selectedIndex].getAttribute('data-density'));
    const materialName = materialSelect.value;

    const length = parseFloat(document.getElementById('calc-length').value) || 0;
    const width = parseFloat(document.getElementById('calc-width').value) || 0;
    const depthCm = parseFloat(document.getElementById('calc-depth').value) || 0;

    if (length > 0 && width > 0 && depthCm > 0) {
        // Wyliczenia (Objętość m3 -> Waga -> Waga + 10%)
        const volume = length * width * (depthCm / 100);
        const weight = volume * density;
        const totalWeight = weight * 1.10; // +10% zapasu zlecenia

        // Render na widoku
        document.getElementById('calc-result-value').innerText = totalWeight.toFixed(1);
        document.getElementById('calc-result-box').classList.remove('hidden');

        // Tworzenie dynamicznego linku do formularza z parametrami
        const orderBtn = document.getElementById('calc-order-btn');
        const messageTemplate = `Dzień dobry,\n\nProszę o wycenę zamówienia z transportem na plac budowy:\nRodzaj materiału: ${materialName}\nSzacowana ilość: ${totalWeight.toFixed(1)} ton (Wyliczenia dla metrażu: ${length}m x ${width}m o grubości ${depthCm}cm).\n\nDokładny adres dostawy: [Wpisz adres]`;

        // Generowanie URI z zakodowaną wiadomością
        orderBtn.href = `contact.html?subject=Zamowienie%20Kruszywa&message=${encodeURIComponent(messageTemplate)}#formularz`;
    } else {
        alert('Aby wykonać obliczenia, wypełnij proszę wszystkie wymiary: długość, szerokość oraz grubość.');
    }
}

// 7. Progress Bar Animation for Ecology Section
function initProgressBars() {
    const progressBars = document.querySelectorAll('.progress-bar');
    if (progressBars.length === 0) return;

    const observerOptions = {
        threshold: 0.1
    };

    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const target = bar.getAttribute('data-target');
                if (target) {
                    // Wymuszenie re-flow dla pewności, że animacja wystartuje
                    void bar.offsetWidth; 
                    setTimeout(() => {
                        bar.style.width = target + '%';
                        
                        // Pokaż procenty (jeśli są wewnątrz paska)
                        const span = bar.querySelector('span');
                        if (span) {
                            span.classList.remove('opacity-0');
                        }
                    }, 100);
                    progressObserver.unobserve(bar);
                }
            }
        });
    }, observerOptions);

    progressBars.forEach(bar => progressObserver.observe(bar));
}

// 8. Dopasowanie wysokości kafelka CTA w gallery.html na urządzeniach mobilnych
function syncCtaCardHeight() {
    const ctaCard = document.querySelector('.portfolio-grid .cta-card');
    const refCard = document.querySelector('.portfolio-grid .portfolio-item:not(.cta-card)');
    if (!ctaCard || !refCard) return;

    ctaCard.style.height = '';
    if (window.innerWidth < 768) {
        ctaCard.style.height = `${refCard.offsetHeight}px`;
    }
}

// 9. Wypełnianie formularza kontaktowego na podstawie parametrów URL
function initContactFormFromParams() {
    const subjectSelect = document.getElementById('contact-subject');
    const messageTextarea = document.getElementById('contact-message');
    if (!subjectSelect && !messageTextarea) return;

    const params = new URLSearchParams(window.location.search);

    if (subjectSelect && params.has('subject')) {
        const subjectParam = params.get('subject');
        const subjectMap = {
            'Zamowienie Kruszywa': 'zakup_kruszyw',
            'Wycena Usług Układania': 'usluga_ukladania'
        };
        const resolvedValue = subjectMap[subjectParam] || subjectParam;
        const hasMatchingOption = Array.from(subjectSelect.options).some(
            (opt) => opt.value === resolvedValue && !opt.disabled
        );
        if (hasMatchingOption) {
            subjectSelect.value = resolvedValue;
        }
    }

    if (messageTextarea && params.has('message')) {
        messageTextarea.value = params.get('message');
    }
}

// Inicjalizacja: sprawdzamy stan dokumentu
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        initProgressBars();
        syncCtaCardHeight();
        initContactFormFromParams();
    });
} else {
    initProgressBars();
    syncCtaCardHeight();
    initContactFormFromParams();
}

window.addEventListener('load', syncCtaCardHeight);
window.addEventListener('resize', syncCtaCardHeight);



