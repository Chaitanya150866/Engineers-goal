// Progress JavaScript
class ProgressManager {
    constructor() {
        this.userData = JSON.parse(localStorage.getItem('engineerUser') || '{}');
        this.roadmapData = window.RoadmapData || {};
        this.init();
    }

    init() {
        this.checkAuthentication();
        this.loadProgressData();
        this.renderCharts();
        this.setupEventListeners();
    }

    checkAuthentication() {
        if (!localStorage.getItem('engineerToken')) {
            window.location.href = 'auth.html?mode=login';
            return;
        }
    }

    loadProgressData() {
        this.updateOverviewCards();
        this.updateSkills();
        this.updateAchievements();
        this.updateTimeAnalysis();
    }

    updateOverviewCards() {
        const progress = this.userData.progress || 0;
        
        // Overall progress
        const overallProgress = document.getElementById('overall-progress');
        if (overallProgress) {
            overallProgress.textContent = `${progress}%`;
        }

        // Days streak
        const streakDays = document.getElementById('streak-days');
        if (streakDays) {
            streakDays.textContent = localStorage.getItem('streak') || '1';
        }

        // Skills count
        const skillsCount = document.getElementById('skills-count');
        if (skillsCount) {
            const skills = this.userData.skills || [];
            skillsCount.textContent = skills.length;
        }

        // Steps completed
        const stepsCompleted = document.getElementById('steps-completed');
        if (stepsCompleted) {
            const completedSteps = Math.floor(progress / 20);
            stepsCompleted.textContent = `${completedSteps}/6`;
        }

        // Resources completed
        const resourcesCompleted = document.getElementById('resources-completed');
        if (resourcesCompleted) {
            const completedResources = JSON.parse(localStorage.getItem('completedResources') || '{}');
            let totalCompleted = 0;
            Object.values(completedResources).forEach(resources => {
                totalCompleted += resources.length;
            });
            resourcesCompleted.textContent = totalCompleted;
        }
    }

