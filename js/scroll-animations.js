// Scroll Trigger Animation
document.addEventListener('DOMContentLoaded', function() {
    // Select all elements that should animate on scroll
    const animateElements = document.querySelectorAll('.feature-card, .about, .section-title');
    
    // Create Intersection Observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                // Optional: stop observing after animation
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1, // Trigger when 10% of element is visible
        rootMargin: '0px 0px -50px 0px' // Trigger slightly before element enters viewport
    });
    
    // Observe all elements
    animateElements.forEach(element => {
        element.classList.add('scroll-animate');
        observer.observe(element);
    });
});
