// ============================================
// ABOUT.JS - About Page Specific
// ============================================

// ==================== SCROLL REVEAL FOR ABOUT ====================
function initAboutScrollReveal() {
    var elements = document.querySelectorAll('.animate-on-scroll');
    
    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                var el = entry.target;
                var delay = parseInt(el.getAttribute('data-delay')) || 0;
                
                setTimeout(function() {
                    el.classList.add('visible');
                }, delay * 150);
                
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.15 });
    
    elements.forEach(function(el) {
        observer.observe(el);
    });
}

// ==================== GOAL PROGRESS ====================
function initGoalProgress() {
    var goalCards = document.querySelectorAll('.goal-card');
    
    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                var card = entry.target;
                var bar = card.querySelector('.goal-bar');
                if (bar) {
                    var width = bar.getAttribute('style');
                    var match = width.match(/width:\s*(\d+)%/);
                    if (match) {
                        var targetWidth = match[1];
                        card.style.setProperty('--goal-width', targetWidth + '%');
                        bar.style.width = targetWidth + '%';
                    }
                }
                observer.unobserve(card);
            }
        });
    }, { threshold: 0.3 });
    
    goalCards.forEach(function(card) {
        observer.observe(card);
    });
}

// ==================== COUNTER ====================
function initAboutCounter() {
    var counters = document.querySelectorAll('.about-stat .stat-number');
    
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

// ==================== JOURNEY PARALLAX ====================
function initJourneyParallax() {
    var cards = document.querySelectorAll('.journey-card');
    
    cards.forEach(function(card) {
        card.addEventListener('mousemove', function(e) {
            var rect = this.getBoundingClientRect();
            var x = (e.clientX - rect.left) / rect.width - 0.5;
            var y = (e.clientY - rect.top) / rect.height - 0.5;
            
            var rotateY = x * 4;
            var rotateX = y * -4;
            
            this.style.transform = 'perspective(600px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateX(6px)';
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

// ==================== SKILL TAGS ANIMATION ====================
function initSkillTags() {
    var tags = document.querySelectorAll('.skill-tag');
    
    tags.forEach(function(tag, index) {
        tag.style.opacity = '0';
        tag.style.transform = 'scale(0.8)';
        tag.style.transition = 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
        
        setTimeout(function() {
            tag.style.opacity = '1';
            tag.style.transform = 'scale(1)';
        }, 300 + (index * 50));
    });
}

// ==================== INITIALIZE ====================
document.addEventListener('DOMContentLoaded', function() {
    if (typeof initAboutScrollReveal === 'function') initAboutScrollReveal();
    if (typeof initGoalProgress === 'function') initGoalProgress();
    if (typeof initAboutCounter === 'function') initAboutCounter();
    if (typeof initJourneyParallax === 'function') initJourneyParallax();
    if (typeof initSkillTags === 'function') initSkillTags();
});