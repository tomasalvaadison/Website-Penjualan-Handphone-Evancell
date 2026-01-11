const phoneList = {
    "IPHONE X": [
        { id: 1, name: "64gb", price: 9000000, image: "images/IphoneX.jpg", stock: 3 },
        { id: 2, name: "256gb", price: 11000000, image: "images/IphoneX.jpg", stock: 2},
    ],
    "IPHONE XS": [
        { id: 5, name: "64gb", price: 11000000, image: "images/iphoneXS.jpg", stock: 4 },
        { id: 6, name: "256gb", price: 13000000, image: "images/iphoneXS.jpg", stock: 2},
        { id: 7, name: "512gb", price: 15000000, image: "images/iphoneXS.jpg", stock: 1 },
    ],
    "IPHONE XS MAX": [
        { id: 9, name: "64gb", price: 12000000, image: "images/iphoneXSMax.jpg", stock: 3},
        { id: 10, name: "256gb", price: 14000000, image: "images/iphoneXSMax.jpg", stock: 2 },
        { id: 11, name: "512gb", price: 16000000, image: "images/iphoneXSMax.jpg", stock: 1 },
    ],
    "IPHONE XR": [
        { id: 12, name: "64gb", price: 8000000, image: "images/iphoneXR.jpg", stock: 5 },
        { id: 13, name: "128gb", price: 9000000, image: "images/iphoneXR.jpg", stock: 3 },
        { id: 14, name: "256gb", price: 10500000, image: "images/iphoneXR.jpg", stock: 2 },
    ],
    "IPHONE 11": [
        { id: 15, name: "64gb", price: 9000000, image: "images/iphone11.jpg", stock: 4 },
        { id: 16, name: "128gb", price: 10500000, image: "images/iphone11.jpg", stock: 3 },
        { id: 118, name: "256gb", price: 12000000, image: "images/iphone11.jpg", stock: 2 },
    ],
    "IPHONE 11 PRO": [
        { id: 18, name: "64gb", price: 13000000, image: "images/iphone11pro.jpg", stock: 3 },
        { id: 19, name: "256gb", price: 15000000, image: "images/iphone11pro.jpg", stock: 2 },
        { id: 20, name: "512gb", price: 17000000, image: "images/iphone11pro.jpg", stock: 1 },
    ],
    "IPHONE 11 PRO MAX": [
        { id: 21, name: "64gb", price: 14000000, image: "images/iphone11promax.jpg", stock: 4 },
        { id: 22, name: "256gb", price: 16000000, image: "images/iphone11promax.jpg", stock: 3 },
        { id: 23, name: "512gb", price: 18000000, image: "images/iphone11promax.jpg", stock: 1 },
    ],
    "IPHONE 12": [
        { id: 24, name: "64gb", price: 10500000, image: "images/iphone12.jpg", stock: 3 },
        { id: 25, name: "128gb", price: 11500000, image: "images/iphone12.jpg", stock: 2 },
        { id: 26, name: "256gb", price: 13000000, image: "images/iphone12.jpg", stock: 2 },
    ],
    "IPHONE 12 PRO": [
        { id: 27, name: "128gb", price: 14000000, image: "images/iphone12pro.jpg", stock: 4 },
        { id: 28, name: "256gb", price: 15500000, image: "images/iphone12pro.jpg", stock: 3},
        { id: 29, name: "512gb", price: 17500000, image: "images/iphone12pro.jpg", stock: 1 },
    ],
    "IPHONE 12 PRO MAX": [
        { id: 30, name: "128gb", price: 15000000, image: "images/iphone12promax.jpg", stock: 3 },
        { id: 31, name: "256gb", price: 16500000, image: "images/iphone12promax.jpg", stock: 2 },
        { id: 32, name: "512gb", price: 18500000, image: "images/iphone12promax.jpg", stock: 1},
    ],
    "IPHONE 13": [
        { id: 33, name: "128gb", price: 12000000, image: "images/iphone13.jpg", stock: 4 },
        { id: 34, name: "256gb", price: 13500000, image: "images/iphone13.jpg", stock: 3 },
        { id: 35, name: "256gb", price: 15500000, image: "images/iphone13.jpg", stock: 2 },
    ],
    "IPHONE 13 PRO": [
        { id: 36, name: "128gb", price: 15000000, image: "images/iphone13pro.jpg", stock: 3 },
        { id: 37, name: "256gb", price: 16500000, image: "images/iphone13pro.jpg", stock: 2 },
        { id: 38, name: "512gb", price: 18500000, image: "images/iphone13pro.jpg", stock: 1 },
        { id: 39, name: "1tb", price: 20500000, image: "images/iphone13pro.jpg", stock: 1 },
    ],
    "IPHONE 13 PRO MAX": [
        { id: 40, name: "128gb", price: 16000000, image: "images/iphone13promax.jpg", stock: 3 },
        { id: 41, name: "256gb", price: 17500000, image: "images/iphone13promax.jpg", stock: 2 },
        { id: 42, name: "512gb", price: 19500000, image: "images/iphone13promax.jpg", stock: 1 },
        { id: 43, name: "1tb", price: 21500000, image: "images/iphone13promax.jpg", stock: 1 },
    ],
    "IPHONE 14": [
        { id: 44, name: "128gb", price: 14000000, image: "images/iphone14.jpg", stock: 4 },
        { id: 45, name: "256gb", price: 15500000, image: "images/iphone14.jpg", stock: 3 },
        { id: 46, name: "512gb", price: 17500000, image: "images/iphone14.jpg", stock: 1 },
    ],
    "IPHONE 14 PLUS": [
        { id: 47, name: "128gb", price: 15000000, image: "images/iphone14plus.jpg", stock: 3 },
        { id: 48, name: "256gb", price: 16500000, image: "images/iphone14plus.jpg", stock: 2 },
        { id: 49, name: "512gb", price: 18500000, image: "images/iphone14plus.jpg", stock: 1 },
    ],
    "IPHONE 14 PRO": [
        { id: 50, name: "128gb", price: 17000000, image: "images/iphone14pro.jpg", stock: 4 },
        { id: 51, name: "256gb", price: 18500000, image: "images/iphone14pro.jpg", stock: 3 },
        { id: 52, name: "512gb", price: 20500000, image: "images/iphone14pro.jpg", stock: 2 },
        { id: 53, name: "1tb", price: 22500000, image: "images/iphone14pro.jpg", stock: 1 },
    ],
    "IPHONE 14 PRO MAX": [
        { id: 54, name: "128gb", price: 18000000, image: "images/iphone14promax.jpg", stock: 3 },
        { id: 55, name: "256gb", price: 19500000, image: "images/iphone14promax.jpg", stock: 2 },
        { id: 56, name: "512gb", price: 21500000, image: "images/iphone14promax.jpg", stock: 1 },
        { id: 57, name: "1tb", price: 23500000, image: "images/iphone14promax.jpg", stock: 1 },
    ],
    "IPHONE 15": [
        { id: 58, name: "128gb", price: 16000000, image: "images/iphone15.jpg", stock: 4 },
        { id: 59, name: "256gb", price: 17500000, image: "images/iphone15.jpg", stock: 3 },
        { id: 60, name: "512gb", price: 19500000, image: "images/iphone15.jpg", stock: 2},
    ],
    "IPHONE 15 PLUS": [
        { id: 61, name: "128gb", price: 17000000, image: "images/iphone15plus.jpg", stock: 3 },
        { id: 62, name: "256gb", price: 18500000, image: "images/iphone15plus.jpg", stock: 2 },
        { id: 63, name: "512gb", price: 20500000, image: "images/iphone15plus.jpg", stock: 1 },
    ],
    "IPHONE 15 PRO ": [
        { id: 64, name: "128gb", price: 20000000, image: "images/iphone15pro.jpg", stock: 3 },
        { id: 65, name: "256gb", price: 21500000, image: "images/iphone15pro.jpg", stock: 2 },
        { id: 66, name: "512gb", price: 23500000, image: "images/iphone15pro.jpg", stock: 1 },
        { id: 67, name: "1tb", price: 25500000, image: "images/iphone15pro.jpg", stock: 11 },
    ],
    "IPHONE 15 PRO MAX": [
        { id: 68, name: "256gb", price: 22500000, image: "images/iphone15promax.jpg", stock: 3 },
        { id: 69, name: "512gb", price: 24500000, image: "images/iphone15promax.jpg", stock: 11 },
        { id: 70, name: "1tb", price: 26500000, image: "images/iphone15promax.jpg", stock: 1 },
    ],
};


