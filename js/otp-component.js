// Reusable OTP Verification Component for Forms
// Usage: Include this file and call otpVerification.init(phoneNumber, onSuccess)

const otpVerification = {
    recaptchaVerifier: null,
    confirmationResult: null,
    
    // Initialize reCAPTCHA and send OTP
    async sendOTP(phoneNumber, buttonId = 'send-otp-btn') {
        try {
            // Initialize reCAPTCHA verifier (invisible)
            if (!this.recaptchaVerifier) {
                this.recaptchaVerifier = new firebase.auth.RecaptchaVerifier(buttonId, {
                    'size': 'invisible',
                    'callback': (response) => {
                        console.log('reCAPTCHA verified');
                    }
                });
            }
            
            // Send SMS with 6-digit code
            this.confirmationResult = await auth.signInWithPhoneNumber(phoneNumber, this.recaptchaVerifier);
            
            return { success: true, message: 'OTP sent successfully' };
        } catch (error) {
            console.error('Error sending OTP:', error);
            
            // Handle specific errors
            if (error.code === 'auth/invalid-phone-number') {
                return { success: false, message: 'Invalid phone number format. Use +92XXXXXXXXXX' };
            } else if (error.code === 'auth/too-many-requests') {
                return { success: false, message: 'Too many requests. Try again later.' };
            }
            
            return { success: false, message: error.message };
        }
    },
    
    // Verify the OTP code
    async verifyOTP(code) {
        try {
            if (!this.confirmationResult) {
                return { success: false, message: 'Please request OTP first' };
            }
            
            // Verify the 6-digit code
            const result = await this.confirmationResult.confirm(code);
            const user = result.user;
            
            return { success: true, user, message: 'Phone verified successfully' };
        } catch (error) {
            console.error('Error verifying OTP:', error);
            
            if (error.code === 'auth/invalid-verification-code') {
                return { success: false, message: 'Invalid OTP code. Please try again.' };
            } else if (error.code === 'auth/code-expired') {
                return { success: false, message: 'OTP expired. Request a new code.' };
            }
            
            return { success: false, message: error.message };
        }
    },
    
    // Reset state (for resending OTP)
    reset() {
        this.confirmationResult = null;
        if (this.recaptchaVerifier) {
            this.recaptchaVerifier.clear();
            this.recaptchaVerifier = null;
        }
    }
};

// Example Usage in Forms:
/*
<!-- HTML Form -->
<form id="contact-form">
    <input type="tel" id="phone" placeholder="+92 300 1234567" required>
    <button type="button" id="send-otp-btn">Send OTP</button>
    
    <input type="text" id="otp" placeholder="Enter 6-digit code" maxlength="6">
    <button type="submit">Submit Form</button>
</form>

<script src="js/firebase-config.js"></script>
<script src="js/otp-component.js"></script>
<script>
// Send OTP when button clicked
document.getElementById('send-otp-btn').addEventListener('click', async function() {
    const phone = document.getElementById('phone').value;
    
    this.disabled = true;
    this.textContent = 'Sending...';
    
    const result = await otpVerification.sendOTP(phone, 'send-otp-btn');
    
    if (result.success) {
        alert('OTP sent to ' + phone);
        // Show OTP input field
        document.getElementById('otp').style.display = 'block';
    } else {
        alert(result.message);
    }
    
    this.disabled = false;
    this.textContent = 'Resend OTP';
});

// Verify OTP on form submit
document.getElementById('contact-form').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const otp = document.getElementById('otp').value;
    const result = await otpVerification.verifyOTP(otp);
    
    if (result.success) {
        // Phone verified! Submit form data
        alert('Phone verified! Form submitted.');
        // Send form data to backend
    } else {
        alert(result.message);
    }
});
</script>
*/
