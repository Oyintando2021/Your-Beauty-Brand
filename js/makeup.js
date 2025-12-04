// Modal logic
const modal = document.getElementById('customizeModal');
const modalTitle = document.getElementById('modalTitle');
const closeModal = modal.querySelector('.close');
const customizeButtons = document.querySelectorAll('.customize-btn');
const shadeGrid = document.getElementById('shadeGrid');
const addToCartBtn = document.getElementById('addToCartBtn');
const cartList = document.getElementById('cartList');

const shades = [
  { name: 'Ruby Red', color: '#9B111E' },
  { name: 'Rose Pink', color: '#FF66CC' },
  { name: 'Plum', color: '#8E4585' },
  { name: 'Nude Beige', color: '#F5E1DA' },
  { name: 'Coral', color: '#FF7F50' },
  { name: 'Mauve', color: '#E0B0FF' },
  { name: 'Berry', color: '#A52A2A' },
  { name: 'Wine', color: '#722F37' },
  { name: 'Peach', color: '#FFDAB9' },
  { name: 'Cherry', color: '#DE3163' }
];

let currentProduct = '';
let cart = [];

// Open modal & load shades
customizeButtons.forEach(button => {
  button.addEventListener('click', () => {
    currentProduct = button.dataset.product;
    modalTitle.textContent = `Customize ${currentProduct}`;

    // Clear previous shades
    shadeGrid.innerHTML = '';

    // Add shade items
    shades.forEach(shade => {
      const div = document.createElement('div');
      div.classList.add('shade-item');
      div.innerHTML = `
        <div style="width:30px; height:30px; background:${shade.color}; border-radius:50%; margin:auto; border:1px solid #ccc;"></div>
        <strong>${shade.name}</strong><br>
        Qty: <input type="number" min="0" value="0" data-shade="${shade.name}">
      `;
      shadeGrid.appendChild(div);
    });

    modal.classList.add('show');
  });
});

// Close modal
closeModal.addEventListener('click', () => modal.classList.remove('show'));
window.addEventListener('click', e => { 
  if (e.target === modal) modal.classList.remove('show'); 
});

// Add to cart
addToCartBtn.addEventListener('click', () => {
  const inputs = shadeGrid.querySelectorAll('input[type="number"]');
  let added = false;

  inputs.forEach(input => {
    const qty = parseInt(input.value);
    if (qty > 0) {
      cart.push({
        product: currentProduct,
        shade: input.dataset.shade,
        quantity: qty
      });
      added = true;
    }
  });

  if (!added) {
    alert('Please select at least one shade.');
    return;
  }

  updateCart();
  modal.classList.remove('show');
});

// Update cart section
function updateCart() {
  cartList.innerHTML = '';
  cart.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.product} - ${item.shade} x ${item.quantity}`;
    cartList.appendChild(li);
  });
}

// Checkout
document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (cart.length === 0) {
    alert('Your bucket is empty.');
    return;
  }
  alert('Proceeding to checkout!');
});
