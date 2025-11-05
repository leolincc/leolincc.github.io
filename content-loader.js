// Content Loader for Index Page
// Loads recent news, selected research, and selected projects
// Also loads profile template for all pages

class ContentLoader {
    constructor() {
        this.init();
    }

    init() {
        document.addEventListener('DOMContentLoaded', () => {
            this.loadProfile();
            this.loadFeaturedContent();
        });
    }

    async loadProfile() {
        try {
            const response = await fetch('profile-template.html');
            const html = await response.text();
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, 'text/html');
            
            // Load sidebar profile
            const sidebarTemplate = doc.querySelector('aside.sidebar');
            const sidebarPlaceholder = document.querySelector('#profile-sidebar-placeholder');
            if (sidebarTemplate && sidebarPlaceholder) {
                sidebarPlaceholder.outerHTML = sidebarTemplate.outerHTML;
            }
            
            // Load mobile profile overlay content (keep overlay structure)
            // Find profile-info that is not inside sidebar or profile-content
            const allProfileInfo = doc.querySelectorAll('.profile-info');
            let overlayContentTemplate = null;
            for (const profileInfo of allProfileInfo) {
                if (!profileInfo.closest('aside.sidebar') && !profileInfo.closest('.profile-content')) {
                    overlayContentTemplate = profileInfo;
                    break;
                }
            }
            const overlayPlaceholder = document.querySelector('#profile-overlay-placeholder');
            if (overlayContentTemplate && overlayPlaceholder) {
                overlayPlaceholder.innerHTML = overlayContentTemplate.outerHTML;
            }
            
            // Load main content profile section (for index.html)
            const profileContentTemplate = doc.querySelector('.profile-content');
            const profileContentPlaceholder = document.querySelector('#profile-content-placeholder');
            if (profileContentTemplate && profileContentPlaceholder) {
                profileContentPlaceholder.outerHTML = profileContentTemplate.outerHTML;
            }
        } catch (error) {
            console.error('Error loading profile:', error);
        }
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
