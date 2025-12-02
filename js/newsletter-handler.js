/**
 * Newsletter Subscription Handler
 * Saves email subscriptions to Firestore
 */

// Expose initialization function globally
window.initFooterNewsletter = function() {
    const form = document.getElementById('footer-newsletter-form');
    
    // Prevent double initialization
    if (!form || form.dataset.initialized === 'true') return;
    
    console.log('Initializing newsletter form...');
    form.dataset.initialized = 'true';
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        const emailInput = form.querySelector('.newsletter-input');
        const submitBtn = form.querySelector('.footer-cta-btn');
        const email = emailInput?.value?.trim();
        
        console.log('Form submitted with email:', email);
        
        if (!email) {
            console.warn('No email provided');
            return false;
        }
        
        // Validate email
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showNewsletterMessage('Please enter a valid email address', 'error');
            return false;
        }
        
        // Disable button
        submitBtn.disabled = true;
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Subscribing...';
        
        try {
            // Check Firebase
            if (typeof db === 'undefined' || typeof firebase === 'undefined') {
                console.error('Firebase not available');
                throw new Error('Firebase not initialized');
            }
            
            console.log('Saving to Firebase...');
            
            // Save to Firestore
            await db.collection('newsletter-subscribers').add({
                email: email,
                subscribedAt: firebase.firestore.FieldValue.serverTimestamp(),
                source: window.location.pathname,
                status: 'active'
            });
            
            console.log('Successfully saved!');
            showNewsletterMessage('✓ Successfully subscribed to our newsletter!', 'success');
            emailInput.value = '';
            
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
            }, 2000);
            
        } catch (error) {
            console.error('Newsletter error:', error);
            showNewsletterMessage('Failed to subscribe. Please try again.', 'error');
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }
        
        return false;
    });
};

function showNewsletterMessage(message, type) {
    const existing = document.querySelector('.newsletter-toast');
    if (existing) existing.remove();
    
    const messageEl = document.createElement('div');
    messageEl.className = 'newsletter-toast';
    messageEl.textContent = message;
    
    Object.assign(messageEl.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '15px 25px',
        borderRadius: '8px',
        backgroundColor: type === 'success' ? '#10b981' : '#ef4444',
        color: 'white',
        fontWeight: '600',
        fontSize: '14px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        zIndex: '10000',
        animation: 'slideInRight 0.3s ease',
        maxWidth: '350px'
    });
    
    if (!document.querySelector('#newsletter-animations')) {
        const style = document.createElement('style');
        style.id = 'newsletter-animations';
        style.textContent = `
            @keyframes slideInRight {
                from { opacity: 0; transform: translateX(100px); }
                to { opacity: 1; transform: translateX(0); }
            }
            @keyframes slideOutRight {
                from { opacity: 1; transform: translateX(0); }
                to { opacity: 0; transform: translateX(100px); }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(messageEl);
    
    setTimeout(() => {
        messageEl.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => messageEl.remove(), 300);
    }, 4000);
}
