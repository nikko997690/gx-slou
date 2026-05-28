document.addEventListener('DOMContentLoaded', function() {
    // Mobile nav
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = navToggle.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });
    }

    // Reveal on scroll
    const reveals = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        reveals.forEach(el => {
            if (el.getBoundingClientRect().top < window.innerHeight - 100) {
                el.classList.add('active');
            }
        });
    };
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();

    // Add reveal class
    document.querySelectorAll('.service-card, .process-step, .testimonial-card, .service-detail-card, .team-card, .blog-card, .faq-item, .contact-method').forEach(el => el.classList.add('reveal'));

    // FAQ accordion
    document.querySelectorAll('.faq-question').forEach(q => {
        q.addEventListener('click', () => {
            const answer = q.nextElementSibling;
            const isActive = q.classList.contains('active');
            document.querySelectorAll('.faq-question').forEach(q2 => q2.classList.remove('active'));
            document.querySelectorAll('.faq-answer').forEach(a => a.classList.remove('active'));
            if (!isActive) {
                q.classList.add('active');
                answer.classList.add('active');
            }
        });
    });

    // Form submissions
    const consultForm = document.getElementById('consultationForm');
    if (consultForm) {
        consultForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for scheduling a consultation! Our team will contact you within 24 hours to confirm your appointment.');
            this.reset();
        });
    }

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for reaching out! We have received your message and will respond within 1 business day.');
            this.reset();
        });
    }
});
