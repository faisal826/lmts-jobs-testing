document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('nav ul li a, .logo');
  const views = document.querySelectorAll('.view');

  // Theme Toggle Logic
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      if (currentTheme === 'light') {
        document.documentElement.removeAttribute('data-theme');
        themeToggle.textContent = '☀️ Light Mode';
      } else {
        document.documentElement.setAttribute('data-theme', 'light');
        themeToggle.textContent = '🌙 Dark Mode';
      }
    });
  }

  // Handle Navigation
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetView = e.target.getAttribute('data-view') || 'home';
      
      // Update active nav
      document.querySelectorAll('nav ul li a').forEach(nav => nav.classList.remove('active'));
      if(e.target.tagName === 'A') e.target.classList.add('active');

      // Update active view
      views.forEach(view => {
        view.classList.remove('active');
        if (view.id === targetView) {
          view.classList.add('active');
        }
      });
      window.scrollTo(0,0);
    });
  });

  // Handle Prep Tabs
  const prepTabs = document.querySelectorAll('.prep-tab');
  const prepContents = document.querySelectorAll('.prep-content');
  
  prepTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetCategory = tab.getAttribute('data-category');
      
      prepTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      prepContents.forEach(content => {
        content.classList.remove('active');
        if(content.id === `prep-${targetCategory}`) {
          content.classList.add('active');
        }
      });
    });
  });

  // Handle DSA Topic Expanding
  const topicRows = document.querySelectorAll('.topic-row');
  topicRows.forEach(row => {
    const btn = row.querySelector('.btn-outline');
    const targetTable = document.getElementById(btn.getAttribute('data-target'));
    
    btn.addEventListener('click', () => {
      if(targetTable.style.display === 'block') {
        targetTable.style.display = 'none';
        btn.textContent = 'Solve';
      } else {
        targetTable.style.display = 'block';
        btn.textContent = 'Hide';
      }
    });

    // Animate progress bar slightly
    setTimeout(() => {
      const bar = row.querySelector('.progress-bar');
      const targetWidth = bar.getAttribute('data-progress');
      bar.style.width = targetWidth + '%';
    }, 500);
  });
});

// Navigation from Home Buttons
function navigateTo(viewId) {
    document.querySelector(`nav ul li a[data-view="${viewId}"]`).click();
}
