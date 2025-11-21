document.addEventListener('DOMContentLoaded', function() {
    // Get the post ID from the URL
    const urlParams = new URLSearchParams(window.location.search);
    const postId = urlParams.get('id');
    
    if (postId) {
        loadPostContent(postId);
    }
    
    // Load recent posts in sidebar and footer
    loadRecentPosts(postId);
});

function loadPostContent(postId) {
    const post = getPostById(postId);
    
    if (post) {
        // Update post content
        document.getElementById('post-title').textContent = post.title;
        document.getElementById('post-date').textContent = post.date;
        document.getElementById('post-category').textContent = post.category;
        document.getElementById('post-category').href = `/category/${post.category.toLowerCase()}`;
        
        const featuredImage = document.getElementById('post-featured-image');
        featuredImage.src = post.featuredImage;
        featuredImage.alt = post.title;
        
        document.getElementById('post-body').innerHTML = post.content;
    } else {
        // Post not found - redirect to blog listing or show error
        window.location.href = '/blog';
    }
}

function loadRecentPosts(excludePostId = null) {
    const recentPosts = getRecentPosts(excludePostId);
    const recentPostsContainer = document.getElementById('recent-posts');
    const footerRecentPostsContainer = document.getElementById('footer-recent-posts');
    
    if (recentPostsContainer) {
        recentPostsContainer.innerHTML = recentPosts.map(post => `
            <div class="recent-post-item">
                <div class="post-thumb">
                    <a href="post-detail.html?id=${post.id}">
                        <img src="${post.featuredImage}" alt="${post.title}">
                    </a>
                </div>
                <div class="post-info">
                    <h4 class="post-title"><a href="post-detail.html?id=${post.id}">${post.title}</a></h4>
                    <span class="post-date">${post.date}</span>
                </div>
            </div>
        `).join('');
    }
    
    if (footerRecentPostsContainer) {
        footerRecentPostsContainer.innerHTML = recentPosts.map(post => `
            <div class="news-item">
                <div class="news-thumb">
                    <a href="post-detail.html?id=${post.id}">
                        <img src="${post.featuredImage}" alt="${post.title}">
                    </a>
                </div>
                <div class="news-info">
                    <h4 class="news-title"><a href="post-detail.html?id=${post.id}">${post.title}</a></h4>
                    <span class="author">monamedia</span>
                </div>
            </div>
        `).join('');
    }
}
