        // Scroll Animation with Intersection Observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// Mobile Nav Toggle with improved handling
function toggleMobileNav() {
    const mobileNav = document.getElementById('mobileNav');
    mobileNav.classList.toggle('active');
    // Prevent body scroll when mobile nav is open
    document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : 'auto';
}

// Close mobile nav when clicking outside
document.addEventListener('click', function(event) {
    const mobileNav = document.getElementById('mobileNav');
    const mobileToggle = document.querySelector('.mobile-toggle');
    if (!mobileNav.contains(event.target) && !mobileToggle.contains(event.target)) {
        if (mobileNav.classList.contains('active')) {
            toggleMobileNav();
        }
    }
});

// Navbar scroll effect with smooth shadow transition
let lastScrollY = 0;
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.top-nav');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 30px rgba(124, 58, 237, 0.12)';
    } else {
        navbar.style.boxShadow = '0 2px 20px rgba(124, 58, 237, 0.08)';
    }
    lastScrollY = window.scrollY;
}, { passive: true });

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            // Close mobile nav if open
            const mobileNav = document.getElementById('mobileNav');
            if (mobileNav.classList.contains('active')) {
                toggleMobileNav();
            }
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Form validation and submission
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate form
        const formInputs = this.querySelectorAll('input[required], textarea[required], select[required]');
        let isValid = true;
        
        formInputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#ef4444';
            } else {
                input.style.borderColor = 'rgba(255,255,255,0.15)';
            }
        });
        
        if (isValid) {
            // Show success message (in production, send to backend)
            alert('Thank you for booking! We will contact you shortly to confirm your appointment at Leelawati Dental Clinic.');
            this.reset();
        } else {
            alert('Please fill in all required fields.');
        }
    });
}

// Lazy loading for images (modern browsers)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// Show popup after 5 seconds
if (!localStorage.getItem("whatsappShown")) {
  setTimeout(() => {
    document.getElementById("whatsappPopup").style.display = "flex";
    localStorage.setItem("whatsappShown", "true");
  }, 5000);
}
// Close popup
function closeWhatsAppPopup() {
  document.getElementById("whatsappPopup").style.display = "none";
}

