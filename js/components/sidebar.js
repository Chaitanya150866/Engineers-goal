// Sidebar Component (for mobile)
class SidebarComponent extends HTMLElement {
    constructor() {
        super();
        this.isOpen = false;
    }

    connectedCallback() {
        this.render();
        this.attachEventListeners();
    }

    render() {
        this.innerHTML = `
            <div class="sidebar-overlay ${this.isOpen ? 'active' : ''}"></div>
            <div class="sidebar ${this.isOpen ? 'active' : ''}">
                <div class="sidebar-header">
                    <div class="sidebar-logo">
                        <i class="fas fa-bullseye"></i>
                        <h3>Engineer's Goal</h3>
                    </div>
                    <button class="sidebar-close">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="sidebar-content">
                    ${this.getSidebarLinks()}
                </div>
                <div class="sidebar-footer">
                    <div class="user-info">
                        <div class="user-avatar-small">
                            <i class="fas fa-user"></i>
                        </div>
                        <div class="user-details">
                            <h4>${this.getUserName()}</h4>
                            <p>${this.getUserGoal()}</p>
                        </div>
                    </div>
                    <button class="sidebar-logout">
                        <i class="fas fa-sign-out-alt"></i> Logout
                    </button>
                </div>
            </div>
            <button class="sidebar-toggle">
                <i class="fas fa-bars"></i>
            </button>
        `;
    }

    getSidebarLinks() {
        const isAuthenticated = localStorage.getItem('engineerToken') !== null;
        
        if (!isAuthenticated) {
            return `
                <a href="index.html" class="sidebar-link">
                    <i class="fas fa-home"></i> Home
                </a>
                <a href="auth.html?mode=login" class="sidebar-link">
                    <i class="fas fa-sign-in-alt"></i> Login
                </a>
                <a href="auth.html?mode=signup" class="sidebar-link">
                    <i class="fas fa-user-plus"></i> Sign Up
                </a>
            `;
        }

        return `
            <a href="dashboard.html" class="sidebar-link">
                <i class="fas fa-tachometer-alt"></i> Dashboard
            </a>
            <a href="roadmap.html" class="sidebar-link">
                <i class="fas fa-road"></i> Roadmap
            </a>
            <a href="resources.html" class="sidebar-link">
                <i class="fas fa-book"></i> Resources
            </a>
            <a href="progress.html" class="sidebar-link">
                <i class="fas fa-chart-line"></i> Progress
            </a>
            <a href="community.html" class="sidebar-link">
                <i class="fas fa-users"></i> Community
            </a>
            <a href="profile.html" class="sidebar-link">
                <i class="fas fa-user"></i> Profile
            </a>
        `;
    }

    getUserName() {
        const userData = JSON.parse(localStorage.getItem('engineerUser') || '{}');
        return userData.name || 'Guest';
    }

    getUserGoal() {
        const userData = JSON.parse(localStorage.getItem('engineerUser') || '{}');
        if (!userData.goal) return 'Not set';
        
        const goals = {
            'data-scientist': 'Data Scientist',
            'ethical-hacker': 'Ethical Hacker',
            'software-engineer': 'Software Engineer',
            'ai-engineer': 'AI Engineer',
            'cloud-engineer': 'Cloud Engineer',
            'web-developer': 'Web Developer'
        };
        
        return goals[userData.goal] || 'Career Goal';
    }

    attachEventListeners() {
        // Toggle sidebar
        const toggleBtn = this.querySelector('.sidebar-toggle');
        const closeBtn = this.querySelector('.sidebar-close');
        const overlay = this.querySelector('.sidebar-overlay');
        
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => this.toggleSidebar());
        }
        
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.closeSidebar());
        }
        
        if (overlay) {
            overlay.addEventListener('click', () => this.closeSidebar());
        }

        // Logout button
        const logoutBtn = this.querySelector('.sidebar-logout');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                localStorage.removeItem('engineerToken');
                window.location.href = 'index.html';
            });
        }

        // Close sidebar when clicking links
        const links = this.querySelectorAll('.sidebar-link');
        links.forEach(link => {
            link.addEventListener('click', () => this.closeSidebar());
        });
    }

    toggleSidebar() {
        this.isOpen = !this.isOpen;
        this.render();
    }

    openSidebar() {
        this.isOpen = true;
        this.render();
    }

    closeSidebar() {
        this.isOpen = false;
        this.render();
    }
}

customElements.define('sidebar-component', SidebarComponent);