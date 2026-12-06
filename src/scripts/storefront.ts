import type { Product } from '../data/mockData';
import { formatRupiah } from '../data/mockData';

interface CartItem {
  id: string;
  quantity: number;
}

const STORAGE_KEY = 'nismara-demo-cart-v1';

const products: Product[] = Array.isArray(window.__NISMARA_PRODUCTS__)
  ? window.__NISMARA_PRODUCTS__
  : [];

const productById = new Map<string, Product>(products.map((p) => [p.id, p]));

let cart: CartItem[] = [];
let storageFailed = false;
let toastTimer: number | undefined;
let lastFocusedElement: HTMLElement | null = null;
let activeModalProductId: string | null = null;
let modalQuantity = 1;

function loadCart(): void {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      cart = [];
      return;
    }
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed)) {
      cart = parsed.filter(
        (item): item is CartItem =>
          typeof item === 'object' &&
          item !== null &&
          typeof (item as CartItem).id === 'string' &&
          typeof (item as CartItem).quantity === 'number' &&
          (item as CartItem).quantity > 0 &&
          productById.has((item as CartItem).id)
      );
    }
  } catch {
    storageFailed = true;
    cart = [];
  }
}

function saveCart(): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch {
    storageFailed = true;
  }
}

function showToast(message: string): void {
  const toast = document.getElementById('nismara-toast');
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.hidden = true;
  }, 3400);
}

