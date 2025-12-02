# ✅ Firebase Setup Complete!

## Project Created Successfully

**Project ID:** `anylead-affiliate-2025`  
**Project Name:** AnyLead Affiliate  
**Console:** https://console.firebase.google.com/project/anylead-affiliate-2025/overview

## ✅ What's Already Done:

1. ✅ Firebase project created
2. ✅ Web app registered
3. ✅ Firebase config added to `js/firebase-config.js`
4. ✅ `signup.html` updated with Firebase Authentication
5. ✅ Firebase SDK scripts added to HTML

---

## 🔥 Final Setup (2 Minutes in Firebase Console)

### Step 1: Enable Authentication (30 seconds)

1. Open: https://console.firebase.google.com/project/anylead-affiliate-2025/authentication
2. Click **"Get Started"**
3. Go to **"Sign-in method"** tab
4. Enable these two:

   **A. Email/Password**
   - Click on it
   - Toggle "Enable" ON
   - Click "Save"

   **B. Google**
   - Click on it  
   - Toggle "Enable" ON
   - Project support email: `iamusmanbro@gmail.com`
   - Click "Save"

### Step 2: Enable Firestore Database (1 minute)

1. Open: https://console.firebase.google.com/project/anylead-affiliate-2025/firestore
2. Click **"Create database"**
3. Select **"Start in production mode"**
4. Choose location: **"asia-south1"** (Mumbai - closest to Pakistan)
5. Click "Enable"

6. Go to **"Rules"** tab and paste this:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```
7. Click **"Publish"**

---

## 🚀 Test Your Signup Page

Open `signup.html` in browser and test:

1. **Email Signup:**
   - Enter email → Click Continue
   - Check email for sign-in link
   - Enter name, phone, password
   - Account created! ✅

2. **Google Signup:**
   - Click "Continue with Google"
   - Select Google account
   - Account created! ✅

---

## 📦 Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy from project directory
cd C:\Users\ghani\Desktop\Projects\AnyLead-Website-main\AnyLead-Website-main
vercel
```

Follow prompts:
- Set up and deploy? **Yes**
- Which scope? **Your account**
- Link to existing project? **No**
- Project name? **anylead-website**
- Directory? **./** (press Enter)
- Override settings? **No**

Done! Your site will be live at: `https://anylead-website.vercel.app`

---

## 🔐 Configure Google OAuth for Production

After deploying to Vercel, add your domain to Firebase:

1. Go to: https://console.firebase.google.com/project/anylead-affiliate-2025/authentication/providers
2. Click "Google" provider
3. Scroll to "Authorized domains"
4. Add your Vercel domain: `anylead-website.vercel.app`
5. Add your custom domain if you have one: `anylead.site`
6. Save

---

## ✅ That's It!

Everything is set up! Just complete the 2-minute Firebase console setup and you're ready to deploy! 🎉
