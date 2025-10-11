// Content Loader for Index Page
// Loads recent news, selected research, and selected projects

class ContentLoader {
    constructor() {
        this.init();
    }

    init() {
        document.addEventListener('DOMContentLoaded', () => {
            this.loadFeaturedContent();
        });
    }

    async loadFeaturedContent() {
        try {
            await this.loadRecentNews();
            await this.loadSelectedResearch();
            await this.loadSelectedProjects();
        } catch (error) {
            console.error('Error loading featured content:', error);
        }
    }

    async loadRecentNews() {
        try {
            const response = await fetch('news.html');
            const html = await response.text();
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, 'text/html');
            
            const newsItems = doc.querySelectorAll('.news-item');
            const recentNews = Array.from(newsItems).slice(0, 5); // Get first 5 items
            
            const container = document.getElementById('featured-news');
            if (container) {
                container.innerHTML = recentNews.map(item => item.outerHTML).join('');
            }
        } catch (error) {
            console.error('Error loading recent news:', error);
        }
    }

    async loadSelectedResearch() {
        try {
            const response = await fetch('research.html');
            const html = await response.text();
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, 'text/html');
            
            const researchItems = doc.querySelectorAll('.research-item');
            // Filter for selected/featured research (you can add a data-featured attribute)
            const selectedResearch = Array.from(researchItems).filter(item => 
                item.hasAttribute('data-featured') || 
                item.querySelector('.research-tags')?.textContent.includes('Featured')
            );
            
            const container = document.getElementById('featured-research');
            if (container) {
                if (selectedResearch.length > 0) {
                    container.innerHTML = selectedResearch.map(item => item.outerHTML).join('');
                } else {
                    // If no featured research, show first 2 items
                    const firstTwo = Array.from(researchItems).slice(0, 2);
                    container.innerHTML = firstTwo.map(item => item.outerHTML).join('');
                }
            }
        } catch (error) {
            console.error('Error loading selected research:', error);
        }
    }

    async loadSelectedProjects() {
        try {
            const response = await fetch('projects.html');
            const html = await response.text();
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, 'text/html');
            
            const projectItems = doc.querySelectorAll('.project-item');
            // Filter for selected/featured projects
            const selectedProjects = Array.from(projectItems).filter(item => 
                item.hasAttribute('data-featured') || 
                item.querySelector('.project-links')?.textContent.includes('Featured')
            );
            
            const container = document.getElementById('featured-projects');
            if (container) {
                if (selectedProjects.length > 0) {
                    container.innerHTML = selectedProjects.map(item => item.outerHTML).join('');
                } else {
                    // If no featured projects, show first 2 items
                    const firstTwo = Array.from(projectItems).slice(0, 2);
                    container.innerHTML = firstTwo.map(item => item.outerHTML).join('');
                }
            }
        } catch (error) {
            console.error('Error loading selected projects:', error);
        }
    }
}

// Initialize content loader
new ContentLoader();
