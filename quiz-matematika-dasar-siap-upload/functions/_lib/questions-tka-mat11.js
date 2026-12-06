// Bank soal TKA Matematika 11 (quiz id "tka11"): 30 soal dari PDF "TKA_13.pdf" (Latihan Soal TKA Matematika Kelas IX SMP/MTs;
// halaman 1 sampai 10 berisi soal, halaman 11 sampai 18 berisi cara pengerjaan). Seluruh soal berbentuk pilihan ganda A sampai D, satu jawaban.
// Materi: barisan dan deret aritmetika, fungsi linear (paket biaya), perbandingan senilai, persentase, KPK, luas gabungan, Pythagoras, skala,
// keliling, kesebangunan, volume, statistika (rata-rata, median, jangkauan), peluang, dan perubahan luas.
//
// Pembahasan guru dan siswa SAMA:
//  - Isi pembahasan ada di field explain tiap soal (HTML). Mode guru (login "Ferdi") menampilkannya langsung.
//  - Siswa menerima isi yang sama lewat EXPLAIN_SISWA di bawah file ini (dibuat otomatis dari field explain),
//    tepat setelah soal itu dijawab (lihat studentExplainOf di quizzes.js). Mengubah explain berarti mengubah keduanya.
//
// Kunci jawaban (semua dihitung ulang dari teks soal dan cocok dengan cara pengerjaan di PDF):
//  1 C, 2 A, 3 C, 4 B, 5 D, 6 B, 7 B, 8 A, 9 C, 10 C, 11 B, 12 C, 13 C, 14 C, 15 B, 16 B, 17 C, 18 B, 19 C, 20 C,
//  21 C, 22 D, 23 B, 24 A, 25 D, 26 D, 27 B, 28 B, 29 A, 30 B.
//
// Catatan penyesuaian dari PDF (cocokkan dengan soal aslinya):
//  - Soal 7: pilihan jawaban yang tercetak di halaman soal (31 Oktober, 30 November, 29 Desember, 30 Desember) tidak memuat jawaban yang benar,
//    sedangkan cara pengerjaan di PDF memakai tanggal "1 September 2026" dan pilihan 27 Februari 2027, 28 Februari 2027, 1 Maret 2027, 2 Maret 2027
//    dengan kunci B (KPK 12, 18, 30 = 180 hari; 1 September 2026 + 180 hari = 28 Februari 2027). Website memakai versi dari cara pengerjaan itu.
//    Gambar kalender September pada soal tidak dipasang (kalender tercetak memulai tanggal 1 pada hari Senin, padahal 1 September 2026 hari Selasa).
//  - Soal 19: kolom pertama tabel di soal berjudul "Hari" (Senin sampai Kamis), sedangkan tabel di cara pengerjaan berjudul "Bulan"
//    (Januari sampai April). Website memakai "Hari" mengikuti soal. Angka dan kunci (C, selisih 10) sama.
//  - Soal 22: pilihan D tertulis Rp675.000,00 (PDF mencatat "Koreksi opsi: pilihan D harus berbunyi Rp675.000,00"). Harga barang Rp600.000,00
//    pada soal tidak dipakai dalam hitungan.
//  - Soal 28: soal tercetak TIDAK punya jawaban tunggal. Median delapan nilai adalah rata-rata nilai ke-4 dan ke-5. Dengan nilai 60, 70, 70, 75, 80, 85, 100,
//    nilai susulan 80, 85, maupun 90 sama-sama menghasilkan median 77,5 (hanya 75 yang tidak). Cara pengerjaan soal 28 juga tidak ada di PDF
//    (halaman pembahasan memuat soal 27 lalu langsung soal 29). Agar kuncinya tunggal, kalimat terakhir diubah menjadi "Nilai paling kecil yang mungkin
//    dari siswa yang mengikuti ujian susulan adalah ...", sehingga kunci B (80), yang paling mungkin dimaksud PDF. Pembahasannya ditulis di sini.
//  - Soal 16: yang benar hanya median 42 (rata-rata 44, jangkauan 20, penjualan tertinggi pada hari Kamis).
//  - Tabel pada soal 2, 4, 7, 16, 19, 23, 24, dan 30 ditulis ulang sebagai tabel HTML (field html, kelas "qtable"). Pecahan ditulis dengan HTML biasa
//    (tanpa KaTeX). Field text dan options tetap berisi versi teks biasa.
//  - Gambar soal dipotong dari foto halaman PDF: img/tka11-q08.png sampai q14, q20, q23, q25, q26, q27, dan q30 (nomor sesuai nomor soal).
//    Gambar ilustrasi tanpa informasi tambahan (meteran listrik, mesin roti, tangki, botol sirup, bola, dadu dan koin, keran, kursi, dan kotak bola)
//    tidak dipasang karena semua datanya sudah tertulis di teks soal.
//
// File ini hanya dibaca server, jadi kunci dan pembahasan tidak dikirim ke siswa sebelum mereka menjawab.

/* ---------- pembantu penulisan HTML ---------- */

// Pecahan bertumpuk tanpa KaTeX.
const frac = (a, b) =>
  `<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.2;margin:0 3px"><span style="padding:0 5px;border-bottom:1.5px solid currentColor">${a}</span><span style="padding:0 5px">${b}</span></span>`;

const P = (s) => `<div class="qp">${s}</div>`;
const IMG = (src) => `<div class="qp"><img class="qimg" src="${src}" alt="Gambar untuk soal ini"></div>`;

