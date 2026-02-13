/**
 * Valentine's Day Website JavaScript
 * Handles mobile menu toggle and surprise message reveal
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function() {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        const navLinksItems = document.querySelectorAll('.nav-links a');
        navLinksItems.forEach(link => {
            link.addEventListener('click', function() {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }
    
    // Surprise Message Reveal (for Valentine's page)
    const surpriseBtn = document.getElementById('surpriseBtn');
    const surpriseMessage = document.getElementById('surpriseMessage');
    
    if (surpriseBtn && surpriseMessage) {
        surpriseBtn.addEventListener('click', function() {
            // Toggle the visibility of the surprise message
            surpriseMessage.classList.toggle('show');
            
            // Change button text after revealing
            if (surpriseMessage.classList.contains('show')) {
                surpriseBtn.textContent = '💕 Hide Surprise 💕';
                surpriseBtn.style.animation = 'none';
            } else {
                surpriseBtn.textContent = '💖 Click for a Surprise! 💖';
                surpriseBtn.style.animation = 'bounce 2s ease infinite';
            }
        });
    }
    
    // Add smooth scroll behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add parallax effect to floating hearts on mouse move (subtle effect)
    const heartsContainer = document.querySelector('.hearts-container');
    if (heartsContainer) {
        document.addEventListener('mousemove', function(e) {
            const hearts = document.querySelectorAll('.floating-heart');
            const x = (e.clientX / window.innerWidth - 0.5) * 20;
            const y = (e.clientY / window.innerHeight - 0.5) * 20;
            
            hearts.forEach((heart, index) => {
                const speed = (index + 1) * 0.5;
                heart.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
            });
        });
    }
});
