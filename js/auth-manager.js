/**
 * Authentication State Manager for AnyLead
 * Manages user authentication state and session
 */

const authManager = {
    currentUser: null,
    
    // Initialize auth state listener
    init() {
        // Listen for auth state changes
        auth.onAuthStateChanged((user) => {
            this.currentUser = user;
            this.updateUIForAuthState(user);
        });
    },
    
    // Check if user is logged in
    isLoggedIn() {
        return this.currentUser !== null;
    },
    
    // Get current user data
    getCurrentUser() {
        return this.currentUser;
    },
    
    // Get user email
    getUserEmail() {
        return this.currentUser ? this.currentUser.email : null;
    },
    
    // Get user display name
    getUserName() {
        return this.currentUser ? this.currentUser.displayName : null;
    },
    
    // Get user phone
    getUserPhone() {
        return this.currentUser ? this.currentUser.phoneNumber : null;
    },
    
    // Update UI based on auth state
    updateUIForAuthState(user) {
        // You can add UI updates here if needed
        if (user) {
            console.log('User is logged in:', user.email);
        } else {
            console.log('User is not logged in');
        }
    },
    
    // Sign out user
    async signOut() {
        try {
            await auth.signOut();
            this.currentUser = null;
            return { success: true };
        } catch (error) {
            console.error('Error signing out:', error);
            return { success: false, message: error.message };
        }
    }
};

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
    authManager.init();
});
