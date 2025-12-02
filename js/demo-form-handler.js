/**
 * Book a Demo Form Handler
 * Handles demo booking with Calendly integration and email verification
 */

const demoFormHandler = {
    isVerified: false,
    userEmail: null,
    
    // Initialize demo form
    init() {
        const form = document.getElementById('bookDemoForm');
        if (!form) return;
        
        // Send OTP button
        const sendOTPBtn = document.getElementById('demo-send-otp-btn');
        if (sendOTPBtn) {
            sendOTPBtn.addEventListener('click', () => this.handleSendOTP());
        }
        
        // Verify OTP button
        const verifyOTPBtn = document.getElementById('demo-verify-otp-btn');
        if (verifyOTPBtn) {
            verifyOTPBtn.addEventListener('click', () => this.handleVerifyOTP());
        }
        
        // Form submission
        form.addEventListener('submit', (e) => this.handleSubmit(e));
        
        // Check if user is logged in
        this.checkAuthState();
    },
    
    // Check authentication state
    checkAuthState() {
        if (authManager.isLoggedIn()) {
            // User is logged in - pre-fill form and skip OTP
            this.isVerified = true;
            this.userEmail = authManager.getUserEmail();
            
            const emailInput = document.getElementById('demo-email');
            const nameInput = document.getElementById('demo-name');
            const phoneInput = document.getElementById('demo-phone');
            const otpSection = document.getElementById('demo-otp-section');
            const verificationStatus = document.getElementById('demo-verification-status');
            
            if (emailInput) emailInput.value = authManager.getUserEmail() || '';
            if (nameInput) nameInput.value = authManager.getUserName() || '';
            if (phoneInput) phoneInput.value = authManager.getUserPhone() || '';
            
            // Hide OTP section for logged-in users
            if (otpSection) otpSection.style.display = 'none';
            
            // Show verified status
            if (verificationStatus) {
                verificationStatus.innerHTML = '<p class="success-message"><i class="fas fa-check-circle"></i> You are logged in</p>';
                verificationStatus.style.display = 'block';
            }
        }
    },
    
    // Send OTP
    async handleSendOTP() {
        const emailInput = document.getElementById('demo-email');
        const sendOTPBtn = document.getElementById('demo-send-otp-btn');
        const statusDiv = document.getElementById('demo-verification-status');
        
        const email = emailInput.value.trim();
        
        if (!email) {
            this.showStatus('Please enter your email address', 'error');
            return;
        }
        
        // Disable button and show loading
        sendOTPBtn.disabled = true;
        sendOTPBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        
        // Send OTP
        const result = await emailOTPVerification.sendOTP(email);
        
        if (result.success) {
            this.userEmail = email;
            this.showStatus(result.message, 'success');
            
            // Show OTP input field
            document.getElementById('demo-otp-input-group').style.display = 'block';
            document.getElementById('demo-verify-otp-btn').style.display = 'inline-block';
            
            // Change button text
            sendOTPBtn.innerHTML = '<i class="fas fa-redo"></i> Resend OTP';
        } else {
            this.showStatus(result.message, 'error');
        }
        
        sendOTPBtn.disabled = false;
    },
    
    // Verify OTP
    async handleVerifyOTP() {
        const otpInput = document.getElementById('demo-otp-code');
        const verifyBtn = document.getElementById('demo-verify-otp-btn');
        
        const code = otpInput.value.trim();
        
        if (!code) {
            this.showStatus('Please enter the OTP code', 'error');
            return;
        }
        
        // Disable button and show loading
        verifyBtn.disabled = true;
        verifyBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Verifying...';
        
        // Verify OTP
        const result = await emailOTPVerification.verifyOTP(this.userEmail, code);
        
        if (result.success) {
            this.isVerified = true;
            this.showStatus(result.message, 'success');
            
            // Hide OTP section
            document.getElementById('demo-otp-section').style.display = 'none';
        } else {
            this.showStatus(result.message, 'error');
        }
        
        verifyBtn.disabled = false;
        verifyBtn.innerHTML = '<i class="fas fa-check"></i> Verify OTP';
    },
    
    // Handle form submission
    async handleSubmit(e) {
        e.preventDefault();
        
        // Check if email is verified
        if (!this.isVerified && !authManager.isLoggedIn()) {
            this.showStatus('Please verify your email first', 'error');
            return;
        }
        
        // Get form data
        const formData = {
            name: document.getElementById('demo-name').value.trim(),
            email: document.getElementById('demo-email').value.trim(),
            phone: document.getElementById('demo-phone').value.trim(),
            company: document.getElementById('demo-company').value.trim(),
            message: document.getElementById('demo-message').value.trim(),
            timestamp: new Date().toISOString(),
            isLoggedIn: authManager.isLoggedIn()
        };
        
        // Validate required fields
        if (!formData.name || !formData.email || !formData.phone) {
            this.showStatus('Please fill in all required fields', 'error');
            return;
        }
        
        // Save to Firestore
        try {
            const submitBtn = e.target.querySelector('button[type="submit"]');
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Booking...';
            
            // Add to Firestore
            await db.collection('demo-requests').add(formData);
            
            // Show success message
            this.showStatus('Demo request submitted successfully! Redirecting to Calendly...', 'success');
            
            // Redirect to Calendly after 2 seconds
            setTimeout(() => {
                window.open('https://calendly.com/itsuzairnaseer/30min', '_blank');
                this.closeModal();
            }, 2000);
            
        } catch (error) {
            console.error('Error submitting demo request:', error);
            this.showStatus('Failed to submit request. Please try again.', 'error');
        }
    },
    
    // Show status message
    showStatus(message, type) {
        const statusDiv = document.getElementById('demo-verification-status');
        statusDiv.innerHTML = `<p class="${type}-message">${message}</p>`;
        statusDiv.style.display = 'block';
    },
    
    // Close modal
    closeModal() {
        const modal = document.getElementById('bookDemoModal');
        if (modal) {
            modal.style.display = 'none';
        }
    }
};

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
    demoFormHandler.init();
});
