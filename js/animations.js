// ============================================
// ANIMATIONS.JS - Complete Fixed
// ============================================

// ==================== TEXT ROTATOR - SHORT TEXTS ====================
function initTextRotator() {
    var element = document.getElementById('textRotator');
    if (!element) return;
    
    // SHORT TEXTS - NO OVERLAP
    var titles = [
        'Web Developer',
        'Frontend Dev',
        'Backend Dev',
        'Full Stack Dev'
    ];
    
    var currentIndex = 0;
    var isAnimating = false;
    var intervalId = null;
    
    function rotateText() {
        if (isAnimating) return;
        isAnimating = true;
        
        element.style.opacity = '0';
        element.style.transform = 'translateY(8px)';
        
        setTimeout(function() {
            currentIndex = (currentIndex + 1) % titles.length;
            element.textContent = titles[currentIndex];
            
            requestAnimationFrame(function() {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
                isAnimating = false;
            });
        }, 400);
    }
    
    // Initial setup
    element.textContent = titles[0];
    element.style.opacity = '1';
    element.style.transform = 'translateY(0)';
    element.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    element.style.display = 'inline-block';
    element.style.position = 'relative';
    element.style.zIndex = '2';
    element.style.width = 'auto';
    
    if (intervalId) {
        clearInterval(intervalId);
    }
    
    intervalId = setInterval(rotateText, 3000);
}

// ==================== COUNTER ====================
function initCounter() {
    var counters = document.querySelectorAll('.stat-number');
    counters.forEach(function(counter) {
        var target = parseInt(counter.getAttribute('data-count')) || 0;
        var observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    var current = 0;
                    var increment = target / 40;
                    var timer = setInterval(function() {
                        current += increment;
                        if (current >= target) {
                            counter.textContent = target + '+';
                            clearInterval(timer);
                        } else {
                            counter.textContent = Math.floor(current) + '+';
                        }
                    }, 50);
                    observer.unobserve(counter);
                }
            });
        }, { threshold: 0.5 });
        observer.observe(counter);
    });
}

// ==================== MAGNETIC BUTTONS ====================
function initMagneticButtons() {
    var buttons = document.querySelectorAll('.btn-magnetic');
    buttons.forEach(function(button) {
        button.addEventListener('mousemove', function(e) {
            var rect = this.getBoundingClientRect();
            var x = e.clientX - rect.left - rect.width / 2;
            var y = e.clientY - rect.top - rect.height / 2;
            var strength = 15;
            var moveX = (x / rect.width) * strength;
            var moveY = (y / rect.height) * strength;
            this.style.transform = 'translate(' + moveX + 'px, ' + moveY + 'px) scale(1.03)';
        });
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translate(0, 0) scale(1)';
            this.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
            setTimeout(function() {
                this.style.transition = '';
            }.bind(this), 400);
        });
    });
}

// ==================== PORTRAIT PARALLAX ====================
function initPortraitParallax() {
    var container = document.getElementById('portraitContainer');
    var frame = document.getElementById('portraitFrame');
    var image = document.getElementById('portraitImage');
    
    if (!container || !frame) return;
    
    container.addEventListener('mousemove', function(e) {
        var rect = this.getBoundingClientRect();
        var x = (e.clientX - rect.left) / rect.width - 0.5;
        var y = (e.clientY - rect.top) / rect.height - 0.5;
        
        var rotateX = y * -12;
        var rotateY = x * 12;
        var translateX = x * 8;
        var translateY = y * 8;
        
        frame.style.transform = 'perspective(1200px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateX(' + translateX + 'px) translateY(' + translateY + 'px) scale(1.02)';
        
        if (image) {
            image.style.transform = 'scale(1.03) translateX(' + (x * 3) + 'px) translateY(' + (y * 3) + 'px)';
        }
    });
    
    container.addEventListener('mouseleave', function() {
        frame.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) translateX(0) translateY(0) scale(1)';
        frame.style.transition = 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
        
        if (image) {
            image.style.transform = 'scale(1) translateX(0) translateY(0)';
            image.style.transition = 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
        }
        
        setTimeout(function() {
            frame.style.transition = '';
            if (image) image.style.transition = '';
        }, 600);
    });
}

// ==================== SCROLL REVEAL ====================
function initScrollReveal() {
    var elements = document.querySelectorAll('.service-card, .stat-item, .quote-box');
    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) scale(1)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    elements.forEach(function(el) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px) scale(0.95)';
        el.style.transition = 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
        observer.observe(el);
    });
}

// ==================== INITIALIZE ====================
document.addEventListener('DOMContentLoaded', function() {
    if (typeof initTextRotator === 'function') initTextRotator();
    if (typeof initCounter === 'function') initCounter();
    if (typeof initMagneticButtons === 'function') initMagneticButtons();
    if (typeof initPortraitParallax === 'function') initPortraitParallax();
    if (typeof initScrollReveal === 'function') initScrollReveal();
});