// Resources JavaScript
class ResourcesManager {
    constructor() {
        this.userData = JSON.parse(localStorage.getItem('engineerUser') || '{}');
        this.init();
    }

    init() {
        this.checkAuthentication();
        this.loadResources();
    }

    checkAuthentication() {
        if (!localStorage.getItem('engineerToken')) {
            window.location.href = 'auth.html?mode=login';
            return;
        }
    }

    loadResources() {
        const goal = this.userData.goal || 'data-scientist';
        const resources = this.getResourcesByGoal(goal);
        this.renderResources(resources);
    }

    getResourcesByGoal(goal) {
        const resources = {
            'data-scientist': [
                {
                    type: 'course',
                    title: 'Python for Everybody',
                    provider: 'Coursera',
                    duration: '30 hours',
                    description: 'Learn Python fundamentals from basics to advanced concepts.',
                    skills: ['Python', 'Programming', 'Data Types'],
                    url: 'https://www.coursera.org/specializations/python'
                },
                {
                    type: 'tutorial',
                    title: 'Python Tutorial',
                    provider: 'W3Schools',
                    duration: '10 hours',
                    description: 'Interactive Python tutorial with examples and exercises.',
                    skills: ['Python', 'Syntax', 'Functions'],
                    url: 'https://www.w3schools.com/python/'
                },
                {
                    type: 'video',
                    title: 'Python Full Course',
                    provider: 'YouTube',
                    duration: '12 hours',
                    description: 'Complete Python tutorial covering all essential concepts.',
                    skills: ['Python', 'OOP', 'File Handling'],
                    url: 'https://youtube.com/playlist?list=PL-osiE80TeTskrapNbzXhwoFUiLCjGgY7'
                }
            ],
            'software-engineer': [
                {
                    type: 'course',
                    title: 'CS50: Introduction to Computer Science',
                    provider: 'Harvard',
                    duration: '60 hours',
                    description: 'Harvard\'s famous CS50 course covering programming fundamentals.',
                    skills: ['Programming', 'Algorithms', 'Computer Science'],
                    url: 'https://cs50.harvard.edu/x/'
                },
                {
                    type: 'tutorial',
                    title: 'Web Development Bootcamp',
                    provider: 'freeCodeCamp',
                    duration: '300 hours',
                    description: 'Complete web development curriculum with projects.',
                    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
                    url: 'https://www.freecodecamp.org/learn'
                }
            ]
        };
        
        return resources[goal] || resources['data-scientist'];
    }

    renderResources(resources) {
        const container = document.getElementById('resources-container');
        if (!container) return;
        
        container.innerHTML = resources.map(resource => `
            <div class="resource-card">
                <div class="resource-header">
                    <span class="resource-type ${resource.type}">
                        <i class="fas fa-${this.getResourceIcon(resource.type)}"></i>
                        ${resource.type.charAt(0).toUpperCase() + resource.type.slice(1)}
                    </span>
                    <h3>${resource.title}</h3>
                    <p>By ${resource.provider}</p>
                </div>
                
                <div class="resource-meta">
                    <div class="meta-item">
                        <i class="fas fa-clock"></i>
                        <span>${resource.duration}</span>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-lock-open"></i>
                        <span>Free</span>
                    </div>
                    <span class="provider-badge">${resource.provider}</span>
                </div>
                
                <p class="resource-description">${resource.description}</p>
                
                <div class="resource-skills">
                    ${resource.skills.map(skill => `
                        <span class="skill-badge">${skill}</span>
                    `).join('')}
                </div>
                
                <div class="resource-footer">
                    <div class="resource-status">
                        <span class="status-indicator not-started"></span>
                        <span class="status-text">Not Started</span>
                    </div>
                    
                    <a href="${resource.url}" target="_blank" class="btn-resource primary">
                        <i class="fas fa-external-link-alt"></i> Open Resource
                    </a>
                </div>
            </div>
        `).join('');
    }

    getResourceIcon(type) {
        const icons = {
            course: 'graduation-cap',
            tutorial: 'book-open',
            video: 'play-circle',
            book: 'book',
            practice: 'code'
        };
        return icons[type] || 'book';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new ResourcesManager();
});