// data produk (contoh)
const PRODUCTS = [
  { id: 1, brand: 'iphone', name: 'Case  iPhone 13', price: 45000, img: 'ip (27).jpg' },
  { id: 2, brand: 'iphone', name: 'Case iPhone 14', price: 50000, img: 'Iphone 14Pro.jpg' },
  { id: 3, brand: 'samsung', name: 'Case Astronot Samsung S21', price: 45000, img: 'Samsung S21.jpg' },
  { id: 4, brand: 'xiaomi', name: 'Case Soft  Xiomi 14T', price: 40000, img: 'Xiaomi 14T .jpg' },
  { id: 5, brand: 'iphone', name: 'Case Blue fire iPhone 12', price: 40000, img: 'iphone 12.jpg' },
  { id: 6, brand: 'samsung', name: 'Case Spiderman Samsung A52', price: 50000, img: 'samsung a52.jpg' }
];

// keranjang
let cart = JSON.parse(localStorage.getItem('cart')) || [];

const productsGrid = document.getElementById('productsGrid');
const cartBtn = document.getElementById('cartBtn');
const cartPopup = document.getElementById('cartPopup');
const cartItemsEl = document.getElementById('cartItems');
const cartTotalEl = document.getElementById('cartTotal');
const searchInput = document.getElementById('searchInput');
const filterBrand = document.getElementById('filterBrand');

function formatRupiah(val){
  return 'Rp ' + val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function renderProducts(list){
  productsGrid.innerHTML = '';
  list.forEach(p => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}" />
      <h3>${p.name}</h3>
      <p class="price">${formatRupiah(p.price)}</p>
      <div class="meta">Merek: ${p.brand.toUpperCase()}</div>
      <div class="actions">
        <button class="btn" onclick="addToCart(${p.id})">Tambah 🛒</button>
        <button class="btn primary" onclick="addToCart(${p.id}, true)">Beli Sekarang</button>
      </div>
    `;
    productsGrid.appendChild(card);
  });
}

function updateCartCount(){
  cartBtn.textContent = `🛒 (${cart.length})`;
}

function saveCart(){
  localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(id, checkoutNow=false){
  const prod = PRODUCTS.find(p => p.id === id);
  if(!prod) return;
  cart.push({ ...prod });
  saveCart();
  updateCartCount();
  if(checkoutNow){
    openCartPopup();
    checkout();
    return;
  }
  openCartPopup();
}

function renderCartItems(){
  cartItemsEl.innerHTML = '';
  if(cart.length === 0){
    cartItemsEl.innerHTML = '<p>Keranjang masih kosong.</p>';
    cartTotalEl.textContent = formatRupiah(0);
    return;
  }
  let total = 0;
  cart.forEach((item, idx) =>{
    total += item.price;
    const row = document.createElement('div');
    row.className = 'cart-row';
    row.innerHTML = `
      <img src="${item.img}" class="cart-img" />
      <div>
        <p>${item.name}</p>
        <p class="meta">${formatRupiah(item.price)}</p>
      </div>
      <button class="remove-btn" onclick="removeItem(${idx})">Hapus</button>
    `;
    cartItemsEl.appendChild(row);
  });
  cartTotalEl.textContent = formatRupiah(total);
}

function openCartPopup(){
  cartPopup.style.display = 'flex';
  renderCartItems();
}
function closeCartPopup(){
  cartPopup.style.display = 'none';
}

function removeItem(index){
  cart.splice(index,1);
  saveCart();
  renderCartItems();
  updateCartCount();
}

function clearCart(){
  if(!confirm('Kosongkan keranjang?')) return;
  cart = [];
  saveCart();
  renderCartItems();
  updateCartCount();
}

function checkout(){
  if(cart.length === 0){ 
    alert('Keranjang kosong'); 
    return; 
  }

  const waNumber = "6285122900191"; // nomor tujuan WA

  // buat pesan otomatis
  let message = "Halo, saya ingin memesan:%0A%0A";

  cart.forEach((item, index) => {
    message += `${index + 1}. ${item.name} - Rp ${item.price.toLocaleString()}%0A`;
  });

  const total = cart.reduce((a,b) => a + b.price, 0);
  message += `%0ATotal: Rp ${total.toLocaleString()}%0A%0ATerima kasih.`;

  // buat link wa.me
  const waLink = `https://wa.me/${waNumber}?text=${message}`;

  // buka WhatsApp
  window.open(waLink, "_blank");

  // bersihkan keranjang setelah checkout
  cart = [];
  saveCart();
  renderCartItems();
  updateCartCount();
  closeCartPopup();
}


// filter + search
searchInput.addEventListener('input', ()=>{
  const q = searchInput.value.trim().toLowerCase();
  const filtered = PRODUCTS.filter(p => (p.name + ' ' + p.brand).toLowerCase().includes(q));
  renderProducts(filtered);
});

filterBrand.addEventListener('change', ()=>{
  const b = filterBrand.value;
  if(b === 'all') renderProducts(PRODUCTS);
  else renderProducts(PRODUCTS.filter(p => p.brand === b));
});

// init
renderProducts(PRODUCTS);
updateCartCount();
