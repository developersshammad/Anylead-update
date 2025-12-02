/**
 * Need More Info Form Handler
 * Handles info requests with email verification
 */

const infoFormHandler = {
    isVerified: false,
    userEmail: null,
    
    // Initialize info form
    init() {
        const form = document.getElementById('needMoreInfoForm');
        if (!form) return;
        
        // Send OTP button
        const sendOTPBtn = document.getElementById('info-send-otp-btn');
        if (sendOTPBtn) {
            sendOTPBtn.addEventListener('click', () => this.handleSendOTP());
        }
        
        // Verify OTP button
        const verifyOTPBtn = document.getElementById('info-verify-otp-btn');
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
            
            const emailInput = document.getElementById('info-email');
            const nameInput = document.getElementById('info-name');
            const phoneInput = document.getElementById('info-phone');
            const otpSection = document.getElementById('info-otp-section');
            const verificationStatus = document.getElementById('info-verification-status');
            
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
        const emailInput = document.getElementById('info-email');
        const sendOTPBtn = document.getElementById('info-send-otp-btn');
        const statusDiv = document.getElementById('info-verification-status');
        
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
            document.getElementById('info-otp-input-group').style.display = 'block';
            document.getElementById('info-verify-otp-btn').style.display = 'inline-block';
            
            // Change button text
            sendOTPBtn.innerHTML = '<i class="fas fa-redo"></i> Resend OTP';
        } else {
            this.showStatus(result.message, 'error');
        }
        
        sendOTPBtn.disabled = false;
    },
    
    // Verify OTP
    async handleVerifyOTP() {
        const otpInput = document.getElementById('info-otp-code');
        const verifyBtn = document.getElementById('info-verify-otp-btn');
        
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
            document.getElementById('info-otp-section').style.display = 'none';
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
            name: document.getElementById('info-name').value.trim(),
            email: document.getElementById('info-email').value.trim(),
            phone: document.getElementById('info-phone').value.trim(),
            company: document.getElementById('info-company').value.trim(),
            query: document.getElementById('info-query').value.trim(),
            timestamp: new Date().toISOString(),
            isLoggedIn: authManager.isLoggedIn()
        };
        
        // Validate required fields
        if (!formData.name || !formData.email || !formData.query) {
            this.showStatus('Please fill in all required fields', 'error');
            return;
        }
        
        // Save to Firestore
        try {
            const submitBtn = e.target.querySelector('button[type="submit"]');
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
            
            // Add to Firestore
            await db.collection('info-requests').add(formData);
            
            // Show success message
            this.showStatus('Your query has been submitted successfully! We\'ll get back to you soon.', 'success');
            
            // Reset form after 2 seconds
            setTimeout(() => {
                e.target.reset();
                this.closeModal();
            }, 2000);
            
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Submit Query';
            
        } catch (error) {
            console.error('Error submitting info request:', error);
            this.showStatus('Failed to submit request. Please try again.', 'error');
            
            const submitBtn = e.target.querySelector('button[type="submit"]');
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Submit Query';
        }
    },
    
    // Show status message
    showStatus(message, type) {
        const statusDiv = document.getElementById('info-verification-status');
        statusDiv.innerHTML = `<p class="${type}-message">${message}</p>`;
        statusDiv.style.display = 'block';
    },
    
    // Close modal
    closeModal() {
        const modal = document.getElementById('needMoreInfoModal');
        if (modal) {
            modal.style.display = 'none';
        }
    }
};

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
    infoFormHandler.init();
});
