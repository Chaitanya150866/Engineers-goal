// Storage Utilities
const StorageUtils = {
    // Safe localStorage set with JSON stringification
    set: function(key, value) {
        try {
            const stringValue = JSON.stringify(value);
            localStorage.setItem(key, stringValue);
            return true;
        } catch (error) {
            console.error('Error saving to localStorage:', error);
            return false;
        }
    },

    // Safe localStorage get with JSON parsing
    get: function(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(key);
            if (item === null) return defaultValue;
            return JSON.parse(item);
        } catch (error) {
            console.error('Error reading from localStorage:', error);
            return defaultValue;
        }
    },

    // Remove item from localStorage
    remove: function(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error('Error removing from localStorage:', error);
            return false;
        }
    },

    // Clear all app data from localStorage
    clearAll: function() {
        const keys = [
            'engineerUser',
            'engineerToken',
            'engineerUsers',
            'completedResources',
            'portfolioProjects',
            'communityPosts',
            'studyGroups',
            'totalLearningTime',
            'learningSessions',
            'dayStats',
            'progressHistory',
            'streak',
            'lastVisit',
            'likedPosts',
            'achievementDates',
            'skillLevels'
        ];
        
        keys.forEach(key => {
            this.remove(key);
        });
        
        return true;
    },

    // Clear only session-related data (keep user data)
    clearSession: function() {
        const keys = [
            'engineerToken',
            'lastVisit'
        ];
        
        keys.forEach(key => {
            this.remove(key);
        });
        
        return true;
    },

    // Get storage usage statistics
    getStorageStats: function() {
        let totalBytes = 0;
        
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            const value = localStorage.getItem(key);
            totalBytes += key.length + (value ? value.length : 0);
        }
        
        const totalKB = totalBytes / 1024;
        const totalMB = totalKB / 1024;
        
        return {
            totalItems: localStorage.length,
            totalBytes: totalBytes,
            totalKB: totalKB.toFixed(2),
            totalMB: totalMB.toFixed(2),
            limit: 5 * 1024 * 1024, // 5MB typical limit
            percentUsed: ((totalBytes / (5 * 1024 * 1024)) * 100).toFixed(2)
        };
    },

    // Backup all app data
    backup: function() {
        const backupData = {};
        
        // Backup all our app keys
        const keys = [
            'engineerUser',
            'engineerUsers',
            'completedResources',
            'portfolioProjects',
            'communityPosts',
            'studyGroups',
            'totalLearningTime',
            'learningSessions',
            'dayStats',
            'progressHistory',
            'streak',
            'likedPosts',
            'achievementDates',
            'skillLevels'
        ];
        
        keys.forEach(key => {
            backupData[key] = this.get(key);
        });
        
        backupData.timestamp = new Date().toISOString();
        backupData.version = '1.0';
        backupData.app = 'Engineer\'s Goal';
        
        return backupData;
    },

    // Restore from backup
    restore: function(backupData) {
        try {
            Object.keys(backupData).forEach(key => {
                if (key !== 'timestamp' && key !== 'version' && key !== 'app') {
                    this.set(key, backupData[key]);
                }
            });
            
            return { success: true, message: 'Backup restored successfully' };
        } catch (error) {
            return { success: false, message: 'Error restoring backup: ' + error.message };
        }
    },

    // Export data as downloadable file
    exportData: function(filename = 'engineers-goal-backup.json') {
        const data = this.backup();
        const dataStr = JSON.stringify(data, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
        
        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', filename);
        linkElement.click();
        
        return true;
    },

    // Import data from file
    importData: function(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            
            reader.onload = (event) => {
                try {
                    const data = JSON.parse(event.target.result);
                    const result = this.restore(data);
                    
                    if (result.success) {
                        resolve(result);
                    } else {
                        reject(new Error(result.message));
                    }
                } catch (error) {
                    reject(new Error('Invalid backup file format'));
                }
            };
            
            reader.onerror = () => {
                reject(new Error('Error reading file'));
            };
            
            reader.readAsText(file);
        });
    },

    // Migrate data from old versions
    migrate: function() {
        const currentVersion = '1.0';
        const storedVersion = this.get('appVersion', '0.1');
        
        if (storedVersion === currentVersion) {
            return { migrated: false, message: 'Data is already up to date' };
        }
        
        // Migration logic for different versions
        if (storedVersion === '0.1') {
            // Example migration from v0.1 to v1.0
            const oldUser = this.get('user');
            if (oldUser) {
                this.set('engineerUser', oldUser);
                this.remove('user');
            }
        }
        
        // Update version
        this.set('appVersion', currentVersion);
        
        return { migrated: true, message: `Migrated from ${storedVersion} to ${currentVersion}` };
    }
};

// Auto-migrate on load
document.addEventListener('DOMContentLoaded', () => {
    StorageUtils.migrate();
});

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = StorageUtils;
}