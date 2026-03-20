// ══════════════════════════════════════════
// CUSTOM CURSOR - PERFECTED
// ══════════════════════════════════════════
(function initCursor() {
  if (window.innerWidth <= 900) return;

  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  const trail = document.getElementById('cursorTrail');

  if (!dot || !ring || !trail) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let dotX = mouseX;
  let dotY = mouseY;
  let ringX = mouseX;
  let ringY = mouseY;
  let trailX = mouseX;
  let trailY = mouseY;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateCursor() {
    // Smooth interpolation
    const dotSpeed = 0.25;
    const ringSpeed = 0.15;
    const trailSpeed = 0.08;

    dotX += (mouseX - dotX) * dotSpeed;
    dotY += (mouseY - dotY) * dotSpeed;
    
    ringX += (mouseX - ringX) * ringSpeed;
    ringY += (mouseY - ringY) * ringSpeed;
    
    trailX += (mouseX - trailX) * trailSpeed;
    trailY += (mouseY - trailY) * trailSpeed;

    dot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%)`;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
    trail.style.transform = `translate3d(${trailX}px, ${trailY}px, 0) translate(-50%, -50%)`;

    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hover states for all interactive elements
  const updateInteractives = () => {
    const interactives = document.querySelectorAll('a, button, .magic-bento-card, .service-card, input, textarea, select, .about-card-front');
    interactives.forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });
  };
  
  updateInteractives();
  // Re-check after DOM loads completely
  setTimeout(updateInteractives, 1000);
})();

// ══════════════════════════════════════════
// NAVBAR SCROLL
// ══════════════════════════════════════════
(function initNav() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.classList.toggle('open');
      navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    navLinks.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('open');
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
})();

// ══════════════════════════════════════════
// SCROLL REVEAL
// ══════════════════════════════════════════
(function initReveal() {
  const reveals = document.querySelectorAll('[data-reveal]');
  reveals.forEach(el => el.classList.add('will-reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        entry.target.classList.remove('will-reveal');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -80px 0px' });

  reveals.forEach(el => observer.observe(el));
})();

// ══════════════════════════════════════════
// STAT COUNTER
// ══════════════════════════════════════════
(function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  
  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-count'));
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 2000;
    const start = 0;
    const startTime = performance.now();

    const update = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(start + (target - start) * easeOut);
      el.textContent = current + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target + suffix;
      }
    };

    requestAnimationFrame(update);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
})();

// ══════════════════════════════════════════
// FORM HANDLING
// ══════════════════════════════════════════
(function initForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const inputs = form.querySelectorAll('.form-input');
  inputs.forEach(input => {
    input.addEventListener('focus', () => {
      input.closest('.form-group').classList.add('focused');
    });
    input.addEventListener('blur', () => {
      input.closest('.form-group').classList.remove('focused');
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('.btn-submit');
    const originalText = btn.querySelector('span').textContent;
    btn.querySelector('span').textContent = 'Sending...';
    btn.disabled = true;

    setTimeout(() => {
      btn.querySelector('span').textContent = 'Message Sent!';
      setTimeout(() => {
        form.reset();
        btn.querySelector('span').textContent = originalText;
        btn.disabled = false;
      }, 2000);
    }, 1500);
  });
})();

// ══════════════════════════════════════════
// MAGIC BENTO GRID
// ══════════════════════════════════════════
(function initMagicBento() {
  if (typeof gsap === 'undefined') {
    console.error('GSAP not loaded');
    return;
  }

  const gridRef = document.getElementById('bentoGrid');
  if (!gridRef) return;

  const isMobile = window.innerWidth <= 768;
  if (isMobile) return;

  const GLOW_COLOR = '124, 58, 237';
  const SPOTLIGHT_RADIUS = 300;
  const PARTICLE_COUNT = 12;

  // Create global spotlight
  const spotlight = document.createElement('div');
  spotlight.className = 'global-spotlight';
  document.body.appendChild(spotlight);

  let isInsideSection = false;

  const calculateSpotlightValues = (radius) => ({
    proximity: radius * 0.5,
    fadeDistance: radius * 0.75
  });

  const updateCardGlowProperties = (card, mouseX, mouseY, glow, radius) => {
    const rect = card.getBoundingClientRect();
    const relativeX = ((mouseX - rect.left) / rect.width) * 100;
    const relativeY = ((mouseY - rect.top) / rect.height) * 100;
    card.style.setProperty('--glow-x', `${relativeX}%`);
    card.style.setProperty('--glow-y', `${relativeY}%`);
    card.style.setProperty('--glow-intensity', glow.toString());
    card.style.setProperty('--glow-radius', `${radius}px`);
  };

  // Global mouse move handler
  document.addEventListener('mousemove', (e) => {
    const section = gridRef.closest('.bento-section');
    const rect = section?.getBoundingClientRect();
    const mouseInside = rect && 
      e.clientX >= rect.left && e.clientX <= rect.right && 
      e.clientY >= rect.top && e.clientY <= rect.bottom;

    isInsideSection = mouseInside || false;

    const cards = gridRef.querySelectorAll('.magic-bento-card');

    if (!mouseInside) {
      gsap.to(spotlight, { opacity: 0, duration: 0.3, ease: 'power2.out' });
      cards.forEach(card => {
        card.style.setProperty('--glow-intensity', '0');
      });
      return;
    }

    const { proximity, fadeDistance } = calculateSpotlightValues(SPOTLIGHT_RADIUS);
    let minDistance = Infinity;

    cards.forEach(card => {
      const cardRect = card.getBoundingClientRect();
      const centerX = cardRect.left + cardRect.width / 2;
      const centerY = cardRect.top + cardRect.height / 2;
      const distance = Math.hypot(e.clientX - centerX, e.clientY - centerY) - 
        Math.max(cardRect.width, cardRect.height) / 2;
      const effectiveDistance = Math.max(0, distance);
      minDistance = Math.min(minDistance, effectiveDistance);

      let glowIntensity = 0;
      if (effectiveDistance <= proximity) {
        glowIntensity = 1;
      } else if (effectiveDistance <= fadeDistance) {
        glowIntensity = (fadeDistance - effectiveDistance) / (fadeDistance - proximity);
      }

      updateCardGlowProperties(card, e.clientX, e.clientY, glowIntensity, SPOTLIGHT_RADIUS);
    });

    gsap.to(spotlight, {
      left: e.clientX,
      top: e.clientY,
      duration: 0.1,
      ease: 'power2.out'
    });

    const targetOpacity = minDistance <= proximity ? 0.8 :
      minDistance <= fadeDistance ? ((fadeDistance - minDistance) / (fadeDistance - proximity)) * 0.8 : 0;

    gsap.to(spotlight, {
      opacity: targetOpacity,
      duration: targetOpacity > 0 ? 0.2 : 0.5,
      ease: 'power2.out'
    });
  });

  // Particle effects for each card
  const cards = gridRef.querySelectorAll('.particle-container');
  cards.forEach(card => {
    let particles = [];
    let isHovered = false;

    const createParticle = () => {
      const rect = card.getBoundingClientRect();
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = `${Math.random() * rect.width}px`;
      particle.style.top = `${Math.random() * rect.height}px`;
      card.appendChild(particle);
      particles.push(particle);

      gsap.fromTo(particle,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(1.7)' }
      );

      gsap.to(particle, {
        x: (Math.random() - 0.5) * 100,
        y: (Math.random() - 0.5) * 100,
        rotation: Math.random() * 360,
        duration: 2 + Math.random() * 2,
        ease: 'none',
        repeat: -1,
        yoyo: true
      });

      gsap.to(particle, {
        opacity: 0.3,
        duration: 1.5,
        ease: 'power2.inOut',
        repeat: -1,
        yoyo: true
      });
    };

    const clearParticles = () => {
      particles.forEach(particle => {
        gsap.to(particle, {
          scale: 0,
          opacity: 0,
          duration: 0.3,
          ease: 'back.in(1.7)',
          onComplete: () => particle.remove()
        });
      });
      particles = [];
    };

    card.addEventListener('mouseenter', () => {
      isHovered = true;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        setTimeout(() => {
          if (isHovered) createParticle();
        }, i * 100);
      }
    });

    card.addEventListener('mouseleave', () => {
      isHovered = false;
      clearParticles();
    });

    // Tilt effect
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;

      gsap.to(card, {
        rotateX,
        rotateY,
        duration: 0.1,
        ease: 'power2.out',
        transformPerspective: 1000
      });
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.3,
        ease: 'power2.out'
      });
    });
  });
})();



// ══════════════════════════════════════════
// ANIMATED DOCK
// ══════════════════════════════════════════
(function initDock() {
  if (typeof gsap === 'undefined') {
    console.error('GSAP not loaded');
    return;
  }

  const dock = document.getElementById('dock');
  if (!dock || window.innerWidth <= 900) return;

  const panel = dock.querySelector('.dock-panel');
  const items = dock.querySelectorAll('.dock-item');
  
  const BASE_SIZE = 50;
  const MAGNIFICATION = 70;
  const DISTANCE = 200;
  const SPRING_CONFIG = { duration: 0.3, ease: 'power2.out' };

  let mouseX = Infinity;
  let isHovered = false;

  // Create labels
  items.forEach(item => {
    const labelText = item.getAttribute('data-label');
    if (labelText) {
      const label = document.createElement('div');
      label.className = 'dock-label';
      label.textContent = labelText;
      item.appendChild(label);
    }
  });

  // Mouse move handler
  panel.addEventListener('mousemove', (e) => {
    isHovered = true;
    mouseX = e.pageX;
    panel.classList.add('expanded');
    updateItemSizes();
  });

  panel.addEventListener('mouseleave', () => {
    isHovered = false;
    mouseX = Infinity;
    panel.classList.remove('expanded');
    
    items.forEach(item => {
      gsap.to(item, {
        width: BASE_SIZE,
        height: BASE_SIZE,
        ...SPRING_CONFIG
      });
      
      const label = item.querySelector('.dock-label');
      if (label) {
        label.classList.remove('visible');
      }
    });
  });

  function updateItemSizes() {
    items.forEach(item => {
      const rect = item.getBoundingClientRect();
      const itemCenterX = rect.left + rect.width / 2;
      const mouseDistance = mouseX - itemCenterX;
      const absDistance = Math.abs(mouseDistance);

      let targetSize = BASE_SIZE;
      
      if (absDistance < DISTANCE) {
        const factor = 1 - absDistance / DISTANCE;
        targetSize = BASE_SIZE + (MAGNIFICATION - BASE_SIZE) * factor;
      }

      gsap.to(item, {
        width: targetSize,
        height: targetSize,
        ...SPRING_CONFIG
      });

      // Show label on closest item
      const label = item.querySelector('.dock-label');
      if (label) {
        if (absDistance < BASE_SIZE) {
          label.classList.add('visible');
        } else {
          label.classList.remove('visible');
        }
      }
    });
  }

  // Click handlers for navigation
  const navMap = {
    'Home': '#home',
    'Work': '#work',
    'Services': '#services',
    'About': '#about',
    'Contact': '#contact'
  };

  items.forEach(item => {
    const label = item.getAttribute('data-label');
    
    item.addEventListener('click', () => {
      // Bounce animation
      gsap.to(item, {
        y: -10,
        duration: 0.2,
        ease: 'power2.out',
        onComplete: () => {
          gsap.to(item, {
            y: 0,
            duration: 0.3,
            ease: 'bounce.out'
          });
        }
      });

      // Navigate
      if (navMap[label]) {
        setTimeout(() => {
          document.querySelector(navMap[label])?.scrollIntoView({ 
            behavior: 'smooth' 
          });
        }, 200);
      } else if (label === 'Instagram' || label === 'Dribbble' || label === 'LinkedIn') {
        // External links would go here
        console.log(`Navigate to ${label}`);
      }
    });
  });

  // Entrance animation
  gsap.from(panel, {
    y: 100,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    delay: 0.5
  });

  gsap.from(items, {
    scale: 0,
    opacity: 0,
    duration: 0.4,
    stagger: 0.05,
    ease: 'back.out(1.7)',
    delay: 0.8
  });
})();