    updateSkills() {
        const skillsContainer = document.getElementById('skills-container');
        if (!skillsContainer) return;

        const skills = this.userData.skills || [];
        const skillLevels = JSON.parse(localStorage.getItem('skillLevels') || '{}');

        if (skills.length === 0) {
            skillsContainer.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 40px;">
                    <i class="fas fa-star" style="font-size: 3rem; color: var(--primary-orange); opacity: 0.5; margin-bottom: 20px;"></i>
                    <h3>No Skills Yet</h3>
                    <p style="color: var(--text-muted);">Start learning to earn skills!</p>
                </div>
            `;
            return;
        }

        skillsContainer.innerHTML = skills.map(skill => {
            const level = skillLevels[skill] || Math.floor(Math.random() * 40) + 40;
            
            return `
                <div class="skill-card">
                    <div class="skill-icon">
                        <i class="fas fa-${this.getSkillIcon(skill)}"></i>
                    </div>
                    <h4>${skill}</h4>
                    <div class="skill-level">
                        <div class="skill-fill" data-level="${level}"></div>
                    </div>
                    <div class="skill-stats">
                        <span>Beginner</span>
                        <span>${level}%</span>
                        <span>Expert</span>
                    </div>
                </div>
            `;
        }).join('');

        // Animate skill levels
        setTimeout(() => {
            document.querySelectorAll('.skill-fill').forEach(fill => {
                const level = parseInt(fill.dataset.level);
                fill.style.width = `${level}%`;
            });
        }, 300);
    }

    getSkillIcon(skill) {
        const skillIcons = {
            'Python': 'python',
            'JavaScript': 'js',
            'HTML': 'html5',
            'CSS': 'css3-alt',
            'React': 'react',
            'Node.js': 'node-js',
            'Git': 'git-alt',
            'SQL': 'database',
            'Machine Learning': 'brain',
            'Data Analysis': 'chart-bar',
            'Statistics': 'chart-line',
            'Linux': 'linux',
            'AWS': 'aws',
            'Docker': 'docker'
        };
        
        return skillIcons[skill] || 'code';
    }

    updateAchievements() {
        const achievementsContainer = document.getElementById('achievements-container');
        if (!achievementsContainer) return;

        const userAchievements = this.userData.achievements || [];
        const earnedDates = JSON.parse(localStorage.getItem('achievementDates') || '{}');

        const allAchievements = [
            { id: 'welcome', title: 'Welcome Aboard', desc: 'Created your account and set your first goal', icon: 'rocket' },
            { id: 'first-step', title: 'First Steps', desc: 'Completed your first learning step', icon: 'footsteps' },
            { id: 'week-1', title: 'Week Warrior', desc: 'Maintained 7-day learning streak', icon: 'calendar-check' },
            { id: 'resources-10', title: 'Resource Master', desc: 'Completed 10 learning resources', icon: 'book' },
            { id: 'halfway', title: 'Halfway There', desc: 'Reached 50% of your roadmap', icon: 'flag' },
            { id: 'skill-5', title: 'Skill Collector', desc: 'Earned 5 different skills', icon: 'star' },
            { id: 'community', title: 'Social Learner', desc: 'Joined a study group', icon: 'users' },
            { id: 'complete', title: 'Roadmap Champion', desc: 'Completed your entire roadmap', icon: 'trophy' }
        ];

        achievementsContainer.innerHTML = allAchievements.map(achievement => {
            const isEarned = userAchievements.some(a => a.includes(achievement.title)) || 
                            achievement.id === 'welcome'; // Welcome is earned by default
            
            const earnedDate = earnedDates[achievement.id];
            
            return `
                <div class="achievement-card ${isEarned ? 'earned' : ''}">
                    <div class="achievement-icon">
                        <i class="fas fa-${achievement.icon}"></i>
                    </div>
                    <h4>${achievement.title}</h4>
                    <p>${achievement.desc}</p>
                    ${isEarned && earnedDate ? 
                        `<div class="achievement-date">Earned on ${new Date(earnedDate).toLocaleDateString()}</div>` : 
                        ''}
                </div>
            `;
        }).join('');
    }

    updateTimeAnalysis() {
        // Update time spent
        const timeSpent = document.getElementById('total-time');
        if (timeSpent) {
            const totalMinutes = parseInt(localStorage.getItem('totalLearningTime') || '0');
            const hours = Math.floor(totalMinutes / 60);
            const minutes = totalMinutes % 60;
            timeSpent.textContent = `${hours}h ${minutes}m`;
        }

        // Update average session
        const avgSession = document.getElementById('avg-session');
        if (avgSession) {
            const sessions = JSON.parse(localStorage.getItem('learningSessions') || '[]');
            const avg = sessions.length > 0 ? 
                sessions.reduce((a, b) => a + b, 0) / sessions.length : 25;
            avgSession.textContent = `${Math.round(avg)}m`;
        }

        // Update best day
        const bestDay = document.getElementById('best-day');
        if (bestDay) {
            const dayStats = JSON.parse(localStorage.getItem('dayStats') || '{}');
            let best = { day: 'Monday', minutes: 60 };
            
            Object.entries(dayStats).forEach(([day, minutes]) => {
                if (minutes > best.minutes) {
                    best = { day, minutes };
                }
            });
            
            bestDay.textContent = `${best.day} (${best.minutes}m)`;
        }

        // Update current streak
        const currentStreak = document.getElementById('current-streak');
        if (currentStreak) {
            currentStreak.textContent = `${localStorage.getItem('streak') || '1'} days`;
        }
    }

    renderCharts() {
        this.renderProgressChart();
        this.renderSkillsChart();
    }

    renderProgressChart() {
        const ctx = document.getElementById('progress-chart');
        if (!ctx) return;

        // Get progress history
        const progressHistory = JSON.parse(localStorage.getItem('progressHistory') || '[]');
        
        // If no history, create sample data
        const labels = ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'];
        const data = progressHistory.length >= 6 ? progressHistory : 
            [10, 25, 35, 50, 65, this.userData.progress || 80];

        new Chart(ctx.getContext('2d'), {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Progress %',
                    data: data,
                    borderColor: 'var(--primary-orange)',
                    backgroundColor: 'rgba(255, 140, 66, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'var(--card-bg)',
                        titleColor: 'var(--text-light)',
                        bodyColor: 'var(--text-light)',
                        borderColor: 'var(--primary-orange)',
                        borderWidth: 1
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        ticks: {
                            color: 'var(--text-muted)'
                        }
                    },
                    x: {
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        ticks: {
                            color: 'var(--text-muted)'
                        }
                    }
                }
            }
        });
    }

    renderSkillsChart() {
        const ctx = document.getElementById('skills-chart');
        if (!ctx) return;

        const skills = this.userData.skills || ['Python', 'HTML', 'CSS', 'JavaScript'];
        const skillLevels = JSON.parse(localStorage.getItem('skillLevels') || '{}');
        
        const data = skills.map(skill => skillLevels[skill] || 50);
        
        new Chart(ctx.getContext('2d'), {
            type: 'radar',
            data: {
                labels: skills,
                datasets: [{
                    label: 'Skill Level',
                    data: data,
                    backgroundColor: 'rgba(255, 140, 66, 0.2)',
                    borderColor: 'var(--primary-orange)',
                    borderWidth: 2,
                    pointBackgroundColor: 'var(--primary-orange)',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100,
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        angleLines: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        pointLabels: {
                            color: 'var(--text-light)',
                            font: {
                                size: 12
                            }
                        },
                        ticks: {
                            display: false
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'var(--card-bg)',
                        titleColor: 'var(--text-light)',
                        bodyColor: 'var(--text-light)',
                        borderColor: 'var(--primary-orange)',
                        borderWidth: 1
                    }
                }
            }
        });
    }

    setupEventListeners() {
        // Share buttons
        document.querySelectorAll('.share-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const platform = e.target.closest('.share-btn').classList[1];
                this.shareProgress(platform);
            });
        });

        // Export progress button
        const exportBtn = document.getElementById('export-progress');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => this.exportProgress());
        }
    }

    shareProgress(platform) {
        const progress = this.userData.progress || 0;
        const goal = this.userData.goal?.replace('-', ' ') || 'Data Scientist';
        const skills = this.userData.skills?.length || 0;
        
        const shareText = `I'm ${progress}% through my journey to become a ${goal} on Engineer's Goal! 🚀\nI've learned ${skills} skills so far. #EngineeringGoals #CareerGrowth`;
        const shareUrl = window.location.href;

        switch(platform) {
            case 'twitter':
                window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`, '_blank');
                break;
            case 'linkedin':
                window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`, '_blank');
                break;
            case 'whatsapp':
                window.open(`https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`, '_blank');
                break;
            case 'copy':
                navigator.clipboard.writeText(shareText + ' ' + shareUrl)
                    .then(() => {
                        if (window.App) {
                            window.App.showNotification('Progress copied to clipboard!', 'success');
                        }
                    });
                break;
        }
    }

    exportProgress() {
        const exportData = {
            user: {
                name: this.userData.name,
                email: this.userData.email,
                college: this.userData.college,
                branch: this.roadmapData.branches[this.userData.branch],
                year: this.userData.year,
                goal: this.roadmapData.goals[this.userData.goal]?.title || 'Data Scientist'
            },
            progress: {
                overall: `${this.userData.progress || 0}%`,
                streak: localStorage.getItem('streak') || '1',
                skills: this.userData.skills || [],
                achievements: this.userData.achievements || []
            },
            analytics: {
                totalTime: localStorage.getItem('totalLearningTime') || '0 minutes',
                averageSession: '25 minutes',
                resourcesCompleted: Object.values(JSON.parse(localStorage.getItem('completedResources') || '{}')).flat().length
            },
            generated: new Date().toISOString()
        };

        const dataStr = JSON.stringify(exportData, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
        
        const exportFileDefaultName = `EngineersGoal-Progress-${this.userData.name}.json`;
        
        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
        
        if (window.App) {
            window.App.showNotification('Progress data exported successfully!', 'success');
        }
    }
}

// Initialize progress when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ProgressManager();
});