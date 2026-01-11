<?php include 'header.php'; ?>
<main>
    <section id="products" class="products">
        <div class="container">
            <h2>Produk Kami</h2>
            <div class="product-grid" id="product-list">
                <!-- Produk akan dimuat dari JavaScript -->
            </div>
        </div>
    </section>

    <section id="cart" class="cart">
        <div class="container">
            <h2>Keranjang Belanja</h2>
            <table id="cart-table">
                <thead>
                    <tr>
                        <th>Produk</th>
                        <th>Harga</th>
                        <th>Jumlah</th>
                        <th>Total</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    <!-- Keranjang belanja akan dimuat dari JavaScript -->
                </tbody>
            </table>
            <div class="cart-summary">
                <p>Total Belanja: <span id="cart-total">Rp 0</span></p>
                <button id="checkout-button">Checkout via WhatsApp (Toko Evancell)</button>
            </div>
        </div>
    </section>
</main>
<?php include 'footer.php'; ?>
