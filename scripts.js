function toggleMenu() {
    const menu = document.querySelector(".menu-links");
    const icon = document.querySelector(".hamburger-icon");
    const button = document.querySelector(".hamburger-icon");
    
    if (menu && icon && button) {
        const isOpen = menu.classList.contains("open");
        menu.classList.toggle("open");
        icon.classList.toggle("open");
        
        // Update ARIA attributes for accessibility
        button.setAttribute("aria-expanded", !isOpen);
        
        // Close menu when clicking outside
        if (!isOpen) {
            document.addEventListener("click", closeMenuOnOutsideClick);
        } else {
            document.removeEventListener("click", closeMenuOnOutsideClick);
        }
    }
}


function closeMenuOnOutsideClick(event) {
    const menu = document.querySelector(".menu-links");
    const icon = document.querySelector(".hamburger-icon");
    const button = document.querySelector(".hamburger-icon");
    
    if (menu && !menu.contains(event.target) && !icon.contains(event.target)) {
        menu.classList.remove("open");
        icon.classList.remove("open");
        button.setAttribute("aria-expanded", "false");
        document.removeEventListener("click", closeMenuOnOutsideClick);
    }
}

// Mobile profile toggle function
function toggleProfile() {
    const profileOverlay = document.getElementById("profile-overlay");
    if (profileOverlay) {
        profileOverlay.classList.toggle("open");
    }
}

// Mobile profile scroll handling - fixed logic
function handleMobileProfileScroll() {
    const profileSection = document.querySelector('#profile');
    const profileBtn = document.querySelector('.profile-btn-mobile');
    
    if (!profileBtn) return;
    
    if (window.innerWidth <= 768) {
        if (profileSection) {
            // On index.html - show/hide based on profile section visibility
            const rect = profileSection.getBoundingClientRect();
            const threshold = window.innerHeight * 0.3; // More sensitive threshold
            const isProfileVisible = rect.bottom > threshold;
            
            if (isProfileVisible) {
                profileBtn.classList.remove('visible');
            } else {
                profileBtn.classList.add('visible');
            }
        } else {
            // On other pages (about, news, projects, research) - always show
            profileBtn.classList.add('visible');
        }
    } else {
        // Desktop - hide profile button
        profileBtn.classList.remove('visible');
    }
}


// Theme Management
const ThemeManager = {
  init() {
    const savedTheme = localStorage.getItem('theme');
    const currentHour = new Date().getHours();
    const isNightTime = currentHour < 6 || currentHour >= 18;
    
    console.log('Theme init:', { savedTheme, currentHour, isNightTime });
    
    let theme;
    
    if (savedTheme) {
      // User has manually set a preference
      theme = savedTheme;
      console.log('Using saved theme:', theme);
    } else {
      // Auto-detect based on time
      theme = isNightTime ? 'night' : 'day';
      console.log('Auto-detected theme:', theme);
      // Save the auto-detected theme
      localStorage.setItem('theme', theme);
    }
    
    this.setTheme(theme);
  },

  setTheme(theme) {
    try {
      document.documentElement.setAttribute('data-theme', theme);
      
      // Update all theme icons
      const themeIcons = document.querySelectorAll('#theme-icon, #content-theme-icon');
      themeIcons.forEach(icon => {
        if (icon) {
          icon.textContent = theme === 'night' ? '☀️' : '🌙';
        }
      });

      localStorage.setItem('theme', theme);
      console.log('Theme set to:', theme);
    } catch (error) {
      console.error('Error setting theme:', error);
    }
  },

  toggle() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'night' ? 'day' : 'night';
    this.setTheme(newTheme);
  }
};

// Global functions for backward compatibility
function initTheme() {
  ThemeManager.init();
}

function setTheme(theme) {
  ThemeManager.setTheme(theme);
}

function toggleTheme() {
  ThemeManager.toggle();
}

  
// Auto theme switching based on time
function checkTimeAndUpdateTheme() {
  const savedTheme = localStorage.getItem('theme');
  const currentHour = new Date().getHours();
  const isNightTime = currentHour < 6 || currentHour >= 18;
  const currentTheme = document.documentElement.getAttribute('data-theme');
  
  console.log('Time check:', { savedTheme, currentHour, isNightTime, currentTheme });
  
  // Only auto-switch if user hasn't manually set a preference
  if (!savedTheme) {
    const expectedTheme = isNightTime ? 'night' : 'day';
    if (currentTheme !== expectedTheme) {
      console.log('Auto-switching to:', expectedTheme);
      ThemeManager.setTheme(expectedTheme);
    }
  }
}

