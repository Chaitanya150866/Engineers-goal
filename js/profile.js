// Profile JavaScript
class ProfileManager {
    constructor() {
        this.userData = JSON.parse(localStorage.getItem('engineerUser') || '{}');
        this.roadmapData = window.RoadmapData || {};
        this.init();
    }

    init() {
        this.checkAuthentication();
        this.loadProfileData();
        this.setupEventListeners();
        this.animateProgress();
    }

    checkAuthentication() {
        if (!localStorage.getItem('engineerToken')) {
            window.location.href = 'auth.html?mode=login';
            return;
        }
    }

    loadProfileData() {
        this.updateProfileHeader();
        this.updatePersonalInfo();
        this.updateCurrentGoal();
        this.updatePortfolioProjects();
        this.updateStats();
    }

    updateProfileHeader() {
        // Update welcome message
        const welcomeElement = document.querySelector('.profile-name h2');
        if (welcomeElement) {
            welcomeElement.textContent = this.userData.name || 'Engineer Student';
        }

        // Update email
        const emailElement = document.querySelector('.profile-name p');
        if (emailElement) {
            emailElement.textContent = this.userData.email || 'student@college.edu';
        }

        // Update avatar initials
        const avatarInitials = document.getElementById('avatar-initials');
        if (avatarInitials) {
            const initials = this.userData.name ? 
                this.userData.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'EG';
            avatarInitials.textContent = initials;
        }
    }

    updatePersonalInfo() {
        const infoData = {
            'full-name': this.userData.name || 'Not set',
            'email': this.userData.email || 'Not set',
            'college': this.userData.college || 'Not set',
            'year': this.userData.year ? 
                `${this.userData.year === '1' ? 'First' : 
                  this.userData.year === '2' ? 'Second' : 
                  this.userData.year === '3' ? 'Third' : 'Fourth'} Year` : 'Not set',
            'branch': this.roadmapData.branches[this.userData.branch] || 'Not set',
            'joined-date': this.userData.createdAt ? 
                new Date(this.userData.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                }) : new Date().toLocaleDateString()
        };