function getTotalCount(): number {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function getSubtotal(): number {
  return cart.reduce((sum, item) => {
    const product = productById.get(item.id);
    return product ? sum + product.price * item.quantity : sum;
  }, 0);
}

function renderCart(): void {
  const navCount = document.getElementById('nav-cart-count');
  const emptyState = document.getElementById('cart-empty-state');
  const errorState = document.getElementById('cart-error-state');
  const itemsList = document.getElementById('cart-items-list');
  const cartFooter = document.getElementById('cart-footer');
  const subtotalEl = document.getElementById('cart-subtotal');

  const count = getTotalCount();
  if (navCount) {
    navCount.textContent = String(count);
  }

  if (errorState) {
    errorState.hidden = !storageFailed;
  }

  if (!itemsList || !emptyState || !cartFooter || !subtotalEl) return;

  itemsList.replaceChildren();

  if (cart.length === 0) {
    emptyState.hidden = false;
    cartFooter.hidden = true;
    subtotalEl.textContent = formatRupiah(0);
    return;
  }

  emptyState.hidden = true;
  cartFooter.hidden = false;
  subtotalEl.textContent = formatRupiah(getSubtotal());

  for (const item of cart) {
    const product = productById.get(item.id);
    if (!product) continue;

    const li = document.createElement('li');
    li.className = 'flex gap-3.5 rounded-md border border-stonehair bg-white p-3.5';

    const img = document.createElement('img');
    img.src = product.image;
    img.alt = product.imageAlt;
    img.width = 72;
    img.height = 96;
    img.className = 'h-24 w-[72px] shrink-0 rounded-sm object-cover bg-alabaster-warm';

    const body = document.createElement('div');
    body.className = 'flex min-w-0 flex-1 flex-col justify-between';

    const topRow = document.createElement('div');
    const title = document.createElement('p');
    title.className = 'font-serif text-lg font-medium leading-snug text-forest-ink';
    title.textContent = product.name;

    const meta = document.createElement('p');
    meta.className = 'mt-0.5 text-xs text-charcoal-muted';
    meta.textContent = `${product.volume} · ${formatRupiah(product.price)}`;

    topRow.append(title, meta);

    const actions = document.createElement('div');
    actions.className = 'mt-3 flex items-center justify-between gap-2';

    const qtyWrap = document.createElement('div');
    qtyWrap.className = 'inline-flex items-center rounded-sm border border-stonehair bg-alabaster';

    const decBtn = document.createElement('button');
    decBtn.type = 'button';
    decBtn.className = 'inline-flex h-10 w-10 items-center justify-center text-sm text-charcoal hover:bg-sage-soft';
    decBtn.setAttribute('aria-label', `Kurangi jumlah ${product.name}`);
    decBtn.textContent = '-';
    decBtn.addEventListener('click', () => updateQuantity(product.id, item.quantity - 1));

    const qtyText = document.createElement('span');
    qtyText.className = 'min-w-[28px] text-center text-xs font-semibold text-charcoal';
    qtyText.textContent = String(item.quantity);

    const incBtn = document.createElement('button');
    incBtn.type = 'button';
    incBtn.className = 'inline-flex h-10 w-10 items-center justify-center text-sm text-charcoal hover:bg-sage-soft';
    incBtn.setAttribute('aria-label', `Tambah jumlah ${product.name}`);
    incBtn.textContent = '+';
    incBtn.addEventListener('click', () => updateQuantity(product.id, item.quantity + 1));

    qtyWrap.append(decBtn, qtyText, incBtn);

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'inline-flex min-h-[40px] items-center px-2 text-xs font-medium text-charcoal-muted underline underline-offset-4 hover:text-charcoal';
    removeBtn.setAttribute('aria-label', `Hapus ${product.name} dari keranjang`);
    removeBtn.textContent = 'Hapus';
    removeBtn.addEventListener('click', () => updateQuantity(product.id, 0));

    actions.append(qtyWrap, removeBtn);
    body.append(topRow, actions);
    li.append(img, body);
    itemsList.append(li);
  }
}

function addToCart(productId: string, qty = 1): void {
  const product = productById.get(productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity += qty;
  } else {
    cart.push({ id: productId, quantity: qty });
  }

  const checkoutSuccess = document.getElementById('cart-checkout-success');
  if (checkoutSuccess) checkoutSuccess.hidden = true;

  saveCart();
  renderCart();
  showToast(`${qty}x ${product.name} ditambahkan ke keranjang demo.`);
}

function updateQuantity(productId: string, nextQty: number): void {
  if (nextQty <= 0) {
    cart = cart.filter((item) => item.id !== productId);
  } else {
    const target = cart.find((item) => item.id === productId);
    if (target) target.quantity = nextQty;
  }
  saveCart();
  renderCart();
}

function openCartDrawer(): void {
  const backdrop = document.getElementById('cart-drawer-backdrop');
  const openBtn = document.getElementById('open-cart-btn');
  const closeBtn = document.getElementById('close-cart-btn');
  if (!backdrop) return;

  lastFocusedElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  backdrop.hidden = false;
  document.body.style.overflow = 'hidden';
  openBtn?.setAttribute('aria-expanded', 'true');
  closeBtn?.focus();
}

function closeCartDrawer(): void {
  const backdrop = document.getElementById('cart-drawer-backdrop');
  const openBtn = document.getElementById('open-cart-btn');
  if (!backdrop || backdrop.hidden) return;

  backdrop.hidden = true;
  document.body.style.overflow = '';
  openBtn?.setAttribute('aria-expanded', 'false');
  if (lastFocusedElement) {
    lastFocusedElement.focus();
    lastFocusedElement = null;
  }
}

function openProductModal(productId: string): void {
  const product = productById.get(productId);
  const backdrop = document.getElementById('product-modal-backdrop');
  if (!product || !backdrop) return;

  activeModalProductId = product.id;
  modalQuantity = 1;
  lastFocusedElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;

  const img = document.getElementById('modal-product-image') as HTMLImageElement | null;
  const cat = document.getElementById('modal-product-category');
  const vol = document.getElementById('modal-product-volume');
  const title = document.getElementById('modal-product-title');
  const price = document.getElementById('modal-product-price');
  const desc = document.getElementById('modal-product-description');
  const origin = document.getElementById('modal-product-origin');
  const notes = document.getElementById('modal-product-notes');
  const compList = document.getElementById('modal-product-composition');
  const shelf = document.getElementById('modal-product-shelf');
  const serving = document.getElementById('modal-product-serving');
  const qtyValue = document.getElementById('modal-qty-value');

  if (img) {
    img.src = product.image;
    img.alt = product.imageAlt;
  }
  if (cat) cat.textContent = product.category;
  if (vol) vol.textContent = product.volume;
  if (title) title.textContent = product.name;
  if (price) price.textContent = formatRupiah(product.price);
  if (desc) desc.textContent = product.description;
  if (origin) origin.textContent = product.origin;
  if (notes) notes.textContent = `Tasting notes: ${product.notes.join(' · ')}`;
  if (shelf) shelf.textContent = product.shelfLife;
  if (serving) serving.textContent = product.servingSuggestion;
  if (qtyValue) qtyValue.textContent = String(modalQuantity);

  if (compList) {
    compList.replaceChildren();
    for (const line of product.composition) {
      const li = document.createElement('li');
      li.textContent = line;
      compList.append(li);
    }
  }

  backdrop.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('close-product-modal')?.focus();
}

function closeProductModal(): void {
  const backdrop = document.getElementById('product-modal-backdrop');
  if (!backdrop || backdrop.hidden) return;

  backdrop.hidden = true;
  document.body.style.overflow = '';
  activeModalProductId = null;
  if (lastFocusedElement) {
    lastFocusedElement.focus();
    lastFocusedElement = null;
  }
}

function setupRevealObserver(): void {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nodes = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (prefersReduced || !('IntersectionObserver' in window)) {
    nodes.forEach((node) => node.setAttribute('data-reveal', 'visible'));
    return;
  }

  document.documentElement.classList.add('js-ready');
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-reveal', 'visible');
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
  );

  nodes.forEach((node) => observer.observe(node));
}

