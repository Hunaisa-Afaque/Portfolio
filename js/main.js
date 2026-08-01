// ============================================
// MAIN.JS - Initialize Everything
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Portfolio loaded successfully');
    console.log('👤 Hunaisa Afaque - Full Stack Web Developer');
    
    if (typeof initTheme === 'function') initTheme();
    if (typeof initNavigation === 'function') initNavigation();
    if (typeof initScroll === 'function') initScroll();
    if (typeof initTextRotator === 'function') initTextRotator();
    if (typeof initCounter === 'function') initCounter();
    if (typeof initMagneticButtons === 'function') initMagneticButtons();
    if (typeof initPortraitParallax === 'function') initPortraitParallax();
    if (typeof initScrollReveal === 'function') initScrollReveal();
    
    // About page specific
    if (typeof initAboutScrollReveal === 'function') initAboutScrollReveal();
    if (typeof initGoalProgress === 'function') initGoalProgress();
    if (typeof initAboutCounter === 'function') initAboutCounter();
    if (typeof initJourneyParallax === 'function') initJourneyParallax();
    if (typeof initSkillTags === 'function') initSkillTags();
    
    // Skills page specific
    if (typeof initSkillsScrollReveal === 'function') initSkillsScrollReveal();
    if (typeof initSkillProgress === 'function') initSkillProgress();
    if (typeof initShowcaseProgress === 'function') initShowcaseProgress();
    if (typeof initSkillCardTilt === 'function') initSkillCardTilt();
    if (typeof initSkillsCounter === 'function') initSkillsCounter();
    
    // Projects page specific
    if (typeof initProjectsScrollReveal === 'function') initProjectsScrollReveal();
    if (typeof initProjectFilter === 'function') initProjectFilter();
    if (typeof initProjectCardTilt === 'function') initProjectCardTilt();
    if (typeof initProjectCardsAnimation === 'function') initProjectCardsAnimation();
    
    // Education page specific
    if (typeof initEducationScrollReveal === 'function') initEducationScrollReveal();
    if (typeof initTimelineCardTilt === 'function') initTimelineCardTilt();
    if (typeof initEducationCounter === 'function') initEducationCounter();
    if (typeof initTimelineAnimation === 'function') initTimelineAnimation();
    
    // Experience page specific
    if (typeof initExperienceScrollReveal === 'function') initExperienceScrollReveal();
    if (typeof initExpCardTilt === 'function') initExpCardTilt();
    if (typeof initExperienceCounter === 'function') initExperienceCounter();
    if (typeof initResponsibilityHover === 'function') initResponsibilityHover();
    if (typeof initExpTimelineAnimation === 'function') initExpTimelineAnimation();
    
    // Contact page specific
    if (typeof initContactScrollReveal === 'function') initContactScrollReveal();
    if (typeof initContactForm === 'function') initContactForm();
    if (typeof initSmoothScroll === 'function') initSmoothScroll();
    if (typeof initAutoFocus === 'function') initAutoFocus();
});