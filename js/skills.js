// ============================================
// SKILLS.JS - Skills Page Specific
// ============================================

// ==================== SCROLL REVEAL FOR SKILLS ====================
function initSkillsScrollReveal() {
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

// ==================== SKILL PROGRESS ANIMATION - FIXED ====================
function initSkillProgress() {
    var skillCards = document.querySelectorAll('.skill-card');
    
    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                var card = entry.target;
                var progress = card.querySelector('.skill-progress');
                if (progress) {
                    // Get the target width from data-width attribute
                    var targetWidth = parseInt(progress.getAttribute('data-width')) || 0;
                    
                    // Reset to 0 first
                    progress.style.width = '0%';
                    progress.style.transition = 'none';
                    
                    // Force reflow
                    void progress.offsetWidth;
                    
                    // Animate to target with delay
                    setTimeout(function() {
                        progress.style.transition = 'width 1.8s cubic-bezier(0.34, 1.56, 0.64, 1)';
                        progress.style.width = targetWidth + '%';
                    }, 300);
                }
                observer.unobserve(card);
            }
        });
    }, { threshold: 0.2 });
    
    skillCards.forEach(function(card) {
        observer.observe(card);
    });
}

// ==================== SHOWCASE PROGRESS - FIXED ====================
function initShowcaseProgress() {
    var showcaseBars = document.querySelectorAll('.showcase-bar');
    
    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                var bar = entry.target;
                var targetWidth = parseInt(bar.getAttribute('data-width')) || 0;
                
                // Reset to 0 first
                bar.style.width = '0%';
                bar.style.transition = 'none';
                
                // Force reflow
                void bar.offsetWidth;
                
                // Animate to target
                setTimeout(function() {
                    bar.style.transition = 'width 1.8s cubic-bezier(0.34, 1.56, 0.64, 1)';
                    bar.style.width = targetWidth + '%';
                }, 400);
                
                observer.unobserve(bar);
            }
        });
    }, { threshold: 0.3 });
    
    showcaseBars.forEach(function(bar) {
        observer.observe(bar);
    });
}

// ==================== SKILL CARD TILT ====================
function initSkillCardTilt() {
    var cards = document.querySelectorAll('.skill-card');
    
    cards.forEach(function(card) {
        card.addEventListener('mousemove', function(e) {
            var rect = this.getBoundingClientRect();
            var x = (e.clientX - rect.left) / rect.width - 0.5;
            var y = (e.clientY - rect.top) / rect.height - 0.5;
            
            var rotateY = x * 6;
            var rotateX = y * -6;
            
            this.style.transform = 'perspective(600px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(600px) rotateX(0deg) rotateY(0deg) translateY(0)';
            this.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
            
            setTimeout(function() {
                this.style.transition = '';
            }.bind(this), 400);
        });
    });
}

// ==================== COUNTER STATS ====================
function initSkillsCounter() {
    var statValues = document.querySelectorAll('.showcase-stat .stat-value');
    
    statValues.forEach(function(stat) {
        var text = stat.textContent;
        var target = parseInt(text);
        if (isNaN(target)) {
            var percentMatch = text.match(/(\d+)%/);
            if (percentMatch) {
                target = parseInt(percentMatch[1]);
            } else {
                return;
            }
        }
        
        var observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    var current = 0;
                    var increment = target / 30;
                    var originalText = stat.textContent;
                    var suffix = originalText.includes('%') ? '%' : '';
                    
                    var timer = setInterval(function() {
                        current += increment;
                        if (current >= target) {
                            stat.textContent = target + suffix;
                            clearInterval(timer);
                        } else {
                            stat.textContent = Math.floor(current) + suffix;
                        }
                    }, 50);
                    observer.unobserve(stat);
                }
            });
        }, { threshold: 0.5 });
        observer.observe(stat);
    });
}

// ==================== INITIALIZE ====================
document.addEventListener('DOMContentLoaded', function() {
    if (typeof initSkillsScrollReveal === 'function') initSkillsScrollReveal();
    if (typeof initSkillProgress === 'function') initSkillProgress();
    if (typeof initShowcaseProgress === 'function') initShowcaseProgress();
    if (typeof initSkillCardTilt === 'function') initSkillCardTilt();
    if (typeof initSkillsCounter === 'function') initSkillsCounter();
});