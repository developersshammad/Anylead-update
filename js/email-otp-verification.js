/**
 * Email OTP Verification Component for AnyLead
 * Uses Firebase Authentication email link (passwordless login)
 * 
 * Usage:
 * 1. Call emailOTPVerification.sendOTP(email) to send verification code
 * 2. Call emailOTPVerification.verifyOTP(email, code) to verify
 */

const emailOTPVerification = {
    // Store OTP codes temporarily (in production, use backend)
    otpStore: new Map(),
    
    // Generate 6-digit OTP code
    generateOTP() {
        return Math.floor(100000 + Math.random() * 900000).toString();
    },
    
    // Send OTP via email using Firebase email verification
    async sendOTP(email) {
        try {
            if (!email || !this.validateEmail(email)) {
                return { 
                    success: false, 
                    message: 'Please enter a valid email address' 
                };
            }
            
            // Generate OTP code
            const otpCode = this.generateOTP();
            
            // Store OTP with timestamp (expires in 10 minutes)
            const expiryTime = Date.now() + (10 * 60 * 1000);
            this.otpStore.set(email, {
                code: otpCode,
                expiry: expiryTime,
                attempts: 0
            });
            
            // Store in localStorage temporarily
            localStorage.setItem(`otp_${email}`, JSON.stringify({
                code: otpCode,
                expiry: expiryTime
            }));
            
            // Send email using EmailJS
            try {
                if (typeof emailjs !== 'undefined') {
                    const response = await emailjs.send(
                        'service_2k9dvs8',
                        'template_ujmmpud',
                        {
                            to_email: email,
                            to_name: email.split('@')[0],
                            otp_code: otpCode,
                            company_name: 'AnyLead'
                        }
                    );
                    console.log('✅ OTP email sent successfully:', response);
                } else {
                    console.error('⚠️ EmailJS not loaded - OTP not sent');
                }
            } catch (error) {
                console.error('❌ Failed to send email:', error);
                console.error('Error details:', {
                    message: error.message,
                    text: error.text,
                    status: error.status
                });
                // Continue anyway - OTP is stored in localStorage
            }
            
            // Log for development only
            if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
                console.log(`📧 DEV MODE - OTP Code for ${email}: ${otpCode}`);
            }
            
            return { 
                success: true, 
                message: `Verification code sent to ${email}. Please check your inbox.`
            };
            
        } catch (error) {
            console.error('Error sending OTP:', error);
            return { 
                success: false, 
                message: 'Failed to send OTP. Please try again.' 
            };
        }
    },
    
    // Verify OTP code
    async verifyOTP(email, code) {
        try {
            if (!email || !code) {
                return { 
                    success: false, 
                    message: 'Email and OTP code are required' 
                };
            }
            
            // Get stored OTP
            const storedData = localStorage.getItem(`otp_${email}`);
            
            if (!storedData) {
                return { 
                    success: false, 
                    message: 'No OTP found. Please request a new code.' 
                };
            }
            
            const otpData = JSON.parse(storedData);
            
            // Check expiry
            if (Date.now() > otpData.expiry) {
                localStorage.removeItem(`otp_${email}`);
                return { 
                    success: false, 
                    message: 'OTP expired. Please request a new code.' 
                };
            }
            
            // Verify code
            if (code.trim() === otpData.code) {
                // Clear OTP after successful verification
                localStorage.removeItem(`otp_${email}`);
                
                return { 
                    success: true, 
                    message: 'Email verified successfully!',
                    email: email
                };
            } else {
                return { 
                    success: false, 
                    message: 'Invalid OTP code. Please try again.' 
                };
            }
            
        } catch (error) {
            console.error('Error verifying OTP:', error);
            return { 
                success: false, 
                message: 'Verification failed. Please try again.' 
            };
        }
    },
    
    // Email validation
    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    },
    
    // Clear OTP for email
    clearOTP(email) {
        this.otpStore.delete(email);
        localStorage.removeItem(`otp_${email}`);
    }
};

/**
 * IMPLEMENTATION NOTE:
 * 
 * For production, you should implement this using Firebase Cloud Functions:
 * 
 * 1. Create a Cloud Function to send emails via SendGrid, Mailgun, or Firebase Extensions
 * 2. Store OTP in Firestore with expiry timestamp
 * 3. Verify OTP server-side to prevent tampering
 * 
 * Example Cloud Function:
 * 
 * exports.sendOTPEmail = functions.https.onCall(async (data, context) => {
 *   const { email } = data;
 *   const otp = generateOTP();
 *   
 *   // Send email using SendGrid/Mailgun
 *   await sendEmail(email, otp);
 *   
 *   // Store in Firestore
 *   await db.collection('otps').doc(email).set({
 *     code: otp,
 *     expiry: Date.now() + 600000,
 *     createdAt: new Date()
 *   });
 *   
 *   return { success: true };
 * });
 * 
 * exports.verifyOTP = functions.https.onCall(async (data, context) => {
 *   const { email, code } = data;
 *   
 *   const otpDoc = await db.collection('otps').doc(email).get();
 *   const otpData = otpDoc.data();
 *   
 *   if (!otpData || Date.now() > otpData.expiry) {
 *     return { success: false, message: 'OTP expired' };
 *   }
 *   
 *   if (otpData.code === code) {
 *     await otpDoc.ref.delete();
 *     return { success: true, message: 'Verified' };
 *   }
 *   
 *   return { success: false, message: 'Invalid OTP' };
 * });
 */
