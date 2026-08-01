// ============================================
// EDUCATION.JS - Education Page Specific
// ============================================

// ==================== SCROLL REVEAL ====================
function initEducationScrollReveal() {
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
function initTimelineCardTilt() {
    var cards = document.querySelectorAll('.timeline-card');
    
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

// ==================== EDUCATION COUNTER ====================
function initEducationCounter() {
    var counters = document.querySelectorAll('.edu-stat-number');
    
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

// ==================== TIMELINE ANIMATION ON SCROLL ====================
function initTimelineAnimation() {
    var items = document.querySelectorAll('.timeline-item');
    
    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                var item = entry.target;
                var delay = parseInt(item.getAttribute('data-delay')) || 0;
                
                var dot = item.querySelector('.timeline-dot');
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
        var dot = item.querySelector('.timeline-dot');
        if (dot) {
            dot.style.transform = 'scale(0)';
        }
        observer.observe(item);
    });
}

// ==================== INITIALIZE ====================
document.addEventListener('DOMContentLoaded', function() {
    if (typeof initEducationScrollReveal === 'function') initEducationScrollReveal();
    if (typeof initTimelineCardTilt === 'function') initTimelineCardTilt();
    if (typeof initEducationCounter === 'function') initEducationCounter();
    if (typeof initTimelineAnimation === 'function') initTimelineAnimation();
});