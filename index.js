// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Animated Counter for Statistics
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start).toLocaleString();
        }
    }, 16);
}

// Initialize counters when they come into view
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = parseInt(entry.target.getAttribute('data-target'));
            animateCounter(entry.target, target);
            statObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number').forEach(stat => {
    statObserver.observe(stat);
});

// Smooth scrolling function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Pricing toggle functionality
const pricingToggle = document.getElementById('pricing-toggle');
const monthlyAmounts = document.querySelectorAll('[data-monthly]');
const periods = document.querySelectorAll('.period');

pricingToggle.addEventListener('change', function() {
    const isAnnual = this.checked;
    
    monthlyAmounts.forEach(amount => {
        const monthlyPrice = parseInt(amount.getAttribute('data-monthly'));
        const annualPrice = parseInt(amount.getAttribute('data-annual'));
        
        if (isAnnual) {
            amount.textContent = Math.floor(annualPrice / 12);
        } else {
            amount.textContent = monthlyPrice;
        }
    });
    
    periods.forEach(period => {
        period.textContent = isAnnual ? '/month (billed annually)' : '/month';
    });
});

// Plan selection functionality
function selectPlan(planType) {
    const button = event.target;
    const originalText = button.textContent;
    
    // Add loading state
    button.classList.add('loading');
    button.textContent = '';
    
    // Simulate API call
    setTimeout(() => {
        button.classList.remove('loading');
        button.textContent = 'Selected!';
        button.style.background = '#28a745';
        button.style.borderColor = '#28a745';
        
        // Show success message
        showNotification(`Great choice! You've selected the ${planType.toUpperCase()} plan.`, 'success');
        
        // Reset button after 3 seconds
        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '';
            button.style.borderColor = '';
        }, 3000);
    }, 1500);
}

// Contact form submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const form = this;
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    
    // Get form data
    const formData = new FormData(form);
    const data = {
        name: form.querySelector('input[type="text"]').value,
        email: form.querySelector('input[type="email"]').value,
        phone: form.querySelector('input[type="tel"]').value,
        message: form.querySelector('textarea').value
    };
    
    // Add loading state
    submitButton.classList.add('loading');
    submitButton.textContent = '';
    submitButton.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
        submitButton.classList.remove('loading');
        submitButton.textContent = 'Message Sent!';
        submitButton.style.background = '#28a745';
        
        // Show success message
        showNotification('Thank you for your message! We\'ll get back to you soon.', 'success');
        
        // Reset form and button
        form.reset();
        
        setTimeout(() => {
            submitButton.textContent = originalText;
            submitButton.style.background = '';
            submitButton.disabled = false;
        }, 3000);
    }, 2000);
});

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">&times;</button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#007bff'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 15px;
        min-width: 300px;
        animation: slideInRight 0.3s ease-out;
    `;
    
    notification.querySelector('button').style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0;
        margin-left: auto;
    `;
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Add animation for notification
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.feature-card, .pricing-card, .testimonial-card');
    animatedElements.forEach(el => observer.observe(el));
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = 'white';
        navbar.style.backdropFilter = 'none';
    }
});

// Add click tracking for analytics (simulated)
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn')) {
        const buttonText = e.target.textContent.trim();
        console.log(`Button clicked: ${buttonText}`);
        // Here you would send analytics data
    }
});

// Form validation enhancement
document.querySelectorAll('input, textarea').forEach(field => {
    field.addEventListener('blur', function() {
        if (this.hasAttribute('required') && !this.value.trim()) {
            this.style.borderColor = '#dc3545';
            showNotification(`${this.placeholder} is required`, 'error');
        } else if (this.type === 'email' && this.value && !isValidEmail(this.value)) {
            this.style.borderColor = '#dc3545';
            showNotification('Please enter a valid email address', 'error');
        } else {
            this.style.borderColor = '#28a745';
        }
    });
    
    field.addEventListener('input', function() {
        if (this.style.borderColor === 'rgb(220, 53, 69)') {
            this.style.borderColor = '';
        }
    });
});

// Email validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Add some interactive hover effects
document.querySelectorAll('.feature-card, .pricing-card, .testimonial-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Simulate live visitor count (for demo purposes)
function updateVisitorCount() {
    const visitorCount = Math.floor(Math.random() * 50) + 100;
    console.log(`Current visitors: ${visitorCount}`);
    // You could display this on the page if desired
}

// Update visitor count every 30 seconds
setInterval(updateVisitorCount, 30000);

// Initialize visitor count on page load
updateVisitorCount();

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        // Ensure focus is visible
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-navigation');
});

// Add focus styles for keyboard navigation
const focusStyle = document.createElement('style');
focusStyle.textContent = `
    .keyboard-navigation .btn:focus,
    .keyboard-navigation input:focus,
    .keyboard-navigation textarea:focus,
    .keyboard-navigation a:focus {
        outline: 2px solid #ff6b35;
        outline-offset: 2px;
    }
`;
document.head.appendChild(focusStyle);

// Class Schedule Filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const classCards = document.querySelectorAll('.class-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const filter = button.getAttribute('data-filter');
        
        // Update active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        // Filter classes
        classCards.forEach(card => {
            const category = card.getAttribute('data-category');
            
            if (filter === 'all' || category === filter) {
                card.classList.remove('hidden');
                setTimeout(() => {
                    card.style.display = 'flex';
                }, 10);
            } else {
                card.classList.add('hidden');
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
});

// Class booking functionality
document.querySelectorAll('.class-card .btn').forEach(button => {
    button.addEventListener('click', function() {
        const classCard = this.closest('.class-card');
        const className = classCard.querySelector('h3').textContent;
        const classTime = classCard.querySelector('.class-time').textContent;
        
        // Add loading state
        this.classList.add('loading');
        this.textContent = '';
        
        // Simulate booking API call
        setTimeout(() => {
            this.classList.remove('loading');
            this.textContent = 'Booked!';
            this.style.background = '#28a745';
            this.style.borderColor = '#28a745';
            this.disabled = true;
            
            showNotification(`Successfully booked ${className} at ${classTime}!`, 'success');
            
            // Reset button after 5 seconds
            setTimeout(() => {
                this.textContent = 'Book Now';
                this.style.background = '';
                this.style.borderColor = '';
                this.disabled = false;
            }, 5000);
        }, 1500);
    });
});