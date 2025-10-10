function toggleMenu() {
    const menu = document.querySelector(".menu-links");
    const icon = document.querySelector(".hamburger-icon");
    if (menu && icon) {
        menu.classList.toggle("open");
        icon.classList.toggle("open");
    }
}

// Theme Management
function initTheme() {
  const savedTheme = localStorage.getItem('theme');
  const currentHour = new Date().getHours();
  const isNightTime = currentHour < 6 || currentHour > 18;
  
  let theme;
  
  if (savedTheme) {
    // User has manually set a preference
    theme = savedTheme;
  } else {
    // Auto-detect based on time
    theme = isNightTime ? 'night' : 'day';
  }
  
  setTheme(theme);
}

function setTheme(theme) {
  console.log('Setting theme to:', theme);
  document.documentElement.setAttribute('data-theme', theme);
  const themeIcon = document.getElementById('theme-icon');
  const profileThemeIcon = document.getElementById('profile-theme-icon');

  if (themeIcon) {
    if (theme === 'night') {
      themeIcon.textContent = '☀️';
    } else {
      themeIcon.textContent = '🌙';
    }
  }

  if (profileThemeIcon) {
    if (theme === 'night') {
      profileThemeIcon.textContent = '☀️';
    } else {
      profileThemeIcon.textContent = '🌙';
    }
  }

  localStorage.setItem('theme', theme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'night' ? 'day' : 'night';
  console.log('Toggling theme from', currentTheme, 'to', newTheme);
  setTheme(newTheme);
}
  
// Auto theme switching based on time
function checkTimeAndUpdateTheme() {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) return; // Don't auto-switch if user has manually set a preference
  
  const currentHour = new Date().getHours();
  const isNightTime = currentHour < 6 || currentHour > 18;
  const currentTheme = document.documentElement.getAttribute('data-theme');
  
  if (isNightTime && currentTheme !== 'night') {
    setTheme('night');
  } else if (!isNightTime && currentTheme !== 'day') {
    setTheme('day');
  }
}
  
  // Initialize theme when page loads
  document.addEventListener('DOMContentLoaded', function() {
    initTheme();
    
    // Check time every hour and update theme if needed
    setInterval(checkTimeAndUpdateTheme, 60 * 60 * 1000); // Check every hour
  });
  
// Listen for system theme changes
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
  const savedTheme = localStorage.getItem('theme');
  if (!savedTheme) { // Only auto-switch if user hasn't manually set a preference
    setTheme(e.matches ? 'night' : 'day');
  }
});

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
  
  // Add scroll event listener
  window.addEventListener('scroll', handleScrollEffect);
  
  // Initial check
  handleScrollEffect();