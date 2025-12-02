# Enable Phone Authentication in Firebase

## Step 1: Enable Phone Authentication (1 minute)

1. Go to: https://console.firebase.google.com/project/anylead-affiliate-2025/authentication/providers
2. Click **"Phone"** provider
3. Toggle **"Enable"** ON
4. Click **"Save"**

## Step 2: Add reCAPTCHA Verification

Phone authentication requires reCAPTCHA to prevent abuse.

### For Testing (localhost):
Firebase automatically handles reCAPTCHA for localhost - no extra setup needed!

### For Production (anylead.site):
1. Go to: https://console.firebase.google.com/project/anylead-affiliate-2025/authentication/settings
2. Under **"Authorized domains"**, add: `anylead.site`
3. Firebase will automatically use invisible reCAPTCHA

## Step 3: Test Phone Authentication

The signup page now supports:
1. **Email + Password** - Traditional signup
2. **Google OAuth** - One-click signup  
3. **Phone OTP** - SMS verification (6-digit code)

### Test Phone Numbers (for development):
Firebase provides test numbers that work without sending real SMS:

1. Go to: https://console.firebase.google.com/project/anylead-affiliate-2025/authentication/providers
2. Click **"Phone"** provider
3. Scroll to **"Phone numbers for testing"**
4. Add test numbers:
   - Phone: `+923001234567` | Code: `123456`
   - Phone: `+923009876543` | Code: `654321`

These numbers will instantly verify without sending real SMS!

## Usage in Forms

The OTP verification mechanism is now available for:
- ✅ Affiliate signup (email/phone)
- 🔜 Contact forms with verification
- 🔜 Lead capture forms
- 🔜 Any form requiring user verification

## Current Signup Flow

**Option A: Email Signup**
1. User enters email + accepts terms
2. User enters name, phone, password
3. Account created → Firestore

**Option B: Phone Signup (NEW!)**
1. User enters phone number + accepts terms
2. Firebase sends 6-digit SMS code
3. User enters OTP
4. User enters name, email, password
5. Account created → Firestore

**Option C: Google OAuth**
1. User clicks "Continue with Google"
2. Selects Google account
3. Account created → Firestore

---

## Ready for Production! ✅

Once you enable Phone authentication in Firebase Console, the OTP system will work for:
- Real SMS messages to any phone number
- Form verification (reusable OTP component)
- Multi-factor authentication (future)