function initStorefront(): void {
  loadCart();
  renderCart();
  setupRevealObserver();

  document.getElementById('open-cart-btn')?.addEventListener('click', openCartDrawer);
  document.getElementById('close-cart-btn')?.addEventListener('click', closeCartDrawer);

  document.getElementById('cart-drawer-backdrop')?.addEventListener('click', (event) => {
    if (event.target === event.currentTarget) {
      closeCartDrawer();
    }
  });

  document.getElementById('cart-clear-btn')?.addEventListener('click', () => {
    cart = [];
    saveCart();
    renderCart();
    showToast('Keranjang demo telah dikosongkan.');
  });

  document.getElementById('cart-checkout-btn')?.addEventListener('click', () => {
    const loadingEl = document.getElementById('cart-loading-state');
    const successEl = document.getElementById('cart-checkout-success');
    const summaryEl = document.getElementById('cart-checkout-summary');
    const checkoutBtn = document.getElementById('cart-checkout-btn') as HTMLButtonElement | null;
    if (cart.length === 0) return;

    const totalItems = getTotalCount();
    const subtotalText = formatRupiah(getSubtotal());

    if (checkoutBtn) checkoutBtn.disabled = true;
    if (loadingEl) loadingEl.hidden = false;

    window.setTimeout(() => {
      if (loadingEl) loadingEl.hidden = true;
      if (checkoutBtn) checkoutBtn.disabled = false;
      if (summaryEl) {
        summaryEl.textContent = `${totalItems} botol kopi dengan estimasi ${subtotalText} berhasil direkam sebagai simulasi pesanan demo.`;
      }
      cart = [];
      saveCart();
      renderCart();
      if (successEl) successEl.hidden = false;
    }, 380);
  });

  document.getElementById('close-product-modal')?.addEventListener('click', closeProductModal);
  document.getElementById('product-modal-backdrop')?.addEventListener('click', (event) => {
    if (event.target === event.currentTarget) {
      closeProductModal();
    }
  });

  document.getElementById('modal-qty-dec')?.addEventListener('click', () => {
    modalQuantity = Math.max(1, modalQuantity - 1);
    const el = document.getElementById('modal-qty-value');
    if (el) el.textContent = String(modalQuantity);
  });

  document.getElementById('modal-qty-inc')?.addEventListener('click', () => {
    modalQuantity = Math.min(24, modalQuantity + 1);
    const el = document.getElementById('modal-qty-value');
    if (el) el.textContent = String(modalQuantity);
  });

  document.getElementById('modal-add-cart')?.addEventListener('click', () => {
    if (!activeModalProductId) return;
    const idToAdd = activeModalProductId;
    const qtyToAdd = modalQuantity;
    closeProductModal();
    addToCart(idToAdd, qtyToAdd);
  });

  document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    const openBtn = target.closest<HTMLElement>('[data-open-product]');
    if (openBtn) {
      const id = openBtn.getAttribute('data-open-product');
      if (id) openProductModal(id);
      return;
    }

    const addBtn = target.closest<HTMLElement>('[data-add-cart]');
    if (addBtn) {
      const id = addBtn.getAttribute('data-add-cart');
      if (id) addToCart(id, 1);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    closeProductModal();
    closeCartDrawer();
  });
}

initStorefront();
