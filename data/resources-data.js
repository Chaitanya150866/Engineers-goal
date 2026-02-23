// Complete Resources Database for Engineer's Goal
const ResourcesData = {
    // =============================================
    // DATA SCIENTIST RESOURCES
    // =============================================
    'data-scientist': {
        1: [ // Step 1: Python Programming
            {
                id: 'ds-py-1',
                type: 'course',
                title: 'Python for Everybody',
                provider: 'Coursera',
                duration: '35 hours',
                description: 'Learn to program and analyze data with Python. Develop programs to gather, clean, analyze, and visualize data.',
                url: 'https://www.coursera.org/specializations/python',
                free: true,
                skills: ['Python', 'Programming Basics', 'Data Types', 'Functions']
            },
            {
                id: 'ds-py-2',
                type: 'tutorial',
                title: 'Python Tutorial - Full Course',
                provider: 'freeCodeCamp',
                duration: '4.5 hours',
                description: 'Complete Python tutorial covering all fundamental concepts with hands-on examples.',
                url: 'https://youtu.be/rfscVS0vtbw',
                free: true,
                skills: ['Python', 'OOP', 'File Handling', 'Error Handling']
            },
            {
                id: 'ds-py-3',
                type: 'practice',
                title: 'Python Exercises on Exercism',
                provider: 'Exercism',
                duration: '20 hours',
                description: 'Practice Python with 100+ coding exercises and get mentor feedback.',
                url: 'https://exercism.org/tracks/python',
                free: true,
                skills: ['Problem Solving', 'Algorithms', 'Code Quality']
            },
            {
                id: 'ds-py-4',
                type: 'book',
                title: 'Automate the Boring Stuff with Python',
                provider: 'Free E-book',
                duration: '25 hours',
                description: 'Practical programming for total beginners. Learn Python by automating real-world tasks.',
                url: 'https://automatetheboringstuff.com',
                free: true,
                skills: ['Automation', 'Web Scraping', 'Excel/PDF Handling']
            },
            {
                id: 'ds-py-5',
                type: 'video',
                title: 'Python Data Science Handbook',
                provider: 'Jake VanderPlas',
                duration: '15 hours',
                description: 'Essential tools for working with data in Python: IPython, NumPy, Pandas, Matplotlib.',
                url: 'https://jakevdp.github.io/PythonDataScienceHandbook/',
                free: true,
                skills: ['NumPy', 'Pandas', 'Data Manipulation']
            }
        ],
        2: [ // Step 2: Statistics & Mathematics
            {
                id: 'ds-stat-1',
                type: 'course',
                title: 'Statistics with Python',
                provider: 'Coursera',
                duration: '40 hours',
                description: 'Learn statistical analysis using Python. Understand probability, inference, and regression.',
                url: 'https://www.coursera.org/specializations/statistics-with-python',
                free: true,
                skills: ['Statistics', 'Probability', 'Hypothesis Testing']
            },
            {
                id: 'ds-stat-2',
                type: 'book',
                title: 'Think Stats',
                provider: 'Allen B. Downey',
                duration: '30 hours',
                description: 'Introduction to statistics and probability for Python programmers.',
                url: 'https://greenteapress.com/wp/think-stats-2e/',
                free: true,
                skills: ['Statistical Thinking', 'Data Analysis', 'Python Stats']
            },
            {
                id: 'ds-stat-3',
                type: 'course',
                title: 'Khan Academy Statistics & Probability',
                provider: 'Khan Academy',
                duration: '35 hours',
                description: 'Master statistics and probability from basics to advanced concepts.',
                url: 'https://www.khanacademy.org/math/statistics-probability',
                free: true,
                skills: ['Probability', 'Distributions', 'Statistical Tests']
            },
            {
                id: 'ds-stat-4',
                type: 'practice',
                title: 'Statistics Exercises with Python',
                provider: 'Kaggle',
                duration: '15 hours',
                description: 'Practice statistical analysis on real datasets using Python.',
                url: 'https://www.kaggle.com/learn/statistical-concepts',
                free: true,
                skills: ['Data Analysis', 'Statistical Tests', 'Python Implementation']
            }
        ],
        3: [ // Step 3: Data Visualization
            {
                id: 'ds-viz-1',
                type: 'course',
                title: 'Data Visualization with Python',
                provider: 'Coursera',
                duration: '30 hours',
                description: 'Learn to create meaningful visualizations using Matplotlib, Seaborn, and Plotly.',
                url: 'https://www.coursera.org/learn/python-data-visualization',
                free: true,
                skills: ['Matplotlib', 'Seaborn', 'Plotly', 'Visualization Design']
            },
            {
                id: 'ds-viz-2',
                type: 'tutorial',
                title: 'Matplotlib Complete Guide',
                provider: 'Real Python',
                duration: '10 hours',
                description: 'Complete guide to Matplotlib for creating publication-quality visualizations.',
                url: 'https://realpython.com/python-matplotlib-guide/',
                free: true,
                skills: ['Matplotlib', 'Plot Customization', 'Subplots']
            },
            {
                id: 'ds-viz-3',
                type: 'tutorial',
                title: 'Seaborn Tutorial',
                provider: 'Seaborn Documentation',
                duration: '8 hours',
                description: 'Official Seaborn tutorial for statistical data visualization.',
                url: 'https://seaborn.pydata.org/tutorial.html',
                free: true,
                skills: ['Seaborn', 'Statistical Plots', 'Color Palettes']
            },
            {
                id: 'ds-viz-4',
                type: 'practice',
                title: 'Data Visualization Exercises',
                provider: 'DataCamp',
                duration: '12 hours',
                description: 'Hands-on exercises for creating effective data visualizations.',
                url: 'https://www.datacamp.com/courses/introduction-to-data-visualization-with-python',
                free: true,
                skills: ['Visual Storytelling', 'Dashboard Design', 'Interactive Plots']
            }
        ],
        4: [ // Step 4: Machine Learning
            {
                id: 'ds-ml-1',
                type: 'course',
                title: 'Machine Learning by Andrew Ng',
                provider: 'Coursera',
                duration: '55 hours',
                description: 'The most popular ML course covering algorithms, best practices, and applications.',
                url: 'https://www.coursera.org/learn/machine-learning',
                free: true,
                skills: ['ML Algorithms', 'Model Evaluation', 'Neural Networks']
            },
            {
                id: 'ds-ml-2',
                type: 'book',
                title: 'Hands-On Machine Learning with Scikit-Learn',
                provider: 'Aurélien Géron',
                duration: '40 hours',
                description: 'Practical guide to implementing ML algorithms using Scikit-Learn.',
                url: 'https://github.com/ageron/handson-ml3',
                free: true,
                skills: ['Scikit-Learn', 'Model Training', 'Hyperparameter Tuning']
            },
            {
                id: 'ds-ml-3',
                type: 'practice',
                title: 'Machine Learning Exercises',
                provider: 'Kaggle',
                duration: '25 hours',
                description: 'Practice ML with real-world competitions and datasets.',
                url: 'https://www.kaggle.com/learn/intro-to-machine-learning',
                free: true,
                skills: ['Feature Engineering', 'Model Selection', 'Cross-Validation']
            },
            {
                id: 'ds-ml-4',
                type: 'course',
                title: 'Applied Machine Learning in Python',
                provider: 'Coursera',
                duration: '35 hours',
                description: 'Learn to apply machine learning algorithms to real datasets.',
                url: 'https://www.coursera.org/learn/python-machine-learning',
                free: true,
                skills: ['Supervised Learning', 'Unsupervised Learning', 'Model Deployment']
            }
        ],
        5: [ // Step 5: Deep Learning
            {
                id: 'ds-dl-1',
                type: 'course',
                title: 'Deep Learning Specialization',
                provider: 'Coursera',
                duration: '60 hours',
                description: 'Master Deep Learning from basics to advanced concepts like CNN, RNN, Transformers.',
                url: 'https://www.coursera.org/specializations/deep-learning',
                free: true,
                skills: ['Neural Networks', 'CNN', 'RNN', 'TensorFlow']
            },
            {
                id: 'ds-dl-2',
                type: 'course',
                title: 'Fast.ai Practical Deep Learning',
                provider: 'Fast.ai',
                duration: '45 hours',
                description: 'Practical deep learning course focusing on real-world applications.',
                url: 'https://course.fast.ai',
                free: true,
                skills: ['PyTorch', 'Transfer Learning', 'Model Deployment']
            },
            {
                id: 'ds-dl-3',
                type: 'tutorial',
                title: 'TensorFlow Tutorials',
                provider: 'TensorFlow',
                duration: '20 hours',
                description: 'Official TensorFlow tutorials for beginners to advanced users.',
                url: 'https://www.tensorflow.org/tutorials',
                free: true,
                skills: ['TensorFlow', 'Keras', 'Model Building']
            },
            {
                id: 'ds-dl-4',
                type: 'practice',
                title: 'Deep Learning Projects',
                provider: 'GitHub',
                duration: '30 hours',
                description: 'Hands-on deep learning projects with code and explanations.',
                url: 'https://github.com/aymericdamien/TopDeepLearning',
                free: true,
                skills: ['Project Implementation', 'Model Optimization', 'GPU Training']
            }
        ],
        6: [ // Step 6: Projects & Portfolio
            {
                id: 'ds-proj-1',
                type: 'project',
                title: 'End-to-End Data Science Project',
                provider: 'GitHub',
                duration: '40 hours',
                description: 'Build a complete data science project from data collection to deployment.',
                url: 'https://github.com/drivendata/data-science-is-software',
                free: true,
                skills: ['Project Management', 'Model Deployment', 'API Development']
            },
            {
                id: 'ds-proj-2',
                type: 'tutorial',
                title: 'Build a Data Science Portfolio',
                provider: 'Towards Data Science',
                duration: '15 hours',
                description: 'Guide to creating an impressive data science portfolio.',
                url: 'https://towardsdatascience.com/how-to-build-a-data-science-portfolio-5f566517c79c',
                free: true,
                skills: ['Portfolio Building', 'GitHub', 'Blog Writing']
            },
            {
                id: 'ds-proj-3',
                type: 'practice',
                title: 'Kaggle Competitions',
                provider: 'Kaggle',
                duration: '50 hours',
                description: 'Participate in real data science competitions to build your skills.',
                url: 'https://www.kaggle.com/competitions',
                free: true,
                skills: ['Competition Strategy', 'Ensemble Methods', 'Feature Engineering']
            },
            {
                id: 'ds-proj-4',
                type: 'course',
                title: 'Data Science Interview Prep',
                provider: 'YouTube',
                duration: '20 hours',
                description: 'Prepare for data science interviews with mock questions and solutions.',
                url: 'https://youtube.com/playlist?list=PL2L4c5jChmcsDrSaaH_5pKdCezAQ01o1a',
                free: true,
                skills: ['Interview Skills', 'Problem Solving', 'Communication']
            }
        ]
    },

    // =============================================
    // ETHICAL HACKER RESOURCES
    // =============================================
    'ethical-hacker': {
        1: [ // Step 1: Networking Fundamentals
            {
                id: 'eh-net-1',
                type: 'course',
                title: 'Networking Basics for Cybersecurity',
                provider: 'Cybrary',
                duration: '25 hours',
                description: 'Learn networking concepts essential for cybersecurity professionals.',
                url: 'https://www.cybrary.it/course/networking-concepts/',
                free: true,
                skills: ['TCP/IP', 'DNS', 'HTTP/HTTPS', 'Network Protocols']
            },
            {
                id: 'eh-net-2',
                type: 'course',
                title: 'Computer Networking Course',
                provider: 'YouTube',
                duration: '12 hours',
                description: 'Complete computer networking course for beginners.',
                url: 'https://youtu.be/qiQR5rTSshw',
                free: true,
                skills: ['OSI Model', 'Routing', 'Switching', 'Network Security']
            }
        ],
        2: [ // Step 2: Linux Basics
            {
                id: 'eh-linux-1',
                type: 'course',
                title: 'Linux for Beginners',
                provider: 'YouTube',
                duration: '10 hours',
                description: 'Complete Linux command line tutorial for ethical hackers.',
                url: 'https://youtu.be/wBp0Rb-ZJak',
                free: true,
                skills: ['Linux Command Line', 'Bash Scripting', 'System Administration']
            }
        ],
        3: [ // Step 3: Web Technologies
            {
                id: 'eh-web-1',
                type: 'course',
                title: 'Web Application Security Fundamentals',
                provider: 'PortSwigger',
                duration: '20 hours',
                description: 'Learn about web application vulnerabilities and security.',
                url: 'https://portswigger.net/web-security',
                free: true,
                skills: ['Web Security', 'OWASP Top 10', 'Burp Suite']
            }
        ],
        4: [ // Step 4: Vulnerability Assessment
            {
                id: 'eh-va-1',
                type: 'course',
                title: 'Vulnerability Assessment Course',
                provider: 'Cybrary',
                duration: '30 hours',
                description: 'Learn to identify and analyze security vulnerabilities.',
                url: 'https://www.cybrary.it/course/vulnerability-management/',
                free: true,
                skills: ['Vulnerability Scanning', 'Risk Assessment', 'Security Tools']
            }
        ],
        5: [ // Step 5: Penetration Testing
            {
                id: 'eh-pt-1',
                type: 'course',
                title: 'Penetration Testing Course',
                provider: 'TCM Security',
                duration: '40 hours',
                description: 'Practical penetration testing course for beginners.',
                url: 'https://academy.tcm-sec.com/p/practical-ethical-hacking',
                free: true,
                skills: ['Penetration Testing', 'Metasploit', 'Kali Linux']
            }
        ],
        6: [ // Step 6: Certifications
            {
                id: 'eh-cert-1',
                type: 'course',
                title: 'CEH Preparation Course',
                provider: 'YouTube',
                duration: '50 hours',
                description: 'Complete Certified Ethical Hacker preparation course.',
                url: 'https://youtube.com/playlist?list=PLBf0hzazHTGOyRReqMyE-4q5t-aA4woXL',
                free: true,
                skills: ['CEH Certification', 'Ethical Hacking Concepts', 'Exam Preparation']
            }
        ]
    },

    // =============================================
    // SOFTWARE ENGINEER RESOURCES
    // =============================================
    'software-engineer': {
        1: [ // Step 1: Programming Fundamentals
            {
                id: 'se-fund-1',
                type: 'course',
                title: 'CS50: Introduction to Computer Science',
                provider: 'Harvard',
                duration: '60 hours',
                description: 'Harvard\'s famous CS50 course covering programming fundamentals.',
                url: 'https://cs50.harvard.edu/x/',
                free: true,
                skills: ['Programming', 'Algorithms', 'Computer Science']
            },
            {
                id: 'se-fund-2',
                type: 'practice',
                title: 'Codecademy: Learn to Code',
                provider: 'Codecademy',
                duration: '40 hours',
                description: 'Interactive coding lessons for beginners.',
                url: 'https://www.codecademy.com/catalog/language/javascript',
                free: true,
                skills: ['JavaScript', 'Web Development', 'Programming Basics']
            }
        ],
        2: [ // Step 2: Data Structures & Algorithms
            {
                id: 'se-dsa-1',
                type: 'course',
                title: 'Data Structures and Algorithms',
                provider: 'Coursera',
                duration: '50 hours',
                description: 'Master essential data structures and algorithms.',
                url: 'https://www.coursera.org/specializations/data-structures-algorithms',
                free: true,
                skills: ['Data Structures', 'Algorithms', 'Complexity Analysis']
            }
        ],
        3: [ // Step 3: Frontend Development
            {
                id: 'se-fe-1',
                type: 'course',
                title: 'Frontend Developer Roadmap',
                provider: 'freeCodeCamp',
                duration: '300 hours',
                description: 'Complete frontend development curriculum.',
                url: 'https://www.freecodecamp.org/learn',
                free: true,
                skills: ['HTML', 'CSS', 'JavaScript', 'React']
            }
        ],
        4: [ // Step 4: Backend Development
            {
                id: 'se-be-1',
                type: 'course',
                title: 'Backend Developer Course',
                provider: 'YouTube',
                duration: '40 hours',
                description: 'Learn backend development with Node.js and databases.',
                url: 'https://youtu.be/f2EqECiTBL8',
                free: true,
                skills: ['Node.js', 'Express', 'Databases', 'APIs']
            }
        ],
        5: [ // Step 5: System Design
            {
                id: 'se-sd-1',
                type: 'course',
                title: 'System Design for Beginners',
                provider: 'YouTube',
                duration: '25 hours',
                description: 'Learn to design scalable and maintainable systems.',
                url: 'https://youtube.com/playlist?list=PLMCXHnjXnTnvo6alSjVkgxV-VH6EPyvoX',
                free: true,
                skills: ['System Architecture', 'Design Patterns', 'Scalability']
            }
        ],
        6: [ // Step 6: Projects & Collaboration
            {
                id: 'se-proj-1',
                type: 'course',
                title: 'Full Stack Development Projects',
                provider: 'freeCodeCamp',
                duration: '100 hours',
                description: 'Build full stack applications and learn team collaboration.',
                url: 'https://www.freecodecamp.org/learn/full-stack-developer/',
                free: true,
                skills: ['Git', 'Agile', 'Teamwork', 'Deployment']
            }
        ]
    },

    // =============================================
    // AI ENGINEER RESOURCES
    // =============================================
    'ai-engineer': {
        1: [ // Step 1: Mathematics Foundation
            {
                id: 'ai-math-1',
                type: 'course',
                title: 'Mathematics for Machine Learning',
                provider: 'Coursera',
                duration: '70 hours',
                description: 'Master linear algebra, calculus, and statistics for AI.',
                url: 'https://www.coursera.org/specializations/mathematics-machine-learning',
                free: true,
                skills: ['Linear Algebra', 'Calculus', 'Statistics']
            }
        ],
        2: [ // Step 2: Python for AI
            {
                id: 'ai-py-1',
                type: 'course',
                title: 'Python for AI and ML',
                provider: 'Coursera',
                duration: '35 hours',
                description: 'Learn Python and essential AI libraries.',
                url: 'https://www.coursera.org/learn/python-for-applied-data-science-ai',
                free: true,
                skills: ['Python', 'NumPy', 'Pandas', 'Scikit-learn']
            }
        ],
        3: [ // Step 3: Machine Learning
            {
                id: 'ai-ml-1',
                type: 'course',
                title: 'Advanced Machine Learning',
                provider: 'Coursera',
                duration: '50 hours',
                description: 'Advanced ML algorithms and techniques.',
                url: 'https://www.coursera.org/specializations/aml',
                free: true,
                skills: ['ML Algorithms', 'Model Training', 'Evaluation']
            }
        ],
        4: [ // Step 4: Deep Learning
            {
                id: 'ai-dl-1',
                type: 'course',
                title: 'Deep Learning Specialization',
                provider: 'Coursera',
                duration: '60 hours',
                description: 'Master neural networks and deep learning frameworks.',
                url: 'https://www.coursera.org/specializations/deep-learning',
                free: true,
                skills: ['TensorFlow', 'PyTorch', 'Neural Networks']
            }
        ],
        5: [ // Step 5: Natural Language Processing
            {
                id: 'ai-nlp-1',
                type: 'course',
                title: 'Natural Language Processing',
                provider: 'Coursera',
                duration: '40 hours',
                description: 'Work with text data and language models.',
                url: 'https://www.coursera.org/learn/language-processing',
                free: true,
                skills: ['NLP', 'Transformers', 'BERT']
            }
        ],
        6: [ // Step 6: AI Systems
            {
                id: 'ai-sys-1',
                type: 'course',
                title: 'MLOps Fundamentals',
                provider: 'Coursera',
                duration: '30 hours',
                description: 'Build and deploy AI applications.',
                url: 'https://www.coursera.org/learn/mlops-fundamentals',
                free: true,
                skills: ['MLOps', 'Deployment', 'Cloud AI']
            }
        ]
    },

    // =============================================
    // CLOUD ENGINEER RESOURCES
    // =============================================
    'cloud-engineer': {
        1: [ // Step 1: Cloud Fundamentals
            {
                id: 'ce-cloud-1',
                type: 'course',
                title: 'Cloud Computing Basics',
                provider: 'Coursera',
                duration: '20 hours',
                description: 'Understand cloud concepts and service models.',
                url: 'https://www.coursera.org/learn/cloud-computing-basics',
                free: true,
                skills: ['Cloud Basics', 'IaaS/PaaS/SaaS', 'Virtualization']
            }
        ],
        2: [ // Step 2: Networking & Security
            {
                id: 'ce-net-1',
                type: 'course',
                title: 'Cloud Networking',
                provider: 'Coursera',
                duration: '25 hours',
                description: 'Learn cloud networking and security best practices.',
                url: 'https://www.coursera.org/learn/networking-in-google-cloud',
                free: true,
                skills: ['VPC', 'Security Groups', 'IAM']
            }
        ],
        3: [ // Step 3: Compute Services
            {
                id: 'ce-comp-1',
                type: 'course',
                title: 'Cloud Compute Services',
                provider: 'Coursera',
                duration: '22 hours',
                description: 'Master cloud compute and container services.',
                url: 'https://www.coursera.org/learn/compute-in-google-cloud',
                free: true,
                skills: ['EC2', 'Lambda', 'Containers', 'Kubernetes']
            }
        ],
        4: [ // Step 4: Storage & Databases
            {
                id: 'ce-storage-1',
                type: 'course',
                title: 'Cloud Storage and Databases',
                provider: 'Coursera',
                duration: '20 hours',
                description: 'Work with cloud storage and database services.',
                url: 'https://www.coursera.org/learn/storage-in-google-cloud',
                free: true,
                skills: ['S3', 'RDS', 'NoSQL', 'Data Lakes']
            }
        ],
        5: [ // Step 5: DevOps & Automation
            {
                id: 'ce-devops-1',
                type: 'course',
                title: 'DevOps on Cloud',
                provider: 'Coursera',
                duration: '30 hours',
                description: 'Implement CI/CD and infrastructure as code.',
                url: 'https://www.coursera.org/learn/devops',
                free: true,
                skills: ['CI/CD', 'Terraform', 'Ansible', 'Monitoring']
            }
        ],
        6: [ // Step 6: Certifications
            {
                id: 'ce-cert-1',
                type: 'course',
                title: 'AWS Cloud Practitioner',
                provider: 'freeCodeCamp',
                duration: '15 hours',
                description: 'Prepare for AWS Cloud Practitioner certification.',
                url: 'https://youtu.be/SOTamWNgDKc',
                free: true,
                skills: ['AWS Fundamentals', 'Cloud Services', 'Certification']
            }
        ]
    },

    // =============================================
    // WEB DEVELOPER RESOURCES
    // =============================================
    'web-developer': {
        1: [ // Step 1: HTML & CSS
            {
                id: 'wd-html-1',
                type: 'course',
                title: 'HTML & CSS Full Course',
                provider: 'freeCodeCamp',
                duration: '20 hours',
                description: 'Complete HTML and CSS course for beginners.',
                url: 'https://youtu.be/mU6anWqZJcc',
                free: true,
                skills: ['HTML5', 'CSS3', 'Responsive Design']
            }
        ],
        2: [ // Step 2: JavaScript
            {
                id: 'wd-js-1',
                type: 'course',
                title: 'JavaScript Algorithms and Data Structures',
                provider: 'freeCodeCamp',
                duration: '300 hours',
                description: 'Master JavaScript with algorithms and projects.',
                url: 'https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/',
                free: true,
                skills: ['JavaScript', 'ES6+', 'Algorithms', 'DOM Manipulation']
            }
        ],
        3: [ // Step 3: React.js
            {
                id: 'wd-react-1',
                type: 'course',
                title: 'React.js Full Course',
                provider: 'freeCodeCamp',
                duration: '15 hours',
                description: 'Learn React.js from basics to advanced concepts.',
                url: 'https://youtu.be/bMknfKXIFA8',
                free: true,
                skills: ['React', 'Components', 'State Management', 'Hooks']
            }
        ],
        4: [ // Step 4: Backend with Node.js
            {
                id: 'wd-node-1',
                type: 'course',
                title: 'Node.js and Express.js',
                provider: 'freeCodeCamp',
                duration: '8 hours',
                description: 'Build backend APIs with Node.js and Express.',
                url: 'https://youtu.be/Oe421EPjeBE',
                free: true,
                skills: ['Node.js', 'Express', 'REST API', 'Authentication']
            }
        ],
        5: [ // Step 5: Databases
            {
                id: 'wd-db-1',
                type: 'course',
                title: 'MongoDB and Databases',
                provider: 'freeCodeCamp',
                duration: '10 hours',
                description: 'Learn MongoDB and database design for web applications.',
                url: 'https://youtu.be/-56x56UppqQ',
                free: true,
                skills: ['MongoDB', 'Database Design', 'Mongoose']
            }
        ],
        6: [ // Step 6: Full Stack Projects
            {
                id: 'wd-proj-1',
                type: 'course',
                title: 'Full Stack Web Development',
                provider: 'freeCodeCamp',
                duration: '300 hours',
                description: 'Build full stack applications with MERN stack.',
                url: 'https://www.freecodecamp.org/learn/full-stack-developer/',
                free: true,
                skills: ['MERN Stack', 'Project Development', 'Deployment']
            }
        ]
    },

    // =============================================
    // HELPER FUNCTIONS
    // =============================================
    
    getResources: function(goal, step) {
        // Return resources for specific goal and step
        if (this[goal] && this[goal][step]) {
            return this[goal][step];
        }
        
        // Return default message if no resources found
        return [{
            id: 'default-1',
            type: 'course',
            title: 'Resources Coming Soon',
            provider: 'Engineer\'s Goal',
            duration: 'TBD',
            description: 'We are curating the best free resources for this step. Check back soon or explore previous steps.',
            url: '#',
            free: true,
            skills: ['Coming Soon']
        }];
    },

    getAllResources: function(goal) {
        // Return all resources for a specific goal
        if (!this[goal]) return [];
        
        const allResources = [];
        for (let step = 1; step <= 6; step++) {
            if (this[goal][step]) {
                allResources.push(...this[goal][step]);
            }
        }
        
        return allResources;
    },

    getResourceCount: function(goal) {
        // Count total resources for a goal
        if (!this[goal]) return 0;
        
        let count = 0;
        for (let step = 1; step <= 6; step++) {
            if (this[goal][step]) {
                count += this[goal][step].length;
            }
        }
        
        return count;
    },

    searchResources: function(query) {
        // Search resources by title, description, or skills
        const results = [];
        const searchTerm = query.toLowerCase();
        
        // Search through all goals
        for (const goal in this) {
            if (typeof this[goal] !== 'object' || !this[goal][1]) continue;
            
            for (let step = 1; step <= 6; step++) {
                if (this[goal][step]) {
                    this[goal][step].forEach(resource => {
                        if (resource.title.toLowerCase().includes(searchTerm) ||
                            resource.description.toLowerCase().includes(searchTerm) ||
                            resource.skills.some(skill => skill.toLowerCase().includes(searchTerm)) ||
                            resource.provider.toLowerCase().includes(searchTerm)) {
                            results.push({
                                ...resource,
                                goal: goal,
                                step: step
                            });
                        }
                    });
                }
            }
        }
        
        return results;
    },

    getRandomResource: function() {
        // Get a random resource from any goal (for discovery)
        const goals = ['data-scientist', 'software-engineer', 'web-developer', 'ethical-hacker', 'ai-engineer', 'cloud-engineer'];
        const randomGoal = goals[Math.floor(Math.random() * goals.length)];
        const steps = [1, 2, 3, 4, 5, 6];
        const randomStep = steps[Math.floor(Math.random() * steps.length)];
        
        if (this[randomGoal] && this[randomGoal][randomStep] && this[randomGoal][randomStep].length > 0) {
            const resources = this[randomGoal][randomStep];
            const randomResource = resources[Math.floor(Math.random() * resources.length)];
            return {
                ...randomResource,
                goal: randomGoal,
                step: randomStep
            };
        }
        
        return null;
    },

    getPopularResources: function() {
        // Get most popular resources (hardcoded for demo)
        const popular = [
            this['data-scientist'][1][0], // Python for Everybody
            this['software-engineer'][3][0], // Frontend Developer Roadmap
            this['web-developer'][3][0], // React.js Full Course
            this['data-scientist'][4][0], // Machine Learning by Andrew Ng
            this['ethical-hacker'][1][0] // Networking Basics
        ];
        
        return popular.filter(resource => resource !== undefined);
    },

    getResourceById: function(id) {
        // Find resource by ID across all goals
        for (const goal in this) {
            if (typeof this[goal] !== 'object' || !this[goal][1]) continue;
            
            for (let step = 1; step <= 6; step++) {
                if (this[goal][step]) {
                    const resource = this[goal][step].find(r => r.id === id);
                    if (resource) {
                        return {
                            ...resource,
                            goal: goal,
                            step: step
                        };
                    }
                }
            }
        }
        
        return null;
    },

    getGoalDisplayName: function(goal) {
        const goalNames = {
            'data-scientist': 'Data Scientist',
            'ethical-hacker': 'Ethical Hacker',
            'software-engineer': 'Software Engineer',
            'ai-engineer': 'AI Engineer',
            'cloud-engineer': 'Cloud Engineer',
            'web-developer': 'Web Developer'
        };
        
        return goalNames[goal] || goal;
    },

    getStepDisplayName: function(goal, step) {
        const stepNames = {
            'data-scientist': {
                1: 'Python Programming',
                2: 'Statistics & Mathematics',
                3: 'Data Visualization',
                4: 'Machine Learning',
                5: 'Deep Learning',
                6: 'Projects & Portfolio'
            },
            'ethical-hacker': {
                1: 'Networking Fundamentals',
                2: 'Linux Basics',
                3: 'Web Technologies',
                4: 'Vulnerability Assessment',
                5: 'Penetration Testing',
                6: 'Certifications'
            },
            'software-engineer': {
                1: 'Programming Fundamentals',
                2: 'Data Structures & Algorithms',
                3: 'Frontend Development',
                4: 'Backend Development',
                5: 'System Design',
                6: 'Projects & Collaboration'
            }
        };
        
        return stepNames[goal]?.[step] || `Step ${step}`;
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ResourcesData;
} else {
    // Make it available globally
    window.ResourcesData = ResourcesData;
}