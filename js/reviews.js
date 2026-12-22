// Oui Chef Pizza - Reviews Carousel
// Three-row infinite scrolling review carousel with pause/resume functionality

(function() {
  'use strict';

  // ============================================
  // Review Data
  // ============================================
  // Complete Google reviews (long and short mixed in every row), exactly as posted (spelling, emojis, stars).
  // Don't shorten or correct them. Spanish ones are translated and marked translated: true.
  const REVIEWS = [
    // Row 1
    { name: "Bob Olson", platform: "Google", date: "2026-07-09", rating: 5,
      text: "Alex and the team are top notch! Great people and even better pies!" },
    { name: "Margarita Cueto", platform: "Google", date: "2025-11-01", rating: 5, translated: true,
      text: "You can find the best pizza here, both in terms of flavor and service." },
    { name: "Brittany Lissemore", platform: "Google", date: "2026-05-30", rating: 5,
      text: "Outstanding pizza and such friendly owners!!! The Margherita is 10/10. Crispy bottom and the perfect sauce and cheese ratio. Absolutely recommend for a private event or going to whatever event they are at!" },
    { name: "Edwin Cazares", platform: "Google", date: "2024-12-06", rating: 5,
      text: "Quick and Delicious! The Al pastor pizza was Phenomenal!!! Definitely coming back!" },
    { name: "Araceli Cuellar", platform: "Google", date: "2025-02-16", rating: 5,
      text: "Amazing service and food" },
    { name: "Jessica Lamboy", platform: "Google", date: "2026-08-31", rating: 5,
      text: "⭐⭐⭐⭐⭐\nOui Chef Pizza was fantastic to work with for our event! The pizza was a crowd favorite, and we received so many compliments throughout the day. Everything was fresh, delicious, and there was plenty for everyone to enjoy.\nWhat really stood out was how easy and enjoyable their team was to work with. They were responsive, accommodating, and took care of all the details, which allowed us to simply enjoy the event. Great food, great people, and an overall wonderful experience. We would happily recommend Oui Chef Pizza and look forward to working with them again!" },
    { name: "Aliz", platform: "Google", date: "2025-07-14", rating: 5, translated: true,
      text: "Super fast delivery, my boyfriend and I loved it, I recommend it 10/10" },
    { name: "Daniel Perez", platform: "Google", date: "2024-10-20", rating: 5,
      text: "Great atmosphere and the pepperoni pizza was delicious. Great presentation" },
    { name: "Johanna M", platform: "Google", date: "2026-08-23", rating: 5,
      text: "The best pizza I ever had!! We used them for my husbands birthday party and it was a huge hit! The owner and staff were all very friendly and went above and beyond. We will be using them for future events! I highly recommend them!!" },

    // Row 2
    { name: "Lissette Mitzi", platform: "Google", date: "2024-12-30", rating: 5,
      text: "I had the Street Corn pizza that blends Mexican and Italian flavors perfectly! The other pizzas I have had from Oui Chef Pizza are just as amazing, with creative toppings and great quality. This is a must-visit spot for pizza lovers!" },
    { name: "R V", platform: "Google", date: "2024-11-07", rating: 5,
      text: "Pizza was delicious\nVery good pulled pork pie\nGreat service 🔥" },
    { name: "D Juliana Morales", platform: "Google", date: "2024-06-22", rating: 5, translated: true,
      text: "Excellent service and the Nutella pizza is exquisite 😍 highly recommendeddd💕💕💕" },
    { name: "TJ Arriaza", platform: "Google", date: "2025-04-30", rating: 5,
      text: "Honestly I was really impressed with the taste of the pizza. They also gave a sample of the tiramisu. Legit taste. You in the mood for some oven style personal pizza? Check em out. I tried the Margherita pizza and the Hawaiian style pizza. Honey isn't spicy at all (a topping of the Hawaiian pizza). Very tasty. Clean. Crust was delicious. It's a food truck location. People are super friendly. And there's a chill environment. They had outdoor seating. I came around 9pm.\n\nPro-tip: you can call and place the order for pick up if you're short on time or can't wait." },
    { name: "Soloman Massry", platform: "Google", date: "2026-04-18", rating: 5,
      text: "Best pizza I ever had!!" },
    { name: "Adriana Segura", platform: "Google", date: "2024-06-15", rating: 5, translated: true,
      text: "Variety of options, all delicious and very good service. 100% recommended." },
    { name: "jonas inacay", platform: "Google", date: "2026-08-20", rating: 5,
      text: "Alex and the rest of the family from oui chef pizza truck are amazing! Everything I order from them is fresh and delicious. Amazing pizzas but I personally enjoy the pastas and the wings! Come by sometime to Bolero Snort Brewing and oui chef pizza truck for a solid experience!" },
    { name: "Joe Owens", platform: "Google", date: "2024-06-15", rating: 5,
      text: "Amazing pizza with high quality ingredients. Highly recommend." },
    { name: "2 C", platform: "Google", date: "2024-06-16", rating: 5,
      text: "Meat lover Pizza is OD🔥🔥" },

    // Row 3
    { name: "Gerry Pion", platform: "Google", date: "2025-05-08", rating: 5,
      text: "Phenomenal tasting pizza. Chewy dough, truly Neapolitan, and the EVOO is flavorful." },
    { name: "Azizi Curtis", platform: "Google", date: "2024-07-21", rating: 5,
      text: "Food is fresh and tasty! Owner is friendly and hard worker!" },
    { name: "Maggie Johnson", platform: "Google", date: "2026-07-22", rating: 5,
      text: "We've had the pleasure of using Oui Chef Pizza Truck for our summer event for the past four years, and they continue to exceed our expectations every single time. Not only is the pizza absolutely incredible, but the experience gets better each year. Our guests rave about the pizza for weeks afterward and always ask when they'll be back!\n\nAlex and his family are an absolute pleasure to work with—professional, friendly, accommodating, and genuinely wonderful people. They make the entire process seamless from start to finish. I truly can't recommend Oui Chef Pizza Truck highly enough. If you're looking for amazing food and exceptional service, look no further!" },
    { name: "armando Flores", platform: "Google", date: "2025-08-09", rating: 5, translated: true,
      text: "Super\nExcellent\nFriendly\nI recommend the pizza it is fresh and excellent flavor" },
    { name: "Alexander Alejo", platform: "Google", date: "2025-11-07", rating: 5,
      text: "Amazing service, delicious food. The owner is always kind." },
    { name: "jeffrey velazquez", platform: "Google", date: "2024-10-29", rating: 5,
      text: "At first, what grabbed my attention from here was just how good the pizzas looked. Somehow, they tasted even better than they looked! Not only are these pizzas IG worthy, but they are some of the best pizzas around. Everything seems to be freshly made and service is super quick. I’d highly recommend this place, in specific the Mexican pizza." },
    { name: "Monica Jeanette Lima justo", platform: "Google", date: "2025-02-09", rating: 5, translated: true,
      text: "Definitely the best pastas around, Italian style." },
    { name: "Adriel Cotzomi", platform: "Google", date: "2024-06-14", rating: 5,
      text: "The pizza was really good . You need to come and taste the pizza" },
    { name: "Jenny", platform: "Google", date: "2025-03-17", rating: 5,
      text: "I decided to try out there Cheeseburgers and sandwiches instead of their pizza’s and it was 100% worth it! 😋Not only do they make cheesy and flavorful pizza’s, there sandwiches and burgers are one of the best ones I had! They were juicy and wonderful. Totally recommend!" }
  ];

  // ============================================
  // Configuration
  // ============================================
  const SPEED = 30; // pixels per second
  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Debug flag - set to true to log carousel events
  const DEBUG = false;
  function log(...args) {
    if (DEBUG) console.log('[Reviews]', ...args);
  }

  // ============================================
  // Utility Functions
  // ============================================
  function getInitials(name) {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }

  function createStarSVG(filled = true) {
    return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="${filled ? 'currentColor' : 'none'}" stroke="${filled ? 'none' : 'currentColor'}" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14l-5-4.87 6.25-1.43z"/></svg>`;
  }

  function createRatingStars(rating) {
    let html = '<div class="review-rating">';
    for (let i = 1; i <= 5; i++) {
      html += createStarSVG(i <= rating);
    }
    html += '</div>';
    return html;
  }

  function escapeHtml(text) {
    if (!text) return '';
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // ============================================
  // Build Review Card HTML
  // ============================================
  function buildReviewCard(review) {
    const initials = getInitials(review.name);
    const sizeClass = review.text.length > 500 ? ' is-very-long' : isShort(review) ? '' : ' is-long';
    const platformClass = review.platform.toLowerCase().replace(' ', '-');

    return `
      <article class="review-card${sizeClass}" role="listitem">
        <div class="review-card-header">
          <div class="review-meta">
            <span class="review-platform ${platformClass}">${escapeHtml(review.platform)}</span>
            ${review.rating ? createRatingStars(review.rating) : ''}
          </div>
        </div>
        <p class="review-text">${escapeHtml(review.text).replace(/\n/g, '<br>')}</p>
        ${review.translated ? '<p class="review-translated">Translated from Spanish</p>' : ''}
        <div class="review-author">
          <div class="review-author-avatar" aria-hidden="true">${escapeHtml(initials)}</div>
          <span class="review-author-name">${escapeHtml(review.name)}</span>
        </div>
      </article>
    `;
  }

  // Two short reviews in a row share one column, so they fill the height of the long ones.
  const isShort = review => review && review.text.length <= 150;

  function buildRow(reviews) {
    let html = '';
    for (let i = 0; i < reviews.length; i++) {
      if (isShort(reviews[i]) && isShort(reviews[i + 1])) {
        html += `<div class="review-stack" role="presentation">${buildReviewCard(reviews[i])}${buildReviewCard(reviews[i + 1])}</div>`;
        i++;
      } else {
        html += buildReviewCard(reviews[i]);
      }
    }
    return html;
  }

  // ============================================
  // Initialize Review Rows
  // ============================================
  function initReviews() {
    const reviewRows = document.querySelectorAll('.review-row');
    const reviewGroups = document.querySelectorAll('.review-group');

    if (reviewRows.length !== 3 || reviewGroups.length !== 3) {
      console.error('Reviews carousel: Expected 3 rows and 3 groups');
      return;
    }

    // Split the reviews evenly across the 3 rows
    const reviewsPerRow = Math.ceil(REVIEWS.length / reviewGroups.length);
    reviewGroups.forEach((group, rowIndex) => {
      const start = rowIndex * reviewsPerRow;
      const end = start + reviewsPerRow;
      const rowReviews = REVIEWS.slice(start, end);

      group.innerHTML = buildRow(rowReviews);
    });

    // Initialize carousel logic
    initCarousel();
  }

  // ============================================
  // Carousel Animation Logic
  // ============================================
  function initCarousel() {
    const reviewRows = Array.from(document.querySelectorAll('.review-row'));
    const toggleButton = document.querySelector('#reviews-toggle');

    if (!reviewRows.length || !toggleButton) return;

    const rowStates = reviewRows.map((row, index) => {
      const track = row.querySelector('.review-track');
      const original = track.querySelector('.review-group');
      const direction = parseInt(row.dataset.direction, 10) || (index === 1 ? 1 : -1);

      // Clone for seamless loop
      const duplicate = original.cloneNode(true);
      duplicate.setAttribute('aria-hidden', 'true');
      duplicate.inert = true;
      track.appendChild(duplicate);

      return {
        row,
        track,
        original,
        duplicate,
        direction,
        position: 0,
        loopWidth: 0,
        isDragging: false,
        dragStartX: 0,
        dragStartPos: 0
      };
    });

    let isPlaying = !REDUCED_MOTION;
    let previousTime = null;
    let animationId = null;
    let isVisible = true; // Default to true if no IntersectionObserver support

    // ============================================
    // Normalize position within loop width
    // ============================================
    function normalize(value, width) {
      if (width <= 0) return 0;
      const result = ((value % width) + width) % width;
      return result;
    }

    // ============================================
    // Measure row widths
    // ============================================
    function measureRows() {
      rowStates.forEach(state => {
        // Force reflow to get accurate width
        state.loopWidth = state.original.getBoundingClientRect().width;

        // Normalize current position
        state.position = normalize(state.position, state.loopWidth);

        // Update scroll position
        state.row.scrollLeft = state.position;
      });
    }

    // ============================================
    // Animation loop
    // ============================================
    function animate(time) {
      if (previousTime === null) {
        previousTime = time;
      }

      const delta = Math.min((time - previousTime) / 1000, 0.05); // Cap at 50ms
      previousTime = time;

      if (isPlaying && isVisible) {
        rowStates.forEach(state => {
          state.position = normalize(
            state.position + state.direction * SPEED * delta,
            state.loopWidth
          );
          state.row.scrollLeft = state.position;
        });
      }

      // Only continue animation loop if playing and visible (or if we might become visible)
      if (isPlaying || isVisible) {
        animationId = requestAnimationFrame(animate);
      }
    }

    // ============================================
    // Toggle play/pause
    // ============================================
    function updatePlaybackUI() {
      rowStates.forEach(state => {
        state.row.classList.toggle('is-paused', !isPlaying);
        state.row.tabIndex = isPlaying ? -1 : 0;
      });

      toggleButton.setAttribute('aria-pressed', String(!isPlaying));
      const label = toggleButton.querySelector('.toggle-label');
      if (label) {
        label.textContent = isPlaying ? 'Pause Auto-Scroll' : 'Resume Auto-Scroll';
      }

      // Toggle icon visibility
      const pauseIcon = toggleButton.querySelector('.toggle-icon-pause');
      const playIcon = toggleButton.querySelector('.toggle-icon-play');
      if (pauseIcon && playIcon) {
        pauseIcon.style.display = isPlaying ? 'inline-block' : 'none';
        playIcon.style.display = isPlaying ? 'none' : 'inline-block';
      }
    }

    function togglePlayback() {
      if (!isPlaying) {
        // Resuming: sync positions from current scroll
        rowStates.forEach(state => {
          state.position = normalize(state.row.scrollLeft, state.loopWidth);
        });
      }

      isPlaying = !isPlaying;
      previousTime = null;
      updatePlaybackUI();
    }

    toggleButton.addEventListener('click', togglePlayback);

    // ============================================
    // Keyboard support for toggle button
    // ============================================
    toggleButton.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        togglePlayback();
      }
    });

    // ============================================
    // Drag/Pointer handling for manual scrolling
    // ============================================
    function handleDragStart(state, clientX) {
      if (isPlaying) return;
      state.isDragging = true;
      state.dragStartX = clientX;
      state.dragStartPos = state.row.scrollLeft;
      state.row.classList.add('is-dragging');
    }

    function handleDragMove(state, clientX) {
      if (!state.isDragging || isPlaying) return;
      const delta = clientX - state.dragStartX;
      state.row.scrollLeft = state.dragStartPos - delta;
    }

    function handleDragEnd(state) {
      if (!state.isDragging) return;
      state.isDragging = false;
      state.row.classList.remove('is-dragging');
      // Sync position after manual drag
      state.position = normalize(state.row.scrollLeft, state.loopWidth);
    }

    // Mouse events
    rowStates.forEach(state => {
      state.row.addEventListener('mousedown', (e) => {
        if (e.button !== 0) return; // Left click only
        handleDragStart(state, e.clientX);
      });
    });

    document.addEventListener('mousemove', (e) => {
      rowStates.forEach(state => handleDragMove(state, e.clientX));
    });

    document.addEventListener('mouseup', () => {
      rowStates.forEach(state => handleDragEnd(state));
    });

    // Touch events - only attach drag handlers when paused
    // When playing, let touches pass through naturally (passive)
    function attachTouchHandlers(state) {
      state.row.addEventListener('touchstart', (e) => {
        if (isPlaying) return; // Don't intercept touches when auto-scrolling
        const touch = e.touches[0];
        handleDragStart(state, touch.clientX);
      }, { passive: true });

      state.row.addEventListener('touchmove', (e) => {
        if (state.isDragging && !isPlaying) {
          const touch = e.touches[0];
          handleDragMove(state, touch.clientX);
        }
      }, { passive: true });

      state.row.addEventListener('touchend', () => {
        if (!isPlaying) handleDragEnd(state);
      });
      state.row.addEventListener('touchcancel', () => {
        if (!isPlaying) handleDragEnd(state);
      });
    }

    rowStates.forEach(attachTouchHandlers);

    // Keyboard navigation for paused rows
    document.addEventListener('keydown', (e) => {
      if (isPlaying) return;
      const activeRow = document.activeElement;
      if (!activeRow || !activeRow.classList.contains('review-row')) return;

      const state = rowStates.find(s => s.row === activeRow);
      if (!state) return;

      const scrollAmount = 100;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        activeRow.scrollLeft -= scrollAmount;
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        activeRow.scrollLeft += scrollAmount;
      }
    });

    // ============================================
    // Resize handling
    // ============================================
    let resizeTimeout = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        measureRows();
      }, 150);
    });

    // ============================================
    // Visibility change handling (tab switch)
    // ============================================
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        // Tab hidden - pause animation
        if (isPlaying) {
          rowStates.forEach(state => {
            state.position = normalize(state.row.scrollLeft, state.loopWidth);
          });
        }
        previousTime = null;
      } else if (isPlaying && isVisible) {
        // Tab visible again AND carousel in viewport - resume
        previousTime = null;
        animate(performance.now());
      }
    });

    // ============================================
    // Initialize
    // ============================================
    measureRows();
    updatePlaybackUI();

    if (!REDUCED_MOTION) {
      animate(performance.now());
    } else {
      // Reduced motion: enable native scrolling
      rowStates.forEach(state => {
        state.row.style.overflowX = 'auto';
        state.row.style.scrollSnapType = 'x mandatory';
      });
      toggleButton.style.display = 'none';
    }

    // ============================================
    // IntersectionObserver - only animate when visible
    // ============================================
    const carousel = document.querySelector('.reviews-carousel');
    if ('IntersectionObserver' in window && carousel) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          isVisible = entry.isIntersecting;
          log('Visibility changed:', isVisible);
          if (isVisible && isPlaying && !REDUCED_MOTION) {
            previousTime = null; // Reset time to avoid jump
            animate(performance.now());
          }
        });
      }, {
        root: null,
        rootMargin: '100px', // Start animating slightly before visible
        threshold: 0.1
      });
      observer.observe(carousel);
    }

    // Listen for reduced motion preference changes
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    motionQuery.addEventListener('change', (e) => {
      log('Reduced motion changed:', e.matches);
      if (e.matches) {
        // User enabled reduced motion - pause
        isPlaying = false;
        updatePlaybackUI();
      } else {
        // User disabled reduced motion - resume if visible
        isPlaying = true;
        updatePlaybackUI();
        if (isVisible) {
          previousTime = null;
          animate(performance.now());
        }
      }
    });
  }

  // ============================================
  // Start when DOM is ready
  // ============================================
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initReviews);
  } else {
    initReviews();
  }
})();