const products = [
  { name: "ACOME TWS GAMING T8 TWS ANTI DELAY", price: 129000, category: "musik",
     img: "C:/Universitas Pamulang/Tugas/WEB/Marketplace/img/acomeT8.webp",caption: "Mode Game Anti-Lag, Baterai Tahan Lama, Suara Jernih & Bass Nendang" },
  { name: "Thinkplus Lenovo XT62", price: 149000, category: "musik", img: "C:/Universitas Pamulang/Tugas/WEB/Marketplace/img/lenovoXT62.webp",
    caption: "Suara jernih, koneksi stabil, Cocok buat gaming & dengerin musik, Baterai tahan lama, desain elegan"
   },
  { name: "Mouse Gaming RGB LED Ergonomic Desain X1 Gaming Mouse USB", price: 99000, category: "komputer",
     img: "C:/Universitas Pamulang/Tugas/WEB/Marketplace/img/mouse1.webp", caption: "Rasakan kontrol penuh di medan tempur!" },
  { name: "Laptop Lenovo Ideapad Flex 7 14 2IN1 Touch I7 1355 16GB 1TB SSD", price: 199000, category: "komputer", 
    img: "C:/Universitas Pamulang/Tugas/WEB/Marketplace/img/Lenovoflex7.webp", caption: "Kerja fleksibel, gaya maksimal!" },
  { name: "SEPATU RUNNING ORTUSEIGHT HYPERBLAST 2.0", price: 179000, category: "sepatu",
     img: "C:/Universitas Pamulang/Tugas/WEB/Marketplace/img/Ortus.webp", caption: "Lari lebih cepat, nyaman, dan penuh gaya!" }
];

let cart = [];
let cartCount = 0;

function renderProducts(category = "all") {
  const container = document.getElementById("product-grid");
  container.innerHTML = "";

  const filtered = category === "all" ? products : products.filter(p => p.category === category);

  filtered.forEach((product, index) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
  <img src="${product.img}" alt="${product.name}">
  <h4>${product.name}</h4>
  <p class="caption">${product.caption}</p>
  <p>Rp${product.price.toLocaleString()}</p>
  <button onclick="addToCart(${index})">Tambah ke Keranjang</button>
`;
    container.appendChild(card);
  });
}

function addToCart(index) {
  cart.push(products[index]);
  cartCount++;
  document.getElementById("cart-count").textContent = cartCount;
}

function filterProducts(category) {
  renderProducts(category);
}

function checkout() {
  if (cart.length === 0) {
    alert("Keranjang kosong!");
    return;
  }

  const nama = document.getElementById("nama").value.trim();
  const alamat = document.getElementById("alamat").value.trim();
  const telepon = document.getElementById("telepon").value.trim();

  if (!nama || !alamat || !telepon) {
    alert("Mohon lengkapi semua informasi penerima.");
    return;
  }

  let message = "*Halo! Saya ingin memesan:*\n";
  cart.forEach((item, i) => {
    message += `${i + 1}. ${item.name} - Rp${item.price.toLocaleString()}\n`;
  });

  let total = cart.reduce((sum, item) => sum + item.price, 0);
  message += `\n*Total: Rp${total.toLocaleString()}*\n\n`;
  message += "*Informasi Penerima:*\n";
  message += `Nama: ${nama}\nAlamat: ${alamat}\nNo. HP: ${telepon}`;

  const phone = "62895344002218"; // GANTI dengan nomor WA Anda
  const encoded = encodeURIComponent(message);
  const link = `https://wa.me/${phone}?text=${encoded}`;
  window.open(link, "_blank");
}

renderProducts();