// Scroll effect for dynamic name in navigation
function handleScrollEffect() {
  const profileSection = document.getElementById('profile');
  const navLogo = document.getElementById('nav-logo');
  const dynamicName = document.getElementById('dynamic-name');
  
  if (!profileSection || !navLogo || !dynamicName) return;
  
  const profileRect = profileSection.getBoundingClientRect();
  const profileBottom = profileRect.bottom;
  const navHeight = 70; // Height of the navigation bar
  
  // When the profile section starts to go behind the nav bar
  if (profileBottom <= navHeight) {
    // Show dynamic name and hide original logo
    dynamicName.textContent = 'Chia-Chun Lin';
    dynamicName.classList.add('show');
    navLogo.classList.add('hidden');
  } else {
    // Hide dynamic name and show original logo
    dynamicName.classList.remove('show');
    navLogo.classList.remove('hidden');
  }
}


// Test function to check time logic
function testTimeLogic() {
  const currentHour = new Date().getHours();
  const isNightTime = currentHour < 6 || currentHour >= 18;
  console.log('Current time test:', {
    hour: currentHour,
    isNightTime: isNightTime,
    shouldBeNight: isNightTime ? 'YES' : 'NO'
  });
}

// Initialize everything when page loads
document.addEventListener('DOMContentLoaded', function() {
  try {
    // Test time logic
    testTimeLogic();
    
    // Initialize theme
    ThemeManager.init();
    
    // Check time every hour and update theme if needed
    setInterval(checkTimeAndUpdateTheme, 60 * 60 * 1000); // Check every hour
    
    // Event listeners - restored individual handlers
    window.addEventListener('scroll', handleScrollEffect);
    window.addEventListener('scroll', handleMobileProfileScroll);
    window.addEventListener('resize', handleMobileProfileScroll);
    // Removed handleResearchAdvisorLayout - no longer needed
    
    // Initialize tag colors with a small delay to ensure DOM is ready
    setTimeout(initializeTagColors, 100);
    
    // Initial checks
    handleScrollEffect();
    handleMobileProfileScroll();
    
    // Listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    mediaQuery.addEventListener('change', function(e) {
      const savedTheme = localStorage.getItem('theme');
      if (!savedTheme) { // Only auto-switch if user hasn't manually set a preference
        ThemeManager.setTheme(e.matches ? 'night' : 'day');
      }
    });
    
  } catch (error) {
    console.error('Error initializing page:', error);
  }
});

// Email copy functionality
function copyEmail() {
  const email = 'leolincc26@gmail.com';
  
  // Try to use the modern Clipboard API first
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(email).then(() => {
      showCopySuccess();
    }).catch(() => {
      fallbackCopyTextToClipboard(email);
    });
  } else {
    // Fallback for older browsers
    fallbackCopyTextToClipboard(email);
  }
}

function fallbackCopyTextToClipboard(text) {
  const textArea = document.createElement("textarea");
  textArea.value = text;
  
  // Avoid scrolling to bottom
  textArea.style.top = "0";
  textArea.style.left = "0";
  textArea.style.position = "fixed";
  textArea.style.opacity = "0";
  
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  
  try {
    const successful = document.execCommand('copy');
    if (successful) {
      showCopySuccess();
    } else {
      showCopyError();
    }
  } catch (err) {
    showCopyError();
  }
  
  document.body.removeChild(textArea);
}

function showCopySuccess() {
  const btn = document.querySelector('.copy-email-btn');
  const originalContent = btn.innerHTML;
  
  btn.innerHTML = '<i class="fas fa-check"></i>';
  btn.style.color = '#28a745';
  
  setTimeout(() => {
    btn.innerHTML = originalContent;
    btn.style.color = '';
  }, 2000);
}

function showCopyError() {
  const btn = document.querySelector('.copy-email-btn');
  const originalContent = btn.innerHTML;
  
  btn.innerHTML = '<i class="fas fa-times"></i>';
  btn.style.color = '#dc3545';
  
  setTimeout(() => {
    btn.innerHTML = originalContent;
    btn.style.color = '';
  }, 2000);
}

// Individual event handlers - restored for proper functionality

