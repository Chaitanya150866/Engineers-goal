// Authentication JavaScript
class AuthManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupAuthMode();
        this.attachEventListeners();
    }

    setupAuthMode() {
        const urlParams = new URLSearchParams(window.location.search);
        const mode = urlParams.get('mode') || 'signup';
        
        if (mode === 'login') {
            this.showLoginForm();
        } else {
            this.showSignupForm();
        }
    }

    showLoginForm() {
        document.getElementById('auth-card').innerHTML = `
            <div class="auth-header">
                <h2>Welcome Back</h2>
                <p>Login to continue your journey</p>
            </div>
            
            <div class="error-message" id="error-message"></div>
            <div class="success-message" id="success-message"></div>
            
            <form class="auth-form" id="auth-form">
                <div class="form-group">
                    <label for="email">Email</label>
                    <input type="email" id="email" required placeholder="student@college.edu">
                </div>
                
                <div class="form-group">
                    <label for="password">Password</label>
                    <input type="password" id="password" required>
                </div>
                
                <div class="auth-submit">
                    <button type="submit" class="btn-primary">Login</button>
                </div>
            </form>
            
            <div class="auth-footer">
                <p>Don't have an account? <a href="auth.html?mode=signup">Sign up here</a></p>
            </div>
        `;
    }

    showSignupForm() {
        document.getElementById('auth-card').innerHTML = `
            <div class="auth-header">
                <h2>Start Your Journey</h2>
                <p>Create your account to get personalized roadmap</p>
            </div>
            
            <div class="error-message" id="error-message"></div>
            <div class="success-message" id="success-message"></div>
            
            <form class="auth-form" id="auth-form">
                <div class="form-row">
                    <div class="form-group">
                        <label for="name">Full Name</label>
                        <input type="text" id="name" required placeholder="John Doe">
                    </div>
                    <div class="form-group">
                        <label for="email">Email</label>
                        <input type="email" id="email" required placeholder="student@college.edu">
                    </div>
                </div>
                
                <div class="form-row">
                    <div class="form-group">
                        <label for="college">College Name</label>
                        <input type="text" id="college" required placeholder="Engineering College">
                    </div>
                    <div class="form-group">
                        <label for="year">Year of Study</label>
                        <select id="year" required>
                            <option value="">Select Year</option>
                            <option value="1">First Year</option>
                            <option value="2">Second Year</option>
                            <option value="3">Third Year</option>
                            <option value="4">Fourth Year</option>
                        </select>
                    </div>
                </div>
                
                <div class="form-group">
                    <label>Engineering Branch</label>
                    <div class="branch-selection" id="branch-selection">
                        <div class="branch-option" data-branch="computer">
                            <i class="fas fa-laptop-code"></i>
                            <div>Computer Engineering</div>
                        </div>
                        <div class="branch-option" data-branch="it">
                            <i class="fas fa-network-wired"></i>
                            <div>IT</div>
                        </div>
                    </div>
                    <input type="hidden" id="branch" required>
                </div>
                
                <div class="form-group">
                    <label>Career Goal</label>
                    <div class="goal-grid" id="goal-selection">
                        <div class="goal-option" data-goal="data-scientist">
                            <i class="fas fa-chart-line"></i>
                            <div>Data Scientist</div>
                        </div>
                        <div class="goal-option" data-goal="software-engineer">
                            <i class="fas fa-code"></i>
                            <div>Software Engineer</div>
                        </div>
                    </div>
                    <input type="hidden" id="goal" required>
                </div>
                
                <div class="form-group">
                    <label for="password">Password</label>
                    <input type="password" id="password" required minlength="6">
                </div>
                
                <div class="form-group">
                    <label for="confirm-password">Confirm Password</label>
                    <input type="password" id="confirm-password" required>
                </div>
                
                <div class="auth-submit">
                    <button type="submit" class="btn-primary">Create Account</button>
                </div>
            </form>
            
            <div class="auth-footer">
                <p>Already have an account? <a href="auth.html?mode=login">Login here</a></p>
            </div>
        `;
        
        this.setupGoalSelection();
        this.setupBranchSelection();
    }

    setupGoalSelection() {
        const goalSelection = document.getElementById('goal-selection');
        const goalInput = document.getElementById('goal');
        
        if (goalSelection && goalInput) {
            goalSelection.addEventListener('click', (e) => {
                const goalOption = e.target.closest('.goal-option');
                if (!goalOption) return;
                
                document.querySelectorAll('.goal-option').forEach(opt => {
                    opt.classList.remove('selected');
                });
                
                goalOption.classList.add('selected');
                goalInput.value = goalOption.dataset.goal;
            });
        }
    }

    setupBranchSelection() {
        const branchSelection = document.getElementById('branch-selection');
        const branchInput = document.getElementById('branch');
        
        if (branchSelection && branchInput) {
            branchSelection.addEventListener('click', (e) => {
                const branchOption = e.target.closest('.branch-option');
                if (!branchOption) return;
                
                document.querySelectorAll('.branch-option').forEach(opt => {
                    opt.classList.remove('selected');
                });
                
                branchOption.classList.add('selected');
                branchInput.value = branchOption.dataset.branch;
            });
        }
    }

    attachEventListeners() {
        document.addEventListener('submit', (e) => {
            if (e.target.id === 'auth-form') {
                e.preventDefault();
                this.handleAuthSubmit(e.target);
            }
        });
    }

    handleAuthSubmit(form) {
        const urlParams = new URLSearchParams(window.location.search);
        const mode = urlParams.get('mode') || 'signup';
        
        const errorEl = document.getElementById('error-message');
        const successEl = document.getElementById('success-message');
        
        errorEl.style.display = 'none';
        successEl.style.display = 'none';

        if (mode === 'signup') {
            this.handleSignup(form, errorEl, successEl);
        } else {
            this.handleLogin(form, errorEl, successEl);
        }
    }

    handleSignup(form, errorEl, successEl) {
        const password = form.password.value;
        const confirmPassword = form['confirm-password'].value;
        
        if (password !== confirmPassword) {
            errorEl.textContent = 'Passwords do not match!';
            errorEl.style.display = 'block';
            return;
        }

        if (!form.branch.value || !form.goal.value) {
            errorEl.textContent = 'Please select your branch and career goal!';
            errorEl.style.display = 'block';
            return;
        }

        const userData = {
            id: Date.now(),
            name: form.name.value,
            email: form.email.value,
            college: form.college.value,
            year: form.year.value,
            branch: form.branch.value,
            goal: form.goal.value,
            progress: 0,
            skills: [],
            achievements: []
        };

        localStorage.setItem('engineerUser', JSON.stringify(userData));
        localStorage.setItem('engineerToken', 'demo-token-' + Date.now());

        successEl.textContent = 'Account created successfully! Redirecting...';
        successEl.style.display = 'block';

        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);
    }

    handleLogin(form, errorEl, successEl) {
        const email = form.email.value;
        const password = form.password.value;

        if (!email || !password) {
            errorEl.textContent = 'Please fill in all fields!';
            errorEl.style.display = 'block';
            return;
        }

        let userData = JSON.parse(localStorage.getItem('engineerUser'));
        
        if (!userData) {
            userData = {
                id: Date.now(),
                name: email.split('@')[0],
                email: email,
                college: 'Demo College',
                year: '3',
                branch: 'computer',
                goal: 'data-scientist',
                progress: 25,
                skills: ['Python', 'HTML', 'CSS'],
                achievements: ['Started Learning']
            };
            localStorage.setItem('engineerUser', JSON.stringify(userData));
        }

        localStorage.setItem('engineerToken', 'demo-token-' + Date.now());

        successEl.textContent = 'Login successful! Redirecting...';
        successEl.style.display = 'block';

        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new AuthManager();
});