        Object.entries(infoData).forEach(([key, value]) => {
            const element = document.getElementById(key);
            if (element) {
                element.textContent = value;
            }
        });
    }

    updateCurrentGoal() {
        const goal = this.userData.goal || 'data-scientist';
        const roadmap = this.roadmapData.getRoadmap(goal);
        
        if (!roadmap) return;

        // Update goal display
        const goalIcon = document.getElementById('goal-icon');
        const goalTitle = document.getElementById('goal-title');
        const goalDescription = document.getElementById('goal-description');
        
        if (goalIcon) {
            goalIcon.className = `fas fa-${roadmap.icon}`;
        }
        
        if (goalTitle) {
            goalTitle.textContent = roadmap.title;
        }
        
        if (goalDescription) {
            goalDescription.textContent = roadmap.description;
        }

        // Update progress
        const progress = this.userData.progress || 0;
        const progressText = document.getElementById('goal-progress-text');
        const progressFill = document.querySelector('.progress-fill-small');
        
        if (progressText) {
            progressText.textContent = `${progress}%`;
        }
        
        if (progressFill) {
            setTimeout(() => {
                progressFill.style.width = `${progress}%`;
            }, 300);
        }
    }

    updatePortfolioProjects() {
        const projectsContainer = document.getElementById('projects-container');
        if (!projectsContainer) return;

        const projects = JSON.parse(localStorage.getItem('portfolioProjects') || '[]');
        
        if (projects.length === 0) {
            // Add sample projects if none exist
            const sampleProjects = [
                {
                    id: 1,
                    title: 'Data Analysis Dashboard',
                    description: 'Interactive dashboard for visualizing sales data with Python and Plotly',
                    skills: ['Python', 'Pandas', 'Plotly', 'Data Visualization'],
                    status: 'completed',
                    github: 'https://github.com',
                    live: 'https://example.com'
                },
                {
                    id: 2,
                    title: 'E-commerce Website',
                    description: 'Full-stack e-commerce platform with React and Node.js',
                    skills: ['React', 'Node.js', 'MongoDB', 'Express'],
                    status: 'in-progress',
                    github: 'https://github.com',
                    live: null
                },
                {
                    id: 3,
                    title: 'ML Price Predictor',
                    description: 'Machine learning model to predict house prices',
                    skills: ['Python', 'Scikit-learn', 'Pandas', 'ML'],
                    status: 'completed',
                    github: 'https://github.com',
                    live: null
                }
            ];
            
            localStorage.setItem('portfolioProjects', JSON.stringify(sampleProjects));
            this.updatePortfolioProjects();
            return;
        }

        projectsContainer.innerHTML = projects.map(project => `
            <div class="project-card">
                <div class="project-header">
                    <div>
                        <h4>${project.title}</h4>
                    </div>
                    <span class="project-status ${project.status}">
                        ${project.status === 'completed' ? 'Completed' : 'In Progress'}
                    </span>
                </div>
                <p class="project-description">${project.description}</p>
                <div class="project-skills">
                    ${project.skills.map(skill => `
                        <span class="project-skill">${skill}</span>
                    `).join('')}
                </div>
                <div class="project-links">
                    ${project.github ? `
                        <a href="${project.github}" target="_blank" class="project-link">
                            <i class="fab fa-github"></i> Code
                        </a>
                    ` : ''}
                    ${project.live ? `
                        <a href="${project.live}" target="_blank" class="project-link">
                            <i class="fas fa-external-link-alt"></i> Live Demo
                        </a>
                    ` : ''}
                    <button class="project-link" onclick="ProfileManager.editProject(${project.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                </div>
            </div>
        `).join('') + `
            <div class="add-project" onclick="ProfileManager.showAddProjectModal()">
                <i class="fas fa-plus"></i>
                <span>Add New Project</span>
            </div>
        `;
    }

    updateStats() {
        const stats = {
            'profile-progress': `${this.userData.progress || 0}%`,
            'profile-streak': localStorage.getItem('streak') || '1',
            'profile-achievements': (this.userData.achievements || []).length
        };

        Object.entries(stats).forEach(([key, value]) => {
            const element = document.getElementById(key);
            if (element) {
                element.textContent = value;
            }
        });
    }

    animateProgress() {
        // Animate progress bars with delay
        setTimeout(() => {
            const progressFill = document.querySelector('.progress-fill-small');
            if (progressFill) {
                const progress = this.userData.progress || 0;
                progressFill.style.width = `${progress}%`;
            }
        }, 500);
    }

    setupEventListeners() {
        // Edit buttons
        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const section = e.target.closest('.profile-section').id;
                this.showEditModal(section);
            });
        });

        // Logout button
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                if (confirm('Are you sure you want to logout?')) {
                    localStorage.removeItem('engineerToken');
                    window.location.href = 'index.html';
                }
            });
        }

        // Avatar upload
        const uploadBtn = document.querySelector('.upload-btn');
        if (uploadBtn) {
            uploadBtn.addEventListener('click', () => {
                this.showAvatarUpload();
            });
        }

        // Modal close buttons
        document.querySelectorAll('.modal-close').forEach(btn => {
            btn.addEventListener('click', () => {
                this.closeAllModals();
            });
        });

        // Close modal when clicking outside
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeAllModals();
                }
            });
        });

        // Profile action buttons
        document.querySelectorAll('.profile-action-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                if (e.target.href && e.target.href.includes('#')) {
                    e.preventDefault();
                    const action = e.target.dataset.action;
                    this.handleProfileAction(action);
                }
            });
        });
    }

    showEditModal(section) {
        let modalContent = '';
        let modalTitle = '';

        switch(section) {
            case 'personal-info':
                modalTitle = 'Edit Personal Information';
                modalContent = this.getPersonalInfoForm();
                break;
            case 'current-goal':
                modalTitle = 'Update Career Goal';
                modalContent = this.getGoalUpdateForm();
                break;
            default:
                return;
        }

        const modal = document.getElementById('edit-modal');
        const modalHeader = modal.querySelector('.modal-header h3');
        const modalForm = modal.querySelector('.modal-form');

        modalHeader.innerHTML = `<i class="fas fa-edit"></i> ${modalTitle}`;
        modalForm.innerHTML = modalContent;

        modal.classList.add('active');
    }

    getPersonalInfoForm() {
        return `
            <div class="form-group">
                <label for="edit-name">Full Name</label>
                <input type="text" id="edit-name" value="${this.userData.name || ''}">
            </div>
            <div class="form-group">
                <label for="edit-college">College Name</label>
                <input type="text" id="edit-college" value="${this.userData.college || ''}">
            </div>
            <div class="form-group">
                <label for="edit-year">Year of Study</label>
                <select id="edit-year">
                    <option value="1" ${this.userData.year === '1' ? 'selected' : ''}>First Year</option>
                    <option value="2" ${this.userData.year === '2' ? 'selected' : ''}>Second Year</option>
                    <option value="3" ${this.userData.year === '3' ? 'selected' : ''}>Third Year</option>
                    <option value="4" ${this.userData.year === '4' ? 'selected' : ''}>Fourth Year</option>
                </select>
            </div>
            <div class="form-group">
                <label for="edit-branch">Engineering Branch</label>
                <select id="edit-branch">
                    <option value="computer" ${this.userData.branch === 'computer' ? 'selected' : ''}>Computer Engineering</option>
                    <option value="it" ${this.userData.branch === 'it' ? 'selected' : ''}>Information Technology</option>
                    <option value="mechanical" ${this.userData.branch === 'mechanical' ? 'selected' : ''}>Mechanical Engineering</option>
                    <option value="civil" ${this.userData.branch === 'civil' ? 'selected' : ''}>Civil Engineering</option>
                </select>
            </div>
            <div class="modal-actions">
                <button type="button" class="btn-modal-secondary" onclick="ProfileManager.closeAllModals()">Cancel</button>
                <button type="button" class="btn-modal-primary" onclick="ProfileManager.savePersonalInfo()">Save Changes</button>
            </div>
        `;
    }

    getGoalUpdateForm() {
        const goals = [
            { value: 'data-scientist', label: 'Data Scientist', icon: 'chart-line' },
            { value: 'ethical-hacker', label: 'Ethical Hacker', icon: 'shield-alt' },
            { value: 'software-engineer', label: 'Software Engineer', icon: 'code' },
            { value: 'ai-engineer', label: 'AI Engineer', icon: 'robot' },
            { value: 'cloud-engineer', label: 'Cloud Engineer', icon: 'cloud' },
            { value: 'web-developer', label: 'Web Developer', icon: 'globe' }
        ];

        return `
            <div class="form-group">
                <label>Select New Career Goal</label>
                <div class="goal-grid" style="margin-top: 10px;">
                    ${goals.map(goal => `
                        <div class="goal-option ${this.userData.goal === goal.value ? 'selected' : ''}" 
                             data-goal="${goal.value}"
                             onclick="ProfileManager.selectGoal(this)">
                            <i class="fas fa-${goal.icon}"></i>
                            <div>${goal.label}</div>
                        </div>
                    `).join('')}
                </div>
                <input type="hidden" id="edit-goal" value="${this.userData.goal || 'data-scientist'}">
            </div>
            <div class="modal-actions">
                <button type="button" class="btn-modal-secondary" onclick="ProfileManager.closeAllModals()">Cancel</button>
                <button type="button" class="btn-modal-primary" onclick="ProfileManager.updateGoal()">Update Goal</button>
            </div>
        `;
    }

    static selectGoal(element) {
        document.querySelectorAll('.goal-option').forEach(opt => {
            opt.classList.remove('selected');
        });
        element.classList.add('selected');
        document.getElementById('edit-goal').value = element.dataset.goal;
    }

    static savePersonalInfo() {
        const name = document.getElementById('edit-name').value;
        const college = document.getElementById('edit-college').value;
        const year = document.getElementById('edit-year').value;
        const branch = document.getElementById('edit-branch').value;

        if (!name || !college) {
            alert('Please fill in all required fields');
            return;
        }

        const userData = JSON.parse(localStorage.getItem('engineerUser') || '{}');
        userData.name = name;
        userData.college = college;
        userData.year = year;
        userData.branch = branch;

        localStorage.setItem('engineerUser', JSON.stringify(userData));

        ProfileManager.closeAllModals();
        window.location.reload();
    }

    static updateGoal() {
        const newGoal = document.getElementById('edit-goal').value;
        const userData = JSON.parse(localStorage.getItem('engineerUser') || '{}');
        
        if (userData.goal === newGoal) {
            ProfileManager.closeAllModals();
            return;
        }

        if (confirm('Changing your goal will reset your progress. Are you sure?')) {
            userData.goal = newGoal;
            userData.progress = 0;
            userData.skills = [];
            userData.achievements = ['Goal Updated: Started new career path'];
            
            localStorage.setItem('engineerUser', JSON.stringify(userData));
            
            // Reset completed resources for old goal
            localStorage.removeItem('completedResources');
            
            ProfileManager.closeAllModals();
            window.location.reload();
        }
    }

    static showAddProjectModal() {
        const modal = document.getElementById('edit-modal');
        const modalHeader = modal.querySelector('.modal-header h3');
        const modalForm = modal.querySelector('.modal-form');

        modalHeader.innerHTML = `<i class="fas fa-plus"></i> Add New Project`;
        modalForm.innerHTML = `
            <div class="form-group">
                <label for="project-title">Project Title</label>
                <input type="text" id="project-title" placeholder="e.g., E-commerce Website">
            </div>
            <div class="form-group">
                <label for="project-description">Description</label>
                <textarea id="project-description" placeholder="Describe your project..."></textarea>
            </div>
            <div class="form-group">
                <label for="project-skills">Skills Used (comma separated)</label>
                <input type="text" id="project-skills" placeholder="e.g., React, Node.js, MongoDB">
            </div>
            <div class="form-group">
                <label for="project-status">Status</label>
                <select id="project-status">
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                </select>
            </div>
            <div class="form-group">
                <label for="project-github">GitHub URL (optional)</label>
                <input type="url" id="project-github" placeholder="https://github.com/username/project">
            </div>
            <div class="form-group">
                <label for="project-live">Live Demo URL (optional)</label>
                <input type="url" id="project-live" placeholder="https://example.com">
            </div>
            <div class="modal-actions">
                <button type="button" class="btn-modal-secondary" onclick="ProfileManager.closeAllModals()">Cancel</button>
                <button type="button" class="btn-modal-primary" onclick="ProfileManager.saveProject()">Add Project</button>
            </div>
        `;

        modal.classList.add('active');
    }

    static saveProject() {
        const title = document.getElementById('project-title').value;
        const description = document.getElementById('project-description').value;
        const skills = document.getElementById('project-skills').value.split(',').map(s => s.trim());
        const status = document.getElementById('project-status').value;
        const github = document.getElementById('project-github').value;
        const live = document.getElementById('project-live').value;

        if (!title || !description) {
            alert('Please fill in title and description');
            return;
        }

        const projects = JSON.parse(localStorage.getItem('portfolioProjects') || '[]');
        const newProject = {
            id: Date.now(),
            title,
            description,
            skills: skills.filter(s => s.length > 0),
            status,
            github: github || null,
            live: live || null,
            createdAt: new Date().toISOString()
        };

        projects.push(newProject);
        localStorage.setItem('portfolioProjects', JSON.stringify(projects));

        ProfileManager.closeAllModals();
        window.location.reload();
    }

    static editProject(projectId) {
        const projects = JSON.parse(localStorage.getItem('portfolioProjects') || '[]');
        const project = projects.find(p => p.id === projectId);
        
        if (!project) return;

        const modal = document.getElementById('edit-modal');
        const modalHeader = modal.querySelector('.modal-header h3');
        const modalForm = modal.querySelector('.modal-form');

        modalHeader.innerHTML = `<i class="fas fa-edit"></i> Edit Project`;
        modalForm.innerHTML = `
            <input type="hidden" id="edit-project-id" value="${project.id}">
            <div class="form-group">
                <label for="edit-project-title">Project Title</label>
                <input type="text" id="edit-project-title" value="${project.title}">
            </div>
            <div class="form-group">
                <label for="edit-project-description">Description</label>
                <textarea id="edit-project-description">${project.description}</textarea>
            </div>
            <div class="form-group">
                <label for="edit-project-skills">Skills Used (comma separated)</label>
                <input type="text" id="edit-project-skills" value="${project.skills.join(', ')}">
            </div>
            <div class="form-group">
                <label for="edit-project-status">Status</label>
                <select id="edit-project-status">
                    <option value="in-progress" ${project.status === 'in-progress' ? 'selected' : ''}>In Progress</option>
                    <option value="completed" ${project.status === 'completed' ? 'selected' : ''}>Completed</option>
                </select>
            </div>
            <div class="form-group">
                <label for="edit-project-github">GitHub URL (optional)</label>
                <input type="url" id="edit-project-github" value="${project.github || ''}">
            </div>
            <div class="form-group">
                <label for="edit-project-live">Live Demo URL (optional)</label>
                <input type="url" id="edit-project-live" value="${project.live || ''}">
            </div>
            <div class="modal-actions">
                <button type="button" class="btn-modal-secondary" onclick="ProfileManager.closeAllModals()">Cancel</button>
                <button type="button" class="btn-modal-primary" onclick="ProfileManager.updateProject()">Update Project</button>
                <button type="button" class="btn-modal-secondary" style="background: rgba(239, 71, 111, 0.1); color: var(--warning);" 
                        onclick="ProfileManager.deleteProject(${project.id})">
                    Delete
                </button>
            </div>
        `;

        modal.classList.add('active');
    }

    static updateProject() {
        const projectId = parseInt(document.getElementById('edit-project-id').value);
        const title = document.getElementById('edit-project-title').value;
        const description = document.getElementById('edit-project-description').value;
        const skills = document.getElementById('edit-project-skills').value.split(',').map(s => s.trim());
        const status = document.getElementById('edit-project-status').value;
        const github = document.getElementById('edit-project-github').value;
        const live = document.getElementById('edit-project-live').value;

        if (!title || !description) {
            alert('Please fill in title and description');
            return;
        }

        const projects = JSON.parse(localStorage.getItem('portfolioProjects') || '[]');
        const projectIndex = projects.findIndex(p => p.id === projectId);
        
        if (projectIndex === -1) return;

        projects[projectIndex] = {
            ...projects[projectIndex],
            title,
            description,
            skills: skills.filter(s => s.length > 0),
            status,
            github: github || null,
            live: live || null,
            updatedAt: new Date().toISOString()
        };

        localStorage.setItem('portfolioProjects', JSON.stringify(projects));

        ProfileManager.closeAllModals();
        window.location.reload();
    }

    static deleteProject(projectId) {
        if (!confirm('Are you sure you want to delete this project?')) {
            return;
        }

        const projects = JSON.parse(localStorage.getItem('portfolioProjects') || '[]');
        const filteredProjects = projects.filter(p => p.id !== projectId);
        
        localStorage.setItem('portfolioProjects', JSON.stringify(filteredProjects));

        ProfileManager.closeAllModals();
        window.location.reload();
    }

    showAvatarUpload() {
        // In a real app, this would upload to a server
        // For demo, we'll just change the color
        const avatar = document.querySelector('.avatar-image');
        const colors = [
            'linear-gradient(135deg, #FF8C42, #FFB347)',
            'linear-gradient(135deg, #06D6A0, #118AB2)',
            'linear-gradient(135deg, #EF476F, #FFD166)',
            'linear-gradient(135deg, #5773FF, #8B5CF6)'
        ];
        
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        avatar.style.background = randomColor;
        
        if (window.App) {
            window.App.showNotification('Avatar updated! (Demo)', 'success');
        }
    }

    handleProfileAction(action) {
        switch(action) {
            case 'download-certificate':
                this.downloadCertificate();
                break;
            case 'export-data':
                this.exportProfileData();
                break;
            case 'settings':
                alert('Settings page coming soon!');
                break;
        }
    }

    downloadCertificate() {
        // In a real app, this would generate a PDF certificate
        alert('Certificate generation feature coming soon! For now, you can take a screenshot of your progress page.');
    }

    exportProfileData() {
        const exportData = {
            profile: this.userData,
            progress: {
                overall: this.userData.progress || 0,
                streak: localStorage.getItem('streak') || '1',
                achievements: this.userData.achievements || []
            },
            portfolio: JSON.parse(localStorage.getItem('portfolioProjects') || '[]'),
            completedResources: JSON.parse(localStorage.getItem('completedResources') || '{}'),
            exported: new Date().toISOString()
        };

        const dataStr = JSON.stringify(exportData, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
        
        const exportFileDefaultName = `EngineersGoal-Profile-${this.userData.name}.json`;
        
        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
        
        if (window.App) {
            window.App.showNotification('Profile data exported successfully!', 'success');
        }
    }

    static closeAllModals() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.remove('active');
        });
    }
}

// Initialize profile when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.ProfileManager = new ProfileManager();
});