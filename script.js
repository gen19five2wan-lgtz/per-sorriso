// per sorriso - JavaScript Functionality

// ========================================
// DOM Elements
// ========================================
const header = document.getElementById('header');
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// ========================================
// Sticky Header on Scroll
// ========================================
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 100) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  
  lastScroll = currentScroll;
});

// ========================================
// Mobile Menu Toggle
// ========================================
menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('active');
  navMenu.classList.toggle('active');
  
  // Prevent body scroll when menu is open
  if (navMenu.classList.contains('active')) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
  }
});

// Close mobile menu when nav link is clicked
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('active');
    navMenu.classList.remove('active');
    document.body.style.overflow = '';
  });
});

// ========================================
// Smooth Scrolling for Navigation Links
// ========================================
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    
    const targetId = link.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
      const headerHeight = header.offsetHeight;
      const targetPosition = targetSection.offsetTop - headerHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// ========================================
// Intersection Observer for Fade-in Animations
// ========================================
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe all fade-in elements
const fadeElements = document.querySelectorAll('.fade-in');
fadeElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
  observer.observe(el);
});

// ========================================
// Calendar Functionality (Optional Enhancement)
// ========================================
// This section can be expanded to dynamically show the current week
// For now, it's static HTML but can be enhanced with real-time data

function updateCalendar() {
  // Get current date
  const now = new Date();
  const dayOfWeek = now.getDay(); // 0 = Sunday, 1 = Monday, etc.
  
  // You can add logic here to highlight today's date
  // Or fetch real-time business hours from an API
  
  console.log('Current day:', dayOfWeek);
  // Future enhancement: highlight current day in calendar
}

// Call on page load
updateCalendar();

// ========================================
// Lazy Loading Images (Optional Enhancement)
// ========================================
if ('loading' in HTMLImageElement.prototype) {
  // Browser supports lazy loading
  const images = document.querySelectorAll('img[loading="lazy"]');
  images.forEach(img => {
    img.src = img.dataset.src;
  });
} else {
  // Fallback for browsers that don't support lazy loading
  const script = document.createElement('script');
  script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
  document.body.appendChild(script);
}

// ========================================
// CTR Tracking (Optional)
// ========================================
const ctaButtons = document.querySelectorAll('.cta-button, .fixed-cta-button');
ctaButtons.forEach(button => {
  button.addEventListener('click', () => {
    console.log('CTA button clicked:', button.textContent);
    // You can add analytics tracking here (Google Analytics, etc.)
  });
});

// ========================================
// Console Message
// ========================================
console.log('%c per sorriso 🍝', 'color: #8BC34A; font-size: 24px; font-weight: bold;');
console.log('%c 笑顔のための、心解けるビストロ', 'color: #5D4E37; font-size: 14px;');
