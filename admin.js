// Load data from localStorage
function getNews() {
    return JSON.parse(localStorage.getItem('news')) || [];
}

function getImages() {
    return JSON.parse(localStorage.getItem('images')) || [];
}

function getVideos() {
    return JSON.parse(localStorage.getItem('videos')) || [];
}

// Save data to localStorage
function saveNews(news) {
    localStorage.setItem('news', JSON.stringify(news));
}

function saveImages(images) {
    localStorage.setItem('images', JSON.stringify(images));
}

function saveVideos(videos) {
    localStorage.setItem('videos', JSON.stringify(videos));
}

// Tab switching
document.querySelectorAll('.admin-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.admin-panel').forEach(p => p.classList.remove('active'));
        
        tab.classList.add('active');
        document.getElementById(tab.dataset.panel + 'Panel').classList.add('active');
    });
});

// News Form
document.getElementById('newsForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const news = getNews();
    const newArticle = {
        id: Date.now(),
        title: document.getElementById('newsTitle').value,
        category: document.getElementById('newsCategory').value,
        date: document.getElementById('newsDate').value,
        description: document.getElementById('newsDescription').value,
        link: document.getElementById('newsLink').value
    };
    
    news.unshift(newArticle);
    saveNews(news);
    
    renderNewsList();
    e.target.reset();
    alert('News article added successfully!');
});

// Render News List
function renderNewsList() {
    const newsList = document.getElementById('newsList');
    const news = getNews();
    
    if (news.length === 0) {
        newsList.innerHTML = '<p class="no-data">No news articles yet.</p>';
        return;
    }
    
    newsList.innerHTML = news.map(article => `
        <div class="admin-list-item">
            <div>
                <h4>${article.title}</h4>
                <span>${article.category} • ${article.date}</span>
            </div>
            <button class="delete-btn" onclick="deleteNews(${article.id})">Delete</button>
        </div>
    `).join('');
}

// Delete News
function deleteNews(id) {
    if (confirm('Are you sure you want to delete this news article?')) {
        const news = getNews().filter(n => n.id !== id);
        saveNews(news);
        renderNewsList();
    }
}

// Image Form
document.getElementById('imageForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const fileInput = document.getElementById('imageFile');
    const file = fileInput.files[0];
    
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            const images = getImages();
            const newImage = {
                id: Date.now(),
                title: document.getElementById('imageTitle').value,
                description: document.getElementById('imageDescription').value,
                src: event.target.result
            };
            
            images.unshift(newImage);
            saveImages(images);
            renderImagesList();
            e.target.reset();
            alert('Image uploaded successfully!');
        };
        reader.readAsDataURL(file);
    }
});

// Render Images List
function renderImagesList() {
    const imagesList = document.getElementById('imagesList');
    const images = getImages();
    
    if (images.length === 0) {
        imagesList.innerHTML = '<p class="no-data">No images yet.</p>';
        return;
    }
    
    imagesList.innerHTML = images.map(image => `
        <div class="admin-grid-item">
            <img src="${image.src}" alt="${image.title}">
            <div class="admin-grid-item-content">
                <h4>${image.title}</h4>
                <p>${image.description}</p>
            </div>
            <button class="delete-btn" onclick="deleteImage(${image.id})">Delete</button>
        </div>
    `).join('');
}

// Delete Image
function deleteImage(id) {
    if (confirm('Are you sure you want to delete this image?')) {
        const images = getImages().filter(img => img.id !== id);
        saveImages(images);
        renderImagesList();
    }
}

// Video Type Toggle
document.getElementById('videoType').addEventListener('change', (e) => {
    const fileGroup = document.getElementById('videoFileGroup');
    const embedGroup = document.getElementById('videoEmbedGroup');
    
    if (e.target.value === 'embed') {
        fileGroup.style.display = 'none';
        embedGroup.style.display = 'block';
        document.getElementById('videoFile').required = false;
        document.getElementById('videoEmbed').required = true;
    } else {
        fileGroup.style.display = 'block';
        embedGroup.style.display = 'none';
        document.getElementById('videoFile').required = true;
        document.getElementById('videoEmbed').required = false;
    }
});

// Video Form
document.getElementById('videoForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const videos = getVideos();
    const videoType = document.getElementById('videoType').value;
    
    let newVideo = {
        id: Date.now(),
        title: document.getElementById('videoTitle').value,
        description: document.getElementById('videoDescription').value
    };
    
    if (videoType === 'embed') {
        newVideo.embed = document.getElementById('videoEmbed').value;
        newVideo.src = '';
    } else {
        const fileInput = document.getElementById('videoFile');
        const file = fileInput.files[0];
        
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                newVideo.src = event.target.result;
                newVideo.embed = '';
                
                videos.unshift(newVideo);
                saveVideos(videos);
                renderVideosList();
                e.target.reset();
                alert('Video added successfully!');
            };
            reader.readAsDataURL(file);
            return;
        }
    }
    
    videos.unshift(newVideo);
    saveVideos(videos);
    renderVideosList();
    e.target.reset();
    alert('Video added successfully!');
});

// Render Videos List
function renderVideosList() {
    const videosList = document.getElementById('videosList');
    const videos = getVideos();
    
    if (videos.length === 0) {
        videosList.innerHTML = '<p class="no-data">No videos yet.</p>';
        return;
    }
    
    videosList.innerHTML = videos.map(video => `
        <div class="admin-grid-item">
            ${video.embed 
                ? `<iframe src="${video.embed}" frameborder="0" allowfullscreen></iframe>`
                : `<video controls src="${video.src}"></video>`
            }
            <div class="admin-grid-item-content">
                <h4>${video.title}</h4>
                <p>${video.description}</p>
            </div>
            <button class="delete-btn" onclick="deleteVideo(${video.id})">Delete</button>
        </div>
    `).join('');
}

// Delete Video
function deleteVideo(id) {
    if (confirm('Are you sure you want to delete this video?')) {
        const videos = getVideos().filter(v => v.id !== id);
        saveVideos(videos);
        renderVideosList();
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    renderNewsList();
    renderImagesList();
    renderVideosList();
});
