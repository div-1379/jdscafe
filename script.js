/* ===================================================================
   JD's Cafe — Interactive JavaScript
   Scroll animations, counter, menu filter, nav, form validation
   =================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Navbar Scroll Effect ---------- */
  const navbar = document.getElementById('navbar');
  const scrollTopBtn = document.getElementById('scrollTop');

  const handleScroll = () => {
    const scrollY = window.scrollY;

    // Navbar background
    if (scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scroll-to-top button
    if (scrollY > 500) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Initial check

  // Scroll to top
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });


  /* ---------- Mobile Nav Toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
    document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
  });

  // Close mobile nav on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('active');
      document.body.style.overflow = '';
    });
  });


  /* ---------- Scroll Reveal (IntersectionObserver) ---------- */
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Stagger animation for grid children
        const parent = entry.target.parentElement;
        const siblings = parent ? parent.querySelectorAll('.reveal, .reveal-left, .reveal-right') : [];
        let delay = 0;

        if (siblings.length > 1) {
          const siblingIndex = Array.from(siblings).indexOf(entry.target);
          delay = siblingIndex * 80; // 80ms stagger
        }

        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);

        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));


  /* ---------- Counter Animation ---------- */
  const counters = document.querySelectorAll('.hero-stat .number');
  let countersAnimated = false;

  const animateCounters = () => {
    if (countersAnimated) return;
    countersAnimated = true;

    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'));
      const duration = 2000; // ms
      const stepTime = 30;
      const steps = Math.ceil(duration / stepTime);
      let current = 0;
      const increment = target / steps;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          counter.textContent = target + '+';
          clearInterval(timer);
        } else {
          counter.textContent = Math.floor(current) + '+';
        }
      }, stepTime);
    });
  };

  // Trigger counters when hero stats are visible
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) statsObserver.observe(heroStats);


  /* ---------- Menu Tab Filtering ---------- */
  const menuTabs = document.querySelectorAll('.menu-tab');
  const menuItems = document.querySelectorAll('.menu-item');

  menuTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Remove active from all tabs
      menuTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-filter');

      menuItems.forEach((item, index) => {
        const category = item.getAttribute('data-category');

        if (filter === 'all' || category === filter) {
          item.classList.remove('hidden');
          item.style.opacity = '0';
          item.style.transform = 'translateY(16px)';

          setTimeout(() => {
            item.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
          }, index * 40);
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });


  /* ---------- Form Handling ---------- */
  const form = document.getElementById('franchiseForm');
  const formSuccess = document.getElementById('formSuccess');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Validate required fields
      const name = document.getElementById('fname').value.trim();
      const email = document.getElementById('femail').value.trim();
      const phone = document.getElementById('fphone').value.trim();
      const city = document.getElementById('fcity').value.trim();

      if (!name || !email || !phone || !city) {
        // Shake effect on submit button
        const btn = form.querySelector('.form-submit');
        btn.style.animation = 'shake 0.4s ease';
        setTimeout(() => btn.style.animation = '', 400);
        return;
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        const emailField = document.getElementById('femail');
        emailField.style.borderColor = '#e74c3c';
        emailField.focus();
        setTimeout(() => emailField.style.borderColor = '', 2000);
        return;
      }

      // Show success
      form.style.display = 'none';
      formSuccess.classList.add('show');

      // Log data (in production, this would go to a server)
      console.log('Franchise Application:', {
        name, email, phone, city,
        budget: document.getElementById('fbudget').value,
        experience: document.getElementById('fexperience').value,
        message: document.getElementById('fmessage').value
      });
    });
  }


  /* ---------- Smooth scroll for anchor links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });


  /* ---------- Parallax subtle effect on hero decor ---------- */
  const heroDecors = document.querySelectorAll('.hero-decor');

  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;

    heroDecors.forEach((decor, i) => {
      const factor = i === 0 ? 1 : -0.6;
      decor.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
    });
  }, { passive: true });


  /* ---------- Active nav link highlighting ---------- */
  const sections = document.querySelectorAll('section[id]');

  const navHighlighter = () => {
    const scrollY = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.querySelectorAll('a').forEach(link => {
          link.classList.remove('active-link');
          if (link.getAttribute('href') === '#' + sectionId) {
            link.classList.add('active-link');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', navHighlighter, { passive: true });


  /* ---------- Typed effect on hero badge ---------- */
  const badge = document.querySelector('.hero-badge');
  if (badge) {
    badge.style.opacity = '0';
    badge.style.transform = 'translateY(10px)';
    setTimeout(() => {
      badge.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      badge.style.opacity = '1';
      badge.style.transform = 'translateY(0)';
    }, 300);
  }

  // Hero content stagger
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    const children = heroContent.children;
    Array.from(children).forEach((child, i) => {
      child.style.opacity = '0';
      child.style.transform = 'translateY(24px)';
      setTimeout(() => {
        child.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
        child.style.opacity = '1';
        child.style.transform = 'translateY(0)';
      }, 400 + (i * 150));
    });
  }

  // Hero visual card entrance
  const heroCard = document.querySelector('.hero-card');
  if (heroCard) {
    heroCard.style.opacity = '0';
    heroCard.style.transform = 'translateX(50px) scale(0.95)';
    setTimeout(() => {
      heroCard.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
      heroCard.style.opacity = '1';
      heroCard.style.transform = 'translateX(0) scale(1)';
    }, 800);
  }

});

/* ---------- CSS Keyframe via JS for shake ---------- */
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20% { transform: translateX(-6px); }
    40% { transform: translateX(6px); }
    60% { transform: translateX(-4px); }
    80% { transform: translateX(4px); }
  }
`;
document.head.appendChild(styleSheet);
