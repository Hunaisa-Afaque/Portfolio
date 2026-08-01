/**
 * ========================================
 * FORM.JS - Contact Form
 * ========================================
 * 
 * Handles form validation, floating labels,
 * error states, success messages, and form
 * submission.
 */

'use strict';

// ========================================
// Initialize Form
// ========================================

function initForm() {
    const form = document.querySelector('.contact-form');
    if (!form) return;
    
    initFloatingLabels();
    initFormValidation(form);
    initFormSubmission(form);
}

// ========================================
// Floating Labels
// ========================================

function initFloatingLabels() {
    const inputs = document.querySelectorAll('.form-group input, .form-group textarea');
    
    inputs.forEach(input => {
        // Check if input has value on load
        if (input.value.trim() !== '') {
            input.classList.add('has-value');
        }
        
        // Handle focus events
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
            if (this.value.trim() !== '') {
                this.classList.add('has-value');
            } else {
                this.classList.remove('has-value');
            }
        });
        
        // Handle input events
        input.addEventListener('input', function() {
            if (this.value.trim() !== '') {
                this.classList.add('has-value');
            } else {
                this.classList.remove('has-value');
            }
        });
    });
}

// ========================================
// Form Validation
// ========================================

function initFormValidation(form) {
    const inputs = form.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                validateField(this);
            }
        });
    });
}

function validateField(field) {
    const errorElement = field.parentElement.querySelector('.error-message');
    let isValid = true;
    let message = '';
    
    // Remove existing error
    field.classList.remove('error', 'success');
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
    
    // Required validation
    if (field.hasAttribute('required') && field.value.trim() === '') {
        isValid = false;
        message = field.getAttribute('data-required-message') || 'This field is required';
    }
    
    // Email validation
    if (field.type === 'email' && field.value.trim() !== '') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(field.value.trim())) {
            isValid = false;
            message = 'Please enter a valid email address';
        }
    }
    
    // Min length validation
    if (field.hasAttribute('minlength')) {
        const min = parseInt(field.getAttribute('minlength'));
        if (field.value.trim().length < min && field.value.trim() !== '') {
            isValid = false;
            message = `Minimum ${min} characters required`;
        }
    }
    
    if (!isValid) {
        field.classList.add('error');
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.style.display = 'block';
            errorElement.style.animation = 'fadeIn 0.3s ease forwards';
        }
        return false;
    } else if (field.value.trim() !== '') {
        field.classList.add('success');
    }
    
    return true;
}

// ========================================
// Form Submission
// ========================================

function initFormSubmission(form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate all fields
        const fields = this.querySelectorAll('input, textarea');
        let isValid = true;
        
        fields.forEach(field => {
            if (!validateField(field)) {
                isValid = false;
            }
        });
        
        if (!isValid) {
            // Scroll to first error
            const firstError = this.querySelector('.error');
            if (firstError) {
                firstError.focus();
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }
        
        // Show loading state
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner"></span> Sending...';
        submitBtn.classList.add('loading');
        
        // Simulate submission (replace with actual API call)
        setTimeout(function() {
            // Show success
            submitBtn.innerHTML = '✅ Sent!';
            submitBtn.classList.remove('loading');
            submitBtn.classList.add('success');
            
            // Show success message
            const successMessage = form.querySelector('.form-success');
            if (successMessage) {
                successMessage.style.display = 'block';
                successMessage.style.animation = 'fadeIn 0.5s ease forwards';
            }
            
            // Reset form
            form.reset();
            
            // Reset all fields
            form.querySelectorAll('.form-group input, .form-group textarea').forEach(input => {
                input.classList.remove('has-value', 'success', 'error');
            });
            
            // Reset button after delay
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                submitBtn.classList.remove('success');
            }, 3000);
            
        }, 2000);
    });
}

// ========================================
// Form Reset
// ========================================

function resetForm(form) {
    form.reset();
    form.querySelectorAll('.form-group input, .form-group textarea').forEach(input => {
        input.classList.remove('has-value', 'success', 'error');
        const errorMsg = input.parentElement.querySelector('.error-message');
        if (errorMsg) {
            errorMsg.textContent = '';
            errorMsg.style.display = 'none';
        }
    });
    const successMsg = form.querySelector('.form-success');
    if (successMsg) {
        successMsg.style.display = 'none';
    }
}

// ========================================
// Export
// ========================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initForm,
        validateField,
        resetForm
    };
}