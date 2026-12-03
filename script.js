
const nomorWhatsApp = "6281234567890";

const produk = [
    {
        nama: "Pink Blossom",
        harga: 45000,
        gambar: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600",
        deskripsi: "Sweet pink floral nails ♡"
    },
    {
        nama: "Cherry Coquette",
        harga: 50000,
        gambar: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=600",
        deskripsi: "Cute bows and cherry vibes"
    },
    {
        nama: "Milky French",
        harga: 55000,
        gambar: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=600",
        deskripsi: "Elegant and timeless nails"
    },
    {
        nama: "Rose Romance",
        harga: 48000,
        gambar: "https://images.unsplash.com/photo-1604902396830-aca29e19b067?w=600",
        deskripsi: "Lovely rose-inspired design"
    },
    {
        nama: "Pearl Princess",
        harga: 52000,
        gambar: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=600",
        deskripsi: "Soft pearl princess look"
    },
    {
        nama: "Latte Nude",
        harga: 60000,
        gambar: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=600",
        deskripsi: "Minimalist nude aesthetic"
    }
];

function tampilkanProduk() {
    const daftar = document.getElementById("daftarProduk");

    daftar.innerHTML = produk.map((item, index) => `
        <div class="product-card">
            <div class="product-image">
                <img src="${item.gambar}" alt="${item.nama}">
            </div>
            <h3>${item.nama}</h3>
            <p>${item.deskripsi}</p>
            <p class="price">Rp${item.harga.toLocaleString("id-ID")}</p>
            <button onclick="pesanProduk(${index})">
                Add to Cart ♡
            </button>
        </div>
    `).join("");
}

let keranjang = [];

function pesanProduk(index) {
    const item = produk[index];
    const ada = keranjang.find(p => p.nama === item.nama);

    if (ada) {
        ada.jumlah++;
    } else {
        keranjang.push({ ...item, jumlah: 1 });
    }

    tampilkanKeranjang();
    bukaKeranjang();
}

function bukaKeranjang() {
    document.getElementById("cartPanel").classList.add("active");
    document.getElementById("cartOverlay").classList.add("active");
}

function tutupKeranjang() {
    document.getElementById("cartPanel").classList.remove("active");
    document.getElementById("cartOverlay").classList.remove("active");
}

function tampilkanKeranjang() {
    const daftar = document.getElementById("cartItems");
    const jumlah = document.getElementById("cartCount");
    const totalElement = document.getElementById("cartTotal");

    let totalJumlah = 0;
    let totalHarga = 0;

    keranjang.forEach(item => {
        totalJumlah += item.jumlah;
        totalHarga += item.harga * item.jumlah;
    });

    jumlah.textContent = totalJumlah;
    totalElement.textContent = "Rp" + totalHarga.toLocaleString("id-ID");

    if (keranjang.length === 0) {
        daftar.innerHTML = `<p class="empty-cart">Your cart is waiting for love ♡</p>`;
        return;
    }

    daftar.innerHTML = keranjang.map((item, index) => `
        <div class="cart-item">
            <img src="${item.gambar}" alt="${item.nama}">
            <div class="cart-item-info">
                <h3>${item.nama}</h3>
                <p>Rp${item.harga.toLocaleString("id-ID")}</p>
                <div class="quantity-control">
                    <button onclick="ubahJumlah(${index}, -1)">−</button>
                    <span>${item.jumlah}</span>
                    <button onclick="ubahJumlah(${index}, 1)">+</button>
                </div>
            </div>
            <button class="remove-item" onclick="hapusProduk(${index})">✕</button>
        </div>
    `).join("");
}

function ubahJumlah(index, perubahan) {
    keranjang[index].jumlah += perubahan;

    if (keranjang[index].jumlah <= 0) {
        keranjang.splice(index, 1);
    }

    tampilkanKeranjang();
}

function hapusProduk(index) {
    keranjang.splice(index, 1);
    tampilkanKeranjang();
}

function checkoutCart() {
    if (keranjang.length === 0) {
        alert("Keranjang kamu masih kosong ♡");
        return;
    }

    const nama = document.getElementById("namaPembeli").value.trim();
    const hp = document.getElementById("hpPembeli").value.trim();
    const alamat = document.getElementById("alamatPembeli").value.trim();
    const catatan = document.getElementById("catatanPembeli").value.trim();

    if (!nama || !hp || !alamat) {
        alert("Lengkapi data pembeli dulu ya ♡");
        return;
    }

    let pesan = `🎀 *PESANAN BARU - YASSENAIL STUDIO* 🎀\n\n`;
    pesan += `*DATA PEMBELI*\n`;
    pesan += `Nama: ${nama}\n`;
    pesan += `WhatsApp: ${hp}\n`;
    pesan += `Alamat: ${alamat}\n`;
    pesan += `Catatan: ${catatan || "-"}\n\n`;

    pesan += `*DETAIL PESANAN*\n`;

    let total = 0;

    keranjang.forEach((item, index) => {
        const subtotal = item.harga * item.jumlah;
        total += subtotal;

        pesan += `${index + 1}. ${item.nama}\n`;
        pesan += `Jumlah: ${item.jumlah}\n`;
        pesan += `Harga: Rp${subtotal.toLocaleString("id-ID")}\n\n`;
    });

    pesan += `TOTAL: Rp${total.toLocaleString("id-ID")}\n\n`;
    pesan += `Terima kasih sudah memilih YasseNail Studio ♡`;

    const link = `https://wa.me/${6281286100483}?text=${encodeURIComponent(pesan)}`;

    window.open(link, "_blank");
}

tampilkanProduk();
tampilkanKeranjang();

// BACK TO TOP VISIBILITY
window.addEventListener("scroll", function () {
    const tombol = document.getElementById("backToTop");

    if (window.scrollY > 300) {
        tombol.classList.add("show");
    } else {
        tombol.classList.remove("show");
    }
});

// LOADING SCREEN
window.addEventListener("load", function () {
    setTimeout(function () {
        document.getElementById("loadingScreen").classList.add("hide");
    }, 1800);
});