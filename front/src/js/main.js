const API_URL = "http://127.0.0.1:8000";

// Helper to get a cookie by name
function getCookie(name) {
    let value = "; " + document.cookie;
    let parts = value.split("; " + name + "=");
    if (parts.length === 2) return parts.pop().split(";").shift();
}

document.addEventListener('DOMContentLoaded', () => {
    
    // --- AUTH GUARD ---
    // If on feed or profile, check if cookie exists. If not, kick to login.
    const protectedPages = ['feed.html', 'profile.html', 'friends.html'];
    const currentPage = window.location.pathname.split('/').pop();
    
    if (protectedPages.includes(currentPage) && !getCookie('id')) {
        window.location.replace("login.html");
    }

    // --- LOGIN LOGIC ---
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const data = {
                username: document.getElementById('username').value,
                password: document.getElementById('password').value
            };

            // --- Inside LOGIN LOGIC in main.js ---
            axios.post(`${API_URL}/Users/login`, data)
                .then(res => {
                    if (res.data) {
                        // Updated cookie line for better compatibility
                        document.cookie = `id=${res.data}; path=/; SameSite=Lax`;
            
                        // Log it so you can see if it happened in the console
                        console.log("Cookie set for User ID:", res.data);
            
                        window.location.replace("feed.html");
                    } else {
                        alert("Invalid Credentials");
                    }
                })
        });
    }

    // --- SIGNUP LOGIC ---
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const data = {
                username: document.getElementById('new-username').value,
                email: document.getElementById('email').value,
                password: document.getElementById('new-password').value
            };

            axios.post(`${API_URL}/Users/signup`, data)
                .then(() => {
                    alert("Account Created! Please Login.");
                    window.location.replace("login.html");
                });
        });
    }

    // --- FEED LOADING ---
    const feedContent = document.querySelector('.feed-content');
    if (feedContent && currentPage === 'feed.html') {
        axios.get(`${API_URL}/Posts`)
            .then(res => {
                const posts = res.data;
                posts.forEach(post => {
                    const postEl = document.createElement('article');
                    postEl.className = 'post';
                    postEl.innerHTML = `
                        <div class="post-header">
                            <span class="gamertag">${post.gamertag}</span>
                        </div>
                        <div class="post-body"><p>${post.content}</p></div>
                    `;
                    feedContent.appendChild(postEl);
                });
            });
    }

    // --- POSTING LOGIC ---
    const postBtn = document.getElementById('postButton');
    if (postBtn) {
        postBtn.addEventListener('click', () => {
            const content = document.getElementById('newPostContent').value;
            const userId = getCookie('id');

            // We first get the user's gamertag to include in the post
            axios.get(`${API_URL}/Users/${userId}`)
                .then(userRes => {
                    const postData = {
                        userid: parseInt(userId),
                        content: content,
                        gamertag: userRes.data.username
                    };
                    return axios.post(`${API_URL}/Posts`, postData);
                })
                .then(() => location.reload()); // Refresh to see new post
        });
    }

    // --- PROFILE LOADING ---
    const userGamertagEl = document.getElementById('userGamertag');
    if (userGamertagEl && currentPage === 'profile.html') {
        const userId = getCookie('id');

        if (userId) {
            axios.get(`${API_URL}/Users/${userId}`)
                .then(res => {
                    // Update the Header with the real Gamertag from DB
                    userGamertagEl.innerText = res.data.username;
                })
                .catch(err => console.error("Could not fetch user profile", err));
        }
    }
});