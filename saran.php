<?php include 'header.php'; ?>
<main>
    <section id="contact" class="contact">
        <div class="container">
            <h2>Kontak Kami</h2>
            <form action="submit_contact.php" method="POST">
                <label for="name">Nama:</label>
                <input type="text" id="name" name="name" required>

                <label for="email">Email:</label>
                <input type="email" id="email" name="email" required>

                <label for="message">Pesan:</label>
                <textarea id="message" name="message" rows="4" required></textarea>

                <button type="submit">Kirim</button>
            </form>
        </div>
    </section>
</main>
<?php include 'footer.php'; ?>
