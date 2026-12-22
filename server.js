const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Menampilkan folder public
app.use(express.static(path.join(__dirname, "public")));

// Halaman utama
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Menjalankan server
app.listen(PORT, () => {
    console.log("--------------------------------");
    console.log("APLIKASI PERENCANA KEUANGAN");
    console.log("--------------------------------");
    console.log(`Server berjalan di http://localhost:${PORT}`);
});