let cart = JSON.parse(localStorage.getItem('cart')) || [];

function displayProducts() {
    const productList = document.getElementById('product-list');
    productList.innerHTML = '';

    Object.keys(phoneList).forEach(category => {
        const section = document.createElement('section');
        section.innerHTML = `<h3>${category}</h3>`;
        const grid = document.createElement('div');
        grid.className = 'product-grid';

        phoneList[category].forEach(product => {
            const buttonDisabled = product.stock <= 0 ? 'disabled' : '';
            const buttonText = product.stock <= 0 ? 'Stok Habis' : 'Tambah ke Keranjang';

            const item = document.createElement('div');
            item.className = 'product-item';
            item.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <h4>${product.name}</h4>
                <p>Rp ${product.price.toLocaleString()}</p>
                <p>Stok: ${product.stock}</p>
                <button ${buttonDisabled} onclick="addToCart(${product.id})">${buttonText}</button>
            `;
            grid.appendChild(item);
        });

        section.appendChild(grid);
        productList.appendChild(section);
    });
}

function getProductById(productId) {
    for (let category in phoneList) {
        const found = phoneList[category].find(p => p.id === productId);
        if (found) return { product: found, category };
    }
    return null;
}

function addToCart(productId) {
    const found = getProductById(productId);
    if (!found) return;

    const product = found.product;
    if (product.stock <= 0) {
        alert("Stok habis.");
        return;
    }

    const cartItem = cart.find(item => item.id === productId);

    if (cartItem) {
        if (cartItem.quantity >= product.maxPerOrder) {
            alert(`Maksimal pembelian untuk produk ini adalah ${product.maxPerOrder}.`);
            return;
        }
        if (cartItem.quantity >= product.stock) {
            alert(`Jumlah melebihi stok (${product.stock}).`);
            return;
        }
        cartItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    product.stock--;
    updateCart();
    localStorage.setItem('cart', JSON.stringify(cart));
    displayProducts();
}

function updateCart() {
    const cartBody = document.querySelector('#cart-table tbody');
    cartBody.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        const row = document.createElement('tr');
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        row.innerHTML = `
            <td>${item.name}</td>
            <td>Rp ${item.price.toLocaleString()}</td>
            <td>${item.quantity}</td>
            <td>Rp ${itemTotal.toLocaleString()}</td>
            <td><button onclick="removeFromCart(${item.id})">Hapus</button></td>
        `;
        cartBody.appendChild(row);
    });

    document.getElementById('cart-total').textContent = `Rp ${total.toLocaleString()}`;
}

function removeFromCart(productId) {
    const index = cart.findIndex(c => c.id === productId);
    if (index > -1) {
        const item = cart[index];
        const original = getProductById(productId)?.product;
        if (original) original.stock += item.quantity;
        cart.splice(index, 1);
    }

    updateCart();
    localStorage.setItem('cart', JSON.stringify(cart));
    displayProducts();
}

function getPhoneModelName(productId) {
    for (let category in phoneList) {
        if (phoneList[category].find(p => p.id === productId)) return category;
    }
    return '';
}

document.getElementById('checkout-button').addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Keranjang kosong.');
        return;
    }

    let message = `Halo Toko Evancell, saya ingin memesan:\n\n`;
    cart.forEach(item => {
        const model = getPhoneModelName(item.id);
        message += `- ${model} ${item.name} (Qty: ${item.quantity}) - Rp ${item.price.toLocaleString()}\n`;
    });

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    message += `\nTotal: Rp ${total.toLocaleString()}`;
    message += `\n\nNama: [Masukkan Nama Anda]\nAlamat: [Masukkan Alamat Anda]`;

    const link = `https://wa.me/6282179815801?text=${encodeURIComponent(message)}`;
    if (confirm("Lanjut ke WhatsApp?")) {
        window.open(link, '_blank');
    }
});

window.onload = () => {
    displayProducts();
    updateCart();
};
