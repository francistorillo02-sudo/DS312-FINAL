/*
    -------------------------------------------
    Respawn Hub Frontend Logic - main.js
    Handles basic client-side interactions and form submissions.
    NO BACKEND/API CALLS.
    -------------------------------------------
*/

document.addEventListener('DOMContentLoaded', () => {
    // --- Authentication Forms (Login & Signup) ---

    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const username = document.getElementById('username').value;
            const messageElement = document.getElementById('loginMessage');

            // Simple simulation of a successful login
            messageElement.style.display = 'block';
            messageElement.classList.remove('message-error');
            messageElement.classList.add('message-success');
            messageElement.innerHTML = `**ACCESS GRANTED** for ${username}. Redirecting to feed...`;

            // Simulate redirect after 2 seconds
            setTimeout(() => {
                window.location.href = 'feed.html';
            }, 2000);
        });
    }

    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const newUsername = document.getElementById('new-username').value;
            const messageElement = document.getElementById('signupMessage');

            // Simple simulation of a successful registration
            messageElement.style.display = 'block';
            messageElement.classList.remove('message-error');
            messageElement.classList.add('message-success');
            messageElement.innerHTML = `**WELCOME, ${newUsername}**! Your account is created. Redirecting to login...`;

            // Simulate redirect after 2 seconds
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 2000);
        });
    }

    // --- Feed Page Logic (Simulate Posting) ---

    const postButton = document.getElementById('postButton');
    const newPostContent = document.getElementById('newPostContent');
    const feedContent = document.querySelector('.feed-content');

    if (postButton && newPostContent && feedContent) {
        postButton.addEventListener('click', () => {
            const content = newPostContent.value.trim();
            if (content.length > 0) {
                // 1. Create the new post HTML element
                const newPost = document.createElement('article');
                newPost.classList.add('post');
                newPost.innerHTML = `
                    <div class="post-header">
                        <img src="../assets/img/ProfilePic.png" alt="User Profile" class="post-pfp">
                        <div>
                            <span class="gamertag">CyberSlayer_01</span>
                            <span class="post-meta">posted a highlight • Just now</span>
                        </div>
                    </div>
                    <div class="post-body">
                        <p>${content}</p>
                    </div>
                    <div class="post-actions">
                        <button>👍 0 Upvotes</button>
                        <button>💬 0 Comments</button>
                        <button>🔄 Share</button>
                    </div>
                `;

                // 2. Insert the new post at the top of the feed
                // Find the first post (or the post creator if no posts yet)
                const firstPost = feedContent.querySelector('.post');
                if (firstPost) {
                    feedContent.insertBefore(newPost, firstPost);
                } else {
                    feedContent.appendChild(newPost);
                }

                // 3. Clear the textarea
                newPostContent.value = '';

                // Optional: Alert the user (can be removed for a cleaner UI)
                alert('Highlight posted successfully! (Static Demo)');
            } else {
                alert('Post content cannot be empty!');
            }
        });
    }

    // --- Global Navigation Logic (Simple URL checking for active state) ---

    const navItems = document.querySelectorAll('.nav-item');
    const currentPath = window.location.pathname.split('/').pop();

    navItems.forEach(item => {
        const itemPath = item.getAttribute('href').split('/').pop();
        if (itemPath === currentPath) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
});