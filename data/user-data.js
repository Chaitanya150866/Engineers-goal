// User Data Utilities
const UserData = {
    // Initialize user data with defaults
    initialize: function() {
        if (!localStorage.getItem('engineerUser')) {
            const defaultUser = {
                id: Date.now(),
                name: 'Engineering Student',
                email: 'student@college.edu',
                college: 'Engineering College',
                year: '3',
                branch: 'computer',
                goal: 'data-scientist',
                progress: 25,
                skills: ['Python', 'HTML', 'CSS'],
                achievements: ['Getting Started', 'First Steps'],
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            
            localStorage.setItem('engineerUser', JSON.stringify(defaultUser));
        }
    },

    // Get current user data
    getCurrentUser: function() {
        return JSON.parse(localStorage.getItem('engineerUser') || '{}');
    },

    // Update user data
    updateUser: function(updates) {
        const user = this.getCurrentUser();
        const updatedUser = {
            ...user,
            ...updates,
            updatedAt: new Date().toISOString()
        };
        
        localStorage.setItem('engineerUser', JSON.stringify(updatedUser));
        return updatedUser;
    },

    // Update progress
    updateProgress: function(increment = 5) {
        const user = this.getCurrentUser();
        const newProgress = Math.min(user.progress + increment, 100);
        
        return this.updateUser({ progress: newProgress });
    },

    // Add skill
    addSkill: function(skill) {
        const user = this.getCurrentUser();
        const skills = user.skills || [];
        
        if (!skills.includes(skill)) {
            skills.push(skill);
            return this.updateUser({ skills: skills });
        }
        
        return user;
    },

    // Add achievement
    addAchievement: function(achievement) {
        const user = this.getCurrentUser();
        const achievements = user.achievements || [];
        
        if (!achievements.includes(achievement)) {
            achievements.push(achievement);
            
            // Store achievement date
            const achievementDates = JSON.parse(localStorage.getItem('achievementDates') || '{}');
            achievementDates[achievement.toLowerCase().replace(/\s+/g, '-')] = new Date().toISOString();
            localStorage.setItem('achievementDates', JSON.stringify(achievementDates));
            
            return this.updateUser({ achievements: achievements });
        }
        
        return user;
    },

    // Track learning session
    trackSession: function(minutes) {
        // Update total learning time
        const totalMinutes = parseInt(localStorage.getItem('totalLearningTime') || '0');
        localStorage.setItem('totalLearningTime', (totalMinutes + minutes).toString());
        
        // Store session for average calculation
        const sessions = JSON.parse(localStorage.getItem('learningSessions') || '[]');
        sessions.push(minutes);
        localStorage.setItem('learningSessions', JSON.stringify(sessions.slice(-100))); // Keep last 100 sessions
        
        // Update day stats
        const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
        const dayStats = JSON.parse(localStorage.getItem('dayStats') || '{}');
        dayStats[today] = (dayStats[today] || 0) + minutes;
        localStorage.setItem('dayStats', JSON.stringify(dayStats));
        
        // Update progress history
        const progressHistory = JSON.parse(localStorage.getItem('progressHistory') || '[]');
        const user = this.getCurrentUser();
        progressHistory.push(user.progress);
        localStorage.setItem('progressHistory', JSON.stringify(progressHistory.slice(-20))); // Keep last 20 entries
        
        return { total: totalMinutes + minutes, sessions: sessions.length };
    },

    // Get learning statistics
    getLearningStats: function() {
        const totalMinutes = parseInt(localStorage.getItem('totalLearningTime') || '0');
        const sessions = JSON.parse(localStorage.getItem('learningSessions') || '[]');
        const dayStats = JSON.parse(localStorage.getItem('dayStats') || '{}');
        
        const hours = Math.floor(totalMinutes / 60);
        const minutes = totalMinutes % 60;
        
        const avgSession = sessions.length > 0 ? 
            sessions.reduce((a, b) => a + b, 0) / sessions.length : 0;
        
        // Find best day
        let bestDay = { day: 'None', minutes: 0 };
        Object.entries(dayStats).forEach(([day, mins]) => {
            if (mins > bestDay.minutes) {
                bestDay = { day, minutes: mins };
            }
        });
        
        return {
            totalTime: { hours, minutes },
            totalSessions: sessions.length,
            averageSession: Math.round(avgSession),
            bestDay: bestDay.day,
            bestDayMinutes: bestDay.minutes
        };
    },

    // Get streak information
    getStreak: function() {
        return parseInt(localStorage.getItem('streak') || '1');
    },

    // Reset user data (for testing)
    reset: function() {
        localStorage.removeItem('engineerUser');
        localStorage.removeItem('engineerToken');
        localStorage.removeItem('completedResources');
        localStorage.removeItem('portfolioProjects');
        localStorage.removeItem('communityPosts');
        localStorage.removeItem('studyGroups');
        localStorage.removeItem('totalLearningTime');
        localStorage.removeItem('learningSessions');
        localStorage.removeItem('dayStats');
        localStorage.removeItem('progressHistory');
        localStorage.removeItem('streak');
        localStorage.removeItem('lastVisit');
        localStorage.removeItem('likedPosts');
        localStorage.removeItem('achievementDates');
        localStorage.removeItem('skillLevels');
        
        this.initialize();
        return this.getCurrentUser();
    },

    // Export user data
    exportData: function() {
        const user = this.getCurrentUser();
        const learningStats = this.getLearningStats();
        
        return {
            user: user,
            progress: {
                overall: user.progress,
                streak: this.getStreak(),
                skills: user.skills || [],
                achievements: user.achievements || []
            },
            learning: learningStats,
            portfolio: JSON.parse(localStorage.getItem('portfolioProjects') || '[]'),
            community: {
                posts: JSON.parse(localStorage.getItem('communityPosts') || '[]'),
                groups: JSON.parse(localStorage.getItem('studyGroups') || '[]')
            },
            completedResources: JSON.parse(localStorage.getItem('completedResources') || '{}'),
            exported: new Date().toISOString(),
            version: '1.0'
        };
    },

    // Import user data
    importData: function(data) {
        try {
            if (data.user) {
                localStorage.setItem('engineerUser', JSON.stringify(data.user));
            }
            
            if (data.learning) {
                localStorage.setItem('totalLearningTime', 
                    (data.learning.totalTime.hours * 60 + data.learning.totalTime.minutes).toString());
            }
            
            if (data.portfolio) {
                localStorage.setItem('portfolioProjects', JSON.stringify(data.portfolio));
            }
            
            if (data.community) {
                localStorage.setItem('communityPosts', JSON.stringify(data.community.posts || []));
                localStorage.setItem('studyGroups', JSON.stringify(data.community.groups || []));
            }
            
            if (data.completedResources) {
                localStorage.setItem('completedResources', JSON.stringify(data.completedResources));
            }
            
            return { success: true, message: 'Data imported successfully!' };
        } catch (error) {
            return { success: false, message: 'Error importing data: ' + error.message };
        }
    }
};

// Initialize user data on first load
document.addEventListener('DOMContentLoaded', () => {
    UserData.initialize();
});

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = UserData;
}