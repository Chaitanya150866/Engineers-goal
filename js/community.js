// Community JavaScript
class CommunityManager {
    constructor() {
        this.userData = JSON.parse(localStorage.getItem('engineerUser') || '{}');
        this.posts = JSON.parse(localStorage.getItem('communityPosts') || '[]');
        this.studyGroups = JSON.parse(localStorage.getItem('studyGroups') || '[]');
        this.onlineUsers = [];
        this.init();
    }

    init() {
        this.checkAuthentication();
        this.loadCommunityData();
        this.setupEventListeners();
        this.setupSampleData();
    }

    checkAuthentication() {
        if (!localStorage.getItem('engineerToken')) {
            window.location.href = 'auth.html?mode=login';
            return;
        }
    }

    setupSampleData() {
        // Add sample data if none exists
        if (this.posts.length === 0) {
            this.posts = [
                {
                    id: 1,
                    author: {
                        name: 'Alex Johnson',
                        goal: 'Data Scientist',
                        initials: 'AJ'
                    },
                    content: 'Just completed the Python data visualization module! The Matplotlib tutorials were incredibly helpful. Any recommendations for advanced visualization libraries?',
                    tags: ['python', 'datavisualization', 'matplotlib'],
                    likes: 12,
                    comments: 5,
                    shares: 2,
                    time: '2 hours ago',
                    commentsList: [
                        {
                            author: { name: 'Sam Wilson', initials: 'SW' },
                            content: 'Try Seaborn and Plotly! They\'re great for interactive visualizations.',
                            time: '1 hour ago',
                            likes: 3
                        }
                    ]
                },
                {
                    id: 2,
                    author: {
                        name: 'Priya Sharma',
                        goal: 'Software Engineer',
                        initials: 'PS'
                    },
                    content: 'Looking for study partners for DSA practice. Currently working on binary trees and graphs. Anyone interested in weekly coding sessions?',
                    tags: ['dsa', 'coding', 'studygroup'],
                    likes: 8,
                    comments: 3,
                    shares: 1,
                    time: '5 hours ago',
                    commentsList: []
                },
                {
                    id: 3,
                    author: {
                        name: 'David Chen',
                        goal: 'AI Engineer',
                        initials: 'DC'
                    },
                    content: 'Just built my first neural network from scratch! The backpropagation algorithm was challenging but rewarding to understand. Happy to share my code if anyone is interested.',
                    tags: ['machinelearning', 'neuralnetworks', 'python'],
                    likes: 25,
                    comments: 8,
                    shares: 4,
                    time: '1 day ago',
                    commentsList: [
                        {
                            author: { name: 'Maria Garcia', initials: 'MG' },
                            content: 'That\'s amazing! I\'d love to see your implementation.',
                            time: '20 hours ago',
                            likes: 2
                        }
                    ]
                }
            ];
            localStorage.setItem('communityPosts', JSON.stringify(this.posts));
        }

        if (this.studyGroups.length === 0) {
            this.studyGroups = [
                {
                    id: 1,
                    name: 'Data Science Beginners',
                    description: 'Learning data science together! Focus on Python, Pandas, and basic ML.',
                    members: 24,
                    topics: ['python', 'pandas', 'machinelearning'],
                    memberAvatars: ['AJ', 'PS', 'DC', 'MG', '+19']
                },
                {
                    id: 2,
                    name: 'Web Dev Warriors',
                    description: 'Building web applications with modern frameworks. Group projects welcome!',
                    members: 18,
                    topics: ['react', 'nodejs', 'javascript'],
                    memberAvatars: ['SW', 'AJ', 'DC', '+15']
                },
                {
                    id: 3,
                    name: 'Algorithm Masters',
                    description: 'Daily LeetCode challenges and DSA discussions. Compete and learn together!',
                    members: 32,
                    topics: ['algorithms', 'leetcode', 'interviewprep'],
                    memberAvatars: ['PS', 'MG', 'SW', '+29']
                }
            ];
            localStorage.setItem('studyGroups', JSON.stringify(this.studyGroups));
        }

        // Setup online users
        this.onlineUsers = [
            { name: 'Alex Johnson', goal: 'Data Scientist', initials: 'AJ' },
            { name: 'Priya Sharma', goal: 'Software Engineer', initials: 'PS' },
            { name: 'David Chen', goal: 'AI Engineer', initials: 'DC' },
            { name: 'Sam Wilson', goal: 'Cloud Engineer', initials: 'SW' },
            { name: 'Maria Garcia', goal: 'Web Developer', initials: 'MG' }
        ];
    }

