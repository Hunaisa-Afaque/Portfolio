// ============================================
// CONTACT.JS - Contact Page Specific
// ============================================

// ==================== SCROLL REVEAL ====================
function initContactScrollReveal() {
    var elements = document.querySelectorAll('.animate-on-scroll');
    
    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                var el = entry.target;
                var delay = parseInt(el.getAttribute('data-delay')) || 0;
                
                setTimeout(function() {
                    el.classList.add('visible');
                }, delay * 200);
                
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.15 });
    
    elements.forEach(function(el) {
        observer.observe(el);
    });
}

// ==================== FORM VALIDATION ====================
function initContactForm() {
    var form = document.getElementById('contactForm');
    if (!form) return;
    
    var nameInput = document.getElementById('name');
    var emailInput = document.getElementById('email');
    var subjectInput = document.getElementById('subject');
    var messageInput = document.getElementById('message');
    var submitBtn = form.querySelector('.submit-btn');
    var successMessage = form.querySelector('.form-success-message');
    
    // Real-time validation
    [nameInput, emailInput, subjectInput, messageInput].forEach(function(input) {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                validateField(this);
            }
        });
    });
    
    function validateField(field) {
        var parent = field.closest('.form-group');
        var errorSpan = parent.querySelector('.form-error');
        var isValid = true;
        
        parent.classList.remove('error', 'success');
        field.classList.remove('error', 'success');
        
        if (field.hasAttribute('required') && field.value.trim() === '') {
            isValid = false;
            parent.classList.add('error');
            field.classList.add('error');
        }
        
        if (field.type === 'email' && field.value.trim() !== '') {
            var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(field.value.trim())) {
                isValid = false;
                parent.classList.add('error');
                field.classList.add('error');
            }
        }
        
        if (isValid && field.value.trim() !== '') {
            parent.classList.add('success');
            field.classList.add('success');
        }
        
        return isValid;
    }
    
    function validateAll() {
        var isValid = true;
        [nameInput, emailInput, subjectInput, messageInput].forEach(function(input) {
            if (!validateField(input)) {
                isValid = false;
            }
        });
        return isValid;
    }
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (!validateAll()) {
            // Scroll to first error
            var firstError = form.querySelector('.form-group.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                firstError.querySelector('input, textarea').focus();
            }
            return;
        }
        
        // Show loading state
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        
        // Simulate sending (replace with actual API call)
        setTimeout(function() {
            submitBtn.classList.remove('loading');
            submitBtn.classList.add('sent');
            
            // Show success message
            successMessage.classList.add('show');
            
            // Reset form
            form.reset();
            
            // Remove success classes from fields
            document.querySelectorAll('.form-group').forEach(function(group) {
                group.classList.remove('success');
            });
            document.querySelectorAll('input, textarea').forEach(function(input) {
                input.classList.remove('success');
            });
            
            // Reset button after delay
            setTimeout(function() {
                submitBtn.classList.remove('sent');
                submitBtn.disabled = false;
            }, 4000);
            
        }, 2000);
    });
}

// ==================== SMOOTH SCROLL TO CONTACT ====================
function initSmoothScroll() {
    var scrollLinks = document.querySelectorAll('.scroll-link');
    
    scrollLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            var target = this.getAttribute('href');
            if (target) {
                var element = document.querySelector(target);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
}

// ==================== AUTO-FOCUS ON LOAD ====================
function initAutoFocus() {
    // Only focus if not on mobile
    if (window.innerWidth > 768) {
        var nameInput = document.getElementById('name');
        if (nameInput) {
            setTimeout(function() {
                nameInput.focus();
            }, 1000);
        }
    }
}

// ==================== INITIALIZE ====================
document.addEventListener('DOMContentLoaded', function() {
    if (typeof initContactScrollReveal === 'function') initContactScrollReveal();
    if (typeof initContactForm === 'function') initContactForm();
    if (typeof initSmoothScroll === 'function') initSmoothScroll();
    if (typeof initAutoFocus === 'function') initAutoFocus();
});