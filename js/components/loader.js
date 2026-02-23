// Loader Component
class LoaderComponent extends HTMLElement {
    constructor() {
        super();
        this.loading = false;
        this.message = 'Loading...';
    }

    static get observedAttributes() {
        return ['loading', 'message'];
    }

    attributeChangedCallback(name, oldValue, newValue) {
        if (name === 'loading') {
            this.loading = newValue === 'true';
            this.updateVisibility();
        } else if (name === 'message') {
            this.message = newValue;
            this.updateMessage();
        }
    }

    connectedCallback() {
        this.render();
        this.updateVisibility();
    }

    render() {
        this.innerHTML = `
            <div class="loader-overlay">
                <div class="loader-container">
                    <div class="loader-spinner">
                        <div class="spinner-circle"></div>
                        <div class="spinner-circle"></div>
                        <div class="spinner-circle"></div>
                        <div class="spinner-circle"></div>
                    </div>
                    <div class="loader-message">${this.message}</div>
                    <div class="loader-progress" id="loader-progress">
                        <div class="progress-bar"></div>
                        <div class="progress-text">0%</div>
                    </div>
                </div>
            </div>
        `;
    }

    updateVisibility() {
        const overlay = this.querySelector('.loader-overlay');
        if (overlay) {
            overlay.style.display = this.loading ? 'flex' : 'none';
        }
    }

    updateMessage() {
        const messageElement = this.querySelector('.loader-message');
        if (messageElement) {
            messageElement.textContent = this.message;
        }
    }

    show(message = 'Loading...') {
        this.loading = true;
        this.message = message;
        this.setAttribute('loading', 'true');
        this.setAttribute('message', message);
    }

    hide() {
        this.loading = false;
        this.setAttribute('loading', 'false');
    }

    updateProgress(percentage) {
        const progressBar = this.querySelector('.progress-bar');
        const progressText = this.querySelector('.progress-text');
        
        if (progressBar) {
            progressBar.style.width = `${percentage}%`;
        }
        
        if (progressText) {
            progressText.textContent = `${percentage}%`;
        }
    }

    showSuccess(message = 'Success!') {
        const container = this.querySelector('.loader-container');
        if (container) {
            container.innerHTML = `
                <div class="loader-success">
                    <i class="fas fa-check-circle"></i>
                    <div class="success-message">${message}</div>
                </div>
            `;
            
            setTimeout(() => {
                this.hide();
            }, 1500);
        }
    }

    showError(message = 'An error occurred') {
        const container = this.querySelector('.loader-container');
        if (container) {
            container.innerHTML = `
                <div class="loader-error">
                    <i class="fas fa-exclamation-circle"></i>
                    <div class="error-message">${message}</div>
                    <button class="btn-retry" onclick="window.location.reload()">
                        <i class="fas fa-redo"></i> Retry
                    </button>
                </div>
            `;
        }
    }
}

// Register the custom element
customElements.define('loader-component', LoaderComponent);

// Global loader instance
window.AppLoader = {
    show: function(message = 'Loading...') {
        let loader = document.querySelector('loader-component');
        if (!loader) {
            loader = document.createElement('loader-component');
            document.body.appendChild(loader);
        }
        loader.show(message);
    },

    hide: function() {
        const loader = document.querySelector('loader-component');
        if (loader) {
            loader.hide();
        }
    },

    updateProgress: function(percentage) {
        const loader = document.querySelector('loader-component');
        if (loader) {
            loader.updateProgress(percentage);
        }
    },

    showSuccess: function(message = 'Success!') {
        const loader = document.querySelector('loader-component');
        if (loader) {
            loader.showSuccess(message);
        }
    },

    showError: function(message = 'An error occurred') {
        const loader = document.querySelector('loader-component');
        if (loader) {
            loader.showError(message);
        }
    }
};