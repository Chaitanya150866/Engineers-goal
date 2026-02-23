// Roadmap JavaScript
class RoadmapManager {
    constructor() {
        this.userData = JSON.parse(localStorage.getItem('engineerUser') || '{}');
        this.init();
    }

    init() {
        this.checkAuthentication();
        this.loadRoadmap();
    }

    checkAuthentication() {
        if (!localStorage.getItem('engineerToken')) {
            window.location.href = 'auth.html?mode=login';
            return;
        }
    }

    loadRoadmap() {
        const goal = this.userData.goal || 'data-scientist';
        const progress = this.userData.progress || 0;
        const currentStep = Math.floor(progress / 20) + 1;
        
        const roadmapData = this.getRoadmapData(goal);
        this.renderRoadmap(roadmapData, currentStep);
    }

    getRoadmapData(goal) {
        const roadmaps = {
            'data-scientist': [
                { title: 'Python Programming', description: 'Learn Python fundamentals and libraries', skills: ['Python', 'NumPy', 'Pandas'] },
                { title: 'Statistics & Mathematics', description: 'Master statistics, probability, and linear algebra', skills: ['Statistics', 'Probability'] },
                { title: 'Data Visualization', description: 'Learn to visualize data effectively', skills: ['Matplotlib', 'Seaborn'] },
                { title: 'Machine Learning', description: 'Implement ML algorithms and models', skills: ['Scikit-learn', 'ML Algorithms'] },
                { title: 'Deep Learning', description: 'Explore neural networks and deep learning', skills: ['TensorFlow', 'Neural Networks'] },
                { title: 'Projects & Portfolio', description: 'Build real-world projects and create portfolio', skills: ['Project Development', 'Git'] }
            ],
            'software-engineer': [
                { title: 'Programming Fundamentals', description: 'Learn programming concepts and logic', skills: ['Programming Logic', 'Algorithms'] },
                { title: 'Data Structures & Algorithms', description: 'Master essential data structures and algorithms', skills: ['DSA', 'Complexity Analysis'] },
                { title: 'Frontend Development', description: 'Build responsive web interfaces', skills: ['HTML', 'CSS', 'JavaScript'] },
                { title: 'Backend Development', description: 'Create server-side applications and APIs', skills: ['Node.js', 'Express', 'Databases'] },
                { title: 'System Design', description: 'Design scalable and maintainable systems', skills: ['System Architecture', 'Design Patterns'] },
                { title: 'Projects & Collaboration', description: 'Build real projects and learn team collaboration', skills: ['Git', 'Agile', 'Teamwork'] }
            ]
        };
        
        return roadmaps[goal] || roadmaps['data-scientist'];
    }

    renderRoadmap(steps, currentStep) {
        const container = document.getElementById('timeline-steps');
        if (!container) return;
        
        container.innerHTML = steps.map((step, index) => {
            const stepNumber = index + 1;
            let status = 'locked';
            
            if (stepNumber < currentStep) {
                status = 'completed';
            } else if (stepNumber === currentStep) {
                status = 'current';
            }
            
            return `
                <div class="step-card ${status}" data-step="${stepNumber}">
                    <div class="step-number">${stepNumber}</div>
                    
                    <div class="step-header">
                        <div class="step-title">
                            <h3>${step.title}</h3>
                            <p>${step.description}</p>
                        </div>
                        <div class="step-status ${status}">
                            ${status === 'completed' ? 'Completed' : 
                              status === 'current' ? 'In Progress' : 'Locked'}
                        </div>
                    </div>
                    
                    <div class="step-details">
                        <div class="detail-item">
                            <i class="fas fa-clock"></i>
                            <span>Duration: 4 weeks</span>
                        </div>
                        <div class="detail-item">
                            <i class="fas fa-book"></i>
                            <span>Resources: 5-8</span>
                        </div>
                        <div class="detail-item">
                            <i class="fas fa-star"></i>
                            <span>Skills: ${step.skills.join(', ')}</span>
                        </div>
                    </div>
                    
                    <div class="step-actions">
                        ${status === 'current' ? `
                            <a href="resources.html?step=${stepNumber}" class="btn-step primary">
                                <i class="fas fa-play"></i> Start Learning
                            </a>
                            <button class="btn-step secondary" onclick="RoadmapManager.markAsCompleted(${stepNumber})">
                                <i class="fas fa-check"></i> Mark as Done
                            </button>
                        ` : status === 'completed' ? `
                            <a href="resources.html?step=${stepNumber}" class="btn-step primary">
                                <i class="fas fa-redo"></i> Review Step
                            </a>
                        ` : `
                            <button class="btn-step primary" disabled>
                                <i class="fas fa-lock"></i> Locked
                            </button>
                        `}
                    </div>
                </div>
            `;
        }).join('');
    }

    static markAsCompleted(stepId) {
        if (confirm('Mark this step as completed? You can always review it later.')) {
            const userData = JSON.parse(localStorage.getItem('engineerUser') || '{}');
            const currentProgress = userData.progress || 0;
            const newProgress = Math.min(currentProgress + 20, 100);
            
            userData.progress = newProgress;
            localStorage.setItem('engineerUser', JSON.stringify(userData));
            
            alert('Step marked as completed! Progress updated.');
            window.location.reload();
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.RoadmapManager = new RoadmapManager();
});