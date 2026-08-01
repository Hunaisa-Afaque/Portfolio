// ============================================
// EXPERIENCE.JS - Experience Page Specific
// ============================================

// ==================== SCROLL REVEAL ====================
function initExperienceScrollReveal() {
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

// ==================== TIMELINE CARD TILT ====================
function initExpCardTilt() {
    var cards = document.querySelectorAll('.exp-timeline-card');
    
    cards.forEach(function(card) {
        card.addEventListener('mousemove', function(e) {
            var rect = this.getBoundingClientRect();
            var x = (e.clientX - rect.left) / rect.width - 0.5;
            var y = (e.clientY - rect.top) / rect.height - 0.5;
            
            var rotateY = x * 4;
            var rotateX = y * -4;
            
            this.style.transform = 'perspective(600px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateX(8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(600px) rotateX(0deg) rotateY(0deg) translateX(0)';
            this.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
            
            setTimeout(function() {
                this.style.transition = '';
            }.bind(this), 400);
        });
    });
}

// ==================== EXPERIENCE COUNTER ====================
function initExperienceCounter() {
    var counters = document.querySelectorAll('.exp-stat-number');
    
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

// ==================== RESPONSIBILITY HOVER EFFECT ====================
function initResponsibilityHover() {
    var items = document.querySelectorAll('.exp-resp-item');
    
    items.forEach(function(item) {
        item.addEventListener('mouseenter', function() {
            var icon = this.querySelector('.exp-resp-icon');
            if (icon) {
                icon.style.transform = 'translateX(4px)';
                icon.style.transition = 'transform 0.3s ease';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            var icon = this.querySelector('.exp-resp-icon');
            if (icon) {
                icon.style.transform = 'translateX(0)';
            }
        });
    });
}

// ==================== TIMELINE ANIMATION ====================
function initExpTimelineAnimation() {
    var items = document.querySelectorAll('.exp-timeline-item');
    
    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                var item = entry.target;
                var delay = parseInt(item.getAttribute('data-delay')) || 0;
                
                var dot = item.querySelector('.exp-timeline-dot');
                if (dot) {
                    dot.style.transform = 'scale(1)';
                    dot.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
                }
                
                setTimeout(function() {
                    item.classList.add('visible');
                }, delay * 200);
                
                observer.unobserve(item);
            }
        });
    }, { threshold: 0.15 });
    
    items.forEach(function(item) {
        var dot = item.querySelector('.exp-timeline-dot');
        if (dot) {
            dot.style.transform = 'scale(0)';
        }
        observer.observe(item);
    });
}

// ==================== INITIALIZE ====================
document.addEventListener('DOMContentLoaded', function() {
    if (typeof initExperienceScrollReveal === 'function') initExperienceScrollReveal();
    if (typeof initExpCardTilt === 'function') initExpCardTilt();
    if (typeof initExperienceCounter === 'function') initExperienceCounter();
    if (typeof initResponsibilityHover === 'function') initResponsibilityHover();
    if (typeof initExpTimelineAnimation === 'function') initExpTimelineAnimation();
});