// ============================================
// TECH BACKGROUND - Animated Plexus
// ============================================

(function() {
    'use strict';
    
    const canvas = document.getElementById('techBackground');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];
    let mouseX = -1000;
    let mouseY = -1000;
    let animationId = null;
    
    const CONFIG = {
        particleCount: 100,
        maxDistance: 160,
        particleSize: 2,
        color: '#4a9eff',
        speed: 0.3,
        mouseRadius: 180
    };
    
    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    }
    
    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * CONFIG.speed;
            this.vy = (Math.random() - 0.5) * CONFIG.speed;
            this.size = CONFIG.particleSize + Math.random() * 2;
            this.originalX = this.x;
            this.originalY = this.y;
            this.phase = Math.random() * Math.PI * 2;
        }
        
        update() {
            const dx = mouseX - this.x;
            const dy = mouseY - this.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            if (dist < CONFIG.mouseRadius) {
                const force = (1 - dist / CONFIG.mouseRadius) * 2;
                this.x -= dx * force * 0.02;
                this.y -= dy * force * 0.02;
            }
            
            this.x += (this.originalX - this.x) * 0.001;
            this.y += (this.originalY - this.y) * 0.001;
            
            this.x += Math.sin(Date.now() * 0.001 + this.phase) * 0.1;
            this.y += Math.cos(Date.now() * 0.001 + this.phase) * 0.1;
            
            this.x = Math.max(0, Math.min(width, this.x));
            this.y = Math.max(0, Math.min(height, this.y));
        }
        
        draw() {
            const theme = document.documentElement.getAttribute('data-theme') || 'dark';
            const opacity = theme === 'dark' ? 0.7 : 0.4;
            
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = CONFIG.color;
            ctx.globalAlpha = opacity;
            ctx.fill();
            ctx.globalAlpha = 1;
        }
    }
    
    function createParticles() {
        particles = [];
        const count = Math.min(CONFIG.particleCount, Math.floor(width / 10));
        for (let i = 0; i < count; i++) {
            particles.push(new Particle());
        }
    }
    
    function drawConnections() {
        const theme = document.documentElement.getAttribute('data-theme') || 'dark';
        const opacity = theme === 'dark' ? 0.12 : 0.06;
        
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < CONFIG.maxDistance) {
                    const alpha = (1 - dist / CONFIG.maxDistance) * opacity;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = CONFIG.color;
                    ctx.globalAlpha = alpha;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                    ctx.globalAlpha = 1;
                }
            }
        }
    }
    
    function drawGlow() {
        const theme = document.documentElement.getAttribute('data-theme') || 'dark';
        const opacity = theme === 'dark' ? 0.06 : 0.03;
        
        particles.forEach(p => {
            const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 6);
            gradient.addColorStop(0, CONFIG.color + '40');
            gradient.addColorStop(1, 'transparent');
            ctx.fillStyle = gradient;
            ctx.globalAlpha = opacity;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 6, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1;
        });
    }
    
    function animate() {
        ctx.clearRect(0, 0, width, height);
        
        particles.forEach(p => { p.update(); p.draw(); });
        drawConnections();
        drawGlow();
        
        animationId = requestAnimationFrame(animate);
    }
    
    function onMouseMove(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
    }
    
    function onTouchMove(e) {
        const touch = e.touches[0];
        if (touch) {
            mouseX = touch.clientX;
            mouseY = touch.clientY;
        }
    }
    
    function onMouseLeave() {
        mouseX = -1000;
        mouseY = -1000;
    }
    
    function init() {
        resize();
        createParticles();
        animate();
        
        window.addEventListener('resize', () => {
            resize();
            createParticles();
        });
        
        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('touchmove', onTouchMove, { passive: true });
        document.addEventListener('mouseleave', onMouseLeave);
    }
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
})();