    loadCommunityData() {
        this.renderOnlineUsers();
        this.renderStudyGroups();
        this.renderPosts();
        this.updatePostForm();
    }

    renderOnlineUsers() {
        const container = document.getElementById('online-users');
        if (!container) return;

        container.innerHTML = this.onlineUsers.map(user => `
            <div class="user-item">
                <div class="user-avatar">${user.initials}</div>
                <div class="user-info">
                    <h4>${user.name}</h4>
                    <p>${user.goal}</p>
                </div>
                <div class="user-status"></div>
            </div>
        `).join('');
    }

    renderStudyGroups() {
        const container = document.getElementById('study-groups');
        if (!container) return;

        container.innerHTML = this.studyGroups.map(group => `
            <div class="group-item">
                <div class="group-header">
                    <div>
                        <h4>${group.name}</h4>
                        <div class="group-members">
                            ${group.memberAvatars.map((avatar, index) => `
                                <div class="member-avatar" style="z-index: ${group.memberAvatars.length - index}">
                                    ${avatar}
                                </div>
                            `).join('')}
                            <span class="member-count">${group.members} members</span>
                        </div>
                    </div>
                </div>
                <p class="group-description">${group.description}</p>
                <div class="group-topics">
                    ${group.topics.map(topic => `
                        <span class="group-topic">${topic}</span>
                    `).join('')}
                </div>
                <div class="group-actions">
                    <button class="btn-group join" onclick="CommunityManager.joinGroup(${group.id})">
                        <i class="fas fa-user-plus"></i> Join Group
                    </button>
                    <button class="btn-group view" onclick="CommunityManager.viewGroup(${group.id})">
                        <i class="fas fa-eye"></i> View
                    </button>
                </div>
            </div>
        `).join('') + `
            <div class="create-group" onclick="CommunityManager.showCreateGroupModal()">
                <i class="fas fa-plus"></i>
                <span>Create New Group</span>
            </div>
        `;
    }

