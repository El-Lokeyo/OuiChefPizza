// Oui Chef Pizza - Reviews Carousel
// Three-row infinite scrolling review carousel with pause/resume functionality

(function() {
  'use strict';

  // ============================================
  // Review Data (15 reviews, 5 per row)
  // ============================================
  const REVIEWS = [
    // Row 1
    {
      name: "Houston Ward",
      platform: "Google",
      isSummary: false,
      text: "Absolutely incredible pizza. The crust is perfect — crispy on the outside, chewy on the inside. We got the Margherita and the La Mexicana, both were outstanding. Fresh ingredients, bold flavors. This is the best pizza in the area hands down.",
      rating: 5
    },
    {
      name: "Jeffrey Velazquez",
      platform: "Google",
      isSummary: false,
      text: "Stopped by on a Saturday afternoon and was not disappointed. The Chicken Vodka pizza is a game changer — creamy vodka sauce with grilled chicken and fresh basil. Service was friendly and fast. Will definitely be back for the Pesto Mortadella next time.",
      rating: 5
    },
    {
      name: "Anila Kumar",
      platform: "Google",
      isSummary: true,
      text: "Great food truck experience at Bolero's Brewery. The Al Pastor pizza had amazing flavor with the marinated pork and pineapple. The Mexican street churros were the perfect ending — warm, cinnamon-sugar coated, with whipped cream. Highly recommend for a casual dinner.",
      rating: 5
    },
    {
      name: "TJ Arriaza",
      platform: "Uber Eats",
      isSummary: false,
      text: "Ordered delivery through Uber Eats — arrived hot and on time. The Pepperoni pizza had perfect crispy pepperoni cups, and the Pizza Bianca with prosciutto and arugula was fresh and delicious. Packaging kept everything intact. Will order again.",
      rating: 5
    },
    {
      name: "Rebecca H",
      platform: "Google",
      isSummary: false,
      text: "Catered our company holiday party with the Dining Package. 4 pizzas, pasta, salad, garlic bread, and dessert for 45 people. Everything was served hot, the staff was professional, and the pizza variety pleased everyone. Best catering experience we've had in years.",
      rating: 5
    },

    // Row 2
    {
      name: "Atakan Yetiskin",
      platform: "Google",
      isSummary: false,
      text: "The Funghi pizza is incredible — ricotta, mozzarella, sautéed mushrooms, caramelized onions, and truffle oil. You can taste the quality in every ingredient. The crust has that perfect Neapolitan char. Bolero's Brewery is the ideal spot to enjoy it with a cold beer.",
      rating: 5
    },
    {
      name: "zotm31",
      platform: "Google",
      isSummary: true,
      text: "Amazing catering for our wedding rehearsal dinner. The team handled 60 guests flawlessly. Pizza baked fresh on-site, pasta bar was a hit, and the Nutella pizza dessert disappeared in minutes. Worth every penny for the Pizza Package with 7 pizzas.",
      rating: 5
    },
    {
      name: "Eric Williams",
      platform: "Google",
      isSummary: false,
      text: "Best Mexican-inspired pizza I've ever had. La Mexicana with chorizo, refried beans, fresh jalapeños, and white onion — the flavors are bold and authentic. Also tried the Chorizo Sandwich: creamy beans, crispy cheese, avocado, pickled onions. Everything pops.",
      rating: 5
    },
    {
      name: "Katie Belthoff McCarten",
      platform: "Uber Eats",
      isSummary: false,
      text: "Ordered the Build Your Own Pasta with vodka sauce, rigatoni, and fresh meatballs. Portion was generous, sauce was rich and creamy, meatballs were homemade quality. Came with garlic bread. Perfect comfort food delivery for a rainy night.",
      rating: 5
    },
    {
      name: "Jenny",
      platform: "Google",
      isSummary: false,
      text: "We come here every Friday after work. The Bianca pizza with ricotta, prosciutto, arugula, and balsamic glaze is our favorite. Consistently excellent. The staff remembers our usual order. It's become our neighborhood spot — great beer at Bolero's, amazing pizza.",
      rating: 5
    },

    // Row 3
    {
      name: "Enrique Rivera",
      platform: "Google",
      isSummary: false,
      text: "The Diavola pizza brings the heat perfectly — spicy San Marzano sauce, mozzarella, red onions, basil. Not overwhelming, just the right kick. Paired with Bolero's IPA it's unbeatable. Also the wings are crispy and the mango habanero sauce is addictive.",
      rating: 5
    },
    {
      name: "Lissette Mitzi",
      platform: "Google",
      isSummary: true,
      text: "Catered my daughter's sweet 16 with the Dining Package. The team was so accommodating with the timeline. 4 pizzas, penne vodka, Caesar salad, garlic bread, and cannolis for dessert. Every teen and adult loved it. Zero stress for me as a parent.",
      rating: 5
    },
    {
      name: "Hugo Maldonado",
      platform: "Uber Eats",
      isSummary: false,
      text: "Ordered the Bacon Ranch pizza — fire-roasted tomatoes, smoky mozzarella, bacon, pickled onions, ranch. Unique combination that works perfectly. Delivery was 20 minutes early. The crust held up beautifully in transit. Impressive for delivery pizza.",
      rating: 5
    },
    {
      name: "Claudine L.",
      platform: "Google",
      isSummary: false,
      text: "Vegetarian pizza is a standout — roasted zucchini, sun-dried tomatoes, spinach, cherry tomatoes on San Marzano sauce. Finally a veggie pizza that's not an afterthought. Fresh, flavorful, satisfying. Even my meat-eater husband stole a slice.",
      rating: 5
    },
    {
      name: "Carlos I.",
      platform: "Google",
      isSummary: false,
      text: "The Pulled Pork pizza is a masterpiece — BBQ sauce base, mozzarella, pulled pork, red onions, pickles. Sweet, smoky, tangy, all balanced. We also got the Rice Balls as a side — crispy outside, creamy inside. This truck never misses.",
      rating: 5
    }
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
    const platformClass = review.platform.toLowerCase().replace(' ', '-');
    const isSummary = review.isSummary;
    const rating = review.rating || 5;

    return `
      <article class="review-card" role="listitem">
        <div class="review-card-header">
          <div class="review-meta">
            <span class="review-platform ${platformClass}">${escapeHtml(review.platform)}${isSummary ? ' (review summary)' : ''}</span>
            ${review.rating ? createRatingStars(rating) : ''}
          </div>
        </div>
        <p class="review-text">${escapeHtml(review.text)}</p>
        <div class="review-author">
          <div class="review-author-avatar" aria-hidden="true">${escapeHtml(initials)}</div>
          <span class="review-author-name">${escapeHtml(review.name)}</span>
          ${review.isSummary ? '<span class="review-summary-label">Review summary</span>' : ''}
        </div>
      </article>
    `;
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

    // Distribute 15 reviews across 3 rows (5 each)
    const reviewsPerRow = 5;
    reviewGroups.forEach((group, rowIndex) => {
      const start = rowIndex * reviewsPerRow;
      const end = start + reviewsPerRow;
      const rowReviews = REVIEWS.slice(start, end);

      group.innerHTML = rowReviews.map(buildReviewCard).join('');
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