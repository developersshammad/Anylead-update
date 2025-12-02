# Firebase Authentication Setup for AnyLead (5 Minutes)

## Step 1: Create Firebase Project (2 minutes)

1. Go to: https://console.firebase.google.com/
2. Click "Add Project"
3. Name: **"AnyLead-Affiliate"**
4. Click Continue (disable Google Analytics if asked)
5. Click "Create Project"

## Step 2: Enable Authentication (1 minute)

1. In Firebase Console, click **"Authentication"** in left sidebar
2. Click **"Get Started"**
3. Go to **"Sign-in method"** tab
4. Enable these two providers:

   **A. Email/Password**
   - Click "Email/Password"
   - Toggle ON "Enable"
   - Click "Save"

   **B. Google**
   - Click "Google"
   - Toggle ON "Enable"
   - Project support email: `iamusmanbro@gmail.com`
   - Click "Save"

## Step 3: Enable Firestore Database (1 minute)

1. Click **"Firestore Database"** in left sidebar
2. Click **"Create database"**
3. Select **"Start in production mode"**
4. Choose location: **"asia-south1"** (Mumbai - closest to Pakistan)
5. Click "Enable"

6. Go to **"Rules"** tab and paste:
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
7. Click "Publish"

## Step 4: Get Firebase Config (1 minute)

1. Click ⚙️ (Settings icon) → **"Project settings"**
2. Scroll down to **"Your apps"**
3. Click **"Web"** icon `</>`
4. App nickname: **"AnyLead Website"**
5. **DO NOT** check "Firebase Hosting"
6. Click "Register app"
7. **COPY** the firebaseConfig object - you'll need this!

It looks like:
```javascript
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "anylead-affiliate.firebaseapp.com",
  projectId: "anylead-affiliate",
  storageBucket: "anylead-affiliate.firebasestorage.app",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
```

## That's It! 

Now I'll update the `signup.html` to use Firebase instead of demo mode.
