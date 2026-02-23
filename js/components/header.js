// Header Component
class HeaderComponent extends HTMLElement {
    constructor() {
        super();
        this.isAuthenticated = localStorage.getItem('engineerToken') !== null;
        this.currentPage = window.location.pathname.split('/').pop() || 'index.html';
    }

    connectedCallback() {
        this.render();
        this.attachEventListeners();
    }

    render() {
        this.innerHTML = `
            <header class="header">
                <div class="logo">
                    <i class="fas fa-bullseye logo-icon"></i>
                    <h1>Engineer's Goal</h1>
                </div>
                
                <button class="menu-toggle">
                    <i class="fas fa-bars"></i>
                </button>
                
                <nav class="nav">
                    <ul class="nav-links">
                        ${this.isAuthenticated ? this.getAuthenticatedLinks() : this.getPublicLinks()}
                    </ul>
                    
                    ${this.isAuthenticated ? this.getUserMenu() : this.getAuthButtons()}
                </nav>
            </header>
        `;
    }

    getPublicLinks() {
        return `
            <li><a href="index.html" class="${this.currentPage === 'index.html' ? 'active' : ''}">Home</a></li>
            <li><a href="#how-it-works">Features</a></li>
            <li><a href="mailto:support@engineersgoal.com">Contact</a></li>
        `;
    }

    getAuthenticatedLinks() {
        const pages = {
            'dashboard.html': 'Dashboard',
            'roadmap.html': 'Roadmap',
            'resources.html': 'Resources',
            'progress.html': 'Progress',
            'community.html': 'Community'
        };
        
        return Object.entries(pages).map(([page, name]) => `
            <li><a href="${page}" class="${this.currentPage === page ? 'active' : ''}">${name}</a></li>
        `).join('');
    }

    getAuthButtons() {
        return `
            <div class="auth-buttons">
                <a href="auth.html?mode=login" class="btn-secondary btn-small">Login</a>
                <a href="auth.html?mode=signup" class="btn-primary btn-small">Sign Up</a>
            </div>
        `;
    }

    getUserMenu() {
        const userData = JSON.parse(localStorage.getItem('engineerUser') || '{}');
        const initials = userData.name ? 
            userData.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'U';
        
        return `
            <div class="user-menu">
                <div class="user-avatar">${initials}</div>
                <span class="user-name">${userData.name?.split(' ')[0] || 'User'}</span>
                <div class="dropdown-menu">
                    <a href="profile.html"><i class="fas fa-user"></i> Profile</a>
                    <a href="dashboard.html"><i class="fas fa-tachometer-alt"></i> Dashboard</a>
                    <a href="#" id="logout-btn"><i class="fas fa-sign-out-alt"></i> Logout</a>
                </div>
            </div>
        `;
    }

    attachEventListeners() {
        // Mobile menu
        const menuToggle = this.querySelector('.menu-toggle');
        const navLinks = this.querySelector('.nav-links');
        
        if (menuToggle && navLinks) {
            menuToggle.addEventListener('click', () => {
                navLinks.classList.toggle('active');
                menuToggle.innerHTML = navLinks.classList.contains('active') ? 
                    '<i class="fas fa-times"></i>' : 
                    '<i class="fas fa-bars"></i>';
            });
        }

        // Logout
        const logoutBtn = this.querySelector('#logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                if (confirm('Are you sure you want to logout?')) {
                    localStorage.removeItem('engineerToken');
                    window.location.href = 'index.html';
                }
            });
        }

        // User dropdown
        const userMenu = this.querySelector('.user-menu');
        if (userMenu) {
            userMenu.addEventListener('click', (e) => {
                e.stopPropagation();
                userMenu.classList.toggle('active');
            });

            document.addEventListener('click', () => {
                userMenu.classList.remove('active');
            });
        }
    }
}

customElements.define('header-component', HeaderComponent);