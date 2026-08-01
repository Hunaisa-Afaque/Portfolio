/**
 * ========================================
 * PARTICLES.JS - Particle System
 * ========================================
 * 
 * Creates interactive particle backgrounds
 * with mouse-reactive behavior, floating
 * elements, and dynamic lighting effects.
 */

'use strict';

// ========================================
// Particle Configuration
// ========================================

const PARTICLE_CONFIG = {
    count: 80,
    color: '#4a9eff',
    minSize: 2,
    maxSize: 5,
    speed: 0.5,
    connectDistance: 150,
    opacity: 0.6,
    floatAmplitude: 20,
    responseRadius: 200
};

let particles = [];
let mouseX = -1000;
let mouseY = -1000;
let canvas = null;
let ctx = null;
let animationFrame = null;

// ========================================
// Initialize Particles
// ========================================

function initParticles() {
    const container = document.querySelector('.particles-container');
    if (!container) return;
    
    // Check for reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        container.style.display = 'none';
        return;
    }
    
    // Create canvas
    canvas = document.createElement('canvas');
    canvas.style.position = 'absolute';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '0';
    container.appendChild(canvas);
    
    ctx = canvas.getContext('2d');
    
    // Set canvas size
    resizeCanvas();
    
    // Create particles
    createParticles();
    
    // Start animation
    animateParticles();
    
    // Setup event listeners
    window.addEventListener('resize', debounce(resizeCanvas, 200));
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('touchmove', onTouchMove, { passive: true });
}

// ========================================
// Canvas Resize
// ========================================

function resizeCanvas() {
    if (!canvas || !ctx) return;
    
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    canvas.style.width = rect.width + 'px';
    canvas.style.height = rect.height + 'px';
    
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
}

// ========================================
// Create Particles
// ========================================

function createParticles() {
    particles = [];
    const count = Math.min(PARTICLE_CONFIG.count, Math.floor(window.innerWidth / 10));
    
    for (let i = 0; i < count; i++) {
        const rect = canvas.parentElement.getBoundingClientRect();
        particles.push({
            x: Math.random() * rect.width,
            y: Math.random() * rect.height,
            size: randomBetween(PARTICLE_CONFIG.minSize, PARTICLE_CONFIG.maxSize),
            speedX: randomBetween(-PARTICLE_CONFIG.speed, PARTICLE_CONFIG.speed),
            speedY: randomBetween(-PARTICLE_CONFIG.speed, PARTICLE_CONFIG.speed),
            baseX: 0,
            baseY: 0,
            phase: randomBetween(0, Math.PI * 2),
            floatAmplitude: randomBetween(5, PARTICLE_CONFIG.floatAmplitude),
            opacity: randomBetween(0.3, PARTICLE_CONFIG.opacity),
            color: getParticleColor()
        });
        
        // Store initial position for floating
        particles[i].baseX = particles[i].x;
        particles[i].baseY = particles[i].y;
    }
}

// ========================================
// Get Particle Color
// ========================================

function getParticleColor() {
    const colors = [
        '#4a9eff',
        '#7c3aed',
        '#22d3ee',
        '#8b5cf6',
        '#60a5fa'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}

// ========================================
// Particle Animation
// ========================================

function animateParticles() {
    if (!ctx) return;
    
    const rect = canvas.parentElement.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    
    // Update and draw particles
    const theme = document.documentElement.getAttribute('data-theme') || 'dark';
    const isDark = theme === 'dark';
    
    particles.forEach((p, index) => {
        // Update position with floating effect
        const time = Date.now() / 1000;
        p.x = p.baseX + Math.sin(time * 0.5 + p.phase) * p.floatAmplitude;
        p.y = p.baseY + Math.cos(time * 0.7 + p.phase) * p.floatAmplitude;
        
        // Mouse interaction
        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < PARTICLE_CONFIG.responseRadius) {
            const force = (1 - dist / PARTICLE_CONFIG.responseRadius) * 2;
            p.x -= dx * force * 0.02;
            p.y -= dy * force * 0.02;
        }
        
        // Keep particles in bounds
        p.x = Math.max(0, Math.min(width, p.x));
        p.y = Math.max(0, Math.min(height, p.y));
        
        // Draw particle
        const opacity = isDark ? p.opacity : p.opacity * 0.6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = opacity;
        ctx.fill();
        
        // Draw glow
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 4);
        gradient.addColorStop(0, p.color + '40');
        gradient.addColorStop(1, 'transparent');
        ctx.fillStyle = gradient;
        ctx.globalAlpha = 0.3;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    });
    
    // Draw connections
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            if (dist < PARTICLE_CONFIG.connectDistance) {
                const opacity = 1 - dist / PARTICLE_CONFIG.connectDistance;
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.strokeStyle = isDark ? '#4a9eff' : '#7c3aed';
                ctx.globalAlpha = opacity * 0.15;
                ctx.lineWidth = 1;
                ctx.stroke();
                ctx.globalAlpha = 1;
            }
        }
    }
    
    animationFrame = requestAnimationFrame(animateParticles);
}

// ========================================
// Mouse/Touch Events
// ========================================

function onMouseMove(e) {
    const rect = canvas ? canvas.parentElement.getBoundingClientRect() : { left: 0, top: 0 };
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
}

function onTouchMove(e) {
    const touch = e.touches[0];
    if (touch) {
        const rect = canvas ? canvas.parentElement.getBoundingClientRect() : { left: 0, top: 0 };
        mouseX = touch.clientX - rect.left;
        mouseY = touch.clientY - rect.top;
    }
}

// ========================================
// Cleanup
// ========================================

function destroyParticles() {
    if (animationFrame) {
        cancelAnimationFrame(animationFrame);
        animationFrame = null;
    }
    if (canvas && canvas.parentElement) {
        canvas.parentElement.removeChild(canvas);
    }
    particles = [];
}

// ========================================
// Export
// ========================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initParticles,
        destroyParticles
    };
}