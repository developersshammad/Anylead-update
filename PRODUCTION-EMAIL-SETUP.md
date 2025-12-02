# Production Email OTP Setup

## Current Issue
The OTP system stores codes in localStorage but **doesn't send actual emails**. Users won't receive OTP codes.

## Quick Production Solution: EmailJS (Free)

### Step 1: Create EmailJS Account
1. Go to https://www.emailjs.com/
2. Sign up (Free: 200 emails/month)
3. Verify your email

### Step 2: Create Email Service
1. Dashboard → Email Services → Add New Service
2. Choose Gmail (or any provider)
3. Connect your Gmail account
4. Copy the **Service ID** (e.g., `service_abc123`)

### Step 3: Create Email Template
1. Dashboard → Email Templates → Create New Template
2. Template Name: `otp_verification`
3. **Template Content:**
```
Subject: Your AnyLead Verification Code

Hi {{to_name}},

Your verification code is: {{otp_code}}

This code will expire in 10 minutes.

If you didn't request this code, please ignore this email.

Best regards,
AnyLead Team
```
4. Copy the **Template ID** (e.g., `template_xyz789`)

### Step 4: Get Public Key
1. Dashboard → Account → General
2. Copy your **Public Key** (e.g., `user_DEF456GHI`)

### Step 5: Update Code

Add this to `index.html` before closing `</head>` tag:
```html
<!-- EmailJS SDK -->
<script type="text/javascript" src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js"></script>
<script type="text/javascript">
  (function(){
    emailjs.init("YOUR_PUBLIC_KEY_HERE"); // Replace with your public key
  })();
</script>
```

Replace in `js/email-otp-verification.js`:
```javascript
// After line: const otpCode = this.generateOTP();
// Add this:

// Send email using EmailJS
try {
    await emailjs.send(
        'YOUR_SERVICE_ID',  // Replace with your service ID
        'YOUR_TEMPLATE_ID', // Replace with your template ID
        {
            to_email: email,
            to_name: email.split('@')[0],
            otp_code: otpCode
        }
    );
} catch (error) {
    console.error('Failed to send email:', error);
    return {
        success: false,
        message: 'Failed to send OTP email. Please try again.'
    };
}
```

---

## Alternative: Firebase Cloud Functions (More Secure)

If you need more than 200 emails/month, use Firebase Cloud Functions with SendGrid:

1. Install Firebase CLI: `npm install -g firebase-tools`
2. Initialize Functions: `firebase init functions`
3. Install SendGrid: `npm install @sendgrid/mail`
4. Create function to send emails
5. Deploy: `firebase deploy --only functions`

**Cost:** Free for 125K invocations/month

---

## Current Workaround (Testing Only)

For local testing, OTP codes show in browser console. This works on localhost but **NOT in production**.

**Recommendation:** Implement EmailJS today (15 minutes setup) for production emails.
