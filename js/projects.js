// ============================================
// PROJECTS.JS - Projects Page Specific
// ============================================

// ==================== SCROLL REVEAL ====================
function initProjectsScrollReveal() {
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

// ==================== PROJECT FILTER ====================
function initProjectFilter() {
    var filterBtns = document.querySelectorAll('.filter-btn');
    var projectCards = document.querySelectorAll('.project-card');
    
    filterBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            // Update active button
            filterBtns.forEach(function(b) {
                b.classList.remove('active');
            });
            this.classList.add('active');
            
            var filter = this.getAttribute('data-filter');
            
            projectCards.forEach(function(card, index) {
                var category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(30px)';
                    
                    setTimeout(function() {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                        card.style.transition = 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
                    }, index * 100);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// ==================== PROJECT CARD TILT ====================
function initProjectCardTilt() {
    var cards = document.querySelectorAll('.project-card');
    
    cards.forEach(function(card) {
        card.addEventListener('mousemove', function(e) {
            var rect = this.getBoundingClientRect();
            var x = (e.clientX - rect.left) / rect.width - 0.5;
            var y = (e.clientY - rect.top) / rect.height - 0.5;
            
            var rotateY = x * 5;
            var rotateX = y * -5;
            
            this.style.transform = 'perspective(800px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateY(-12px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0)';
            this.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
            
            setTimeout(function() {
                this.style.transition = '';
            }.bind(this), 400);
        });
    });
}

// ==================== ANIMATE PROJECT CARDS ON SCROLL ====================
function initProjectCardsAnimation() {
    var cards = document.querySelectorAll('.project-card');
    
    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                var card = entry.target;
                var delay = parseInt(card.getAttribute('data-delay')) || 0;
                
                setTimeout(function() {
                    card.classList.add('visible');
                }, delay * 150);
                
                observer.unobserve(card);
            }
        });
    }, { threshold: 0.15 });
    
    cards.forEach(function(card) {
        observer.observe(card);
    });
}

// ==================== INITIALIZE ====================
document.addEventListener('DOMContentLoaded', function() {
    if (typeof initProjectsScrollReveal === 'function') initProjectsScrollReveal();
    if (typeof initProjectFilter === 'function') initProjectFilter();
    if (typeof initProjectCardTilt === 'function') initProjectCardTilt();
    if (typeof initProjectCardsAnimation === 'function') initProjectCardsAnimation();
});