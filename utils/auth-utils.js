// Authentication Utilities
const AuthUtils = {
    // Check if user is authenticated
    isAuthenticated: function() {
        return localStorage.getItem('engineerToken') !== null;
    },

    // Get current user token
    getToken: function() {
        return localStorage.getItem('engineerToken');
    },

    // Login user
    login: function(email, password) {
        // In a real app, this would make an API call
        // For demo purposes, we'll simulate a successful login
        
        const users = JSON.parse(localStorage.getItem('engineerUsers') || '[]');
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user || email === 'demo@engineersgoal.com') {
            const token = 'demo-token-' + Date.now();
            localStorage.setItem('engineerToken', token);
            
            // If user doesn't exist in our demo system, create one
            if (!user) {
                const newUser = {
                    id: Date.now(),
                    name: email.split('@')[0],
                    email: email,
                    college: 'Demo University',
                    year: '3',
                    branch: 'computer',
                    goal: 'data-scientist',
                    progress: 25,
                    skills: ['Python', 'HTML', 'CSS'],
                    achievements: ['Getting Started'],
                    createdAt: new Date().toISOString()
                };
                localStorage.setItem('engineerUser', JSON.stringify(newUser));
                users.push(newUser);
                localStorage.setItem('engineerUsers', JSON.stringify(users));
            }
            
            return {
                success: true,
                token: token,
                user: user || JSON.parse(localStorage.getItem('engineerUser'))
            };
        }
        
        return {
            success: false,
            message: 'Invalid email or password'
        };
    },

    // Register new user
    register: function(userData) {
        // Check if user already exists
        const users = JSON.parse(localStorage.getItem('engineerUsers') || '[]');
        const existingUser = users.find(u => u.email === userData.email);
        
        if (existingUser) {
            return {
                success: false,
                message: 'User already exists with this email'
            };
        }
        
        // Create new user
        const newUser = {
            id: Date.now(),
            ...userData,
            progress: 0,
            skills: [],
            achievements: ['Getting Started'],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        
        // Generate token
        const token = 'demo-token-' + Date.now();
        
        // Save user and token
        users.push(newUser);
        localStorage.setItem('engineerUsers', JSON.stringify(users));
        localStorage.setItem('engineerUser', JSON.stringify(newUser));
        localStorage.setItem('engineerToken', token);
        
        return {
            success: true,
            token: token,
            user: newUser
        };
    },

    // Logout user
    logout: function() {
        localStorage.removeItem('engineerToken');
        // Note: We don't remove engineerUser to maintain data for next login
        return { success: true };
    },

    // Validate email format
    validateEmail: function(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    },

    // Validate password strength
    validatePassword: function(password) {
        // At least 6 characters
        if (password.length < 6) {
            return { valid: false, message: 'Password must be at least 6 characters long' };
        }
        
        // Contains at least one number
        if (!/\d/.test(password)) {
            return { valid: false, message: 'Password must contain at least one number' };
        }
        
        // Contains at least one letter
        if (!/[a-zA-Z]/.test(password)) {
            return { valid: false, message: 'Password must contain at least one letter' };
        }
        
        return { valid: true, message: 'Password is strong' };
    },

    // Check if user has a specific role or permission
    hasPermission: function(permission) {
        const user = JSON.parse(localStorage.getItem('engineerUser') || '{}');
        
        // For demo, all users have all permissions
        // In a real app, this would check user roles/permissions
        return true;
    },

    // Get user initials for avatar
    getUserInitials: function() {
        const user = JSON.parse(localStorage.getItem('engineerUser') || '{}');
        if (!user.name) return 'EG';
        
        return user.name
            .split(' ')
            .map(part => part[0])
            .join('')
            .toUpperCase()
            .substring(0, 2);
    },

    // Get user display name
    getUserDisplayName: function() {
        const user = JSON.parse(localStorage.getItem('engineerUser') || '{}');
        return user.name || 'Engineering Student';
    },

    // Update user profile
    updateProfile: function(updates) {
        const user = JSON.parse(localStorage.getItem('engineerUser') || '{}');
        const updatedUser = {
            ...user,
            ...updates,
            updatedAt: new Date().toISOString()
        };
        
        // Update in localStorage
        localStorage.setItem('engineerUser', JSON.stringify(updatedUser));
        
        // Also update in users array if it exists
        const users = JSON.parse(localStorage.getItem('engineerUsers') || '[]');
        const userIndex = users.findIndex(u => u.id === user.id);
        if (userIndex !== -1) {
            users[userIndex] = updatedUser;
            localStorage.setItem('engineerUsers', JSON.stringify(users));
        }
        
        return { success: true, user: updatedUser };
    },

    // Change password
    changePassword: function(currentPassword, newPassword) {
        const user = JSON.parse(localStorage.getItem('engineerUser') || '{}');
        const users = JSON.parse(localStorage.getItem('engineerUsers') || '[]');
        
        // In a real app, we would verify current password
        // For demo, we'll just update it
        
        const userIndex = users.findIndex(u => u.id === user.id);
        if (userIndex !== -1) {
            users[userIndex].password = newPassword;
            localStorage.setItem('engineerUsers', JSON.stringify(users));
        }
        
        return { success: true, message: 'Password updated successfully' };
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AuthUtils;
}