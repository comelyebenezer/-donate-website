// Sample data for initial load
const sampleNews = [
    {
        id: 1,
        title: "Emergency Response in Crisis Areas",
        category: "Appeal",
        date: "2026-04-15",
        description: "Thousands of children need immediate assistance. Join us in providing life-saving support to those affected by conflict and natural disasters."
    },
    {
        id: 2,
        title: "New Education Program Launches",
        category: "Report",
        date: "2026-04-10",
        description: "Our latest report shows significant progress in global education access. Learn about the initiatives bringing schools to remote communities."
    },
    {
        id: 3,
        title: "Healthcare Services Expanded",
        category: "Press",
        date: "2026-04-05",
        description: "New vaccination centers opened across 50 countries, reaching millions of children with life-saving vaccines."
    }
];

const sampleImages = [
    {
        id: 1,
        title: "Children in School",
        description: "Students benefiting from our education programs",
        src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='250'%3E%3Crect fill='%23e81d76' width='400' height='250'/%3E%3Ctext fill='white' font-size='20' x='50%25' y='50%25' text-anchor='middle'%3EImage 1%3C/text%3E%3C/svg%3E"
    },
    {
        id: 2,
        title: "Medical Camp",
        description: "Healthcare workers providing care",
        src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='250'%3E%3Crect fill='%231a1a2e' width='400' height='250'/%3E%3Ctext fill='white' font-size='20' x='50%25' y='50%25' text-anchor='middle'%3EImage 2%3C/text%3E%3C/svg%3E"
    },
    {
        id: 3,
        title: "Clean Water Project",
        description: "Building wells in rural communities",
        src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='250'%3E%3Crect fill='%2300b4d8' width='400' height='250'/%3E%3Ctext fill='white' font-size='20' x='50%25' y='50%25' text-anchor='middle'%3EImage 3%3C/text%3E%3C/svg%3E"
    }
];

const sampleVideos = [
    {
        id: 1,
        title: "Our Mission in Action",
        description: "See how we help children around the world",
        embed: "https://www.youtube.com/embed/dQw4w9WgXcQ"
    }
];

// Initialize data in localStorage if not present
function initializeData() {
    if (!localStorage.getItem('news')) {
        localStorage.setItem('news', JSON.stringify(sampleNews));
    }
    if (!localStorage.getItem('images')) {
        localStorage.setItem('images', JSON.stringify(sampleImages));
    }
    if (!localStorage.getItem('videos')) {
        localStorage.setItem('videos', JSON.stringify(sampleVideos));
    }
}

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

// Render News
function renderNews() {
    const newsGrid = document.getElementById('newsGrid');
    const news = getNews();

    if (news.length === 0) {
        newsGrid.innerHTML = '<p class="no-data">No news articles yet. <a href="admin.html">Add some</a>.</p>';
        return;
    }

    newsGrid.innerHTML = news.map(article => `
        <div class="news-card">
            <div class="news-card-content">
                <span class="news-category">${article.category}</span>
                <span class="news-date">${formatDate(article.date)}</span>
                <h3>${article.title}</h3>
                <p>${article.description}</p>
                ${article.link ? `<a href="${article.link}" class="news-link" target="_blank">Read more →</a>` : ''}
            </div>
        </div>
    `).join('');
}

// Render Media (Images)
function renderMedia() {
    const mediaGrid = document.getElementById('mediaGrid');
    const images = getImages();

    if (images.length === 0) {
        mediaGrid.innerHTML = '<p class="no-data">No images yet. <a href="admin.html">Add some</a>.</p>';
        return;
    }

    mediaGrid.innerHTML = images.map(image => `
        <div class="media-item">
            <img src="${image.src}" alt="${image.title}">
            <div class="media-item-content">
                <h3>${image.title}</h3>
                <p>${image.description}</p>
            </div>
        </div>
    `).join('');
}

// Render Videos
function renderVideos() {
    const videosGrid = document.getElementById('videosGrid');
    const videos = getVideos();

    if (videos.length === 0) {
        videosGrid.innerHTML = '<p class="no-data">No videos yet. <a href="admin.html">Add some</a>.</p>';
        return;
    }

    videosGrid.innerHTML = videos.map(video => `
        <div class="video-card">
            ${video.embed 
                ? `<iframe src="${video.embed}" frameborder="0" allowfullscreen></iframe>`
                : `<video controls src="${video.src}"></video>`
            }
            <div class="video-card-content">
                <h3>${video.title}</h3>
                <p>${video.description}</p>
            </div>
        </div>
    `).join('');
}

// Format date
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Tab functionality
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const tab = btn.dataset.tab;
        const mediaGrid = document.getElementById('mediaGrid');
        
        if (tab === 'images') {
            renderMedia();
        } else if (tab === 'videos') {
            const videos = getVideos();
            mediaGrid.innerHTML = videos.map(video => `
                <div class="media-item">
                    ${video.embed 
                        ? `<iframe src="${video.embed}" frameborder="0" allowfullscreen style="width:100%;height:250px;"></iframe>`
                        : `<video controls src="${video.src}" style="width:100%;height:250px;"></video>`
                    }
                    <div class="media-item-content">
                        <h3>${video.title}</h3>
                        <p>${video.description}</p>
                    </div>
                </div>
            `).join('');
        }
    });
});

// Contact form
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    e.target.reset();
});

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initializeData();
    renderNews();
    renderMedia();
    renderVideos();
});
