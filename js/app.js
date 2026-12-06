// Lógica inicial del catálogo y carrito - Bramdising
document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const cartDisplay = document.querySelector('.cart');
  let cartCount = 0;

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  document.querySelectorAll('.btn-black').forEach(btn => {
    btn.addEventListener('click', () => {
      cartCount++;
      cartDisplay.textContent = `Carrito (${cartCount})`;
    });
  });
});