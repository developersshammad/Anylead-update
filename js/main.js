// Enhanced FAQ Accordion with Smooth Animations and Delays
document.addEventListener('DOMContentLoaded', () => {
  const faqItems = document.querySelectorAll('.faq-item');
  let activeTimeout;

  // Initialize all FAQ items as closed
  faqItems.forEach(faqItem => {
    const answer = faqItem.querySelector('.faq-answer');
    answer.style.maxHeight = '0';
  });

  faqItems.forEach(faqItem => {
    const question = faqItem.querySelector('.faq-question');
    const answer = faqItem.querySelector('.faq-answer');
    let hoverTimeout;
    
    // Click event with enhanced animation
    question.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      
      clearTimeout(activeTimeout);
      
      const isActive = faqItem.classList.contains('active');
      
      // Close all FAQ items first
      faqItems.forEach(item => {
        if (item !== faqItem) {
          item.classList.remove('active');
          const otherBtn = item.querySelector('.faq-question');
          const otherAnswer = item.querySelector('.faq-answer');
          otherBtn.setAttribute('aria-expanded', 'false');
          otherAnswer.style.maxHeight = '0';
        }
      });
      
      // Toggle current item with smooth animation
      if (!isActive) {
        faqItem.classList.add('active');
        question.setAttribute('aria-expanded', 'true');
        
        // Use requestAnimationFrame for smooth height transition
        requestAnimationFrame(() => {
          answer.style.maxHeight = answer.scrollHeight + 'px';
        });
      } else {
        faqItem.classList.remove('active');
        question.setAttribute('aria-expanded', 'false');
        answer.style.maxHeight = '0';
      }
    });

    // Expand on hover
    faqItem.addEventListener('mouseenter', () => {
      clearTimeout(hoverTimeout);
      clearTimeout(activeTimeout);
      
      // Close all other FAQ items
      faqItems.forEach(item => {
        if (item !== faqItem) {
          item.classList.remove('active');
          const otherBtn = item.querySelector('.faq-question');
          const otherAnswer = item.querySelector('.faq-answer');
          otherBtn.setAttribute('aria-expanded', 'false');
          otherAnswer.style.maxHeight = '0';
        }
      });
      
      // Expand current item
      hoverTimeout = setTimeout(() => {
        faqItem.classList.add('active');
        question.setAttribute('aria-expanded', 'true');
        requestAnimationFrame(() => {
          answer.style.maxHeight = answer.scrollHeight + 'px';
        });
      }, 200);
    });

    // Collapse on mouse leave
    faqItem.addEventListener('mouseleave', () => {
      clearTimeout(hoverTimeout);
      
      hoverTimeout = setTimeout(() => {
        faqItem.classList.remove('active');
        question.setAttribute('aria-expanded', 'false');
        answer.style.maxHeight = '0';
      }, 200);
    });
  });

  // Close FAQ when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.faq-item')) {
      faqItems.forEach(item => {
        item.classList.remove('active');
        const btn = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        btn.setAttribute('aria-expanded', 'false');
        answer.style.maxHeight = '0';
      });
    }
  });
});

// Mobile Menu
document.addEventListener('DOMContentLoaded', () => {
  const hamburgerButton = document.querySelector('.hamburger-button');
  const mobileMenu = document.querySelector('.mobile-menu');

  if (hamburgerButton && mobileMenu) {
    hamburgerButton.addEventListener('click', () => {
      mobileMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!mobileMenu.contains(e.target) && !hamburgerButton.contains(e.target)) {
        mobileMenu.classList.remove('active');
      }
    });

    // Handle mobile menu dropdown
    const mobileDropdowns = document.querySelectorAll('.mobile-menu .dropdown');
    mobileDropdowns.forEach(dropdown => {
      const toggle = dropdown.querySelector('.dropdown-toggle');
      toggle.addEventListener('click', (e) => {
        e.preventDefault();
        dropdown.classList.toggle('active');
      });
    });
  }
});

// Centered Popup Functionality
document.addEventListener('DOMContentLoaded', () => {
  const popupOverlay = document.getElementById('popupOverlay');
  const centeredPopup = document.getElementById('centeredPopup');

  // Show popup after 10 seconds
  setTimeout(() => {
    popupOverlay.classList.add('active');
    centeredPopup.classList.add('active');
  }, 10000);

  // Close on overlay click
  popupOverlay.addEventListener('click', () => {
    closeCenteredPopup();
  });
});

function closeCenteredPopup() {
  const popupOverlay = document.getElementById('popupOverlay');
  const centeredPopup = document.getElementById('centeredPopup');
  popupOverlay.classList.remove('active');
  centeredPopup.classList.remove('active');
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#' || targetId === '#!') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      e.preventDefault();
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });

      // Accessibility: move focus to scrolled-to section for keyboard users
      setTimeout(() => {
        try {
          targetElement.setAttribute('tabindex', '-1');
          targetElement.focus({ preventScroll: true });
        } catch (err) {
          /* noop */
        }
      }, 520);
    }
  });
});
// Sticky Button - Show after 5 seconds with smooth animation
document.addEventListener('DOMContentLoaded', () => {
  const stickyButton = document.querySelector('.sticky-button-stack');
  
  // Hide button initially
  if (stickyButton) {
    stickyButton.style.opacity = '0';
    stickyButton.style.visibility = 'hidden';
    stickyButton.style.transition = 'opacity 0.5s ease-in-out, visibility 0.5s ease-in-out';
    
    // Show button after 5 seconds
    setTimeout(() => {
      stickyButton.style.opacity = '1';
      stickyButton.style.visibility = 'visible';
    }, 5000);
  }
});

// Automatic Testimonial Slider (duplicates content for seamless loop)
document.addEventListener('DOMContentLoaded', () => {
  const slider = document.querySelector('.testimonials-grid');
  const track = document.querySelector('.testimonials-track');

  if (track) {
    // Duplicate the testimonials for infinite scrolling
    const testimonialsHTML = track.innerHTML;
    track.innerHTML += testimonialsHTML;

    // Pause on hover
    slider.addEventListener('mouseenter', () => {
      track.style.animationPlayState = 'paused';
    });

    slider.addEventListener('mouseleave', () => {
      track.style.animationPlayState = 'running';
    });
  }
});