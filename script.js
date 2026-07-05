// ── DATA T-shirt ──
      const books = [
        { id:1, name:"DESIRE",  genre:"Design by m laesa razzaq(owner brand)",   price:150000, img:"images/baju1.jpg", desc:"Design ini terinspirasi dari petinju legendaris yaitu MIKE TYSON yang saya edit di aplikasi canva dan dijadikan design brand ." },
        { id:2, name:"DESIRE",    genre:"Design by m laesa razzaq(owner brand)",  price:150000, img:"images/baju2.jpg", desc:"Design ini dibuat dari gambar saya pribadi,gambar itu sendiri terinpirasi dari gambar orang lain yang lewat ke beranda tiktok saya lalu saya tiru, lalu saya jadikan sebuah design." },
        { id:3, name:"DESIRE",   genre:"Design by m laesa razzaq(owner brand)",  price:150000, img:"images/baju3.jpg", desc:"Design ini dibuat menggunakan aplikasi canva yang terinspirasi dari sosok manusia berkepala domba.Lalu saya jadikan sebuah design." },
        { id:4, name:"DESIRE",  genre:"Design by m laesa razzaq(owner brand)",    price:150000, img:"images/baju4.jpg", desc:"Design ini dibuat dari gambar saya pribadi yang terinspirasi dari sebuah lirik lagu yang berjudul letdown dari radiohead." },
        { id:5, name:"DESIRE",   genre:"Design by m laesa razzaq(owner brand)",       price:150000, img:"images/baju5.jpg", desc:"Design ini dibuat menggunakan aplikasi canva yang terinspirasi dari sosok manusia berkepala domba.Lalu saya jadikan sebuah design." },
        { id:6, name:"DESIRE",   genre:"Design by m laesa razzaq(owner brand)",           price:150000, img:"images/baju6.jpg", desc:"Design ini dibuat dari gambar saya pribadi yang saya liat dari beranda intagram dan saya tiru gambarnya lalu dibuatkan design." },
      ];

      // ── RENDER T-shirt ──
      const grid = document.getElementById('bookGrid');
      books.forEach(b => {
        grid.innerHTML += `
        <div class="col">
          <div class="book-card card h-100">
            <div class="card-img-wrapper">
              <img src="${b.img}" alt="${b.name}" loading="lazy">
              <div class="card-overlay">
                <button class="btn-detail-overlay" onclick="openDetail(${b.id})">Lihat Detail</button>
              </div>
            </div>
            <div class="card-body" onclick="openDetail(${b.id})" style="cursor:pointer">
              <p class="book-name">${b.name}</p>
              <p class="book-desc">${b.genre}</p>
            </div>
            <div class="card-footer">
              <button class="btn-cart" onclick="addToCart(${b.id},1,this)">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
                Tambah
              </button>
              <span class="harga">Rp ${b.price.toLocaleString('id-ID')}</span>
            </div>
          </div>
        </div>`;
      });

      // ── CART STATE ──
      let cart = [];

      function addToCart(id, qty, btnEl) {
        const book = books.find(b => b.id === id);
        const existing = cart.find(c => c.id === id);
        if (existing) {
          existing.qty += qty;
        } else {
          cart.push({ ...book, qty });
        }
        updateCartUI();
        if (btnEl) {
          btnEl.textContent = '✓ Ditambahkan';
          btnEl.classList.add('added');
          setTimeout(() => {
            btnEl.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg> Tambah`;
            btnEl.classList.remove('added');
          }, 1200);
        }
        showToast(`"${book.name}" ditambahkan ke keranjang`);
      }

      function updateCartUI() {
        const total = cart.reduce((s, c) => s + c.qty, 0);
        const badge = document.getElementById('cartBadge');
        badge.textContent = total;
        badge.classList.toggle('show', total > 0);
        renderCartItems();
      }

      function renderCartItems() {
        const body = document.getElementById('cartBody');
        const footer = document.getElementById('cartFooter');
        const empty = document.getElementById('cartEmpty');
        if (cart.length === 0) {
          empty.style.display = 'block';
          footer.style.display = 'none';
          [...body.children].forEach(el => { if (el !== empty) el.remove(); });
          return;
        }
        empty.style.display = 'none';
        footer.style.display = 'block';
        [...body.children].forEach(el => { if (el !== empty) el.remove(); });
        cart.forEach(item => {
          const div = document.createElement('div');
          div.className = 'cart-item';
          div.innerHTML = `
            <img src="${item.img}" alt="${item.name}" class="cart-item-img">
            <div class="cart-item-info">
              <p class="cart-item-name">${item.name}</p>
              <p class="cart-item-price">Rp ${item.price.toLocaleString('id-ID')}</p>
              <div class="cart-item-qty">
                <button class="cart-qty-btn" onclick="changeQty(${item.id},-1)">−</button>
                <span class="cart-qty-num">${item.qty}</span>
                <button class="cart-qty-btn" onclick="changeQty(${item.id},1)">+</button>
              </div>
            </div>
            <button class="cart-item-remove" onclick="removeItem(${item.id})" title="Hapus">✕</button>`;
          body.appendChild(div);
        });
        const grandTotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
        document.getElementById('cartTotal').textContent = 'Rp ' + grandTotal.toLocaleString('id-ID');
      }

      function changeQty(id, delta) {
        const item = cart.find(c => c.id === id);
        if (!item) return;
        item.qty += delta;
        if (item.qty <= 0) removeItem(id);
        else updateCartUI();
      }

      function removeItem(id) {
        cart = cart.filter(c => c.id !== id);
        updateCartUI();
      }

      // ── CART PANEL TOGGLE ──
      const cartBtn = document.getElementById('cartBtn');
      const cartPanel = document.getElementById('cartPanel');
      const cartOverlay = document.getElementById('cartOverlay');
      const cartClose = document.getElementById('cartClose');

      function openCart() { cartPanel.classList.add('open'); cartOverlay.classList.add('open'); }
      function closeCart() { cartPanel.classList.remove('open'); cartOverlay.classList.remove('open'); }

      cartBtn.addEventListener('click', openCart);
      cartClose.addEventListener('click', closeCart);
      cartOverlay.addEventListener('click', closeCart);

      // ── MODAL DETAIL ──
      let modalQty = 1;
      let currentModalId = null;
      const detailModal = new bootstrap.Modal(document.getElementById('detailModal'));

      function openDetail(id) {
        const b = books.find(x => x.id === id);
        if (!b) return;
        currentModalId = id;
        modalQty = 1;
        document.getElementById('modalImg').src = b.img;
        document.getElementById('modalImg').alt = b.name;
        document.getElementById('modalName').textContent = b.name;
        document.getElementById('modalGenre').textContent = b.genre;
        document.getElementById('modalPrice').textContent = 'Rp ' + b.price.toLocaleString('id-ID');
        document.getElementById('modalDesc').textContent = b.desc;
        document.getElementById('qtyNum').textContent = 1;
        detailModal.show();
      }

      document.getElementById('qtyMinus').addEventListener('click', () => {
        if (modalQty > 1) { modalQty--; document.getElementById('qtyNum').textContent = modalQty; }
      });
      document.getElementById('qtyPlus').addEventListener('click', () => {
        modalQty++; document.getElementById('qtyNum').textContent = modalQty;
      });
      document.getElementById('modalAddCart').addEventListener('click', () => {
        if (currentModalId) {
          addToCart(currentModalId, modalQty, null);
          detailModal.hide();
          setTimeout(openCart, 350);
        }
      });

      // ── CHECKOUT: ALAMAT + PEMBAYARAN ──
      const checkoutModalEl = document.getElementById('checkoutModal');
      const checkoutModal = new bootstrap.Modal(checkoutModalEl);
      let selectedPayment = null;

      const paymentInfo = {
        seabank: {
          label: 'SeaBank',
          detail: `Transfer ke rekening <strong>SeaBank 901234567890</strong> a.n. <strong>DESIRE.co</strong> <button class="copy-btn" onclick="copyText('901234567890')">Salin</button><br>Setelah transfer, klik "Konfirmasi &amp; Bayar Sekarang".`
        },
        dana: {
          label: 'DANA',
          detail: `Kirim ke nomor DANA <strong>0812-3456-7890</strong> a.n. <strong>DESIRE.co</strong> <button class="copy-btn" onclick="copyText('081234567890')">Salin</button><br>Pastikan nominal sesuai total pesanan.`
        },
        gopay: {
          label: 'GoPay',
          detail: `Kirim ke nomor GoPay <strong>0812-3456-7890</strong> a.n. <strong>DESIRE.co</strong> <button class="copy-btn" onclick="copyText('081234567890')">Salin</button><br>Pastikan nominal sesuai total pesanan.`
        },
        cod: {
          label: 'COD (Bayar di Tempat)',
          detail: `Pembayaran dilakukan secara tunai langsung kepada kurir saat paket diterima di alamatmu.`
        }
      };

      function copyText(text) {
        navigator.clipboard.writeText(text).then(() => showToast('Nomor disalin: ' + text));
      }

      // buka modal checkout dari cart panel
      document.getElementById('btnCheckout').addEventListener('click', () => {
        if (cart.length === 0) return;
        resetCheckoutForm();
        renderCheckoutSummary();
        closeCart();
        checkoutModal.show();
      });

      function resetCheckoutForm() {
        document.getElementById('checkoutFormStep').style.display = 'block';
        document.getElementById('checkoutProcessStep').style.display = 'none';
        document.getElementById('checkoutSuccessStep').style.display = 'none';
        document.getElementById('checkoutError').classList.remove('show');
        selectedPayment = null;
        document.querySelectorAll('.payment-card').forEach(c => c.classList.remove('selected'));
        document.getElementById('paymentDetailBox').classList.remove('show');
        document.getElementById('paymentDetailBox').innerHTML = '';
      }

      function renderCheckoutSummary() {
        const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
        const box = document.getElementById('checkoutSummary');
        let rows = cart.map(c => `
          <div class="checkout-summary-row"><span>${c.name} x${c.qty}</span><span>Rp ${(c.price*c.qty).toLocaleString('id-ID')}</span></div>
        `).join('');
        rows += `<div class="checkout-summary-row total"><span>Total</span><span>Rp ${total.toLocaleString('id-ID')}</span></div>`;
        box.innerHTML = rows;
      }

      // pilih metode pembayaran
      document.getElementById('paymentMethods').addEventListener('click', (e) => {
        const card = e.target.closest('.payment-card');
        if (!card) return;
        document.querySelectorAll('.payment-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        selectedPayment = card.dataset.method;
        const box = document.getElementById('paymentDetailBox');
        box.innerHTML = paymentInfo[selectedPayment].detail;
        box.classList.add('show');
      });

      // konfirmasi & simulasi pembayaran
      document.getElementById('btnConfirmOrder').addEventListener('click', () => {
        const nama = document.getElementById('inputNama').value.trim();
        const telepon = document.getElementById('inputTelepon').value.trim();
        const alamat = document.getElementById('inputAlamat').value.trim();
        const errEl = document.getElementById('checkoutError');

        if (!nama || !telepon || !alamat || !selectedPayment) {
          errEl.textContent = !selectedPayment
            ? 'Mohon pilih metode pembayaran sebelum melanjutkan.'
            : 'Mohon lengkapi semua data alamat sebelum melanjutkan.';
          errEl.classList.add('show');
          return;
        }
        errEl.classList.remove('show');

        // tampilkan proses
        document.getElementById('checkoutFormStep').style.display = 'none';
        document.getElementById('checkoutProcessStep').style.display = 'block';

        // simulasi delay pembayaran
        setTimeout(() => {
          finalizeOrder(nama, telepon, alamat);
        }, 1800);
      });

      let lastOrder = null;

      function finalizeOrder(nama, telepon, alamat) {
        const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
        const orderId = 'DSR-' + Date.now().toString().slice(-8);
        lastOrder = { orderId, nama, telepon, alamat, method: paymentInfo[selectedPayment].label, items: [...cart], total };

        document.getElementById('checkoutProcessStep').style.display = 'none';
        document.getElementById('checkoutSuccessStep').style.display = 'block';
        document.getElementById('successOrderId').textContent = '#' + orderId;

        const itemRows = lastOrder.items.map(it => `
          <div class="success-box-row"><span>${it.name} x${it.qty}</span><span>Rp ${(it.price*it.qty).toLocaleString('id-ID')}</span></div>
        `).join('');
        document.getElementById('successBox').innerHTML = `
          ${itemRows}
          <div class="success-box-row"><span>Metode Bayar</span><span>${lastOrder.method}</span></div>
          <div class="success-box-row"><span>Dikirim ke</span><span>${lastOrder.nama}</span></div>
          <div class="success-box-row total"><span>Total Dibayar</span><span>Rp ${total.toLocaleString('id-ID')}</span></div>
        `;

        // kosongkan keranjang setelah pembayaran berhasil
        cart = [];
        updateCartUI();
      }

      document.getElementById('btnSuccessWA').addEventListener('click', () => {
        if (!lastOrder) return;
        const lines = lastOrder.items.map(c => `- ${c.name} x${c.qty} = Rp ${(c.price*c.qty).toLocaleString('id-ID')}`).join('\n');
        const msg = encodeURIComponent(
          `Halo DESIRE, saya sudah melakukan pembayaran untuk pesanan #${lastOrder.orderId}\n\n` +
          `Nama: ${lastOrder.nama}\nNo. WA: ${lastOrder.telepon}\nAlamat: ${lastOrder.alamat}\n\n` +
          `Detail Pesanan:\n${lines}\n\nTotal: Rp ${lastOrder.total.toLocaleString('id-ID')}\nMetode Bayar: ${lastOrder.method}\n\nMohon segera diproses, terima kasih!`
        );
        window.open(`https://wa.me/6281234567890?text=${msg}`, '_blank');
      });

      // ── TOAST ──
      function showToast(msg) {
        const t = document.getElementById('toastCart');
        t.textContent = msg;
        t.classList.add('show');
        setTimeout(() => t.classList.remove('show'), 2500);
      }

      // ── NAV ──
      document.getElementById('navToggle').addEventListener('click', () => {
        document.getElementById('navLinks').classList.toggle('open');
      });
      document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
          const target = document.querySelector(a.getAttribute('href'));
          if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
        });
      });
