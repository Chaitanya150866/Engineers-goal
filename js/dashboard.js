// Dashboard JavaScript
class DashboardManager {
    constructor() {
        this.userData = JSON.parse(localStorage.getItem('engineerUser') || '{}');
        this.init();
    }

    init() {
        this.checkAuthentication();
        this.loadDashboardData();
    }

    checkAuthentication() {
        if (!localStorage.getItem('engineerToken')) {
            window.location.href = 'auth.html?mode=login';
            return;
        }
    }

    loadDashboardData() {
        this.updateWelcomeMessage();
        this.updateProgress();
        this.updateStats();
        this.updateRecentActivity();
        this.updateAchievements();
    }

    updateWelcomeMessage() {
        const userName = document.getElementById('user-name');
        if (userName) {
            userName.textContent = this.userData.name || 'Student';
        }
    }

    updateProgress() {
        const progress = this.userData.progress || 0;
        const progressFill = document.getElementById('progress-fill');
        const progressPercent = document.getElementById('progress-percent');
        
        if (progressFill) {
            setTimeout(() => {
                progressFill.style.width = `${progress}%`;
            }, 300);
        }
        
        if (progressPercent) {
            progressPercent.textContent = `${progress}%`;
        }
    }

    updateStats() {
        const progress = this.userData.progress || 0;
        
        // Total steps completed (assuming 20% per step)
        const totalSteps = document.getElementById('total-steps');
        if (totalSteps) {
            totalSteps.textContent = Math.floor(progress / 20);
        }
        
        // Days streak
        const streakDays = document.getElementById('streak-days');
        if (streakDays) {
            streakDays.textContent = localStorage.getItem('streak') || '1';
        }
        
        // Skills count
        const skillsCount = document.getElementById('skills-count');
        if (skillsCount) {
            skillsCount.textContent = (this.userData.skills || []).length;
        }
    }

    updateRecentActivity() {
        const activityContainer = document.getElementById('recent-activity');
        if (!activityContainer) return;
        
        const activities = [
            { text: 'Created your account', time: 'Just now' },
            { text: 'Started your roadmap', time: 'Today' }
        ];
        
        activityContainer.innerHTML = activities.map(activity => `
            <div style="display: flex; align-items: center; gap: 15px; padding: 15px 0; border-bottom: 1px solid rgba(255,255,255,0.1);">
                <i class="fas fa-circle" style="color: var(--success); font-size: 0.8rem;"></i>
                <div style="flex: 1;">
                    <div style="font-weight: 500;">${activity.text}</div>
                    <div style="color: var(--text-muted); font-size: 0.9rem;">${activity.time}</div>
                </div>
            </div>
        `).join('');
    }

    updateAchievements() {
        const achievementsContainer = document.getElementById('achievements-container');
        if (!achievementsContainer) return;
        
        const achievements = this.userData.achievements || [];
        
        if (achievements.length === 0) {
            achievementsContainer.innerHTML = `
                <p style="color: var(--text-muted); text-align: center; padding: 40px 0;">
                    No achievements yet. Complete your first step to earn badges!
                </p>
            `;
            return;
        }
        
        achievementsContainer.innerHTML = achievements.map(achievement => `
            <div style="display: flex; align-items: center; gap: 15px; padding: 15px; background: rgba(255, 209, 102, 0.1); border-radius: 10px; margin-bottom: 10px; border: 1px solid rgba(255, 209, 102, 0.2);">
                <i class="fas fa-trophy" style="color: var(--dark-yellow);"></i>
                <div style="flex: 1; font-weight: 500;">${achievement}</div>
            </div>
        `).join('');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new DashboardManager();
});