    renderPosts() {
        const container = document.getElementById('posts-feed');
        if (!container) return;

        if (this.posts.length === 0) {
            container.innerHTML = `
                <div class="empty-posts">
                    <i class="fas fa-comments"></i>
                    <h3>No Posts Yet</h3>
                    <p>Be the first to share your learning journey with the community!</p>
                    <button class="btn-primary" onclick="document.querySelector('.post-input').focus()">
                        <i class="fas fa-plus"></i> Create First Post
                    </button>
                </div>
            `;
            return;
        }

        container.innerHTML = this.posts.map(post => `
            <div class="post-card" data-post-id="${post.id}">
                <div class="post-header">
                    <div class="post-author">
                        <div class="author-avatar">${post.author.initials}</div>
                        <div class="author-info">
                            <h4>${post.author.name}</h4>
                            <div class="author-meta">
                                <span class="author-goal">${post.author.goal}</span>
                                <span>•</span>
                                <span>${post.time}</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="post-content">
                    <p>${post.content}</p>
                    ${post.tags.length > 0 ? `
                        <div class="post-tags">
                            ${post.tags.map(tag => `
                                <span class="post-tag">#${tag}</span>
                            `).join('')}
                        </div>
                    ` : ''}
                </div>
                <div class="post-stats">
                    <div class="stat" onclick="CommunityManager.toggleLike(${post.id})">
                        <i class="fas fa-heart ${post.liked ? 'liked' : ''}"></i>
                        <span>${post.likes} likes</span>
                    </div>
                    <div class="stat">
                        <i class="fas fa-comment"></i>
                        <span>${post.comments} comments</span>
                    </div>
                    <div class="stat">
                        <i class="fas fa-share"></i>
                        <span>${post.shares} shares</span>
                    </div>
                </div>
                <div class="post-actions">
                    <button class="btn-action like" onclick="CommunityManager.toggleLike(${post.id})">
                        <i class="fas fa-heart"></i> Like
                    </button>
                    <button class="btn-action comment" onclick="CommunityManager.focusComment(${post.id})">
                        <i class="fas fa-comment"></i> Comment
                    </button>
                    <button class="btn-action share" onclick="CommunityManager.sharePost(${post.id})">
                        <i class="fas fa-share"></i> Share
                    </button>
                </div>
                <div class="comments-section" id="comments-${post.id}">
                    <div class="comment-form" style="display: none;" id="comment-form-${post.id}">
                        <input type="text" class="comment-input" placeholder="Write a comment..." 
                               id="comment-input-${post.id}">
                        <button class="btn-comment" onclick="CommunityManager.addComment(${post.id})">
                            Post
                        </button>
                    </div>
                    ${post.commentsList && post.commentsList.length > 0 ? `
                        <div class="comments-list">
                            ${post.commentsList.map(comment => `
                                <div class="comment-card">
                                    <div class="comment-header">
                                        <div class="comment-author">
                                            <div class="comment-avatar">${comment.author.initials}</div>
                                            <div>
                                                <h5>${comment.author.name}</h5>
                                                <span class="comment-time">${comment.time}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="comment-content">
                                        <p>${comment.content}</p>
                                    </div>
                                    <div class="comment-actions">
                                        <button class="comment-action" onclick="CommunityManager.likeComment(${post.id}, ${comment.id || 1})">
                                            <i class="fas fa-heart"></i> ${comment.likes || 0}
                                        </button>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                </div>
            </div>
        `).join('');
    }

    updatePostForm() {
        const formAvatar = document.querySelector('.form-avatar');
        if (formAvatar) {
            const initials = this.userData.name ? 
                this.userData.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'Y';
            formAvatar.textContent = initials;
        }

        const formName = document.querySelector('.form-header h4');
        if (formName) {
            formName.textContent = this.userData.name || 'You';
        }

        const formGoal = document.querySelector('.form-header p');
        if (formGoal) {
            const goal = this.userData.goal ? 
                this.userData.goal.replace('-', ' ') : 'Data Scientist';
            formGoal.textContent = goal;
        }
    }

    setupEventListeners() {
        // Post form
        const postInput = document.querySelector('.post-input');
        const postButton = document.querySelector('.btn-post');

        if (postInput && postButton) {
            postInput.addEventListener('input', () => {
                postButton.disabled = postInput.value.trim().length === 0;
            });

            postButton.addEventListener('click', () => {
                this.createPost();
            });
        }

        // Attachment buttons
        document.querySelectorAll('.attachment-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const type = e.target.closest('.attachment-btn').dataset.type;
                this.handleAttachment(type);
            });
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && 
                document.activeElement.classList.contains('post-input')) {
                this.createPost();
            }
        });
    }

    createPost() {
        const postInput = document.querySelector('.post-input');
        const content = postInput.value.trim();

        if (!content) {
            alert('Please write something to post!');
            return;
        }

        // Extract hashtags from content
        const hashtags = content.match(/#\w+/g) || [];
        const tags = hashtags.map(tag => tag.substring(1).toLowerCase());

        const newPost = {
            id: Date.now(),
            author: {
                name: this.userData.name || 'Anonymous',
                goal: this.userData.goal ? 
                    this.userData.goal.replace('-', ' ') : 'Student',
                initials: this.userData.name ? 
                    this.userData.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'A'
            },
            content: content,
            tags: tags,
            likes: 0,
            comments: 0,
            shares: 0,
            time: 'Just now',
            commentsList: []
        };

        this.posts.unshift(newPost);
        localStorage.setItem('communityPosts', JSON.stringify(this.posts));

        // Clear input and disable button
        postInput.value = '';
        document.querySelector('.btn-post').disabled = true;

        // Re-render posts
        this.renderPosts();

        // Show success message
        if (window.App) {
            window.App.showNotification('Post published successfully!', 'success');
        }
    }

    handleAttachment(type) {
        // In a real app, this would handle file uploads
        const messages = {
            image: 'Image upload feature coming soon!',
            video: 'Video upload feature coming soon!',
            code: 'Code snippet feature coming soon!',
            link: 'Link sharing feature coming soon!'
        };
        
        alert(messages[type] || 'Feature coming soon!');
    }

    static toggleLike(postId) {
        const posts = JSON.parse(localStorage.getItem('communityPosts') || '[]');
        const postIndex = posts.findIndex(p => p.id === postId);
        
        if (postIndex === -1) return;

        const likedPosts = JSON.parse(localStorage.getItem('likedPosts') || '[]');
        const isLiked = likedPosts.includes(postId);

        if (isLiked) {
            // Unlike
            posts[postIndex].likes = Math.max(0, posts[postIndex].likes - 1);
            localStorage.setItem('likedPosts', JSON.stringify(likedPosts.filter(id => id !== postId)));
        } else {
            // Like
            posts[postIndex].likes = (posts[postIndex].likes || 0) + 1;
            likedPosts.push(postId);
            localStorage.setItem('likedPosts', JSON.stringify(likedPosts));
        }

        localStorage.setItem('communityPosts', JSON.stringify(posts));
        window.location.reload();
    }

    static focusComment(postId) {
        const commentForm = document.getElementById(`comment-form-${postId}`);
        const commentInput = document.getElementById(`comment-input-${postId}`);
        
        if (commentForm && commentInput) {
            commentForm.style.display = 'flex';
            commentInput.focus();
        }
    }

    static addComment(postId) {
        const commentInput = document.getElementById(`comment-input-${postId}`);
        const content = commentInput?.value.trim();

        if (!content) {
            alert('Please write a comment!');
            return;
        }

        const posts = JSON.parse(localStorage.getItem('communityPosts') || '[]');
        const postIndex = posts.findIndex(p => p.id === postId);
        
        if (postIndex === -1) return;

        const userData = JSON.parse(localStorage.getItem('engineerUser') || '{}');

        const newComment = {
            id: Date.now(),
            author: {
                name: userData.name || 'Anonymous',
                initials: userData.name ? 
                    userData.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'A'
            },
            content: content,
            time: 'Just now',
            likes: 0
        };

        if (!posts[postIndex].commentsList) {
            posts[postIndex].commentsList = [];
        }

        posts[postIndex].commentsList.push(newComment);
        posts[postIndex].comments = (posts[postIndex].comments || 0) + 1;

        localStorage.setItem('communityPosts', JSON.stringify(posts));

        // Clear input
        commentInput.value = '';

        // Re-render posts
        window.location.reload();
    }

    static likeComment(postId, commentId) {
        const posts = JSON.parse(localStorage.getItem('communityPosts') || '[]');
        const postIndex = posts.findIndex(p => p.id === postId);
        
        if (postIndex === -1) return;

        const comment = posts[postIndex].commentsList?.find(c => c.id === commentId);
        if (comment) {
            comment.likes = (comment.likes || 0) + 1;
            localStorage.setItem('communityPosts', JSON.stringify(posts));
            window.location.reload();
        }
    }

    static sharePost(postId) {
        const posts = JSON.parse(localStorage.getItem('communityPosts') || '[]');
        const post = posts.find(p => p.id === postId);
        
        if (!post) return;

        const shareText = `${post.author.name}: ${post.content.substring(0, 100)}...`;
        const shareUrl = `${window.location.origin}/community.html?post=${postId}`;

        if (navigator.share) {
            navigator.share({
                title: 'Check out this post on Engineer\'s Goal',
                text: shareText,
                url: shareUrl
            }).then(() => {
                // Increment share count
                post.shares = (post.shares || 0) + 1;
                localStorage.setItem('communityPosts', JSON.stringify(posts));
            });
        } else {
            // Fallback to clipboard
            navigator.clipboard.writeText(`${shareText} ${shareUrl}`)
                .then(() => {
                    if (window.App) {
                        window.App.showNotification('Post link copied to clipboard!', 'success');
                    }
                    
                    // Increment share count
                    post.shares = (post.shares || 0) + 1;
                    localStorage.setItem('communityPosts', JSON.stringify(posts));
                });
        }
    }

    static joinGroup(groupId) {
        const groups = JSON.parse(localStorage.getItem('studyGroups') || '[]');
        const groupIndex = groups.findIndex(g => g.id === groupId);
        
        if (groupIndex === -1) return;

        const userData = JSON.parse(localStorage.getItem('engineerUser') || '{}');
        const userInitials = userData.name ? 
            userData.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'Y';

        // Add user to group if not already a member
        if (!groups[groupIndex].memberAvatars.includes(userInitials)) {
            groups[groupIndex].members += 1;
            
            // Keep only 4 avatars visible
            if (groups[groupIndex].memberAvatars.length >= 4) {
                const extraCount = parseInt(groups[groupIndex].memberAvatars[4]?.replace('+', '') || '0');
                groups[groupIndex].memberAvatars[4] = `+${extraCount + 1}`;
            } else {
                groups[groupIndex].memberAvatars.push(userInitials);
            }
            
            localStorage.setItem('studyGroups', JSON.stringify(groups));
            
            // Show success message
            if (window.App) {
                window.App.showNotification(`Joined ${groups[groupIndex].name}!`, 'success');
            }
            
            // Reload to update UI
            setTimeout(() => window.location.reload(), 500);
        } else {
            alert('You are already a member of this group!');
        }
    }

    static viewGroup(groupId) {
        const groups = JSON.parse(localStorage.getItem('studyGroups') || '[]');
        const group = groups.find(g => g.id === groupId);
        
        if (group) {
            alert(`Group: ${group.name}\n\nDescription: ${group.description}\n\nMembers: ${group.members}\n\nTopics: ${group.topics.join(', ')}`);
        }
    }

    static showCreateGroupModal() {
        const modal = document.getElementById('edit-modal');
        if (!modal) return;

        const modalHeader = modal.querySelector('.modal-header h3');
        const modalForm = modal.querySelector('.modal-form');

        modalHeader.innerHTML = `<i class="fas fa-users"></i> Create Study Group`;
        modalForm.innerHTML = `
            <div class="form-group">
                <label for="group-name">Group Name</label>
                <input type="text" id="group-name" placeholder="e.g., Python Learners">
            </div>
            <div class="form-group">
                <label for="group-description">Description</label>
                <textarea id="group-description" placeholder="Describe your study group..."></textarea>
            </div>
            <div class="form-group">
                <label for="group-topics">Topics (comma separated)</label>
                <input type="text" id="group-topics" placeholder="e.g., python, machinelearning, datascience">
            </div>
            <div class="modal-actions">
                <button type="button" class="btn-modal-secondary" onclick="CommunityManager.closeModal()">Cancel</button>
                <button type="button" class="btn-modal-primary" onclick="CommunityManager.createGroup()">Create Group</button>
            </div>
        `;

        modal.classList.add('active');
    }

    static createGroup() {
        const name = document.getElementById('group-name').value;
        const description = document.getElementById('group-description').value;
        const topics = document.getElementById('group-topics').value.split(',').map(t => t.trim());

        if (!name || !description) {
            alert('Please fill in name and description');
            return;
        }

        const userData = JSON.parse(localStorage.getItem('engineerUser') || '{}');
        const userInitials = userData.name ? 
            userData.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'Y';

        const groups = JSON.parse(localStorage.getItem('studyGroups') || '[]');
        const newGroup = {
            id: Date.now(),
            name: name,
            description: description,
            members: 1,
            topics: topics.filter(t => t.length > 0),
            memberAvatars: [userInitials, '+0'],
            createdAt: new Date().toISOString()
        };

        groups.push(newGroup);
        localStorage.setItem('studyGroups', JSON.stringify(groups));

        CommunityManager.closeModal();
        window.location.reload();
    }

    static closeModal() {
        const modal = document.getElementById('edit-modal');
        if (modal) {
            modal.classList.remove('active');
        }
    }
}

// Initialize community when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.CommunityManager = new CommunityManager();
});