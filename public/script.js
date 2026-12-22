// Mengambil data transaksi dari LocalStorage
let transaksi = JSON.parse(
    localStorage.getItem("transaksiKeuangan") || "[]"
);

let grafik = null;

// Format mata uang Rupiah
function formatRupiah(angka) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(angka);
}

// Menyimpan data
function simpanData() {
    localStorage.setItem(
        "transaksiKeuangan",
        JSON.stringify(transaksi)
    );
}

// Menghitung total keuangan
function hitungKeuangan() {
    const pemasukan = transaksi
        .filter(item => item.jenis === "pemasukan")
        .reduce((total, item) => total + item.jumlah, 0);

    const pengeluaran = transaksi
        .filter(item => item.jenis === "pengeluaran")
        .reduce((total, item) => total + item.jumlah, 0);

    const saldo = pemasukan - pengeluaran;

    document.getElementById("totalPemasukan").textContent =
        formatRupiah(pemasukan);

    document.getElementById("totalPengeluaran").textContent =
        formatRupiah(pengeluaran);

    document.getElementById("saldo").textContent =
        formatRupiah(saldo);

    tampilkanGrafik(pemasukan, pengeluaran);
}

// Menampilkan transaksi
function tampilkanTransaksi() {
    const daftar = document.getElementById("daftarTransaksi");

    daftar.replaceChildren();

    if (transaksi.length === 0) {
        const baris = document.createElement("tr");
        const kolom = document.createElement("td");

        kolom.colSpan = 4;
        kolom.textContent = "Belum ada transaksi.";

        baris.appendChild(kolom);
        daftar.appendChild(baris);
        return;
    }

    transaksi.forEach((item, index) => {
        const baris = document.createElement("tr");

        const nama = document.createElement("td");
        nama.textContent = item.nama;

        const jenis = document.createElement("td");
        jenis.textContent = item.jenis;
        jenis.className = item.jenis;

        const jumlah = document.createElement("td");
        jumlah.textContent = formatRupiah(item.jumlah);

        const aksi = document.createElement("td");
        const tombol = document.createElement("button");

        tombol.textContent = "Hapus";
        tombol.className = "hapus";

        tombol.addEventListener("click", () => {
            hapusTransaksi(index);
        });

        aksi.appendChild(tombol);

        baris.append(nama, jenis, jumlah, aksi);
        daftar.appendChild(baris);
    });
}

// Menambahkan transaksi
document.getElementById("formTransaksi")
    .addEventListener("submit", function(event) {

    event.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const jumlah = Number(document.getElementById("jumlah").value);
    const jenis = document.getElementById("jenis").value;

    if (!nama || !Number.isSafeInteger(jumlah) || jumlah <= 0) {
        alert("Masukkan nama dan jumlah uang yang valid!");
        return;
    }

    const dataBaru = {
        nama: nama,
        jumlah: jumlah,
        jenis: jenis
    };

    transaksi.push(dataBaru);

    simpanData();
    tampilkanTransaksi();
    hitungKeuangan();

    this.reset();

    alert("Transaksi berhasil ditambahkan!");
});

// Menghapus transaksi
function hapusTransaksi(index) {
    if (confirm("Yakin ingin menghapus transaksi ini?")) {
        transaksi.splice(index, 1);

        simpanData();
        tampilkanTransaksi();
        hitungKeuangan();
    }
}

// Membuat grafik keuangan
function tampilkanGrafik(pemasukan, pengeluaran) {
    const ctx = document
        .getElementById("grafikKeuangan")
        .getContext("2d");

    if (grafik) {
        grafik.destroy();
    }

    grafik = new Chart(ctx, {
        type: "doughnut",

        data: {
            labels: ["Pemasukan", "Pengeluaran"],

            datasets: [{
                data: [pemasukan, pengeluaran],
                backgroundColor: [
                    "#16a34a",
                    "#dc2626"
                ],
                borderWidth: 1
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: true,

            plugins: {
                legend: {
                    position: "bottom"
                },

                title: {
                    display: true,
                    text: "Perbandingan Keuangan"
                }
            }
        }
    });
}

// Menjalankan aplikasi
tampilkanTransaksi();
hitungKeuangan();