// ===== SIMPLE TAG COLOR SYSTEM =====
// Define skill categories and their colors (保持原顏色配置)
const skillCategories = {
  'Machine Learning & AI': {
    day: { bg: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6', border: '#3b82f6' },
    night: { bg: 'rgba(59, 130, 246, 0.2)', color: '#60a5fa', border: '#60a5fa' }
  },
  'Algorithm Design': {
    day: { bg: 'rgba(190, 24, 93, 0.1)', color: '#be185d', border: '#be185d' },
    night: { bg: 'rgba(190, 24, 93, 0.2)', color: '#ec4899', border: '#ec4899' }
  },
  'Communication & Networks': {
    day: { bg: 'rgba(234, 179, 8, 0.1)', color: '#eab308', border: '#eab308' },
    night: { bg: 'rgba(234, 179, 8, 0.2)', color: '#facc15', border: '#facc15' }
  },
  'Programming': {
    day: { bg: 'rgba(34, 197, 94, 0.1)', color: '#22c55e', border: '#22c55e' },
    night: { bg: 'rgba(34, 197, 94, 0.2)', color: '#4ade80', border: '#4ade80' }
  }
};

// Skill mapping - 重新分類
const skillToCategory = {
  // Machine Learning & AI skills (Blue)
  'Reinforcement Learning': 'Machine Learning & AI',
  'Multi-armed Bandit': 'Machine Learning & AI',
  'Restless Bandit': 'Machine Learning & AI',
  'Adversarial Bandit': 'Machine Learning & AI',
  'Markov Decision Processes': 'Machine Learning & AI',
  
  // Algorithm Design skills (Pink)
  'Change Detection': 'Algorithm Design',
  'Optimization': 'Algorithm Design',
  'Resource Allocation': 'Algorithm Design',
  'Mathematical Analysis': 'Algorithm Design',
  'Non-stationary Environment': 'Algorithm Design',
  'Image Processing': 'Algorithm Design',
  'Image Compression': 'Algorithm Design',
  'Huffman Code': 'Algorithm Design',
  
  // Communication & Networks skills (Yellow)
  'Communication Systems': 'Communication & Networks',
  'Wireless Communication': 'Communication & Networks',
  'Queueing Theory': 'Communication & Networks',
  'Digital Signal Processing': 'Communication & Networks',
  'Coding Theory': 'Communication & Networks',
  'Stochastic Processes': 'Communication & Networks',
  'Network Protocols': 'Communication & Networks',
  'Signal Processing': 'Communication & Networks',
  'Data Transmission': 'Communication & Networks',
  
  // Programming skills (Green) - 只放程式語言
  'Python': 'Programming',
  'C': 'Programming',
  'MATLAB': 'Programming',
  'Data Structure': 'Programming',
};

function initializeTagColors() {
  // Get all tags in education, research, and projects sections
  const allTags = document.querySelectorAll('.education-tags .tag, .research-tags .tag, .project-tags .tag');
  
  allTags.forEach(tag => {
    const tagText = tag.textContent.trim();
    const category = skillToCategory[tagText];
    
    if (category && skillCategories[category]) {
      applyTagColor(tag, category);
    }
  });
  
  // Update skills section with actual used tags
  updateSkillsSection();
}

function updateSkillsSection() {
  // Get all unique tags from education, research, and projects
  const allTags = document.querySelectorAll('.education-tags .tag, .research-tags .tag, .project-tags .tag');
  const usedTags = new Set();
  
  allTags.forEach(tag => {
    usedTags.add(tag.textContent.trim());
  });
  
  // Group tags by category
  const tagsByCategory = {
    'Machine Learning & AI': [],
    'Algorithm Design': [],
    'Communication & Networks': [],
    'Programming': []
  };
  
  usedTags.forEach(tagText => {
    const category = skillToCategory[tagText];
    if (category && tagsByCategory[category]) {
      tagsByCategory[category].push(tagText);
    }
  });
  
  // Update each skill category with actual used tags
  const skillCategories = document.querySelectorAll('.skill-category');
  skillCategories.forEach((category, index) => {
    const categoryNames = ['Machine Learning & AI', 'Algorithm Design', 'Communication & Networks', 'Programming'];
    const categoryName = categoryNames[index];
    const usedTagsInCategory = tagsByCategory[categoryName] || [];
    
    const skillTagsContainer = category.querySelector('.skill-tags');
    if (skillTagsContainer && usedTagsInCategory.length > 0) {
      // Clear existing tags
      skillTagsContainer.innerHTML = '';
      
      // Add all actual used tags (no limit for skills section)
      usedTagsInCategory.forEach(tagText => {
        const tagElement = document.createElement('span');
        tagElement.className = 'skill-tag';
        tagElement.textContent = tagText;
        
        // Apply the correct color to the skill tag
        const tagCategory = skillToCategory[tagText];
        if (tagCategory) {
          applyTagColor(tagElement, tagCategory);
        }
        
        skillTagsContainer.appendChild(tagElement);
      });
    }
  });
}

function applyTagColor(tag, category) {
  const isNightMode = document.documentElement.getAttribute('data-theme') === 'night';
  const colors = isNightMode ? skillCategories[category].night : skillCategories[category].day;
  
  // Use !important to override any CSS
  tag.style.setProperty('background', colors.bg, 'important');
  tag.style.setProperty('color', colors.color, 'important');
  tag.style.setProperty('border-color', colors.border, 'important');
  tag.style.setProperty('border', `1px solid ${colors.border}`, 'important');
}

// Update tag colors when theme changes
function updateTagColors() {
  const allTags = document.querySelectorAll('.education-tags .tag, .research-tags .tag, .project-tags .tag');
  
  allTags.forEach(tag => {
    const tagText = tag.textContent.trim();
    const category = skillToCategory[tagText];
    
    if (category && skillCategories[category]) {
      applyTagColor(tag, category);
    }
  });
  
  // Update skills section with actual used tags
  updateSkillsSection();
}

// Listen for theme changes
document.addEventListener('themeChanged', updateTagColors);