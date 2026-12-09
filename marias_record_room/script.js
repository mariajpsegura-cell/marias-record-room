// Maria's Record Room — simple vanilla JavaScript interactions
document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.textContent = open ? '×' : '☰';
    });
  }

  // Demo shopping bag counter (resets when the page is refreshed).
  let cartCount = 0;
  const counter = document.querySelector('#cart-count');
  const cartMessage = document.querySelector('#cart-message');
  document.querySelectorAll('.add-button').forEach(button => {
    button.addEventListener('click', () => {
      cartCount += 1;
      if (counter) counter.textContent = cartCount;
      if (cartMessage) cartMessage.textContent = `${button.dataset.product} added to your bag! Your bag has ${cartCount} item${cartCount === 1 ? '' : 's'}.`;
      button.textContent = 'Added ✓';
      setTimeout(() => button.textContent = 'Add to bag +', 1100);
    });
  });

  // Product category filters and live search.
  const filters = document.querySelectorAll('.filter');
  const search = document.querySelector('#product-search');
  const cards = document.querySelectorAll('.product-card');
  let activeFilter = 'all';
  function updateProducts() {
    const term = search ? search.value.trim().toLowerCase() : '';
    cards.forEach(card => {
      const matchesCategory = activeFilter === 'all' || card.dataset.category === activeFilter;
      const matchesSearch = card.dataset.name.includes(term);
      card.hidden = !(matchesCategory && matchesSearch);
    });
  }
  filters.forEach(filter => filter.addEventListener('click', () => {
    filters.forEach(item => item.classList.remove('active'));
    filter.classList.add('active');
    activeFilter = filter.dataset.filter;
    updateProducts();
  }));
  if (search) search.addEventListener('input', updateProducts);

  // Demo forms: validate in the browser and show a confirmation without sending data.
  const newsletter = document.querySelector('#newsletter-form');
  if (newsletter) newsletter.addEventListener('submit', event => {
    event.preventDefault();
    document.querySelector('#newsletter-message').textContent = 'You’re on the list — thanks for stopping by! (Demo only)';
    newsletter.reset();
  });

  const contact = document.querySelector('#contact-form');
  if (contact) contact.addEventListener('submit', event => {
    event.preventDefault();
    const name = document.querySelector('#name').value.trim();
    document.querySelector('#contact-message').textContent = `Thanks, ${name}! Your demo message is ready. No information has been sent.`;
    contact.reset();
  });
});
