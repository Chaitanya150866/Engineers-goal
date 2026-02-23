// Main JavaScript - Engineer's Goal
class AppManager {
    constructor() {
        this.init();
    }

    init() {
        this.injectHeader();
        this.initializeTabs();
        this.setupMobileMenu();
        this.setupAnimations();
        this.checkUserStatus();
    }

    injectHeader() {
        const headerContainer = document.getElementById('header-container');
        if (headerContainer) {
            const header = document.createElement('header-component');
            headerContainer.appendChild(header);
        }
    }

    initializeTabs() {
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.addEventListener('click', function() {
                const tabId = this.dataset.tab;
                
                // Remove active class from all tabs
                this.closest('.nav-tabs')
                    .querySelectorAll('.nav-tab')
                    .forEach(t => t.classList.remove('active'));
                
                // Add active class to clicked tab
                this.classList.add('active');
                
                // Hide all tab panes
                const tabContent = this.closest('.tab-content');
                tabContent?.querySelectorAll('.tab-pane').forEach(pane => {
                    pane.classList.remove('active');
                });
                
                // Show selected tab pane
                document.getElementById(tabId)?.classList.add('active');
            });
        });
    }

    setupMobileMenu() {
        const menuToggle = document.querySelector('.menu-toggle');
        if (menuToggle) {
            menuToggle.addEventListener('click', () => {
                const navLinks = document.querySelector('.nav-links');
                navLinks?.classList.toggle('active');
                menuToggle.innerHTML = navLinks.classList.contains('active') ? 
                    '<i class="fas fa-times"></i>' : 
                    '<i class="fas fa-bars"></i>';
            });
        }
    }

    setupAnimations() {
        // Simple fade-in animation for cards
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.feature-card, .dashboard-card').forEach(card => {
            observer.observe(card);
        });
    }

    checkUserStatus() {
        const token = localStorage.getItem('engineerToken');
        if (token) {
            this.updateStreak();
        }
    }

    updateStreak() {
        const today = new Date().toDateString();
        const lastVisit = localStorage.getItem('lastVisit');
        
        if (lastVisit !== today) {
            let streak = parseInt(localStorage.getItem('streak') || '0');
            
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            
            if (lastVisit === yesterday.toDateString()) {
                streak++;
            } else if (!lastVisit) {
                streak = 1;
            } else {
                streak = 1;
            }
            
            localStorage.setItem('streak', streak.toString());
            localStorage.setItem('lastVisit', today);
        }
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.App = new AppManager();
});