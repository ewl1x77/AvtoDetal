const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

const cartButton = document.getElementById('cartButton');
const cartModal = document.getElementById('cartModal');
if (cartButton && cartModal) {
  const closeModal = () => cartModal.setAttribute('hidden', '');
  const openModal = () => cartModal.removeAttribute('hidden');
  cartButton.addEventListener('click', openModal);
  cartModal.addEventListener('click', (e) => {
    if (e.target instanceof HTMLElement && (e.target.dataset.close !== undefined || e.target.classList.contains('modal-backdrop'))) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !cartModal.hasAttribute('hidden')) closeModal();
  });
}

document.querySelectorAll('[data-add-to-cart]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const event = new CustomEvent('cart:add');
    document.dispatchEvent(event);
    const modal = document.getElementById('cartModal');
    if (modal) modal.removeAttribute('hidden');
  });
});

const contactForm = document.getElementById('contactForm');
if (contactForm instanceof HTMLFormElement) {
  const formNote = document.getElementById('formNote');
  const setError = (name, text) => {
    const el = document.querySelector(`[data-error-for="${name}"]`);
    if (el) el.textContent = text;
  };
  const clearErrors = () => {
    contactForm.querySelectorAll('.error').forEach((e) => (e.textContent = ''));
  };
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();
    const formData = new FormData(contactForm);
    const name = String(formData.get('name') || '').trim();
    const phone = String(formData.get('phone') || '').trim();
    let valid = true;
    if (name.length < 2) { setError('name', 'Введите имя'); valid = false; }
    if (!/^[+]?\d|[+]?\s?\(?\d/.test(phone)) { setError('phone', 'Введите телефон'); valid = false; }
    if (!valid) return;
    if (formNote) formNote.textContent = 'Спасибо! Мы свяжемся с вами в ближайшее время.';
    contactForm.reset();
  });
}


