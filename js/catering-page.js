// Oui Chef Pizza - Catering Page Renderer
// Renders the catering menu from catering.js data

(function() {
  'use strict';

  // ============================================
  // Render Functions
  // ============================================
  function renderCateringPage() {
    const data = window.CATERING_DATA;
    if (!data) return;

    // Render intro
    renderIntro(data.intro);
    renderSmallEvent(data.smallEvent);

    // Render packages with heading IDs for accessibility
    renderPackage('dining-package', data.diningPackage, 'dining-package-title');
    renderPackage('pizza-package', data.pizzaPackage, 'pizza-package-title');

    // Render pizza options
    renderPizzaOptions(data.pizzaOptions, 'pizza-options-title');

    // Render desserts
    renderDesserts(data.desserts, 'desserts-title');

    // Render pasta trays
    renderPastaTrays(data.pastaTrays, 'pasta-trays-title');

    // Render Caesar salad
    renderCaesarSalad(data.caesarSalad, 'caesar-salad-title');

    // Render booking CTA
    renderBookingCTA(data.cta, 'booking-title');
  }

  function renderIntro(introText) {
    const container = document.getElementById('catering-intro');
    if (!container) return;

    container.innerHTML = `
      <p class="catering-intro-text">${escapeHtml(introText)}</p>
      <p class="tax-note">Prices plus tax</p>
    `;
  }

  function renderSmallEvent(info) {
    const container = document.getElementById('catering-small-event');
    if (!container || !info) return;

    container.innerHTML = `
      <aside class="small-event-callout" aria-label="Pricing for smaller events">
        <div class="small-event-price">
          <span class="small-event-amount">$${formatPrice(info.pricePerPerson)}</span>
          <span class="small-event-unit">per person</span>
        </div>
        <div class="small-event-text">
          <h2 class="small-event-title">${escapeHtml(info.title)}</h2>
          <p>${escapeHtml(info.text)}</p>
          <p class="tax-note">Price plus tax</p>
        </div>
      </aside>
    `;
  }

  function renderPackage(containerId, pkg, headingId) {
    const container = document.getElementById(containerId);
    if (!container || !pkg) return;

    let html = `
      <article class="catering-package">
        <header class="catering-package-header">
          <h3 id="${headingId}" class="catering-package-title">${escapeHtml(pkg.name)}</h3>
          <div>
            <span class="catering-package-price">$${formatPrice(pkg.price)}</span>
            <span class="catering-package-tax">${escapeHtml(pkg.taxNote)}</span>
          </div>
        </header>
        <ul class="catering-package-details">
    `;

    pkg.details.forEach(detail => {
      html += `<li>${escapeHtml(detail)}</li>`;
    });

    html += `</ul>`;

    if (pkg.image) {
      html += `<img class="catering-package-image" src="${escapeHtml(pkg.image)}" alt="${escapeHtml(pkg.imageAlt)}" loading="lazy">`;
    }

    if (pkg.note) {
      html += `<p class="catering-package-note">${pkg.note}</p>`;
    }

    html += `</article>`;
    container.innerHTML = html;
  }

  function renderPizzaOptions(data, headingId) {
    const container = document.getElementById('catering-pizza-options');
    if (!container || !data) return;

    let html = `
      <header class="menu-section-title">
        <h2 id="${headingId}">${escapeHtml(data.title)}</h2>
        <span class="menu-tax-note">Included in packages above</span>
      </header>
      <p style="color: var(--color-cream-muted); margin-bottom: var(--space-lg); text-align: center; text-wrap: balance; max-width: 700px; margin-left: auto; margin-right: auto;">${escapeHtml(data.note)}</p>
      <div class="catering-pizza-grid">
    `;

    data.items.forEach(pizza => {
      html += `
        <article class="catering-pizza-card">
          <h3 class="catering-pizza-name">${escapeHtml(pizza.name)}</h3>
          <p class="catering-pizza-description">${escapeHtml(pizza.description)}</p>
        </article>
      `;
    });

    html += `</div>`;
    container.innerHTML = html;
  }

  function renderDesserts(data, headingId) {
    const container = document.getElementById('catering-desserts');
    if (!container || !data) return;

    let html = `
      <header class="menu-section-title">
        <h2 id="${headingId}">${escapeHtml(data.title)}</h2>
      </header>
      <div class="catering-desserts">
    `;

    data.items.forEach(dessert => {
      html += `
        <article class="catering-dessert-card">
          <h3 class="catering-dessert-name">${escapeHtml(dessert.name)}</h3>
          <p class="catering-dessert-description">${escapeHtml(dessert.description)}</p>
        </article>
      `;
    });

    html += `</div>`;
    container.innerHTML = html;
  }

  function renderPastaTrays(data, headingId) {
    const container = document.getElementById('catering-pasta-trays');
    if (!container || !data) return;

    let html = `
      <header class="menu-section-title">
        <h2 id="${headingId}">${escapeHtml(data.title)}</h2>
        <span class="menu-tax-note">${escapeHtml(data.taxNote)}</span>
      </header>
      <div class="pasta-tray-options">
    `;

    data.options.forEach(option => {
      html += `
        <article class="pasta-tray-card">
          <h3 class="pasta-tray-name">${escapeHtml(option.name)}</h3>
          <div class="pasta-tray-price">$${formatPrice(option.price)}</div>
          <p class="pasta-tray-description">${escapeHtml(option.description)}</p>
          <div class="pasta-tray-choices">
            <h4>Pasta</h4>
            <div class="pasta-tray-tags">
              ${data.pastas.map(p => `<span class="pasta-tag">${escapeHtml(p)}</span>`).join('')}
            </div>
            <h4 style="margin-top: var(--space-md);">Sauce</h4>
            <div class="pasta-tray-tags">
              ${data.sauces.map(s => `<span class="pasta-tag">${escapeHtml(s)}</span>`).join('')}
            </div>
            ${data.toppings && data.toppings.length ? `
              <h4 style="margin-top: var(--space-md);">Extra toppings</h4>
              <div class="pasta-tray-tags">
                ${data.toppings.map(t => `
                  <span class="pasta-tag extra">${escapeHtml(t.name)} ${t.price ? '+$' + formatPrice(t.price) : ''}</span>
                `).join('')}
              </div>
            ` : ''}
            <p class="pasta-tray-note">${escapeHtml(data.toppingsNote)}</p>
          </div>
        </article>
      `;
    });

    html += `</div>`;
    container.innerHTML = html;
  }

  function renderCaesarSalad(data, headingId) {
    const container = document.getElementById('catering-caesar-salad');
    if (!container || !data) return;

    let html = `
      <article class="catering-package" style="max-width: 500px; margin: 0 auto;">
        <header class="catering-package-header" style="justify-content: center; text-align: center;">
          <div>
            <h3 id="${headingId}" class="catering-package-title">${escapeHtml(data.title)}</h3>
            <span class="catering-package-tax">${escapeHtml(data.taxNote)}</span>
          </div>
          <div style="text-align: right;">
            <span class="catering-package-price">$${formatPrice(data.price)}</span>
          </div>
        </header>
        <p style="color: var(--color-cream); text-align: center;">${escapeHtml(data.description)}</p>
      </article>
    `;
    container.innerHTML = html;
  }

  function renderBookingCTA(data, headingId) {
    const container = document.getElementById('catering-booking');
    if (!container || !data) return;

    const emailHref = `mailto:${encodeURIComponent(data.email)}?subject=${encodeURIComponent(data.emailSubject)}&body=${encodeURIComponent(data.emailBody)}`;
    const phoneHref = `tel:${data.phone.replace(/\D/g, '')}`;

    let html = `
      <section class="catering-booking">
        <h2 id="${headingId}">${escapeHtml(data.title)}</h2>
        <p>Call or email us to discuss your event and lock in your date.</p>
        <div class="catering-booking-buttons">
          <a href="${phoneHref}" class="btn btn-primary" aria-label="Call ${data.phone} to book catering">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
            Call Now
          </a>
          <a href="${emailHref}" class="btn btn-secondary" aria-label="Email catering inquiry">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
            Email Inquiry
          </a>
        </div>
      </section>
    `;
    container.innerHTML = html;
  }

  // ============================================
  // Utility Functions
  // ============================================
  function escapeHtml(text) {
    if (text === null || text === undefined) return '';
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function formatPrice(price) {
    if (price === null || price === undefined) return '';
    const n = Number(price);
    return n.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });
  }

  // ============================================
  // Initialize
  // ============================================
  function init() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
      return;
    }

    // Check if we're on the catering page
    if (!document.getElementById('catering-intro')) {
      return;
    }

    // Wait for CATERING_DATA to be available
    if (!window.CATERING_DATA) {
      console.error('CATERING_DATA not loaded. Ensure catering.js loads before catering-page.js');
      return;
    }

    renderCateringPage();
  }

  init();

  // Export for testing
  window.CateringPage = {
    renderCateringPage,
    renderPackage,
    renderPizzaOptions,
    renderDesserts,
    renderPastaTrays,
    renderCaesarSalad,
    renderBookingCTA
  };
})();