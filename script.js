// DOM Elements
const navbar = document.getElementById('navbar');
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');
const contactForm = document.getElementById('contact-form');

/**
 * Handle Navbar Scroll Effect
 * Adds a 'scrolled' class to the navbar when user scrolls down
 */
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

/**
 * Handle Mobile Menu Toggle
 */
mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenu.classList.toggle('active');
});

/**
 * Close mobile menu when a navigation link is clicked
 */
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenu.classList.remove('active');
    });
});

/**
 * Handle Contact Form Submission
 */
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // In a real application, you would send this data to a server
    alert('Thank you for your message! We will get back to you soon.');
    
    // Reset the form fields
    e.target.reset();
});
