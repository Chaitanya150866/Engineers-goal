// Roadmap Data
const RoadmapData = {
    branches: {
        computer: "Computer Engineering",
        it: "Information Technology",
        mechanical: "Mechanical Engineering",
        civil: "Civil Engineering"
    },

    goals: {
        'data-scientist': {
            title: 'Data Scientist',
            icon: 'chart-line',
            description: 'Master data analysis, machine learning, and statistical modeling',
            duration: '6-8 months',
            difficulty: 'Advanced',
            steps: [
                {
                    id: 1,
                    title: 'Python Programming',
                    description: 'Learn Python fundamentals and libraries',
                    duration: '4 weeks',
                    resources: 8,
                    skills: ['Python', 'NumPy', 'Pandas'],
                    locked: false
                },
                {
                    id: 2,
                    title: 'Statistics & Mathematics',
                    description: 'Master statistics, probability, and linear algebra',
                    duration: '4 weeks',
                    resources: 6,
                    skills: ['Statistics', 'Probability', 'Linear Algebra'],
                    locked: true
                },
                {
                    id: 3,
                    title: 'Data Visualization',
                    description: 'Learn to visualize data effectively',
                    duration: '3 weeks',
                    resources: 5,
                    skills: ['Matplotlib', 'Seaborn', 'Plotly'],
                    locked: true
                },
                {
                    id: 4,
                    title: 'Machine Learning',
                    description: 'Implement ML algorithms and models',
                    duration: '6 weeks',
                    resources: 10,
                    skills: ['Scikit-learn', 'ML Algorithms', 'Model Evaluation'],
                    locked: true
                },
                {
                    id: 5,
                    title: 'Deep Learning',
                    description: 'Explore neural networks and deep learning',
                    duration: '5 weeks',
                    resources: 7,
                    skills: ['TensorFlow', 'Keras', 'Neural Networks'],
                    locked: true
                },
                {
                    id: 6,
                    title: 'Projects & Portfolio',
                    description: 'Build real-world projects and create portfolio',
                    duration: '4 weeks',
                    resources: 5,
                    skills: ['Project Development', 'Git', 'Deployment'],
                    locked: true
                }
            ]
        },

        'ethical-hacker': {
            title: 'Ethical Hacker',
            icon: 'shield-alt',
            description: 'Learn cybersecurity, penetration testing, and network security',
            duration: '8-10 months',
            difficulty: 'Advanced',
            steps: [
                {
                    id: 1,
                    title: 'Networking Fundamentals',
                    description: 'Understand TCP/IP, DNS, and network protocols',
                    duration: '4 weeks',
                    resources: 7,
                    skills: ['Networking', 'TCP/IP', 'Protocols'],
                    locked: false
                },
                {
                    id: 2,
                    title: 'Linux Basics',
                    description: 'Master Linux command line and system administration',
                    duration: '3 weeks',
                    resources: 5,
                    skills: ['Linux', 'Bash', 'System Admin'],
                    locked: true
                },
                {
                    id: 3,
                    title: 'Web Technologies',
                    description: 'Learn how web applications work',
                    duration: '3 weeks',
                    resources: 4,
                    skills: ['HTTP/HTTPS', 'Web Architecture', 'Cookies'],
                    locked: true
                },
                {
                    id: 4,
                    title: 'Vulnerability Assessment',
                    description: 'Identify and analyze security vulnerabilities',
                    duration: '5 weeks',
                    resources: 8,
                    skills: ['Vulnerability Scanning', 'Risk Assessment'],
                    locked: true
                },
                {
                    id: 5,
                    title: 'Penetration Testing',
                    description: 'Learn ethical hacking techniques and tools',
                    duration: '6 weeks',
                    resources: 9,
                    skills: ['Metasploit', 'Burp Suite', 'OWASP'],
                    locked: true
                },
                {
                    id: 6,
                    title: 'Certifications',
                    description: 'Prepare for cybersecurity certifications',
                    duration: '4 weeks',
                    resources: 4,
                    skills: ['CEH', 'Security+', 'Certification'],
                    locked: true
                }
            ]
        },

        'software-engineer': {
            title: 'Software Engineer',
            icon: 'code',
            description: 'Become a full-stack developer with modern technologies',
            duration: '7-9 months',
            difficulty: 'Intermediate',
            steps: [
                {
                    id: 1,
                    title: 'Programming Fundamentals',
                    description: 'Learn programming concepts and logic',
                    duration: '4 weeks',
                    resources: 6,
                    skills: ['Programming Logic', 'Algorithms', 'Problem Solving'],
                    locked: false
                },
                {
                    id: 2,
                    title: 'Data Structures & Algorithms',
                    description: 'Master essential data structures and algorithms',
                    duration: '5 weeks',
                    resources: 7,
                    skills: ['DSA', 'Complexity Analysis', 'Optimization'],
                    locked: true
                },
                {
                    id: 3,
                    title: 'Frontend Development',
                    description: 'Build responsive web interfaces',
                    duration: '5 weeks',
                    resources: 8,
                    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
                    locked: true
                },
                {
                    id: 4,
                    title: 'Backend Development',
                    description: 'Create server-side applications and APIs',
                    duration: '5 weeks',
                    resources: 7,
                    skills: ['Node.js', 'Express', 'Databases', 'APIs'],
                    locked: true
                },
                {
                    id: 5,
                    title: 'System Design',
                    description: 'Design scalable and maintainable systems',
                    duration: '4 weeks',
                    resources: 5,
                    skills: ['System Architecture', 'Design Patterns', 'Scalability'],
                    locked: true
                },
                {
                    id: 6,
                    title: 'Projects & Collaboration',
                    description: 'Build real projects and learn team collaboration',
                    duration: '4 weeks',
                    resources: 6,
                    skills: ['Git', 'Agile', 'Teamwork', 'Deployment'],
                    locked: true
                }
            ]
        },

        'ai-engineer': {
            title: 'AI Engineer',
            icon: 'robot',
            description: 'Specialize in artificial intelligence and machine learning systems',
            duration: '9-12 months',
            difficulty: 'Advanced',
            steps: [
                {
                    id: 1,
                    title: 'Mathematics Foundation',
                    description: 'Master linear algebra, calculus, and statistics',
                    duration: '6 weeks',
                    resources: 8,
                    skills: ['Linear Algebra', 'Calculus', 'Statistics'],
                    locked: false
                },
                {
                    id: 2,
                    title: 'Python for AI',
                    description: 'Learn Python and essential AI libraries',
                    duration: '4 weeks',
                    resources: 6,
                    skills: ['Python', 'NumPy', 'Pandas', 'Scikit-learn'],
                    locked: true
                },
                {
                    id: 3,
                    title: 'Machine Learning',
                    description: 'Implement and train ML models',
                    duration: '6 weeks',
                    resources: 9,
                    skills: ['ML Algorithms', 'Model Training', 'Evaluation'],
                    locked: true
                },
                {
                    id: 4,
                    title: 'Deep Learning',
                    description: 'Master neural networks and deep learning frameworks',
                    duration: '7 weeks',
                    resources: 10,
                    skills: ['TensorFlow', 'PyTorch', 'Neural Networks'],
                    locked: true
                },
                {
                    id: 5,
                    title: 'Natural Language Processing',
                    description: 'Work with text data and language models',
                    duration: '5 weeks',
                    resources: 7,
                    skills: ['NLP', 'Transformers', 'BERT'],
                    locked: true
                },
                {
                    id: 6,
                    title: 'AI Systems',
                    description: 'Build and deploy AI applications',
                    duration: '5 weeks',
                    resources: 6,
                    skills: ['MLOps', 'Deployment', 'Cloud AI'],
                    locked: true
                }
            ]
        },

        'cloud-engineer': {
            title: 'Cloud Engineer',
            icon: 'cloud',
            description: 'Master cloud computing and infrastructure management',
            duration: '6-8 months',
            difficulty: 'Intermediate',
            steps: [
                {
                    id: 1,
                    title: 'Cloud Fundamentals',
                    description: 'Understand cloud concepts and service models',
                    duration: '3 weeks',
                    resources: 5,
                    skills: ['Cloud Basics', 'IaaS/PaaS/SaaS', 'Virtualization'],
                    locked: false
                },
                {
                    id: 2,
                    title: 'Networking & Security',
                    description: 'Learn cloud networking and security best practices',
                    duration: '4 weeks',
                    resources: 6,
                    skills: ['VPC', 'Security Groups', 'IAM'],
                    locked: true
                },
                {
                    id: 3,
                    title: 'Compute Services',
                    description: 'Master cloud compute and container services',
                    duration: '4 weeks',
                    resources: 5,
                    skills: ['EC2', 'Lambda', 'Containers', 'Kubernetes'],
                    locked: true
                },
                {
                    id: 4,
                    title: 'Storage & Databases',
                    description: 'Work with cloud storage and database services',
                    duration: '4 weeks',
                    resources: 5,
                    skills: ['S3', 'RDS', 'NoSQL', 'Data Lakes'],
                    locked: true
                },
                {
                    id: 5,
                    title: 'DevOps & Automation',
                    description: 'Implement CI/CD and infrastructure as code',
                    duration: '5 weeks',
                    resources: 6,
                    skills: ['CI/CD', 'Terraform', 'Ansible', 'Monitoring'],
                    locked: true
                },
                {
                    id: 6,
                    title: 'Certifications',
                    description: 'Prepare for cloud certifications',
                    duration: '4 weeks',
                    resources: 4,
                    skills: ['AWS/GCP/Azure Certifications'],
                    locked: true
                }
            ]
        }
    },

    getRoadmap: function(goal) {
        return this.goals[goal] || this.goals['data-scientist'];
    },

    getStepResources: function(goal, stepId) {
        const roadmap = this.getRoadmap(goal);
        const step = roadmap.steps.find(s => s.id === stepId);
        
        // Sample resources for each step
        const resourceTemplates = {
            1: [
                { type: 'course', title: 'Python for Everybody', provider: 'Coursera', duration: '30 hours', url: 'https://www.coursera.org/specializations/python', free: true },
                { type: 'tutorial', title: 'Python Tutorial', provider: 'W3Schools', duration: '10 hours', url: 'https://www.w3schools.com/python/', free: true },
                { type: 'video', title: 'Python Full Course', provider: 'YouTube', duration: '12 hours', url: 'https://youtube.com/playlist?list=PL-osiE80TeTskrapNbzXhwoFUiLCjGgY7', free: true },
                { type: 'practice', title: 'Python Exercises', provider: 'Exercism', duration: '15 hours', url: 'https://exercism.org/tracks/python', free: true }
            ],
            2: [
                { type: 'course', title: 'Statistics with Python', provider: 'Coursera', duration: '35 hours', url: '#', free: true },
                { type: 'book', title: 'Think Stats', provider: 'Open Book', duration: '20 hours', url: '#', free: true }
            ]
            // Add more resources for other steps
        };

        return resourceTemplates[stepId] || [
            { type: 'course', title: 'Coming Soon', provider: 'More Resources', duration: 'N/A', url: '#', free: true }
        ];
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = RoadmapData;
}