// Add loading class to body to hide content initially
document.body.classList.add('loading');

// Load Navbar and Footer components
document.addEventListener('DOMContentLoaded', function() {
  let navbarLoaded = false;
  let footerLoaded = false;
  
  // Function to check if both components are loaded
  function checkAllLoaded() {
    if (navbarLoaded && footerLoaded) {
      // Remove loading class and add loaded class to show content
      document.body.classList.remove('loading');
      document.body.classList.add('loaded');
    }
  }
  
  // Determine the correct path based on current location
  const isInSubfolder = window.location.pathname.includes('/blogs/');
  const pathPrefix = isInSubfolder ? '../' : '';
  
  // Load Navbar
  fetch(pathPrefix + 'navbar.html')
    .then(response => response.text())
    .then(data => {
      document.getElementById('navbar-placeholder').innerHTML = data;
      
      // Fix paths in navbar if in subfolder
      if (isInSubfolder) {
        const navbar = document.getElementById('navbar-placeholder');
        
        // Fix logo image src
        const logoImg = navbar.querySelector('.logo img');
        if (logoImg) {
          logoImg.src = '../' + logoImg.getAttribute('src');
        }
        
        // Fix all links that don't start with http, #
        const links = navbar.querySelectorAll('a[href]');
        links.forEach(link => {
          const href = link.getAttribute('href');
          if (href && !href.startsWith('http') && !href.startsWith('#') && !href.startsWith('../')) {
            if (href.startsWith('blogs/')) {
              // Remove blogs/ prefix since we're already in blogs folder
              link.setAttribute('href', href.replace('blogs/', ''));
            } else {
              // Add ../ prefix for other links
              link.setAttribute('href', '../' + href);
            }
          }
        });
      }
      
      // Re-initialize mobile menu after navbar is loaded
      initializeMobileMenu();
      navbarLoaded = true;
      checkAllLoaded();
    })
    .catch(error => {
      console.error('Error loading navbar:', error);
      navbarLoaded = true;
      checkAllLoaded();
    });

  // Load Footer
  fetch(pathPrefix + 'footer.html')
    .then(response => response.text())
    .then(data => {
      document.getElementById('footer-placeholder').innerHTML = data;
      
      // Fix paths in footer if in subfolder
      if (isInSubfolder) {
        const footer = document.getElementById('footer-placeholder');
        
        // Fix footer logo image src
        const footerLogo = footer.querySelector('.footer-logo img');
        if (footerLogo) {
          footerLogo.src = '../' + footerLogo.getAttribute('src');
        }
        
        // Fix all links that don't start with http, #, mailto:, tel:
        const links = footer.querySelectorAll('a[href]');
        links.forEach(link => {
          const href = link.getAttribute('href');
          if (href && !href.startsWith('http') && !href.startsWith('#') && !href.startsWith('mailto:') && !href.startsWith('tel:') && !href.startsWith('../')) {
            link.setAttribute('href', '../' + href);
          }
        });
      }
      
      // Initialize newsletter form after footer is loaded
      setTimeout(() => {
        if (typeof window.initFooterNewsletter === 'function') {
          window.initFooterNewsletter();
        }
      }, 100);
      
      footerLoaded = true;
      checkAllLoaded();
    })
    .catch(error => {
      console.error('Error loading footer:', error);
      footerLoaded = true;
      checkAllLoaded();
    });
});

// Initialize mobile menu functionality
function initializeMobileMenu() {
  const hamburgerButton = document.querySelector('.hamburger-button');
  const mobileMenu = document.querySelector('.mobile-menu');
  
  if (hamburgerButton && mobileMenu) {
    hamburgerButton.addEventListener('click', () => {
      mobileMenu.classList.toggle('active');
    });
  }
}