// Tabel dengan baris judul di atas (th) lalu baris data.
const tableV = (head, rows) =>
  `<table class="qtable"><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`)
    .join("")}</tbody></table>`;

/* ---------- pembantu penulisan pembahasan ---------- */

const key = (t, topic) => `<p class="keystatus ok"><b>Jawaban: ${t}</b> · Topik: ${topic}</p>`;
const title = (t) => `<h4 class="steps-title">${t}</h4>`;
const calc = (t) => `<div class="calc">${t}</div>`;
const jawab = (t) => `<section class="box jawab"><p><b>Jadi, jawaban yang tepat adalah ${t}.</b></p></section>`;
const tip = (h, t) => `<section class="box cepat"><h4>${h}</h4><p>${t}</p></section>`;
const trap = (t) => `<section class="box jebakan"><h4>Awas jebakan</h4><p>${t}</p></section>`;

export const QUESTIONS = [
  /* ===== 1. Program Hemat Energi ===== */
  {
    n: 1,
    text:
      "Program Hemat Energi\n" +
      "Sebuah keluarga mencatat penggunaan listrik selama empat minggu. Penggunaan pada minggu pertama adalah 120 kWh. " +
      "Setiap minggu berikutnya penggunaan listrik berkurang 8 kWh karena keluarga tersebut mulai menghemat energi.\n" +
      "Jika pola penghematan tersebut terus berlanjut, jumlah penggunaan listrik selama 4 minggu adalah ...",
    options: ["384 kWh", "408 kWh", "432 kWh", "456 kWh"],
    answer: "C",
    explain:
      key("C (432 kWh)", "Deret aritmetika") +
      title("1. Tulis penggunaan listrik tiap minggu") +
      "<p>Penggunaan berkurang 8 kWh setiap minggu, jadi membentuk barisan aritmetika dengan a = 120 dan b = −8.</p>" +
      calc("Minggu 1 = 120\nMinggu 2 = 112\nMinggu 3 = 104\nMinggu 4 = 96") +
      title("2. Jumlahkan keempat minggu") +
      calc(`S<sub>4</sub> = ${frac(4, 2)} [2(120) + (4 − 1)(−8)]\n   = 2 (240 − 24)\n   = 2 (216) = 432`) +
      tip("💡 Cek cepat", "120 + 112 + 104 + 96 = 432 kWh.") +
      jawab("C (432 kWh)"),
  },

  /* ===== 2. Paket Internet ===== */
  {
    n: 2,
    text:
      "Paket Internet\n" +
      "Sebuah penyedia internet menawarkan dua paket berikut.\n" +
      "Paket A: biaya tetap Rp25.000, biaya tambahan per GB Rp3.000\n" +
      "Paket B: biaya tetap Rp10.000, biaya tambahan per GB Rp5.000\n" +
      "Biaya paket dihitung berdasarkan banyaknya kuota yang digunakan.\n" +
      "Untuk penggunaan lebih dari 7,5 GB, paket yang memberikan biaya lebih rendah adalah ...",
    html:
      P("Sebuah penyedia internet menawarkan dua paket berikut.") +
      tableV(["Paket", "Biaya Tetap", "Biaya Tambahan per GB"], [["A", "Rp25.000", "Rp3.000"], ["B", "Rp10.000", "Rp5.000"]]) +
      P("Biaya paket dihitung berdasarkan banyaknya kuota yang digunakan.") +
      P("Untuk penggunaan lebih dari 7,5 GB, paket yang memberikan biaya lebih rendah adalah ..."),
    options: [
      "Paket A",
      "Paket B",
      "Kedua paket memiliki biaya yang sama untuk semua penggunaan",
      "Tidak dapat ditentukan karena biaya tetap berbeda",
    ],
    answer: "A",
    explain:
      key("A (Paket A)", "Fungsi linear") +
      title("1. Tulis biaya tiap paket untuk x GB") +
      calc("Paket A: A = 25.000 + 3.000x\nPaket B: B = 10.000 + 5.000x") +
      title("2. Cari titik ketika kedua biaya sama") +
      calc("25.000 + 3.000x = 10.000 + 5.000x\n15.000 = 2.000x\nx = 7,5") +
      title("3. Tentukan paket yang lebih murah untuk x > 7,5") +
      "<p>Biaya tambahan per GB Paket A (Rp3.000) lebih kecil daripada Paket B (Rp5.000), jadi biaya Paket A naik lebih lambat. Setelah titik 7,5 GB, Paket A lebih rendah.</p>" +
      calc("Contoh x = 10 GB:\nPaket A = 25.000 + 30.000 = 55.000\nPaket B = 10.000 + 50.000 = 60.000") +
      trap("Biaya tetap Paket A memang lebih besar, tetapi untuk penggunaan banyak yang menentukan adalah biaya per GB. Pilihan D keliru: perbandingan tetap bisa ditentukan, yaitu dengan mencari titik temu kedua biaya.") +
      jawab("A (Paket A)"),
  },

  /* ===== 3. Produksi Roti ===== */
  {
    n: 3,
    text:
      "Produksi Roti\n" +
      "Sebuah toko roti menggunakan mesin yang mampu menghasilkan 240 roti dalam 3 jam dengan kecepatan produksi tetap.\n" +
      "Pada suatu hari, mesin tersebut bekerja selama 5 jam. Namun, selama 30 menit pertama mesin digunakan untuk pemanasan sehingga belum menghasilkan roti.\n" +
      "Jumlah roti yang dihasilkan selama proses produksi tersebut adalah ...",
    options: ["320 roti", "340 roti", "360 roti", "400 roti"],
    answer: "C",
    explain:
      key("C (360 roti)", "Perbandingan senilai") +
      title("1. Hitung kecepatan produksi") +
      calc("240 ÷ 3 = 80 roti per jam") +
      title("2. Hitung waktu produksi yang sebenarnya") +
      calc("Total waktu = 5 jam\nPemanasan = 30 menit = 0,5 jam\nWaktu produksi = 5 − 0,5 = 4,5 jam") +
      title("3. Hitung jumlah roti") +
      calc("4,5 × 80 = 360 roti") +
      trap("Jangan memakai 5 jam penuh (5 × 80 = 400), sebab 30 menit pertama mesin belum menghasilkan roti.") +
      jawab("C (360 roti)"),
  },

  /* ===== 4. Tabungan Nia ===== */
  {
    n: 4,
    text:
      "Tabungan Nia\n" +
      "Nia menabung dengan pola sebagai berikut:\n" +
      "- bulan pertama Rp50.000;\n" +
      "- setiap bulan berikutnya jumlah tabungan bertambah Rp25.000 dari bulan sebelumnya.\n" +
      "Bulan ke-1: Rp50.000, bulan ke-2: Rp75.000, bulan ke-3: Rp100.000, dan seterusnya.\n" +
      "Jumlah seluruh tabungan Nia selama 8 bulan adalah ...",
    html:
      P("Nia menabung dengan pola sebagai berikut:") +
      P("• bulan pertama Rp50.000;") +
      P("• setiap bulan berikutnya jumlah tabungan bertambah Rp25.000 dari bulan sebelumnya.") +
      tableV(
        ["Bulan ke-", "Jumlah Tabungan"],
        [["1", "Rp50.000"], ["2", "Rp75.000"], ["3", "Rp100.000"], ["4", "…"], ["5", "…"], ["6", "…"], ["7", "…"], ["8", "…"]],
      ) +
      P("Jumlah seluruh tabungan Nia selama 8 bulan adalah ..."),
    options: ["Rp1.000.000", "Rp1.100.000", "Rp1.200.000", "Rp1.300.000"],
    answer: "B",
    explain:
      key("B (Rp1.100.000)", "Deret aritmetika") +
      title("1. Kenali barisannya") +
      "<p>Tabungan bertambah tetap Rp25.000 tiap bulan, jadi barisan aritmetika dengan a = 50.000, b = 25.000, dan n = 8.</p>" +
      title("2. Hitung tabungan bulan ke-8") +
      calc("U<sub>8</sub> = a + (n − 1)b\n    = 50.000 + 7(25.000)\n    = 225.000") +
      title("3. Hitung jumlah 8 bulan") +
      calc(`S<sub>8</sub> = ${frac(8, 2)} (50.000 + 225.000)\n    = 4 (275.000)\n    = 1.100.000`) +
      jawab("B (Rp1.100.000)"),
  },

  /* ===== 5. Persediaan Air ===== */
  {
    n: 5,
    text:
      "Persediaan Air\n" +
      "Sebuah tangki berkapasitas 1.200 liter berisi air sebanyak 75% dari kapasitasnya.\n" +
      "Kemudian digunakan 180 liter air untuk keperluan rumah tangga. Setelah itu, tangki diisi kembali hingga mencapai 90% kapasitas.\n" +
      "Banyak air yang harus ditambahkan adalah ...",
    options: ["180 liter", "240 liter", "300 liter", "360 liter"],
    answer: "D",
    explain:
      key("D (360 liter)", "Persentase") +
      title("1. Hitung isi tangki mula-mula dan sesudah dipakai") +
      calc("75% × 1.200 = 900 liter\n900 − 180 = 720 liter") +
      title("2. Hitung isi yang diinginkan") +
      calc("90% × 1.200 = 1.080 liter") +
      title("3. Hitung air yang harus ditambahkan") +
      calc("1.080 − 720 = 360 liter") +
      trap("Pilihan A (180 liter) hanya mengganti air yang terpakai. Padahal tangki harus naik dari 720 liter sampai 1.080 liter, yaitu 90% kapasitas.") +
      jawab("D (360 liter)"),
  },

  /* ===== 6. Campuran Minuman ===== */
  {
    n: 6,
    text:
      "Campuran Minuman\n" +
      "Untuk membuat minuman tertentu, perbandingan sirup dan air adalah 2 : 5.\n" +
      "Reina ingin membuat 2,8 liter minuman dengan rasa yang sama.\n" +
      "Banyak sirup yang diperlukan adalah ...",
    options: ["0,6 liter", "0,8 liter", "1,0 liter", "1,2 liter"],
    answer: "B",
    explain:
      key("B (0,8 liter)", "Perbandingan") +
      title("1. Tentukan jumlah bagian") +
      calc("Sirup : air = 2 : 5\nJumlah bagian = 2 + 5 = 7") +
      title("2. Hitung bagian sirup dari 2,8 liter") +
      calc(`Sirup = ${frac(2, 7)} × 2,8 = 0,8 liter`) +
      tip("💡 Cek", "Air = 5/7 × 2,8 = 2,0 liter, dan 0,8 + 2,0 = 2,8 liter.") +
      jawab("B (0,8 liter)"),
  },

  /* ===== 7. Jadwal Pemeriksaan Mesin ===== */
  {
    n: 7,
    text:
      "Jadwal Pemeriksaan Mesin\n" +
      "Tiga mesin diperiksa secara berkala.\n" +
      "Mesin A diperiksa setiap 12 hari.\nMesin B diperiksa setiap 18 hari.\nMesin C diperiksa setiap 30 hari.\n" +
      "Ketiga mesin diperiksa bersama-sama pada 1 September 2026.\n" +
      "Dengan pola yang sama, ketiganya akan diperiksa bersama-sama lagi pada tanggal ...",
    html:
      P("Tiga mesin diperiksa secara berkala.") +
      tableV(["Mesin", "Diperiksa setiap"], [["A", "12 hari"], ["B", "18 hari"], ["C", "30 hari"]]) +
      P("Ketiga mesin diperiksa bersama-sama pada 1 September 2026.") +
      P("Dengan pola yang sama, ketiganya akan diperiksa bersama-sama lagi pada tanggal ..."),
    options: ["27 Februari 2027", "28 Februari 2027", "1 Maret 2027", "2 Maret 2027"],
    answer: "B",
    explain:
      key("B (28 Februari 2027)", "KPK") +
      title("1. Cari KPK dari 12, 18, dan 30") +
      "<p>Ketiga mesin diperiksa bersama lagi setelah selang waktu sebesar KPK ketiga bilangan itu.</p>" +
      calc("12 = 2² × 3\n18 = 2 × 3²\n30 = 2 × 3 × 5\nKPK = 2² × 3² × 5 = 180") +
      "<p>Artinya ketiganya bertemu kembali setelah 180 hari.</p>" +
      title("2. Tambahkan 180 hari ke 1 September 2026") +
      calc("Sisa September: 29 hari  → 30 September\nOktober: 31 hari → 60 hari\nNovember: 30 hari → 90 hari\nDesember: 31 hari → 121 hari\nJanuari: 31 hari → 152 hari\nFebruari: 28 hari → 180 hari (2027 bukan tahun kabisat)") +
      calc("1 September 2026 + 180 hari = 28 Februari 2027") +
      jawab("B (28 Februari 2027)"),
  },

  /* ===== 8. Desain Taman ===== */
  {
    n: 8,
    text:
      "Desain Taman\n" +
      "Sebuah taman berbentuk persegi panjang memiliki panjang 20 m dan lebar 14 m. Di bagian tengah taman dibuat kolam berbentuk persegi dengan panjang sisi 8 m.\n" +
      "Bagian taman yang tidak digunakan sebagai kolam akan ditanami rumput.\n" +
      "Luas daerah yang ditanami rumput adalah ...",
    html:
      P("Sebuah taman berbentuk persegi panjang memiliki panjang 20 m dan lebar 14 m. Di bagian tengah taman dibuat kolam berbentuk persegi dengan panjang sisi 8 m.") +
      IMG("img/tka11-q08.png") +
      P("Bagian taman yang tidak digunakan sebagai kolam akan ditanami rumput.") +
      P("Luas daerah yang ditanami rumput adalah ..."),
    options: ["216 m²", "232 m²", "248 m²", "264 m²"],
    answer: "A",
    explain:
      key("A (216 m²)", "Luas persegi panjang dan persegi") +
      title("1. Hitung luas taman") +
      calc("L taman = 20 × 14 = 280 m²") +
      title("2. Hitung luas kolam") +
      calc("L kolam = 8 × 8 = 64 m²") +
      title("3. Kurangkan") +
      calc("Luas rumput = 280 − 64 = 216 m²") +
      jawab("A (216 m²)"),
  },

  /* ===== 9. Tangga dan Dinding ===== */
  {
    n: 9,
    text:
      "Tangga dan Dinding\n" +
      "Sebuah tangga sepanjang 10 m disandarkan pada dinding vertikal. Ujung bawah tangga berjarak 6 m dari kaki dinding.\n" +
      "Jika tanah dan dinding saling tegak lurus, tinggi ujung tangga dari tanah adalah ...",
    html:
      P("Sebuah tangga sepanjang 10 m disandarkan pada dinding vertikal. Ujung bawah tangga berjarak 6 m dari kaki dinding.") +
      IMG("img/tka11-q09.png") +
      P("Jika tanah dan dinding saling tegak lurus, tinggi ujung tangga dari tanah adalah ..."),
    options: ["6 m", "7 m", "8 m", "9 m"],
    answer: "C",
    explain:
      key("C (8 m)", "Teorema Pythagoras") +
      "<p>Tangga (10 m) adalah sisi miring segitiga siku-siku, jarak kaki tangga dari dinding (6 m) adalah alas, dan tinggi ujung tangga h adalah tinggi.</p>" +
      calc("c² = a² + b²\n10² = 6² + h²\n100 = 36 + h²\nh² = 64\nh = 8") +
      tip("💡 Trik", "Tripel Pythagoras 6, 8, 10 (kelipatan 3, 4, 5).") +
      jawab("C (8 m)"),
  },

  /* ===== 10. Denah Lapangan ===== */
  {
    n: 10,
    text:
      "Denah Lapangan\n" +
      "Pada sebuah denah, panjang sebuah lapangan digambarkan 12 cm. Skala denah adalah 1 : 500.\n" +
      "Jika lebar sebenarnya lapangan adalah 40 m, maka ukuran lebar lapangan pada denah adalah ...",
    html:
      P("Pada sebuah denah, panjang sebuah lapangan digambarkan 12 cm. Skala denah adalah 1 : 500.") +
      IMG("img/tka11-q10.png") +
      P("Jika lebar sebenarnya lapangan adalah 40 m, maka ukuran lebar lapangan pada denah adalah ..."),
    options: ["6 cm", "7 cm", "8 cm", "10 cm"],
    answer: "C",
    explain:
      key("C (8 cm)", "Skala") +
      title("1. Ubah lebar sebenarnya ke cm") +
      calc("40 m = 4.000 cm") +
      title("2. Bagi dengan penyebut skala") +
      calc("Lebar pada denah = 4.000 ÷ 500 = 8 cm") +
      "<p>Panjang 12 cm pada denah tidak diperlukan untuk mencari lebar.</p>" +
      jawab("C (8 cm)"),
  },

  /* ===== 11. Jalur Bersepeda ===== */
  {
    n: 11,
    text:
      "Jalur Bersepeda\n" +
      "Sebuah jalur berbentuk persegi panjang memiliki panjang 48 m dan lebar 14 m. Nia ingin memasang pembatas di sepanjang sisi luar jalur tersebut.\n" +
      "Namun, terdapat pintu masuk selebar 4 m yang tidak perlu dipasang pembatas.\n" +
      "Panjang pembatas yang diperlukan adalah ...",
    html:
      P("Sebuah jalur berbentuk persegi panjang memiliki panjang 48 m dan lebar 14 m. Nia ingin memasang pembatas di sepanjang sisi luar jalur tersebut.") +
      P("Namun, terdapat pintu masuk selebar 4 m yang tidak perlu dipasang pembatas.") +
      IMG("img/tka11-q11.png") +
      P("Panjang pembatas yang diperlukan adalah ..."),
    options: ["116 m", "120 m", "124 m", "128 m"],
    answer: "B",
    explain:
      key("B (120 m)", "Keliling persegi panjang") +
      title("1. Hitung keliling jalur") +
      calc("K = 2(p + l)\n  = 2(48 + 14)\n  = 2(62) = 124 m") +
      title("2. Kurangi lebar pintu masuk") +
      calc("124 − 4 = 120 m") +
      jawab("B (120 m)"),
  },

  /* ===== 12. Bangun Gabungan ===== */
  {
    n: 12,
    text:
      "Bangun Gabungan\n" +
      "Sebuah papan berbentuk persegi panjang berukuran 24 cm × 14 cm. Pada salah satu sisi yang panjangnya 14 cm ditempelkan sebuah setengah lingkaran dengan diameter 14 cm.\n" +
      "Gunakan: π = 22/7\n" +
      "Luas seluruh papan adalah ...",
    html:
      P("Sebuah papan berbentuk persegi panjang berukuran 24 cm × 14 cm. Pada salah satu sisi yang panjangnya 14 cm ditempelkan sebuah setengah lingkaran dengan diameter 14 cm.") +
      P(`Gunakan: π = ${frac(22, 7)}`) +
      IMG("img/tka11-q12.png") +
      P("Luas seluruh papan adalah ..."),
    options: ["336 cm²", "385 cm²", "413 cm²", "462 cm²"],
    answer: "C",
    explain:
      key("C (413 cm²)", "Luas gabungan") +
      title("1. Hitung luas persegi panjang") +
      calc("24 × 14 = 336 cm²") +
      title("2. Hitung luas setengah lingkaran") +
      calc(`Diameter 14 cm → r = 7 cm\nL = ${frac(1, 2)} × π × r²\n  = ${frac(1, 2)} × ${frac(22, 7)} × 7²\n  = 77 cm²`) +
      title("3. Jumlahkan") +
      calc("336 + 77 = 413 cm²") +
      jawab("C (413 cm²)"),
  },

  /* ===== 13. Kesebangunan ===== */
  {
    n: 13,
    text:
      "Kesebangunan\n" +
      "Sebuah tiang setinggi 2,4 m mempunyai bayangan sepanjang 1,6 m pada saat yang sama dengan sebuah pohon.\n" +
      "Jika bayangan pohon tersebut panjangnya 6 m, tinggi pohon adalah ...",
    html:
      P("Sebuah tiang setinggi 2,4 m mempunyai bayangan sepanjang 1,6 m pada saat yang sama dengan sebuah pohon.") +
      P("Jika bayangan pohon tersebut panjangnya 6 m, tinggi pohon adalah ...") +
      IMG("img/tka11-q13.png"),
    options: ["7,2 m", "8 m", "9 m", "9,6 m"],
    answer: "C",
    explain:
      key("C (9 m)", "Kesebangunan") +
      "<p>Pada saat yang sama, perbandingan tinggi benda dengan panjang bayangannya sama.</p>" +
      calc(`${frac("2,4", "1,6")} = ${frac("x", 6)}\n1,5 = ${frac("x", 6)}\nx = 1,5 × 6 = 9`) +
      "<p>Tinggi pohon adalah 9 m.</p>" +
      jawab("C (9 m)"),
  },

  /* ===== 14. Volume Kotak ===== */
  {
    n: 14,
    text:
      "Volume Kotak\n" +
      "Sebuah kotak berbentuk balok memiliki panjang 30 cm, lebar 20 cm, dan tinggi 15 cm. Kotak tersebut akan diisi kubus-kubus kecil dengan panjang rusuk 5 cm.\n" +
      "Banyak kubus kecil yang dapat dimasukkan tepat memenuhi volume kotak adalah ...",
    html:
      P("Sebuah kotak berbentuk balok memiliki panjang 30 cm, lebar 20 cm, dan tinggi 15 cm. Kotak tersebut akan diisi kubus-kubus kecil dengan panjang rusuk 5 cm.") +
      P("Banyak kubus kecil yang dapat dimasukkan tepat memenuhi volume kotak adalah ...") +
      IMG("img/tka11-q14.png"),
    options: ["48", "60", "72", "90"],
    answer: "C",
    explain:
      key("C (72 kubus)", "Volume") +
      title("1. Hitung volume balok") +
      calc("V = p × l × t = 30 × 20 × 15 = 9.000 cm³") +
      title("2. Hitung volume satu kubus") +
      calc("V = s³ = 5³ = 125 cm³") +
      title("3. Bagi") +
      calc("9.000 ÷ 125 = 72 kubus") +
      tip("💡 Cara lain", "Susun kubus per rusuk: 30 ÷ 5 = 6, 20 ÷ 5 = 4, 15 ÷ 5 = 3, sehingga 6 × 4 × 3 = 72.") +
      jawab("C (72 kubus)"),
  },

  /* ===== 15. Rata-rata Nilai ===== */
  {
    n: 15,
    text:
      "Rata-rata Nilai\n" +
      "Nilai lima siswa dalam suatu tes adalah: 68, 72, 75, 80, 85.\n" +
      "Guru kemudian memasukkan nilai seorang siswa yang sebelumnya belum mengikuti tes. Setelah nilai tersebut dimasukkan, rata-rata keenam siswa menjadi 76.\n" +
      "Nilai siswa tersebut adalah ...",
    options: ["74", "76", "78", "80"],
    answer: "B",
    explain:
      key("B (76)", "Rata-rata") +
      title("1. Jumlahkan nilai lima siswa") +
      calc("68 + 72 + 75 + 80 + 85 = 380") +
      title("2. Hitung jumlah yang harus dimiliki enam siswa") +
      calc("6 × 76 = 456") +
      title("3. Cari nilai siswa keenam") +
      calc("456 − 380 = 76") +
      tip("💡 Cek", "Rata-rata lima siswa semula 380 ÷ 5 = 76. Menambah nilai 76 tidak mengubah rata-rata, tetap 76.") +
      jawab("B (76)"),
  },

  /* ===== 16. Analisis Data ===== */
  {
    n: 16,
    text:
      "Analisis Data\n" +
      "Sebuah toko mencatat jumlah barang yang terjual selama lima hari.\n" +
      "Hari: Senin, Selasa, Rabu, Kamis, Jumat\nTerjual: 42, 35, 48, 55, 40\n" +
      "Berdasarkan data tersebut, pernyataan yang benar adalah ...",
    html:
      P("Sebuah toko mencatat jumlah barang yang terjual selama lima hari.") +
      tableV(["Hari", "Senin", "Selasa", "Rabu", "Kamis", "Jumat"], [["<b>Terjual</b>", "42", "35", "48", "55", "40"]]) +
      P("Berdasarkan data tersebut, pernyataan yang benar adalah ..."),
    options: [
      "Rata-rata penjualan adalah 42 barang.",
      "Median penjualan adalah 42 barang.",
      "Jangkauan data adalah 15 barang.",
      "Penjualan tertinggi terjadi pada hari Rabu.",
    ],
    answer: "B",
    explain:
      key("B (median 42)", "Statistika") +
      title("1. Urutkan data") +
      calc("35, 40, 42, 48, 55") +
      "<p>Median adalah nilai tengah, yaitu nilai ketiga: <b>42</b>.</p>" +
      title("2. Periksa pilihan lainnya") +
      calc(`Rata-rata = ${frac("42 + 35 + 48 + 55 + 40", 5)} = ${frac(220, 5)} = 44\nJangkauan = 55 − 35 = 20\nPenjualan tertinggi (55) terjadi pada hari Kamis`) +
      "<p>Jadi hanya pernyataan B yang benar: median penjualan adalah 42 barang.</p>" +
      jawab("B"),
  },

  /* ===== 17. Peluang Pengambilan Bola ===== */
  {
    n: 17,
    text:
      "Peluang Pengambilan Bola\n" +
      "Sebuah kotak berisi 5 bola merah, 4 bola biru, dan 3 bola kuning.\n" +
      "Satu bola diambil secara acak.\n" +
      "Peluang terambil bola merah atau kuning adalah ...",
    options: ["1/3", "5/12", "2/3", "3/4"],
    optionsHtml: [frac(1, 3), frac(5, 12), frac(2, 3), frac(3, 4)],
    answer: "C",
    explain:
      key("C (2/3)", "Peluang") +
      title("1. Hitung banyak bola") +
      calc("Seluruh bola = 5 + 4 + 3 = 12\nMerah atau kuning = 5 + 3 = 8") +
      title("2. Hitung peluang") +
      calc(`P = ${frac(8, 12)} = ${frac(2, 3)}`) +
      tip("💡 Cek", `Cara lain: peluang bukan merah dan bukan kuning (biru) = ${frac(4, 12)} = ${frac(1, 3)}, sehingga peluang merah atau kuning = 1 − ${frac(1, 3)} = ${frac(2, 3)}.`) +
      jawab(`C (${frac(2, 3)})`),
  },

  /* ===== 18. Peluang Dua Kejadian ===== */
  {
    n: 18,
    text:
      "Peluang Dua Kejadian\n" +
      "Sebuah dadu bersisi enam dilempar satu kali dan sebuah koin dilempar satu kali.\n" +
      "Peluang muncul bilangan genap pada dadu dan sisi gambar pada koin adalah ...",
    options: ["1/6", "1/4", "1/3", "1/2"],
    optionsHtml: [frac(1, 6), frac(1, 4), frac(1, 3), frac(1, 2)],
    answer: "B",
    explain:
      key("B (1/4)", "Peluang kejadian majemuk") +
      title("1. Hitung peluang tiap kejadian") +
      calc(`Bilangan genap pada dadu = {2, 4, 6} → P(genap) = ${frac(3, 6)} = ${frac(1, 2)}\nP(gambar) = ${frac(1, 2)}`) +
      title("2. Kalikan, karena kedua kejadian saling bebas") +
      calc(`P = ${frac(1, 2)} × ${frac(1, 2)} = ${frac(1, 4)}`) +
      tip("💡 Cek", "Seluruh hasil ada 6 × 2 = 12, dan yang memenuhi 3 × 1 = 3, jadi 3/12 = 1/4.") +
      jawab(`B (${frac(1, 4)})`),
  },

  /* ===== 19. Evaluasi Data Penjualan ===== */
  {
    n: 19,
    text:
      "Evaluasi Data Penjualan\n" +
      "Sebuah toko mencatat penjualan dua jenis produk selama empat hari.\n" +
      "Hari — Produk A — Produk B\nSenin — 20 — 25\nSelasa — 30 — 20\nRabu — 25 — 30\nKamis — 35 — 25\n" +
      "Pemilik toko ingin mengetahui produk yang memiliki total penjualan lebih banyak selama empat hari.\n" +
      "Berdasarkan tabel, selisih total penjualan kedua produk tersebut adalah ...",
    html:
      P("Sebuah toko mencatat penjualan dua jenis produk selama empat hari.") +
      tableV(
        ["Hari", "Produk A", "Produk B"],
        [["Senin", "20", "25"], ["Selasa", "30", "20"], ["Rabu", "25", "30"], ["Kamis", "35", "25"]],
      ) +
      P("Pemilik toko ingin mengetahui produk yang memiliki total penjualan lebih banyak selama empat hari.") +
      P("Berdasarkan tabel, selisih total penjualan kedua produk tersebut adalah ..."),
    options: ["0 barang", "5 barang", "10 barang", "15 barang"],
    answer: "C",
    explain:
      key("C (10 barang)", "Statistika (membaca tabel)") +
      title("1. Hitung total tiap produk") +
      calc("Total Produk A = 20 + 30 + 25 + 35 = 110\nTotal Produk B = 25 + 20 + 30 + 25 = 100") +
      title("2. Hitung selisihnya") +
      calc("110 − 100 = 10") +
      "<p>Produk A terjual 10 barang lebih banyak daripada Produk B.</p>" +
      jawab("C (10 barang)"),
  },

  /* ===== 20. Masalah Multi-Langkah ===== */
  {
    n: 20,
    text:
      "Masalah Multi-Langkah\n" +
      "Sebuah toko memberikan promo sebagai berikut:\n" +
      "- Harga sebuah tas adalah Rp400.000,00.\n" +
      "- Pembeli mendapat diskon 15%.\n" +
      "- Jika harga setelah diskon dibayar menggunakan metode tertentu, pembeli mendapat potongan tambahan Rp20.000,00.\n" +
      "Reina memiliki uang Rp330.000,00.\n" +
      "Setelah menggunakan kedua potongan tersebut, pernyataan yang tepat adalah ...",
    html:
      P("Sebuah toko memberikan promo sebagai berikut:") +
      P("• Harga sebuah tas adalah Rp400.000,00.") +
      P("• Pembeli mendapat diskon 15%.") +
      P("• Jika harga setelah diskon dibayar menggunakan metode tertentu, pembeli mendapat potongan tambahan Rp20.000,00.") +
      P("Reina memiliki uang Rp330.000,00.") +
      P("Setelah menggunakan kedua potongan tersebut, pernyataan yang tepat adalah ...") +
      IMG("img/tka11-q20.png"),
    options: [
      "Reina kekurangan Rp10.000,00.",
      "Reina kekurangan Rp20.000,00.",
      "Reina memiliki sisa Rp10.000,00.",
      "Reina memiliki sisa Rp20.000,00.",
    ],
    answer: "C",
    explain:
      key("C (sisa Rp10.000,00)", "Persentase (diskon bertahap)") +
      title("1. Hitung harga setelah diskon 15%") +
      calc("Diskon = 15% × 400.000 = 60.000\nHarga setelah diskon = 400.000 − 60.000 = 340.000") +
      title("2. Kurangi potongan tambahan") +
      calc("340.000 − 20.000 = 320.000 (harga akhir)") +
      title("3. Bandingkan dengan uang Reina") +
      calc("330.000 − 320.000 = 10.000") +
      "<p>Uang Reina cukup dan masih tersisa Rp10.000,00.</p>" +
      jawab("C (sisa Rp10.000,00)"),
  },

  /* ===== 21. Efisiensi Penggunaan Air ===== */
  {
    n: 21,
    text:
      "Efisiensi Penggunaan Air\n" +
      "Sebuah sekolah memasang alat penghemat air pada keran. Sebelum menggunakan alat tersebut, satu keran mengeluarkan rata-rata 9 liter air setiap menit. Setelah dipasang alat penghemat, debit air berkurang 20%.\n" +
      "Keran digunakan selama 25 menit setiap hari.\n" +
      "Banyak air yang dapat dihemat dalam 6 hari adalah ...",
    options: ["180 liter", "225 liter", "270 liter", "300 liter"],
    answer: "C",
    explain:
      key("C (270 liter)", "Persentase") +
      title("1. Hitung air yang dihemat per menit") +
      calc("Pengurangan debit = 20% × 9 = 1,8 liter per menit\n(debit baru 9 − 1,8 = 7,2 liter per menit)") +
      title("2. Hitung air yang dihemat per hari dan selama 6 hari") +
      calc("Per hari: 1,8 × 25 = 45 liter\nSelama 6 hari: 45 × 6 = 270 liter") +
      jawab("C (270 liter)"),
  },

  /* ===== 22. Program Tabungan ===== */
  {
    n: 22,
    text:
      "Program Tabungan\n" +
      "Nia membuat rencana menabung selama 6 bulan. Pada bulan pertama ia menabung Rp75.000,00. Setiap bulan berikutnya jumlah yang ditabung bertambah Rp15.000,00 dari bulan sebelumnya.\n" +
      "Bulan 1: Rp75.000, bulan 2: Rp90.000, bulan 3: Rp105.000, bulan 4: Rp120.000, bulan 5: Rp135.000, bulan 6: Rp150.000.\n" +
      "Pada akhir bulan keenam, Nia ingin membeli sebuah barang seharga Rp600.000,00.\n" +
      "Berdasarkan pola tabungan tersebut, jumlah uang Nia pada akhir bulan keenam adalah ...",
    html:
      P("Nia membuat rencana menabung selama 6 bulan. Pada bulan pertama ia menabung Rp75.000,00. Setiap bulan berikutnya jumlah yang ditabung bertambah Rp15.000,00 dari bulan sebelumnya.") +
      tableV(
        ["Bulan", "Tabungan"],
        [["1", "Rp75.000,00"], ["2", "Rp90.000,00"], ["3", "Rp105.000,00"], ["4", "Rp120.000,00"], ["5", "Rp135.000,00"], ["6", "Rp150.000,00"]],
      ) +
      P("Pada akhir bulan keenam, Nia ingin membeli sebuah barang seharga Rp600.000,00.") +
      P("Berdasarkan pola tabungan tersebut, jumlah uang Nia pada akhir bulan keenam adalah ..."),
    options: ["Rp495.000,00", "Rp525.000,00", "Rp540.000,00", "Rp675.000,00"],
    answer: "D",
    explain:
      key("D (Rp675.000,00)", "Deret aritmetika") +
      title("1. Kenali barisannya") +
      "<p>Tabungan bertambah tetap Rp15.000 tiap bulan: barisan aritmetika dengan a = 75.000, b = 15.000, dan n = 6.</p>" +
      title("2. Hitung tabungan bulan ke-6") +
      calc("U<sub>6</sub> = 75.000 + (6 − 1)(15.000)\n    = 75.000 + 75.000 = 150.000") +
      title("3. Hitung jumlah tabungan selama 6 bulan") +
      calc(`S<sub>6</sub> = ${frac(6, 2)} (75.000 + 150.000)\n    = 3 (225.000) = 675.000`) +
      "<p>Harga barang Rp600.000,00 tidak dipakai dalam hitungan. Uang Nia pada akhir bulan keenam adalah Rp675.000,00, cukup untuk membeli barang itu.</p>" +
      jawab("D (Rp675.000,00)"),
  },

  /* ===== 23. Paket Percetakan ===== */
  {
    n: 23,
    text:
      "Paket Percetakan\n" +
      "Sebuah tempat percetakan menawarkan dua paket.\n" +
      "Paket A: biaya tetap Rp10.000, biaya setiap lembar Rp800\n" +
      "Paket B: biaya tetap Rp25.000, biaya setiap lembar Rp500\n" +
      "Biaya total masing-masing paket dapat dinyatakan sebagai fungsi banyak lembar x.\n" +
      "Untuk mencetak lebih dari 50 lembar, paket yang memiliki biaya lebih rendah adalah ...",
    html:
      P("Sebuah tempat percetakan menawarkan dua paket.") +
      tableV(["Paket", "Biaya Tetap", "Biaya Setiap Lembar"], [["A", "Rp10.000", "Rp800"], ["B", "Rp25.000", "Rp500"]]) +
      P("Biaya total masing-masing paket dapat dinyatakan sebagai fungsi banyak lembar x.") +
      IMG("img/tka11-q23.png") +
      P("Untuk mencetak lebih dari 50 lembar, paket yang memiliki biaya lebih rendah adalah ..."),
    options: ["Paket A", "Paket B", "Kedua paket selalu sama", "Biayanya tidak dapat dibandingkan"],
    answer: "B",
    explain:
      key("B (Paket B)", "Fungsi linear dan pertidaksamaan") +
      title("1. Tulis biaya tiap paket") +
      calc("Paket A: A = 10.000 + 800x\nPaket B: B = 25.000 + 500x") +
      title("2. Cari kapan Paket B lebih murah") +
      calc("25.000 + 500x < 10.000 + 800x\n15.000 < 300x\n50 < x") +
      "<p>Pada tepat 50 lembar kedua biaya sama (A = B = 50.000). Jika lebih dari 50 lembar, Paket B lebih rendah. Sesuai grafik, garis putus-putus (Paket A) mulai dari biaya tetap yang lebih kecil tetapi lebih curam, sehingga memotong garis Paket B di x = 50 lalu berada di atasnya.</p>" +
      calc("Contoh x = 60 lembar:\nPaket A = 10.000 + 48.000 = 58.000\nPaket B = 25.000 + 30.000 = 55.000") +
      jawab("B (Paket B)"),
  },

  /* ===== 24. Pola Susunan Kursi ===== */
  {
    n: 24,
    text:
      "Pola Susunan Kursi\n" +
      "Sebuah ruang pertunjukan memiliki susunan kursi seperti pada tabel berikut.\n" +
      "Baris 1: 14 kursi, baris 2: 18 kursi, baris 3: 22 kursi, baris 4: 26 kursi, baris 5: 30 kursi.\n" +
      "Pola tersebut berlanjut dengan aturan yang sama.\n" +
      "Jika seluruh kursi dari baris ke-1 sampai baris ke-12 dihitung, jumlah kursinya adalah ...",
    html:
      P("Sebuah ruang pertunjukan memiliki susunan kursi seperti pada tabel berikut.") +
      tableV(["Baris", "Banyak Kursi"], [["1", "14"], ["2", "18"], ["3", "22"], ["4", "26"], ["5", "30"]]) +
      P("Pola tersebut berlanjut dengan aturan yang sama.") +
      P("Jika seluruh kursi dari baris ke-1 sampai baris ke-12 dihitung, jumlah kursinya adalah ..."),
    options: ["432", "444", "456", "468"],
    answer: "A",
    explain:
      key("A (432 kursi)", "Deret aritmetika") +
      title("1. Kenali barisannya") +
      calc("14, 18, 22, 26, 30, …\na = 14, b = 4, n = 12") +
      title("2. Hitung baris ke-12") +
      calc("U<sub>12</sub> = a + (n − 1)b\n     = 14 + 11(4)\n     = 14 + 44 = 58") +
      title("3. Hitung jumlah 12 baris") +
      calc(`S<sub>12</sub> = ${frac(12, 2)} (14 + 58)\n     = 6 (72) = 432`) +
      jawab("A (432 kursi)"),
  },

  /* ===== 25. Perubahan Luas Taman ===== */
  {
    n: 25,
    text:
      "Perubahan Luas Taman\n" +
      "Sebuah taman berbentuk persegi panjang memiliki panjang 24 m dan lebar 15 m. Pemerintah desa akan memperluas taman tersebut dengan menambah 4 m pada panjang dan 3 m pada lebar.\n" +
      "Persentase pertambahan luas taman terhadap luas semula adalah ...",
    html:
      P("Sebuah taman berbentuk persegi panjang memiliki panjang 24 m dan lebar 15 m. Pemerintah desa akan memperluas taman tersebut dengan menambah 4 m pada panjang dan 3 m pada lebar.") +
      IMG("img/tka11-q25.png") +
      P("Persentase pertambahan luas taman terhadap luas semula adalah ..."),
    options: ["25%", "30%", "35%", "40%"],
    answer: "D",
    explain:
      key("D (40%)", "Persentase perubahan luas") +
      title("1. Hitung luas semula dan luas baru") +
      calc("Luas semula = 24 × 15 = 360 m²\nUkuran baru: 24 + 4 = 28 m dan 15 + 3 = 18 m\nLuas baru = 28 × 18 = 504 m²") +
      title("2. Hitung pertambahan luas") +
      calc("504 − 360 = 144 m²") +
      title("3. Hitung persentasenya terhadap luas semula") +
      calc(`${frac(144, 360)} × 100% = 40%`) +
      jawab("D (40%)"),
  },

  /* ===== 26. Jalur di Sekeliling Kolam ===== */
  {
    n: 26,
    text:
      "Jalur di Sekeliling Kolam\n" +
      "Sebuah kolam berbentuk persegi panjang berukuran 18 m × 10 m. Di sekeliling bagian luar kolam dibuat jalur pejalan kaki dengan lebar yang sama, yaitu 2 m.\n" +
      "Luas seluruh daerah yang terdiri atas kolam dan jalur pejalan kaki adalah ...",
    html:
      P("Sebuah kolam berbentuk persegi panjang berukuran 18 m × 10 m. Di sekeliling bagian luar kolam dibuat jalur pejalan kaki dengan lebar yang sama, yaitu 2 m.") +
      P("Luas seluruh daerah yang terdiri atas kolam dan jalur pejalan kaki adalah ...") +
      IMG("img/tka11-q26.png"),
    options: ["240 m²", "264 m²", "280 m²", "308 m²"],
    answer: "D",
    explain:
      key("D (308 m²)", "Luas persegi panjang") +
      title("1. Hitung ukuran seluruh daerah") +
      "<p>Jalur 2 m ada di kedua sisi, jadi panjang dan lebar masing-masing bertambah 2 + 2 = 4 m.</p>" +
      calc("Panjang = 18 + 2 + 2 = 22 m\nLebar = 10 + 2 + 2 = 14 m") +
      title("2. Hitung luasnya") +
      calc("22 × 14 = 308 m²") +
      trap("Jalur selebar 2 m berada di <b>kedua sisi</b> panjang maupun lebar, jadi tiap ukuran bertambah 4 m, bukan 2 m.") +
      jawab("D (308 m²)"),
  },

  /* ===== 27. Menentukan Tinggi Menara ===== */
  {
    n: 27,
    text:
      "Menentukan Tinggi Menara\n" +
      "Reina ingin mengetahui tinggi sebuah menara. Ia menancapkan tongkat vertikal setinggi 1,5 m di tanah.\n" +
      "Pada saat yang sama:\n- panjang bayangan tongkat = 2 m;\n- panjang bayangan menara = 16 m.\n" +
      "Permukaan tanah dianggap datar dan sinar matahari dianggap datang dari arah yang sama.\n" +
      "Tinggi menara tersebut adalah ...",
    html:
      P("Reina ingin mengetahui tinggi sebuah menara. Ia menancapkan tongkat vertikal setinggi 1,5 m di tanah.") +
      P("Pada saat yang sama:") +
      P("• panjang bayangan tongkat = 2 m;") +
      P("• panjang bayangan menara = 16 m.") +
      P("Permukaan tanah dianggap datar dan sinar matahari dianggap datang dari arah yang sama.") +
      P("Tinggi menara tersebut adalah ...") +
      IMG("img/tka11-q27.png"),
    options: ["10 m", "12 m", "14 m", "16 m"],
    answer: "B",
    explain:
      key("B (12 m)", "Kesebangunan") +
      "<p>Tongkat dan menara membentuk segitiga yang sebangun, jadi perbandingan tinggi dengan panjang bayangan sama.</p>" +
      calc(`${frac("tinggi tongkat", "bayangan tongkat")} = ${frac("tinggi menara", "bayangan menara")}\n${frac("1,5", 2)} = ${frac("x", 16)}\n2x = 1,5 × 16\n2x = 24\nx = 12`) +
      jawab("B (12 m)"),
  },

  /* ===== 28. Analisis Nilai Ujian ===== */
  {
    n: 28,
    text:
      "Analisis Nilai Ujian\n" +
      "Nilai ujian Matematika dari tujuh siswa adalah: 60, 70, 70, 75, 80, 85, 100.\n" +
      "Guru memberikan kesempatan kepada seorang siswa yang belum mengikuti ujian. Setelah nilai siswa tersebut dimasukkan, median seluruh delapan nilai menjadi 77,5.\n" +
      "Nilai paling kecil yang mungkin dari siswa yang mengikuti ujian susulan adalah ...",
    html:
      P("Nilai ujian Matematika dari tujuh siswa adalah: 60, 70, 70, 75, 80, 85, 100.") +
      P("Guru memberikan kesempatan kepada seorang siswa yang belum mengikuti ujian. Setelah nilai siswa tersebut dimasukkan, median seluruh delapan nilai menjadi 77,5.") +
      P("Nilai paling kecil yang mungkin dari siswa yang mengikuti ujian susulan adalah ..."),
    options: ["75", "80", "85", "90"],
    answer: "B",
    explain:
      key("B (80)", "Median") +
      title("1. Gunakan rumus median untuk 8 nilai") +
      "<p>Untuk 8 nilai yang sudah diurutkan, median adalah rata-rata nilai ke-4 dan nilai ke-5.</p>" +
      calc(`${frac("nilai ke-4 + nilai ke-5", 2)} = 77,5\nnilai ke-4 + nilai ke-5 = 155`) +
      title("2. Tentukan nilai susulan x") +
      "<p>Tujuh nilai semula: 60, 70, 70, 75, 80, 85, 100. Nilai ke-4 dan ke-5 yang menjumlah 155 adalah 75 dan 80.</p>" +
      calc("Jika x = 75 → urutan 60, 70, 70, 75, 75, 80, 85, 100\n    median = (75 + 75) ÷ 2 = 75 (tidak cocok)\nJika x = 80 → urutan 60, 70, 70, 75, 80, 80, 85, 100\n    median = (75 + 80) ÷ 2 = 77,5 (cocok)\nJika x = 85 atau 90 → nilai ke-4 tetap 75 dan ke-5 tetap 80\n    median = 77,5 (cocok juga)") +
      "<p>Median 77,5 terjadi untuk nilai susulan 80 atau lebih. Jadi nilai paling kecil yang mungkin adalah <b>80</b>.</p>" +
      jawab("B (80)"),
  },

  /* ===== 29. Pemilihan Bola ===== */
  {
    n: 29,
    text:
      "Pemilihan Bola\n" +
      "Sebuah kotak berisi: 5 bola merah, 4 bola biru, 3 bola kuning.\n" +
      "Dua bola diambil satu per satu tanpa pengembalian.\n" +
      "Peluang bola pertama berwarna merah dan bola kedua berwarna biru adalah ...",
    options: ["5/33", "5/36", "1/6", "4/33"],
    optionsHtml: [frac(5, 33), frac(5, 36), frac(1, 6), frac(4, 33)],
    answer: "A",
    explain:
      key("A (5/33)", "Peluang tanpa pengembalian") +
      title("1. Peluang bola pertama merah") +
      calc(`Jumlah bola = 5 + 4 + 3 = 12\nP(merah pertama) = ${frac(5, 12)}`) +
      title("2. Peluang bola kedua biru") +
      "<p>Bola pertama tidak dikembalikan, jadi tersisa 11 bola, dan bola biru masih 4.</p>" +
      calc(`P(biru kedua | merah pertama) = ${frac(4, 11)}`) +
      title("3. Kalikan kedua peluang") +
      calc(`P = ${frac(5, 12)} × ${frac(4, 11)} = ${frac(20, 132)} = ${frac(5, 33)}`) +
      trap(`Soal ini menyebut <b>tanpa pengembalian</b>, jadi bola kedua diambil dari 11 bola, bukan 12. Jika bola dikembalikan, hasilnya ${frac(5, 12)} × ${frac(4, 12)} = ${frac(5, 36)} (pilihan B), yang bukan jawaban untuk soal ini.`) +
      jawab(`A (${frac(5, 33)})`),
  },

  /* ===== 30. Analisis Target Penjualan ===== */
  {
    n: 30,
    text:
      "Analisis Target Penjualan\n" +
      "Sebuah toko mencatat jumlah buku yang terjual selama lima hari.\n" +
      "Senin: 38, Selasa: 45, Rabu: 42, Kamis: 50, Jumat: 45.\n" +
      "Pemilik toko menetapkan target rata-rata penjualan 45 buku per hari selama enam hari.\n" +
      "Agar target tersebut tercapai, minimal jumlah buku yang harus terjual pada hari Sabtu adalah ...",
    html:
      P("Sebuah toko mencatat jumlah buku yang terjual selama lima hari.") +
      tableV(["Hari", "Buku Terjual"], [["Senin", "38"], ["Selasa", "45"], ["Rabu", "42"], ["Kamis", "50"], ["Jumat", "45"]]) +
      IMG("img/tka11-q30.png") +
      P("Pemilik toko menetapkan target rata-rata penjualan 45 buku per hari selama enam hari.") +
      P("Agar target tersebut tercapai, minimal jumlah buku yang harus terjual pada hari Sabtu adalah ..."),
    options: ["48 buku", "50 buku", "52 buku", "55 buku"],
    answer: "B",
    explain:
      key("B (50 buku)", "Rata-rata") +
      title("1. Jumlahkan penjualan lima hari") +
      calc("38 + 45 + 42 + 50 + 45 = 220") +
      title("2. Hitung total yang dibutuhkan untuk rata-rata 45 selama 6 hari") +
      calc("6 × 45 = 270") +
      title("3. Cari penjualan hari Sabtu") +
      calc("270 − 220 = 50") +
      tip("💡 Cek", "(220 + 50) ÷ 6 = 270 ÷ 6 = 45, tepat sama dengan target.") +
      jawab("B (50 buku)"),
  },
];

// Pembahasan siswa = pembahasan guru (field explain). Kunci dan pembahasan tidak ikut dikirim ke siswa sebelum mereka menjawab.
export const EXPLAIN_SISWA = Object.fromEntries(QUESTIONS.map((q) => [String(q.n), q.explain]));
