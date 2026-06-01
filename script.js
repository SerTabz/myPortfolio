document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  // 1. Dynamic Header Scroll Blur & Shrink
  const header = document.getElementById('header');
  const scrollThreshold = 60;

  const handleScroll = () => {
    if (window.scrollY > scrollThreshold) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Run initially in case of refreshed page scrolled down

  // 1.5 Image Comparison Slider Functionality
  const comparisonSliders = document.querySelectorAll('.image-comparison-slider');
  
  comparisonSliders.forEach(slider => {
    const container = slider.querySelector('.comparison-container');
    const afterLayer = slider.querySelector('.comparison-after');
    const handle = slider.querySelector('.comparison-slider-handle');
    let isDragging = false;
    
    const updateSliderPosition = (clientX) => {
      if (!isDragging || !container) return;
      
      const rect = container.getBoundingClientRect();
      let position = ((clientX - rect.left) / rect.width) * 100;
      
      // Clamp position between 0 and 100
      position = Math.max(0, Math.min(100, position));
      
      // Update clip-path for after image
      afterLayer.style.clipPath = `inset(0 ${100 - position}% 0 0)`;
      
      // Update handle position
      handle.style.left = `calc(${position}% - 3px)`;
    };
    
    // Mouse events
    handle.addEventListener('mousedown', (e) => {
      e.preventDefault();
      isDragging = true;
    });
    
    slider.addEventListener('mousedown', (e) => {
      isDragging = true;
      updateSliderPosition(e.clientX);
    });
    
    window.addEventListener('mouseup', () => {
      isDragging = false;
    });
    
    window.addEventListener('mousemove', (e) => {
      if (isDragging) {
        e.preventDefault();
        updateSliderPosition(e.clientX);
      }
    });
    
    // Touch events
    handle.addEventListener('touchstart', (e) => {
      e.preventDefault();
      isDragging = true;
    });
    
    slider.addEventListener('touchstart', (e) => {
      isDragging = true;
      updateSliderPosition(e.touches[0].clientX);
    });
    
    window.addEventListener('touchend', () => {
      isDragging = false;
    });
    
    window.addEventListener('touchmove', (e) => {
      if (isDragging) {
        e.preventDefault();
        updateSliderPosition(e.touches[0].clientX);
      }
    }, { passive: false });
    
    // Stop dragging when mouse leaves the slider area
    slider.addEventListener('mouseleave', () => {
      isDragging = false;
    });
  });

  // 1.6 Video Gallery Hover Playback
  const videoGalleryItems = document.querySelectorAll('.gallery-item-video');
  
  videoGalleryItems.forEach(item => {
    const video = item.querySelector('video');
    
    if (video) {
      // Play video on hover
      item.addEventListener('mouseenter', () => {
        video.play().catch(err => {
          console.log('Video autoplay prevented:', err);
        });
      });
      
      // Pause video when hover ends
      item.addEventListener('mouseleave', () => {
        video.pause();
        video.currentTime = 0; // Reset to beginning
      });
    }
  });

  // 1.7 Interactive Bento Gallery Modal & Dock
  const bentoCards = document.querySelectorAll('.bento-card');
  const bentoViewModal = document.getElementById('bentoViewModal');
  const bentoViewModalClose = document.getElementById('bentoViewModalClose');
  const bentoViewModalImage = document.getElementById('bentoViewModalImage');
  const bentoViewModalVideo = document.getElementById('bentoViewModalVideo');
  const bentoViewModalIframe = document.getElementById('bentoViewModalIframe');
  const bentoViewModalTitle = document.getElementById('bentoViewModalTitle');
  const bentoViewModalDesc = document.getElementById('bentoViewModalDesc');
  const bentoDock = document.getElementById('bentoDock');

  let currentBentoIndex = 0;
  let bentoMediaItems = [];
  let lastBentoTrigger = null;

  // Build media items array
  bentoCards.forEach((card, index) => {
    bentoMediaItems.push({
      id: parseInt(card.dataset.id),
      type: card.dataset.type,
      title: card.dataset.title,
      desc: card.dataset.desc,
      url: card.dataset.url
    });

    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `View ${card.dataset.title} portfolio item`);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });
  });

  // Build thumbnail dock
  const buildDock = () => {
    bentoDock.innerHTML = '';
    bentoMediaItems.forEach((item, index) => {
      const dockItem = document.createElement('div');
      dockItem.className = `bento-dock-item${index === currentBentoIndex ? ' active' : ''}`;
      dockItem.dataset.index = index;

      if (item.type === 'video') {
        const video = document.createElement('video');
        video.src = item.url;
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        dockItem.appendChild(video);
      } else if (item.type === 'youtube') {
        // Show a play icon placeholder for YouTube links
        const placeholder = document.createElement('div');
        placeholder.style.cssText = 'width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:#1a1a2e;color:#3b82f6;font-size:20px;';
        placeholder.textContent = '\u25B6';
        dockItem.appendChild(placeholder);
      } else {
        const img = document.createElement('img');
        img.src = item.url;
        img.alt = item.title;
        dockItem.appendChild(img);
      }

      dockItem.addEventListener('click', (e) => {
        e.stopPropagation();
        showBentoItem(index);
      });

      bentoDock.appendChild(dockItem);
    });
  };

  // Show bento item in modal
  const showBentoItem = (index) => {
    currentBentoIndex = index;
    const item = bentoMediaItems[index];

    // Update modal content
    bentoViewModalTitle.textContent = item.title;
    bentoViewModalDesc.textContent = item.desc;

    // Hide all media first
    bentoViewModalImage.style.display = 'none';
    bentoViewModalVideo.style.display = 'none';
    bentoViewModalIframe.style.display = 'none';
    bentoViewModalIframe.src = '';

    if (item.type === 'video') {
      bentoViewModalVideo.src = item.url;
      bentoViewModalVideo.style.display = 'block';
      bentoViewModalVideo.play().catch(err => {
        console.log('Video autoplay prevented:', err);
      });
    } else if (item.type === 'youtube') {
      // Convert youtu.be link to embed URL
      const videoId = item.url.split('/').pop().split('?')[0];
      bentoViewModalIframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
      bentoViewModalIframe.style.display = 'block';
    } else {
      bentoViewModalImage.src = item.url;
      bentoViewModalImage.alt = item.title;
      bentoViewModalImage.style.display = 'block';
    }

    // Update dock active state
    const dockItems = bentoDock.querySelectorAll('.bento-dock-item');
    dockItems.forEach((dockItem, idx) => {
      if (idx === index) {
        dockItem.classList.add('active');
      } else {
        dockItem.classList.remove('active');
      }
    });
  };

  // Open modal on bento card click
  bentoCards.forEach((card, index) => {
    card.addEventListener('click', () => {
      lastBentoTrigger = card;
      buildDock();
      showBentoItem(index);
      bentoViewModal.classList.add('active');
      bentoViewModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      bentoViewModalClose.focus();
    });
  });

  // Close modal
  const closeBentoViewModal = () => {
    bentoViewModal.classList.remove('active');
    bentoViewModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    // Pause video when closing
    if (bentoViewModalVideo.style.display === 'block') {
      bentoViewModalVideo.pause();
    }
    // Clear iframe src to stop YouTube playback
    if (bentoViewModalIframe.style.display === 'block') {
      bentoViewModalIframe.src = '';
    }
    if (lastBentoTrigger) {
      lastBentoTrigger.focus();
    }
  };

  if (bentoViewModalClose) {
    bentoViewModalClose.addEventListener('click', closeBentoViewModal);
  }

  // Close modal when clicking backdrop
  if (bentoViewModal) {
    bentoViewModal.addEventListener('click', (e) => {
      if (e.target.classList.contains('bento-view-modal-backdrop')) {
        closeBentoViewModal();
      }
    });
  }

  // Close modal on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && bentoViewModal.classList.contains('active')) {
      closeBentoViewModal();
    }
  });

  // 2. Interactive Contact Modal Toggle
  const triggerFormBtn = document.getElementById('btn-trigger-form');
  const closeModalBtn = document.getElementById('btn-close-modal');
  const modalOverlay = document.getElementById('contact-form-modal');
  let lastContactTrigger = null;

  const openModal = () => {
    lastContactTrigger = document.activeElement;
    modalOverlay.classList.add('active');
    modalOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // Lock background scrolling
    closeModalBtn.focus();
  };

  const closeModal = () => {
    modalOverlay.classList.remove('active');
    modalOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; // Unlock background scrolling
    if (lastContactTrigger) {
      lastContactTrigger.focus();
    }
  };

  if (triggerFormBtn) triggerFormBtn.addEventListener('click', openModal);
  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);

  // Close modal when clicking outside the content block
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        closeModal();
      }
    });
  }

  // Close modal on Escape key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });

  // 3. Viewport Scroll Reveal (Intersection Observer)
  const revealElements = document.querySelectorAll('.reveal-element');
  const scrollRevealSections = document.querySelectorAll('section:not(.section-hero)');

  scrollRevealSections.forEach(section => {
    section.classList.add('section-reveal');
  });
  
  const revealObserverOptions = {
    root: null,
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Stays revealed
      }
    });
  }, revealObserverOptions);

  revealElements.forEach(el => revealObserver.observe(el));
  scrollRevealSections.forEach(section => revealObserver.observe(section));

  // Enhanced Hero Animations (PulseFit-style)
  const heroContent = document.querySelector('.hero-content');
  const heroMedia = document.querySelector('.hero-media-wrapper');
  const heroCarousel = document.querySelector('.hero-cards-carousel');

  if (heroContent && !prefersReducedMotion) {
    heroContent.style.opacity = '0';
    heroContent.style.transform = 'translateY(30px)';
    setTimeout(() => {
      heroContent.style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
      heroContent.style.opacity = '1';
      heroContent.style.transform = 'translateY(0)';
    }, 200);
  }

  if (heroMedia && !prefersReducedMotion) {
    heroMedia.style.opacity = '0';
    heroMedia.style.transform = 'translateY(30px)';
    setTimeout(() => {
      heroMedia.style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s';
      heroMedia.style.opacity = '1';
      heroMedia.style.transform = 'translateY(0)';
    }, 500);
  }

  if (heroCarousel && !prefersReducedMotion) {
    heroCarousel.style.opacity = '0';
    heroCarousel.style.transform = 'translateY(50px)';
    setTimeout(() => {
      heroCarousel.style.transition = 'opacity 1s cubic-bezier(0.16, 1, 0.3, 1) 0.6s, transform 1s cubic-bezier(0.16, 1, 0.3, 1) 0.6s';
      heroCarousel.style.opacity = '1';
      heroCarousel.style.transform = 'translateY(0)';
    }, 800);
  }

  // Stagger reveal timeline markers
  const timelineItems = document.querySelectorAll('.timeline-item');
  timelineItems.forEach((item, index) => {
    item.style.transitionDelay = `${index * 0.15}s`;
    revealObserver.observe(item);
  });

  // 4. Menu Anchor Link Highlight Observer
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-links a');

  const navHighlightOptions = {
    root: null,
    threshold: 0.35, // When section takes up 35% of viewport
    rootMargin: '0px'
  };

  const navHighlightObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, navHighlightOptions);

  sections.forEach(section => navHighlightObserver.observe(section));

  // Smooth scroll helper for older browsers
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        const offset = 80; // Offset for sticky navbar
        const bodyRect = document.body.getBoundingClientRect().top;
        const targetRect = targetSection.getBoundingClientRect().top;
        const targetPosition = targetRect - bodyRect - offset;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // 5. Contact Form — Netlify AJAX Submission
  const contactForm = document.getElementById('contact-terminal-form');
  const submitBtn = document.getElementById('form-submit-btn');
  const successAlert = document.getElementById('form-success-alert');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Disable inputs and show loading state
      submitBtn.disabled = true;
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = 'Sending... <span style="display:inline-block; width:12px; height:12px; border:2px solid #fff; border-top-color:transparent; border-radius:50%; animation: spin 1s linear infinite; margin-left:8px;"></span>';

      // Submit to Netlify Forms via AJAX
      const formData = new FormData(contactForm);
      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData).toString()
      })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Form submission failed with status ${response.status}`);
        }

        // Show success alert
        successAlert.style.display = 'block';
        submitBtn.innerHTML = 'Message Sent ✅';
        submitBtn.style.backgroundColor = '#10b981';

        setTimeout(() => {
          contactForm.reset();
          successAlert.style.display = 'none';
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
          submitBtn.style.backgroundColor = '';
          closeModal();
        }, 2200);
      })
      .catch(() => {
        alert('Sorry, something went wrong. Please try emailing me directly at rannie.jhon25@gmail.com');
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
      });
    });
  }

  // 5. Shader Background & Letter Animation
  initShaderBackground();
  initLetterReveal();

});

// ======================================================================
// 6. Three.js Animated Shader Background (Aurora Shader)
// ======================================================================
function initShaderBackground() {
  const container = document.getElementById('shader-canvas-container');
  if (!container || typeof THREE === 'undefined') return;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, window.innerWidth < 768 ? 1.25 : 1.75));
  container.appendChild(renderer.domElement);

  const material = new THREE.ShaderMaterial({
    uniforms: {
      iTime: { value: 0 },
      iResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) }
    },
    vertexShader: `
      void main() {
        gl_Position = vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float iTime;
      uniform vec2 iResolution;

      #define NUM_OCTAVES 3

      float rand(vec2 n) {
        return fract(sin(dot(n, vec2(12.9898, 4.1414))) * 43758.5453);
      }

      float noise(vec2 p) {
        vec2 ip = floor(p);
        vec2 u = fract(p);
        u = u*u*(3.0-2.0*u);
        float res = mix(
          mix(rand(ip), rand(ip + vec2(1.0, 0.0)), u.x),
          mix(rand(ip + vec2(0.0, 1.0)), rand(ip + vec2(1.0, 1.0)), u.x), u.y);
        return res * res;
      }

      float fbm(vec2 x) {
        float v = 0.0;
        float a = 0.3;
        vec2 shift = vec2(100);
        mat2 rot = mat2(cos(0.5), sin(0.5), -sin(0.5), cos(0.5));
        for (int i = 0; i < NUM_OCTAVES; ++i) {
          v += a * noise(x);
          x = rot * x * 2.0 + shift;
          a *= 0.4;
        }
        return v;
      }

      void main() {
        vec2 shake = vec2(sin(iTime * 1.2) * 0.005, cos(iTime * 2.1) * 0.005);
        vec2 p = ((gl_FragCoord.xy + shake * iResolution.xy) - iResolution.xy * 0.5) / iResolution.y * mat2(6.0, -4.0, 4.0, 6.0);
        vec2 v;
        vec4 o = vec4(0.0);

        float f = 2.0 + fbm(p + vec2(iTime * 5.0, 0.0)) * 0.5;

        for (float i = 0.0; i < 35.0; i++) {
          v = p + cos(i * i + (iTime + p.x * 0.08) * 0.025 + i * vec2(13.0, 11.0)) * 3.5 + vec2(sin(iTime * 3.0 + i) * 0.003, cos(iTime * 3.5 - i) * 0.003);
          float tailNoise = fbm(v + vec2(iTime * 0.5, i)) * 0.3 * (1.0 - (i / 35.0));
          vec4 auroraColors = vec4(
            0.1 + 0.3 * sin(i * 0.2 + iTime * 0.4),
            0.3 + 0.5 * cos(i * 0.3 + iTime * 0.5),
            0.7 + 0.3 * sin(i * 0.4 + iTime * 0.3),
            1.0
          );
          vec4 currentContribution = auroraColors * exp(sin(i * i + iTime * 0.8)) / length(max(v, vec2(v.x * f * 0.015, v.y * 1.5)));
          float thinnessFactor = smoothstep(0.0, 1.0, i / 35.0) * 0.6;
          o += currentContribution * (1.0 + tailNoise * 0.8) * thinnessFactor;
        }

        o = tanh(pow(o / 100.0, vec4(1.6)));
        gl_FragColor = o * 1.5;
      }
    `
  });

  const geometry = new THREE.PlaneGeometry(2, 2);
  const mesh = new THREE.Mesh(geometry, material);
  scene.add(mesh);

  let frameId;
  const animate = () => {
    material.uniforms.iTime.value += 0.016;
    renderer.render(scene, camera);
    frameId = requestAnimationFrame(animate);
  };

  if (prefersReducedMotion) {
    renderer.render(scene, camera);
  } else {
    animate();
  }

  const handleVisibilityChange = () => {
    if (prefersReducedMotion) return;

    if (document.hidden) {
      cancelAnimationFrame(frameId);
      frameId = null;
    } else if (!frameId) {
      animate();
    }
  };

  document.addEventListener('visibilitychange', handleVisibilityChange);

  const handleResize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, w < 768 ? 1.25 : 1.75));
    material.uniforms.iResolution.value.set(w, h);
    if (prefersReducedMotion) {
      renderer.render(scene, camera);
    }
  };
  window.addEventListener('resize', handleResize);

  // Cleanup on page unload
  window.addEventListener('beforeunload', () => {
    cancelAnimationFrame(frameId);
    document.removeEventListener('visibilitychange', handleVisibilityChange);
    window.removeEventListener('resize', handleResize);
    if (container.contains(renderer.domElement)) {
      container.removeChild(renderer.domElement);
    }
    geometry.dispose();
    material.dispose();
    renderer.dispose();
  });
}

// ======================================================================
// 7. Letter-by-Letter Spring Reveal Animation
// ======================================================================
function initLetterReveal() {
  const titles = document.querySelectorAll('.paths-title');
  
  titles.forEach((title) => {
    // Walk through child nodes, wrapping text nodes in letter spans
    // while preserving HTML elements like <br> and <span>
    const walkNode = (node, baseDelay = 0, wordOffset = 0) => {
      const fragment = document.createDocumentFragment();
      let delay = baseDelay;
      let wordIndex = wordOffset;
      
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.textContent;
        const words = text.split(/(\s+)/);
        
        words.forEach((word) => {
          if (/^\s+$/.test(word)) {
            // Preserve whitespace
            fragment.appendChild(document.createTextNode(word));
          } else if (word.length > 0) {
            word.split('').forEach((letter) => {
              const span = document.createElement('span');
              span.className = 'letter-span';
              span.textContent = letter;
              span.style.transitionDelay = `${delay}s`;
              fragment.appendChild(span);
              delay += 0.04;
            });
            wordIndex++;
          }
        });
        return { fragment, delay, wordIndex };
      }
      
      // For element nodes, process each child
      if (node.nodeType === Node.ELEMENT_NODE) {
        const cloned = node.cloneNode(false); // Clone without children
        let currentDelay = delay;
        let currentWordIndex = wordOffset;
        
        Array.from(node.childNodes).forEach((child) => {
          const result = walkNode(child, currentDelay, currentWordIndex);
          cloned.appendChild(result.fragment);
          currentDelay = result.delay;
          currentWordIndex = result.wordIndex;
        });
        
        return { fragment: cloned, delay: currentDelay, wordIndex: currentWordIndex };
      }
      
      return { fragment: node.cloneNode(true), delay, wordIndex };
    };
    
    // Process the title
    const result = walkNode(title);
    title.textContent = '';
    title.appendChild(result.fragment);
    
    // Use IntersectionObserver to trigger animation
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const letters = title.querySelectorAll('.letter-span');
            letters.forEach((letter) => {
              letter.classList.add('revealed');
            });
            observer.unobserve(title);
          }
        });
      },
      { threshold: 0.2 }
    );
    
    observer.observe(title);
  });
}

// Custom CSS spinner keyframes injection for JS feedback
const styleSheet = document.createElement("style");
styleSheet.innerText = `
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
`;
document.head.appendChild(styleSheet);
