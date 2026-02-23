// Validation Utilities
const Validation = {
    // Validate email format
    validateEmail: function(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return {
            valid: re.test(email),
            message: re.test(email) ? 'Valid email' : 'Please enter a valid email address'
        };
    },

    // Validate password strength
    validatePassword: function(password) {
        const errors = [];
        
        if (password.length < 6) {
            errors.push('Password must be at least 6 characters long');
        }
        
        if (!/\d/.test(password)) {
            errors.push('Password must contain at least one number');
        }
        
        if (!/[a-zA-Z]/.test(password)) {
            errors.push('Password must contain at least one letter');
        }
        
        return {
            valid: errors.length === 0,
            messages: errors,
            strength: this.getPasswordStrength(password)
        };
    },

    // Get password strength score
    getPasswordStrength: function(password) {
        let score = 0;
        
        // Length check
        if (password.length >= 8) score += 1;
        if (password.length >= 12) score += 1;
        
        // Character variety
        if (/[a-z]/.test(password)) score += 1;
        if (/[A-Z]/.test(password)) score += 1;
        if (/\d/.test(password)) score += 1;
        if (/[^a-zA-Z0-9]/.test(password)) score += 1;
        
        // Determine strength level
        if (score <= 2) return 'weak';
        if (score <= 4) return 'medium';
        return 'strong';
    },

    // Validate name
    validateName: function(name) {
        if (!name || name.trim().length === 0) {
            return {
                valid: false,
                message: 'Name is required'
            };
        }
        
        if (name.length < 2) {
            return {
                valid: false,
                message: 'Name must be at least 2 characters long'
            };
        }
        
        if (name.length > 50) {
            return {
                valid: false,
                message: 'Name cannot exceed 50 characters'
            };
        }
        
        return {
            valid: true,
            message: 'Valid name'
        };
    },

    // Validate college/university name
    validateCollege: function(college) {
        if (!college || college.trim().length === 0) {
            return {
                valid: false,
                message: 'College name is required'
            };
        }
        
        if (college.length < 3) {
            return {
                valid: false,
                message: 'Please enter a valid college name'
            };
        }
        
        return {
            valid: true,
            message: 'Valid college name'
        };
    },

    // Validate year of study
    validateYear: function(year) {
        const validYears = ['1', '2', '3', '4'];
        
        if (!validYears.includes(year)) {
            return {
                valid: false,
                message: 'Please select a valid year of study'
            };
        }
        
        return {
            valid: true,
            message: 'Valid year'
        };
    },

    // Validate URL
    validateURL: function(url) {
        if (!url) {
            return { valid: true, message: 'URL is optional' };
        }
        
        try {
            new URL(url);
            return { valid: true, message: 'Valid URL' };
        } catch (error) {
            return { valid: false, message: 'Please enter a valid URL' };
        }
    },

    // Validate GitHub username
    validateGitHubUsername: function(username) {
        if (!username) {
            return { valid: true, message: 'GitHub username is optional' };
        }
        
        const re = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i;
        return {
            valid: re.test(username),
            message: re.test(username) ? 'Valid GitHub username' : 'Invalid GitHub username format'
        };
    },

    // Validate project title
    validateProjectTitle: function(title) {
        if (!title || title.trim().length === 0) {
            return {
                valid: false,
                message: 'Project title is required'
            };
        }
        
        if (title.length < 3) {
            return {
                valid: false,
                message: 'Project title must be at least 3 characters long'
            };
        }
        
        if (title.length > 100) {
            return {
                valid: false,
                message: 'Project title cannot exceed 100 characters'
            };
        }
        
        return {
            valid: true,
            message: 'Valid project title'
        };
    },

    // Validate project description
    validateProjectDescription: function(description) {
        if (!description || description.trim().length === 0) {
            return {
                valid: false,
                message: 'Project description is required'
            };
        }
        
        if (description.length < 10) {
            return {
                valid: false,
                message: 'Description must be at least 10 characters long'
            };
        }
        
        if (description.length > 1000) {
            return {
                valid: false,
                message: 'Description cannot exceed 1000 characters'
            };
        }
        
        return {
            valid: true,
            message: 'Valid description'
        };
    },

    // Validate skills/tags
    validateSkills: function(skillsString) {
        if (!skillsString) {
            return { valid: true, message: 'Skills are optional' };
        }
        
        const skills = skillsString.split(',').map(skill => skill.trim());
        
        if (skills.length > 10) {
            return {
                valid: false,
                message: 'Maximum 10 skills allowed'
            };
        }
        
        for (const skill of skills) {
            if (skill.length < 2) {
                return {
                    valid: false,
                    message: 'Each skill must be at least 2 characters long'
                };
            }
            
            if (skill.length > 20) {
                return {
                    valid: false,
                    message: 'Skills cannot exceed 20 characters'
                };
            }
            
            if (!/^[a-zA-Z0-9\s+#.-]+$/.test(skill)) {
                return {
                    valid: false,
                    message: 'Skills can only contain letters, numbers, spaces, and basic symbols'
                };
            }
        }
        
        return {
            valid: true,
            message: 'Valid skills',
            skills: skills
        };
    },

    // Validate post content
    validatePostContent: function(content) {
        if (!content || content.trim().length === 0) {
            return {
                valid: false,
                message: 'Post content is required'
            };
        }
        
        if (content.length < 10) {
            return {
                valid: false,
                message: 'Post must be at least 10 characters long'
            };
        }
        
        if (content.length > 5000) {
            return {
                valid: false,
                message: 'Post cannot exceed 5000 characters'
            };
        }
        
        return {
            valid: true,
            message: 'Valid post content',
            wordCount: content.split(/\s+/).length
        };
    },

    // Validate group name
    validateGroupName: function(name) {
        if (!name || name.trim().length === 0) {
            return {
                valid: false,
                message: 'Group name is required'
            };
        }
        
        if (name.length < 3) {
            return {
                valid: false,
                message: 'Group name must be at least 3 characters long'
            };
        }
        
        if (name.length > 50) {
            return {
                valid: false,
                message: 'Group name cannot exceed 50 characters'
            };
        }
        
        return {
            valid: true,
            message: 'Valid group name'
        };
    },

    // Validate comment
    validateComment: function(comment) {
        if (!comment || comment.trim().length === 0) {
            return {
                valid: false,
                message: 'Comment is required'
            };
        }
        
        if (comment.length > 1000) {
            return {
                valid: false,
                message: 'Comment cannot exceed 1000 characters'
            };
        }
        
        return {
            valid: true,
            message: 'Valid comment'
        };
    },

    // Form validation helper
    validateForm: function(formData, validationRules) {
        const errors = {};
        let isValid = true;
        
        for (const [field, value] of Object.entries(formData)) {
            if (validationRules[field]) {
                const result = validationRules[field](value);
                if (!result.valid) {
                    errors[field] = result.message;
                    isValid = false;
                }
            }
        }
        
        return {
            valid: isValid,
            errors: errors,
            message: isValid ? 'Form is valid' : 'Please fix the errors below'
        };
    },

    // Real-time validation with visual feedback
    setupRealTimeValidation: function(inputElement, validationFunction) {
        let timeoutId;
        
        inputElement.addEventListener('input', () => {
            clearTimeout(timeoutId);
            
            timeoutId = setTimeout(() => {
                const value = inputElement.value;
                const result = validationFunction(value);
                
                // Remove existing validation classes
                inputElement.classList.remove('is-valid', 'is-invalid');
                
                // Add appropriate class
                if (value.length === 0) {
                    // Don't show validation for empty field
                    return;
                }
                
                if (result.valid) {
                    inputElement.classList.add('is-valid');
                } else {
                    inputElement.classList.add('is-invalid');
                }
                
                // Update help text if available
                const helpElement = document.getElementById(`${inputElement.id}-help`);
                if (helpElement) {
                    helpElement.textContent = result.message;
                    helpElement.className = result.valid ? 'valid-feedback' : 'invalid-feedback';
                }
            }, 500); // Debounce for 500ms
        });
        
        // Validate on blur (immediate)
        inputElement.addEventListener('blur', () => {
            const value = inputElement.value;
            const result = validationFunction(value);
            
            if (value.length > 0) {
                inputElement.classList.remove('is-valid', 'is-invalid');
                inputElement.classList.add(result.valid ? 'is-valid' : 'is-invalid');
            }
        });
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Validation;
}