(function () {
  'use strict';

  const MENU_CATEGORIES = [
    {
      id: 'pizzas',
      title: 'PIZZAS',
      navLabel: 'Pizzas',
      emoji: '🍕',
      items: [
        {
          id: 'pizza-margherita',
          name: 'Pizza Margherita',
          priceLabel: '350 DA',
          priceValue: 350,
          ingredients: 'Sauce tomate, fromage.',
          image: 'images/pizza-margherita.jpg'
        },
        {
          id: 'pizza-poulet',
          name: 'Pizza Poulet',
          priceLabel: '500 DA',
          priceValue: 500,
          ingredients: 'Sauce tomate, fromage, poulet.',
          image: 'images/pizza-poulet.jpg'
        },
        {
          id: 'pizza-vegetarienne',
          name: 'Pizza Végétarienne',
          priceLabel: '550 DA',
          priceValue: 550,
          ingredients: 'Sauce tomate, poivron, oignon, maïs, tomate, tomates cerises, champignons, fromage.',
          image: 'images/pizza-vegetarienne.jpg'
        },
        {
          id: 'pizza-thon',
          name: 'Pizza Thon',
          priceLabel: '700 DA',
          priceValue: 700,
          ingredients: 'Sauce tomate, thon, fromage.',
          image: 'images/pizza-thon.jpg'
        },
        {
          id: 'pizza-chicken',
          name: 'Pizza Chicken',
          priceLabel: '700 DA',
          priceValue: 700,
          ingredients: 'Sauce blanche, poulet, fromage.',
          image: 'images/pizza-chicken.jpg'
        },
        {
          id: 'pizza-kebab',
          name: 'Pizza Kebab',
          priceLabel: '750 DA',
          priceValue: 750,
          ingredients: 'Sauce tomate, kebab, fromage.',
          image: 'images/pizza-kebab.jpg'
        },
        {
          id: 'pizza-viande',
          name: 'Pizza Viande',
          priceLabel: '750 DA',
          priceValue: 750,
          ingredients: 'Sauce tomate, viande hachée, champignons, fromage.',
          image: 'images/pizza-viande.jpg'
        },
        {
          id: 'pizza-fumee',
          name: 'Pizza Fumée',
          priceLabel: '800 DA',
          priceValue: 800,
          ingredients: 'Sauce blanche, dinde fumée, hot-dog, fromage.',
          image: 'images/pizza-fumee.jpg'
        },
        {
          id: 'pizza-mexicaine',
          name: 'Pizza Mexicaine',
          priceLabel: '800 DA',
          priceValue: 800,
          ingredients: 'Sauce tomate, poulet, viande, poivron, piment, fromage.',
          image: 'images/pizza-mexicaine.jpg'
        },
        {
          id: 'pizza-4-fromages',
          name: 'Pizza 4 Fromages',
          priceLabel: '800 DA',
          priceValue: 800,
          ingredients: 'Sauce blanche, mozzarella, gruyère, camembert, gouda.',
          image: 'images/pizza-4-fromages.jpg'
        },
        {
          id: 'pizza-crevettes',
          name: 'Pizza Crevettes',
          priceLabel: 'Prix variable',
          priceValue: null,
          ingredients: 'Sauce blanche, crevettes, fromage.',
          image: 'images/pizza-crevettes.jpg'
        }
      ]
    },
    {
      id: 'burgers',
      title: 'BURGERS',
      navLabel: 'Burgers',
      emoji: '🍔',
      items: [
        {
          id: 'burger-cheese',
          name: 'Burger Cheese',
          priceLabel: '350 DA',
          priceValue: 350,
          ingredients: 'Steak haché, salade, tomate, gouda.',
          image: 'images/burger-cheese.jpg'
        },
        {
          id: 'burger-crispy',
          name: 'Burger Crispy',
          priceLabel: '400 DA',
          priceValue: 400,
          ingredients: 'Poulet pané, sauce algérienne, salade, tomate, gouda.',
          image: 'images/burger-crispy.jpg'
        },
        {
          id: 'burger-royal',
          name: 'Burger Royal',
          priceLabel: '400 DA',
          priceValue: 400,
          ingredients: 'Steak haché, camembert, œuf, salade, tomate, gouda.',
          image: 'images/burger-royal.jpg'
        },
        {
          id: 'burger-mix',
          name: 'Burger Mix',
          priceLabel: '550 DA',
          priceValue: 550,
          ingredients: 'Poulet pané, viande, dinde fumée, salade, tomate, gouda.',
          image: 'images/burger-mix.jpg'
        }
      ]
    },
    {
      id: 'sandwiches',
      title: 'SANDWICHES',
      navLabel: 'Sandwiches',
      emoji: '🥖',
      items: [
        {
          id: 'sandwich-marine',
          name: 'Sandwich Mariné',
          priceLabel: '400 DA',
          priceValue: 400,
          ingredients: 'Poulet mariné, sauce maison, poulet, frites, gruyère, salade, tomate.',
          image: 'images/sandwich-marine.jpg'
        },
        {
          id: 'sandwich-pane',
          name: 'Sandwich Pané',
          priceLabel: '500 DA',
          priceValue: 500,
          ingredients: 'Poulet pané, sauce maison, fromage, gruyère, salade, tomate.',
          image: 'images/sandwich-pane.jpg'
        },
        {
          id: 'sandwich-classic',
          name: 'Sandwich Classic',
          priceLabel: '500 DA',
          priceValue: 500,
          ingredients: 'Viande hachée, sauce maison, gruyère, salade, tomate.',
          image: 'images/sandwich-classic.jpg'
        },
        {
          id: 'sandwich-bbq',
          name: 'Sandwich BBQ',
          priceLabel: '500 DA',
          priceValue: 500,
          ingredients: 'Sauce maison, viande hachée, dinde fumée, fromage, salade, tomate, gruyère, sauce BBQ.',
          image: 'images/sandwich-bbq.jpg'
        },
        {
          id: 'sandwich-mexican',
          name: 'Sandwich Mexican',
          priceLabel: '500 DA',
          priceValue: 500,
          ingredients: 'Poulet, sauce maison, poivron, piment, salade, tomate, fromage, gruyère.',
          image: 'images/sandwich-mexican.jpg'
        },
        {
          id: 'sandwich-mix',
          name: 'Sandwich Mix',
          priceLabel: '550 DA',
          priceValue: 550,
          ingredients: 'Poulet, viande, sauce maison, fromage, gruyère.',
          image: 'images/sandwich-mix.jpg'
        },
        {
          id: 'sandwich-poulet-3-fromages',
          name: 'Sandwich Poulet 3 Fromages',
          priceLabel: '600 DA',
          priceValue: 600,
          ingredients: 'Poulet, camembert, gruyère, gouda, sauce maison.',
          image: 'images/sandwich-poulet-3-fromages.jpg'
        },
        {
          id: 'sandwich-viande-3-fromages',
          name: 'Sandwich Viande 3 Fromages',
          priceLabel: '600 DA',
          priceValue: 600,
          ingredients: 'Viande, camembert, gruyère, gouda, sauce maison.',
          image: 'images/sandwich-viande-3-fromages.jpg'
        },
        {
          id: 'special-poulet',
          name: 'Spécial Poulet',
          priceLabel: '200 DA',
          priceValue: 200,
          ingredients: 'Poulet haché, fromage, frites, œuf.',
          image: 'images/special-poulet.jpg'
        },
        {
          id: 'special-viande-hachee',
          name: 'Spécial Viande Hachée',
          priceLabel: '250 DA',
          priceValue: 250,
          ingredients: 'Viande hachée, fromage, frites, œuf.',
          image: 'images/special-viande-hachee.jpg'
        }
      ]
    },
    {
      id: 'tacos',
      title: 'TACOS',
      navLabel: 'Tacos',
      emoji: '🌯',
      items: [
        {
          id: 'tacos-poulet',
          name: 'Tacos Poulet',
          priceLabel: '650 DA',
          priceValue: 650,
          ingredients: '',
          image: 'images/tacos-poulet.jpg'
        },
        {
          id: 'tacos-pane',
          name: 'Tacos Pané',
          priceLabel: '650 DA',
          priceValue: 650,
          ingredients: '',
          image: 'images/tacos-pane.jpg'
        },
        {
          id: 'tacos-viande',
          name: 'Tacos Viande',
          priceLabel: '650 DA',
          priceValue: 650,
          ingredients: '',
          image: 'images/tacos-viande.jpg'
        },
        {
          id: 'tacos-mix',
          name: 'Tacos Mix',
          priceLabel: '700 DA',
          priceValue: 700,
          ingredients: '',
          image: 'images/tacos-mix.jpg'
        }
      ]
    },
    {
      id: 'les-box',
      title: 'LES BOX',
      navLabel: 'Les Box',
      emoji: '📦',
      items: [
        {
          id: 'box-tasty',
          name: 'Box Tasty',
          priceLabel: '600 DA',
          priceValue: 600,
          ingredients: '',
          image: 'images/box-tasty.jpg'
        },
        {
          id: 'box-poulet',
          name: 'Box Poulet',
          priceLabel: '650 DA',
          priceValue: 650,
          ingredients: '',
          image: 'images/box-poulet.jpg'
        },
        {
          id: 'box-pane',
          name: 'Box Pané',
          priceLabel: '700 DA',
          priceValue: 700,
          ingredients: '',
          image: 'images/box-pane.jpg'
        },
        {
          id: 'box-viande',
          name: 'Box Viande',
          priceLabel: '700 DA',
          priceValue: 700,
          ingredients: '',
          image: 'images/box-viande.jpg'
        },
        {
          id: 'box-mix',
          name: 'Box Mix',
          priceLabel: '800 DA',
          priceValue: 800,
          ingredients: '',
          image: 'images/box-mix.jpg'
        }
      ]
    },
    {
      id: 'barquettes-boissons',
      title: 'BARQUETTES & BOISSONS',
      navLabel: 'Barquettes & Boissons',
      emoji: '🍟',
      items: [
        {
          id: 'eau',
          name: 'Eau',
          priceLabel: '50 DA',
          priceValue: 50,
          ingredients: '',
          image: 'images/eau.jpg'
        },
        {
          id: 'boisson-en-canette',
          name: 'Boisson en canette',
          priceLabel: '100 DA',
          priceValue: 100,
          ingredients: '',
          image: 'images/boisson-en-canette.jpg'
        },
        {
          id: 'barquette-de-frites',
          name: 'Barquette de frites',
          priceLabel: '150 DA',
          priceValue: 150,
          ingredients: '',
          image: 'images/barquette-de-frites.jpg'
        },
        {
          id: 'boisson-1l',
          name: 'Boisson 1L',
          priceLabel: '150 DA',
          priceValue: 150,
          ingredients: '',
          image: 'images/boisson-1l.jpg'
        }
      ]
    }
  ];

  // Flatten lookup map
  const ITEM_BY_ID = new Map();
  MENU_CATEGORIES.forEach((cat) => {
    cat.items.forEach((item) => {
      ITEM_BY_ID.set(item.id, { ...item, categoryTitle: cat.title, categoryEmoji: cat.emoji });
    });
  });

  // State
  let searchQuery = '';
  let activeQuickFilter = 'all';
  const orderMemo = new Map(); // itemId -> qty

  // Elements
  const catNavEl = document.getElementById('categoryNav');
  const menuContainerEl = document.getElementById('menuSections');
  const searchInputEl = document.getElementById('searchInput');
  const searchClearEl = document.getElementById('searchClear');
  const emptyStateEl = document.getElementById('emptySearchState');
  const resetSearchBtn = document.getElementById('resetSearchBtn');
  const filterChips = document.querySelectorAll('.filter-chip');

  // Lightbox modal
  const lightboxBackdrop = document.getElementById('lightboxModal');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxImgWrap = document.getElementById('lightboxImgWrap');
  const lightboxCat = document.getElementById('lightboxCat');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxPrice = document.getElementById('lightboxPrice');
  const lightboxIngredients = document.getElementById('lightboxIngredients');

  // Memo modal
  const memoDrawerBtn = document.getElementById('openMemoBtn');
  const memoCountSpan = document.getElementById('memoCountLabel');
  const memoBackdrop = document.getElementById('memoModal');
  const memoClose = document.getElementById('memoClose');
  const memoListEl = document.getElementById('memoList');
  const memoTotalEl = document.getElementById('memoTotalValue');
  const memoVarNoteEl = document.getElementById('memoVarNote');
  const clearMemoBtn = document.getElementById('clearMemoBtn');

  function normalizeStr(s) {
    return (s || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function itemMatchesFilters(item) {
    const haystack = normalizeStr(item.name + ' ' + item.ingredients);

    if (searchQuery) {
      const q = normalizeStr(searchQuery.trim());
      if (!haystack.includes(q)) return false;
    }

    if (activeQuickFilter === 'poulet') {
      return haystack.includes('poulet') || haystack.includes('chicken') || haystack.includes('crispy');
    }
    if (activeQuickFilter === 'viande') {
      return haystack.includes('viande') || haystack.includes('steak') || haystack.includes('kebab');
    }
    if (activeQuickFilter === 'blanche') {
      return haystack.includes('sauce blanche');
    }
    if (activeQuickFilter === 'petits-prix') {
      return item.priceValue !== null && item.priceValue <= 400;
    }
    return true;
  }

  function renderCategoryNav() {
    catNavEl.innerHTML = MENU_CATEGORIES.map((cat, idx) => {
      return `
        <a href="#cat-${cat.id}" class="cat-tab${idx === 0 ? ' active' : ''}" data-cat="${cat.id}">
          <span>${cat.emoji}</span>
          <span>${escapeHtml(cat.navLabel)}</span>
          <span class="cat-count">${cat.items.length}</span>
        </a>
      `;
    }).join('');
  }

  function renderMenu() {
    let totalVisible = 0;
    let cardRenderIndex = 0;

    const sectionsHtml = MENU_CATEGORIES.map((cat) => {
      const visibleItems = cat.items.filter(itemMatchesFilters);
      if (visibleItems.length === 0) return '';

      totalVisible += visibleItems.length;

      const cardsHtml = visibleItems.map((item) => {
        const isVariable = item.priceValue === null;
        const qty = orderMemo.get(item.id) || 0;
        const loadingAttr = cardRenderIndex < 4 ? 'eager' : 'lazy';
        cardRenderIndex++;

        return `
          <article class="dish-card" data-item-id="${item.id}">
            <div class="dish-photo-box" data-lightbox="${item.id}" role="button" tabindex="0" aria-label="Voir ${escapeHtml(item.name)} en grand">
              <img
                src="${escapeHtml(item.image)}"
                alt="${escapeHtml(item.name)}"
                width="480"
                height="480"
                loading="${loadingAttr}"
                decoding="async"
                class="dish-photo"
                onerror="window.__handleDishImgError(this, '${escapeHtml(item.name).replace(/'/g, "\\'")}', '${cat.emoji}')"
              />
              <span class="dish-price-pill${isVariable ? ' variable' : ''}">${escapeHtml(item.priceLabel)}</span>
            </div>
            <div class="dish-body">
              <h3 class="dish-name">${escapeHtml(item.name)}</h3>
              ${item.ingredients ? `<p class="dish-ingredients">${escapeHtml(item.ingredients)}</p>` : ''}
              <div class="dish-footer">
                <span class="dish-price-text${isVariable ? ' variable' : ''}">${escapeHtml(item.priceLabel)}</span>
                <button type="button" class="btn-memo-add${qty > 0 ? ' in-memo' : ''}" data-memo-add="${item.id}" aria-label="Ajouter ${escapeHtml(item.name)} à ma sélection">
                  ${qty > 0 ? `✓ Choisi (${qty})` : '+ Choisir'}
                </button>
              </div>
            </div>
          </article>
        `;
      }).join('');

      return `
        <section class="menu-category" id="cat-${cat.id}" data-section-cat="${cat.id}">
          <div class="category-header">
            <div class="category-title-group">
              <span class="category-icon" aria-hidden="true">${cat.emoji}</span>
              <h2 class="category-title">${escapeHtml(cat.title)}</h2>
            </div>
            <span class="category-badge">${visibleItems.length} ${visibleItems.length > 1 ? 'choix' : 'choix'}</span>
          </div>
          <div class="dishes-grid">
            ${cardsHtml}
          </div>
        </section>
      `;
    }).join('');

    menuContainerEl.innerHTML = sectionsHtml;
    emptyStateEl.classList.toggle('visible', totalVisible === 0);
  }

  // Fallback handler if an image ever fails to load: leaves clean placeholder with dish name
  window.__handleDishImgError = function (imgEl, dishName, emoji) {
    const parent = imgEl.parentElement;
    if (!parent) return;
    const pricePill = parent.querySelector('.dish-price-pill');
    const pillHtml = pricePill ? pricePill.outerHTML : '';
    parent.innerHTML = `
      <div class="dish-photo-fallback">
        <div class="fallback-icon">${emoji || '🍕'}</div>
        <div class="fallback-name">${escapeHtml(dishName)}</div>
      </div>
      ${pillHtml}
    `;
  };

  // Order Memo logic
  function updateMemoUI() {
    let totalItems = 0;
    let totalDA = 0;
    let hasVariable = false;

    orderMemo.forEach((qty, id) => {
      const item = ITEM_BY_ID.get(id);
      if (!item || qty <= 0) return;
      totalItems += qty;
      if (item.priceValue === null) {
        hasVariable = true;
      } else {
        totalDA += item.priceValue * qty;
      }
    });

    if (totalItems > 0) {
      memoDrawerBtn.classList.add('has-items');
      const formattedTotal = totalDA > 0
        ? `${totalDA.toLocaleString('fr-FR')} DA${hasVariable ? ' +' : ''}`
        : 'Prix variable';
      memoCountSpan.textContent = `Ma sélection (${totalItems}) · ${formattedTotal}`;
    } else {
      memoDrawerBtn.classList.remove('has-items');
      if (memoBackdrop.classList.contains('open')) {
        memoBackdrop.classList.remove('open');
      }
    }

    // Update buttons on visible cards without full re-render
    document.querySelectorAll('[data-memo-add]').forEach((btn) => {
      const id = btn.getAttribute('data-memo-add');
      const q = orderMemo.get(id) || 0;
      btn.classList.toggle('in-memo', q > 0);
      btn.textContent = q > 0 ? `✓ Choisi (${q})` : '+ Choisir';
    });

    // Render modal list
    const rows = [];
    orderMemo.forEach((qty, id) => {
      const item = ITEM_BY_ID.get(id);
      if (!item || qty <= 0) return;
      const linePrice = item.priceValue === null
        ? 'Prix variable'
        : `${(item.priceValue * qty).toLocaleString('fr-FR')} DA`;
      rows.push(`
        <div class="memo-row">
          <div class="memo-row-info">
            <strong>${escapeHtml(item.name)}</strong>
            <span>${escapeHtml(linePrice)}</span>
          </div>
          <div class="memo-qty-controls">
            <button type="button" class="memo-qty-btn" data-memo-dec="${item.id}" aria-label="Retirer un">−</button>
            <strong>${qty}</strong>
            <button type="button" class="memo-qty-btn" data-memo-inc="${item.id}" aria-label="Ajouter un">+</button>
          </div>
        </div>
      `);
    });

    memoListEl.innerHTML = rows.join('');
    memoTotalEl.textContent = totalDA > 0
      ? `${totalDA.toLocaleString('fr-FR')} DA${hasVariable ? ' + prix variable' : ''}`
      : (hasVariable ? 'Selon arrivage (crevettes)' : '0 DA');
    memoVarNoteEl.style.display = hasVariable ? 'block' : 'none';
  }

  function openLightbox(itemId) {
    const item = ITEM_BY_ID.get(itemId);
    if (!item) return;

    lightboxImgWrap.innerHTML = `
      <img
        src="${escapeHtml(item.image)}"
        alt="${escapeHtml(item.name)}"
        onerror="window.__handleDishImgError(this, '${escapeHtml(item.name).replace(/'/g, "\\'")}', '${item.categoryEmoji}')"
      />
    `;
    lightboxCat.textContent = `${item.categoryEmoji} ${item.categoryTitle}`;
    lightboxTitle.textContent = item.name;
    lightboxPrice.textContent = item.priceLabel;
    if (item.ingredients) {
      lightboxIngredients.textContent = item.ingredients;
      lightboxIngredients.style.display = 'block';
    } else {
      lightboxIngredients.textContent = '';
      lightboxIngredients.style.display = 'none';
    }

    lightboxBackdrop.classList.add('open');
  }

  // Event delegation for menu cards
  menuContainerEl.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-memo-add]');
    if (addBtn) {
      const id = addBtn.getAttribute('data-memo-add');
      orderMemo.set(id, (orderMemo.get(id) || 0) + 1);
      updateMemoUI();
      return;
    }

    const photoBox = e.target.closest('[data-lightbox]');
    if (photoBox) {
      openLightbox(photoBox.getAttribute('data-lightbox'));
    }
  });

  menuContainerEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const photoBox = e.target.closest('[data-lightbox]');
      if (photoBox) {
        e.preventDefault();
        openLightbox(photoBox.getAttribute('data-lightbox'));
      }
    }
  });

  // Search & quick filters
  searchInputEl.addEventListener('input', () => {
    searchQuery = searchInputEl.value;
    searchClearEl.classList.toggle('visible', searchQuery.length > 0);
    renderMenu();
  });

  searchClearEl.addEventListener('click', () => {
    searchQuery = '';
    searchInputEl.value = '';
    searchClearEl.classList.remove('visible');
    renderMenu();
    searchInputEl.focus();
  });

  resetSearchBtn.addEventListener('click', () => {
    searchQuery = '';
    activeQuickFilter = 'all';
    searchInputEl.value = '';
    searchClearEl.classList.remove('visible');
    filterChips.forEach((c) => c.classList.toggle('active', c.dataset.filter === 'all'));
    renderMenu();
  });

  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      activeQuickFilter = chip.dataset.filter;
      filterChips.forEach((c) => c.classList.toggle('active', c === chip));
      renderMenu();
    });
  });

  // Modals close & memo controls
  lightboxClose.addEventListener('click', () => lightboxBackdrop.classList.remove('open'));
  lightboxBackdrop.addEventListener('click', (e) => {
    if (e.target === lightboxBackdrop) lightboxBackdrop.classList.remove('open');
  });

  memoDrawerBtn.addEventListener('click', () => memoBackdrop.classList.add('open'));
  memoClose.addEventListener('click', () => memoBackdrop.classList.remove('open'));
  memoBackdrop.addEventListener('click', (e) => {
    if (e.target === memoBackdrop) memoBackdrop.classList.remove('open');
  });

  memoListEl.addEventListener('click', (e) => {
    const inc = e.target.closest('[data-memo-inc]');
    if (inc) {
      const id = inc.getAttribute('data-memo-inc');
      orderMemo.set(id, (orderMemo.get(id) || 0) + 1);
      updateMemoUI();
      return;
    }
    const dec = e.target.closest('[data-memo-dec]');
    if (dec) {
      const id = dec.getAttribute('data-memo-dec');
      const next = (orderMemo.get(id) || 0) - 1;
      if (next <= 0) orderMemo.delete(id);
      else orderMemo.set(id, next);
      updateMemoUI();
    }
  });

  clearMemoBtn.addEventListener('click', () => {
    orderMemo.clear();
    updateMemoUI();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      lightboxBackdrop.classList.remove('open');
      memoBackdrop.classList.remove('open');
    }
  });

  // Scroll-spy for category pills
  function setupScrollSpy() {
    const onScroll = () => {
      const sections = document.querySelectorAll('[data-section-cat]');
      if (!sections.length) return;
      const threshold = 165;
      let currentCat = sections[0].getAttribute('data-section-cat');

      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= threshold) {
          currentCat = sec.getAttribute('data-section-cat');
        }
      });

      document.querySelectorAll('.cat-tab').forEach((tab) => {
        const isMatch = tab.getAttribute('data-cat') === currentCat;
        if (isMatch && !tab.classList.contains('active')) {
          tab.classList.add('active');
          tab.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        } else if (!isMatch) {
          tab.classList.remove('active');
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Initialize
  renderCategoryNav();
  renderMenu();
  updateMemoUI();
  setupScrollSpy();
})();
