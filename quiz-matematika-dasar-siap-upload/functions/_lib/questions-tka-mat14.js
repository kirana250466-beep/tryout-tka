// Bank soal TKA Matematika 14 (quiz id "tka14"): 30 soal dari PDF "TKA_9_1.pdf" (Soal Latihan TKA Matematika Kelas IX SMP/MTs;
// halaman 1 sampai 9 berisi soal, halaman 10 sampai 18 berisi "Kunci Jawaban dan Pengerjaan"; soal 4 muncul dua kali di bagian soal,
// sekali dengan kotak "Sifat Perpangkatan" dan sekali polos, isi dan hasilnya sama).
// Susunan soal: 30 pilihan ganda A sampai D (satu jawaban benar), tanpa pilihan ganda kompleks dan tanpa Benar/Salah.
// Soal 30 di PDF berupa tiga pernyataan (1, 2, 3) dengan kunci "Benar, Salah, Benar"; pilihannya sudah A sampai D, jadi kuncinya B
// ("1 dan 3 benar, 2 salah").
// Materi: bilangan (notasi ilmiah, bilangan irasional, KPK, perpangkatan, perbandingan berbalik nilai), aljabar (persamaan linear,
// SPLDV, bentuk aljabar, fungsi, barisan aritmetika), geometri (sudut sejajar, sudut segitiga, Pythagoras, kekongruenan, kerucut,
// prisma, transformasi geometri), statistika (modus, median, sebaran data, rata-rata), dan peluang.
//
// Pembahasan guru dan siswa SAMA:
//  - Isi pembahasan ada di field explain tiap soal (HTML). Mode guru (login "Ferdi") menampilkannya langsung.
//  - Siswa menerima isi yang sama lewat EXPLAIN_SISWA di bawah file ini (dibuat otomatis dari field explain),
//    tepat setelah soal itu dijawab (lihat studentExplainOf di quizzes.js). Mengubah explain berarti mengubah keduanya.
//
// Kunci jawaban (semua dihitung ulang dari teks soal dan cocok dengan "Kunci Jawaban" di PDF):
//  1 B, 2 B, 3 D, 4 C, 5 C, 6 C, 7 C, 8 C, 9 A, 10 A, 11 A, 12 C, 13 C, 14 D, 15 B, 16 C, 17 B, 18 C, 19 A, 20 B,
//  21 A, 22 A, 23 C, 24 B, 25 C, 26 B, 27 B, 28 C, 29 C, 30 B.
//
// Catatan penyesuaian dari PDF:
//  - Soal 7: teks soal di PDF menulis "Rp2,000,000" (dengan koma), sedangkan tabel di bawahnya menulis Rp2.000.000. Di sini dipakai
//    Rp2.000.000 (format titik) supaya sama dengan tabel dan dengan pembahasan di PDF.
//  - Soal 4: di PDF soal ini tampil dua kali. Yang dipasang versi polos; isi kotak "Sifat Perpangkatan" (a^m × a^n = a^(m+n) dan
//    a^m ÷ a^n = a^(m−n)) dipindahkan ke pembahasan.
//  - Soal 6: kalimat soal dipertahankan seperti di PDF ("Rahmania membeli ... yang dibeli ibu").
//  - Soal 27: di PDF pembahasannya berjudul "Diagram Batang", padahal soalnya berupa tabel; di sini pembahasan mengikuti soal (tabel).
//  - Soal 19 dan 20: gambar bidang koordinat di PDF sudah menampilkan titik bayangan (A' dan B'), jadi gambar itu membocorkan
//    jawaban dan tidak dipasang. Semua datanya sudah ada di teks soal.
//  - Tabel pada soal 2, 3, 5, 7, 8, 11, 12, 24, dan 27 dibuat ulang sebagai tabel HTML (isinya sama dengan di PDF).
//  - Pecahan, akar, vektor, dan pangkat ditulis dengan HTML biasa (tanpa KaTeX). Pada pilihan jawaban yang berisi pecahan atau pangkat
//    (soal 1, 2, 4, 28, 29) dipakai field optionsHtml; field text dan options tetap berisi versi teks biasa.
//  - Gambar soal dipotong dari foto halaman PDF: img/tka14-q10.png, q13 sampai q18, dan q21 sampai q23 (nomor sesuai nomor soal;
//    semuanya gambar yang memuat ukuran, sudut, koordinat, atau tanda kesamaan sisi). Gambar ilustrasi tanpa informasi tambahan
//    (Bumi dan planet, tiga bus, karung beras, kartu bernomor, dadu, koin) tidak dipasang karena semua datanya sudah tertulis di teks soal.
//
// File ini hanya dibaca server, jadi kunci dan pembahasan tidak dikirim ke siswa sebelum mereka menjawab.

/* ---------- pembantu penulisan HTML ---------- */

// Pecahan bertumpuk tanpa KaTeX.
const frac = (a, b) =>
  `<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.2;margin:0 3px"><span style="padding:0 5px;border-bottom:1.5px solid currentColor">${a}</span><span style="padding:0 5px">${b}</span></span>`;
const sqrt = (x) => `√<span style="border-top:1.5px solid currentColor;padding:0 2px;margin-left:1px">${x}</span>`;
// Vektor kolom (dua angka bertumpuk di antara dua kurung siku tipis).
const vec = (a, b) =>
  `<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.25;padding:0 7px;border-left:1.5px solid currentColor;border-right:1.5px solid currentColor;border-radius:6px;margin:0 3px"><span>${a}</span><span>${b}</span></span>`;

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
const evOk = (L, t) => `<p class="ev ok"><b>${L}. Pernyataan benar.</b> ${t}</p>`;
const evNo = (L, t) => `<p class="ev no"><b>${L}. Pernyataan salah.</b> ${t}</p>`;

export const QUESTIONS = [
  /* ===== 1. Notasi ilmiah: waktu = jarak ÷ kecepatan ===== */
  {
    n: 1,
    text:
      "Kecepatan cahaya adalah 3×10⁸ m/s. Jarak sebuah planet dari Bumi 1,2×10¹¹ m.\n" +
      "Berapa waktu yang dibutuhkan cahaya untuk mencapai planet tersebut?",
    html: P(
      "Kecepatan cahaya adalah 3×10<sup>8</sup> m/s. Jarak sebuah planet dari Bumi 1,2×10<sup>11</sup> m. Berapa waktu yang dibutuhkan cahaya untuk mencapai planet tersebut?"
    ),
    options: ["4×10¹ detik", "4×10² detik", "4×10³ detik", "4×10⁴ detik"],
    optionsHtml: [
      "4×10<sup>1</sup> detik",
      "4×10<sup>2</sup> detik",
      "4×10<sup>3</sup> detik",
      "4×10<sup>4</sup> detik",
    ],
    answer: "B",
    explain:
      key("B (4×10<sup>2</sup> detik)", "Bilangan: notasi ilmiah, waktu = jarak ÷ kecepatan") +
      title("1. Tulis rumus waktu") +
      calc("waktu = jarak ÷ kecepatan") +
      title("2. Masukkan angkanya") +
      calc("t = (1,2 × 10<sup>11</sup>) ÷ (3 × 10<sup>8</sup>)") +
      title("3. Bagi koefisien, lalu kurangi pangkat sepuluh") +
      calc("1,2 ÷ 3 = 0,4\n10<sup>11 − 8</sup> = 10<sup>3</sup>") +
      title("4. Gabungkan dan ubah ke notasi ilmiah") +
      calc("0,4 × 10<sup>3</sup> = 4 × 10<sup>−1</sup> × 10<sup>3</sup> = 4 × 10<sup>2</sup> detik") +
      "<p>Cek: 4×10<sup>2</sup> = 400 detik, dan 400 × 3×10<sup>8</sup> = 1.200×10<sup>8</sup> = 1,2×10<sup>11</sup> m.</p>" +
      trap("Hasil 0,4×10³ belum berbentuk notasi ilmiah, sebab koefisiennya harus antara 1 dan 10. Mengubah 0,4 menjadi 4 berarti pangkat sepuluh turun satu, dari 10³ menjadi 10².") +
      jawab("B (4×10<sup>2</sup> detik)"),
  },

  /* ===== 2. Bilangan irasional ===== */
  {
    n: 2,
    text:
      "Seorang guru menuliskan empat hasil perhitungan panjang sisi bangun datar: √16 cm, √20 cm, 2,5 cm, dan 7/2 cm.\n" +
      "Manakah yang merupakan bilangan irasional?",
    html:
      P(
        `Seorang guru menuliskan empat hasil perhitungan panjang sisi bangun datar: ${sqrt(16)} cm, ${sqrt(20)} cm, 2,5 cm, dan ${frac(7, 2)} cm. Manakah yang merupakan bilangan irasional?`
      ) +
      tableV(
        ["No.", "Bentuk Bilangan", "Nilai/Representasi"],
        [
          ["1", sqrt(16), "…"],
          ["2", sqrt(20), "…"],
          ["3", "2,5", "Desimal"],
          ["4", frac(7, 2), "Pecahan"],
        ]
      ),
    options: ["√16", "√20", "2,5", "7/2"],
    optionsHtml: [sqrt(16), sqrt(20), "2,5", frac(7, 2)],
    answer: "B",
    explain:
      key(`B (${sqrt(20)})`, "Bilangan: bilangan rasional dan irasional") +
      "<p>Bilangan rasional adalah bilangan yang bisa ditulis sebagai pecahan a/b dengan a dan b bilangan bulat (b ≠ 0). Bilangan irasional tidak bisa ditulis seperti itu.</p>" +
      title("Periksa satu per satu") +
      calc(
        `${sqrt(16)} = 4 → bilangan bulat, rasional\n` +
          `2,5 = 5/2 → desimal berhenti, dapat ditulis sebagai pecahan, rasional\n` +
          `7/2 → sudah berbentuk pecahan, rasional\n` +
          `${sqrt(20)} → 4² = 16 dan 5² = 25, sedangkan 20 berada di antaranya`
      ) +
      "<p>Karena 20 bukan kuadrat sempurna, √20 tidak sama dengan bilangan bulat. Hasilnya desimal yang tidak berpola dan tidak berhenti (√20 = 2√5 ≈ 4,47…), yaitu ciri bilangan irasional.</p>" +
      jawab(`B (${sqrt(20)})`),
  },

  /* ===== 3. KPK dalam soal cerita ===== */
  {
    n: 3,
    text:
      "Tiga bus berangkat dari terminal yang sama: bus A setiap 24 menit, bus B setiap 36 menit, bus C setiap 40 menit. Jika ketiganya berangkat bersamaan pukul 06.00, pukul berapa mereka berangkat bersamaan lagi berikutnya?",
    html:
      P(
        "Tiga bus berangkat dari terminal yang sama: bus A setiap 24 menit, bus B setiap 36 menit, bus C setiap 40 menit. Jika ketiganya berangkat bersamaan pukul 06.00, pukul berapa mereka berangkat bersamaan lagi berikutnya?"
      ) +
      tableV(["Bus", "Interval Keberangkatan"], [["Bus A", "Setiap 24 menit"], ["Bus B", "Setiap 36 menit"], ["Bus C", "Setiap 40 menit"]]),
    options: ["09.00", "10.00", "11.00", "12.00"],
    answer: "D",
    explain:
      key("D (12.00)", "Bilangan: KPK dalam soal cerita") +
      title("1. Uraikan tiap interval menjadi faktor prima") +
      calc("24 = 2³ × 3\n36 = 2² × 3²\n40 = 2³ × 5") +
      title("2. Ambil pangkat tertinggi setiap faktor (KPK)") +
      calc("KPK = 2³ × 3² × 5 = 8 × 9 × 5 = 360 menit") +
      title("3. Ubah ke jam, lalu tambahkan ke waktu awal") +
      calc("360 ÷ 60 = 6 jam\n06.00 + 6 jam = 12.00") +
      tip("Kata kunci", "Berangkat bersamaan lagi untuk pertama kali berarti KPK dari semua interval, bukan jumlah atau hasil kali interval.") +
      trap("KPK-nya 360 menit, bukan 360 jam. 360 menit sama dengan 6 jam, sehingga jawabannya 12.00, bukan 09.00 atau 10.00.") +
      jawab("D (12.00)"),
  },

  /* ===== 4. Perpangkatan ===== */
  {
    n: 4,
    text: "Nilai dari (2³ × 2⁻⁵) ÷ 2⁻⁴ adalah ...",
    html: P("Nilai dari (2<sup>3</sup> × 2<sup>−5</sup>) ÷ 2<sup>−4</sup> adalah ..."),
    options: ["1/4", "2", "4", "8"],
    optionsHtml: [frac(1, 4), "2", "4", "8"],
    answer: "C",
    explain:
      key("C (4)", "Bilangan: sifat-sifat perpangkatan") +
      "<p>Dua sifat yang dipakai: a<sup>m</sup> × a<sup>n</sup> = a<sup>m+n</sup> dan a<sup>m</sup> ÷ a<sup>n</sup> = a<sup>m−n</sup>.</p>" +
      title("1. Sederhanakan isi kurung (perkalian: pangkat dijumlah)") +
      calc("2<sup>3</sup> × 2<sup>−5</sup> = 2<sup>3 + (−5)</sup> = 2<sup>−2</sup>") +
      title("2. Bagi dengan 2⁻⁴ (pembagian: pangkat dikurangi)") +
      calc("2<sup>−2</sup> ÷ 2<sup>−4</sup> = 2<sup>−2 − (−4)</sup> = 2<sup>−2 + 4</sup> = 2<sup>2</sup>") +
      title("3. Hitung nilainya") +
      calc("2<sup>2</sup> = 4") +
      trap(`Pilihan A (${frac(1, 4)}) hanyalah nilai isi kurung (2<sup>−2</sup>) dan belum dibagi dengan 2<sup>−4</sup>. Mengurangi pangkat negatif berarti menambah: −2 − (−4) = −2 + 4 = 2.`) +
      jawab("C (4)"),
  },

  /* ===== 5. Perbandingan berbalik nilai ===== */
  {
    n: 5,
    text:
      "Sebuah proyek dapat diselesaikan oleh 15 pekerja dalam 24 hari. Jika proyek harus selesai dalam 18 hari dengan kecepatan kerja yang sama per orang, berapa pekerja tambahan yang diperlukan?",
    html:
      P(
        "Sebuah proyek dapat diselesaikan oleh 15 pekerja dalam 24 hari. Jika proyek harus selesai dalam 18 hari dengan kecepatan kerja yang sama per orang, berapa pekerja tambahan yang diperlukan?"
      ) + tableV(["Jumlah Pekerja", "Waktu Penyelesaian Proyek"], [["15", "24 hari"], ["?", "18 hari"]]),
    options: ["3", "4", "5", "6"],
    answer: "C",
    explain:
      key("C (5)", "Bilangan: perbandingan berbalik nilai") +
      "<p>Makin banyak pekerja, makin sedikit hari yang dibutuhkan (berbalik nilai), jadi total \"kerja\" tetap.</p>" +
      title("1. Hitung total kerja") +
      calc("15 pekerja × 24 hari = 360 satuan pekerja-hari") +
      title("2. Cari pekerja yang dibutuhkan untuk 18 hari") +
      calc("pekerja = 360 ÷ 18 = 20 pekerja") +
      title("3. Hitung tambahannya") +
      calc("20 − 15 = 5 pekerja") +
      trap("Soal menanyakan pekerja tambahan, bukan jumlah seluruh pekerja (20).") +
      jawab("C (5)"),
  },

  /* ===== 6. Persamaan linear satu variabel ===== */
  {
    n: 6,
    text:
      "Rahmania membeli beberapa kilogram beras. Setelah 2 kg digunakan untuk memasak, sisa berasnya jika dikalikan 3 hasilnya 24 kg.\n" +
      "Berapa kg beras yang dibeli ibu?",
    html: P(
      "Rahmania membeli beberapa kilogram beras. Setelah 2 kg digunakan untuk memasak, sisa berasnya jika dikalikan 3 hasilnya 24 kg. Berapa kg beras yang dibeli ibu?"
    ),
    options: ["8", "9", "10", "12"],
    answer: "C",
    explain:
      key("C (10)", "Aljabar: persamaan linear satu variabel") +
      title("1. Misalkan beras yang dibeli = x kg") +
      calc("Sisa setelah dipakai 2 kg = x − 2") +
      title("2. Susun persamaan") +
      calc("3 × (x − 2) = 24") +
      title("3. Selesaikan") +
      calc("x − 2 = 24 ÷ 3 = 8\nx = 8 + 2 = 10") +
      "<p>Cek: 10 − 2 = 8 kg sisa, dan 3 × 8 = 24. Cocok.</p>" +
      trap("Angka 8 (pilihan A) adalah sisa beras, bukan beras yang dibeli. Soal menanyakan jumlah awal, jadi 2 kg yang sudah dipakai harus ditambahkan kembali.") +
      jawab("C (10)"),
  },

  /* ===== 7. Pertidaksamaan linear (anggaran) ===== */
  {
    n: 7,
    text:
      "Sewa gedung untuk acara adalah Rp2.000.000 ditambah Rp50.000 per tamu untuk konsumsi. Anggaran maksimal panitia Rp4.500.000. Berapa jumlah tamu maksimal yang bisa diundang?",
    html:
      P(
        "Sewa gedung untuk acara adalah Rp2.000.000 ditambah Rp50.000 per tamu untuk konsumsi. Anggaran maksimal panitia Rp4.500.000. Berapa jumlah tamu maksimal yang bisa diundang?"
      ) + tableV(["Komponen Biaya", "Biaya"], [["Sewa gedung", "Rp2.000.000"], ["Konsumsi per tamu", "Rp50.000"]]),
    options: ["45", "48", "50", "55"],
    answer: "C",
    explain:
      key("C (50)", "Aljabar: pertidaksamaan linear satu variabel") +
      title("1. Misalkan jumlah tamu = x") +
      calc("Total biaya = 2.000.000 + 50.000x") +
      title("2. Biaya tidak boleh melebihi anggaran") +
      calc("2.000.000 + 50.000x ≤ 4.500.000") +
      title("3. Selesaikan") +
      calc("50.000x ≤ 4.500.000 − 2.000.000 = 2.500.000\nx ≤ 2.500.000 ÷ 50.000 = 50") +
      "<p>Tamu paling banyak adalah 50 orang. Cek: 2.000.000 + 50 × 50.000 = 4.500.000, tepat sama dengan anggaran.</p>" +
      tip("Kata kunci", "\"Maksimal\" berarti tanda ≤ (tidak boleh lebih). Karena hasilnya bilangan bulat, batas 50 itu sendiri sudah boleh dipakai.") +
      jawab("C (50)"),
  },

  /* ===== 8. Sistem persamaan linear dua variabel ===== */
  {
    n: 8,
    text:
      "Harga 2 tiket dewasa dan 3 tiket anak adalah Rp70.000. Harga 3 tiket dewasa dan 2 tiket anak adalah Rp80.000. Berapa harga 1 tiket dewasa?",
    html:
      P(
        "Harga 2 tiket dewasa dan 3 tiket anak adalah Rp70.000. Harga 3 tiket dewasa dan 2 tiket anak adalah Rp80.000. Berapa harga 1 tiket dewasa?"
      ) + tableV(["Jenis Tiket", "Harga"], [["2 tiket dewasa + 3 tiket anak", "Rp70.000"], ["3 tiket dewasa + 2 tiket anak", "Rp80.000"]]),
    options: ["Rp15.000", "Rp18.000", "Rp20.000", "Rp22.000"],
    answer: "C",
    explain:
      key("C (Rp20.000)", "Aljabar: sistem persamaan linear dua variabel (SPLDV)") +
      title("1. Misalkan d = harga tiket dewasa, a = harga tiket anak") +
      calc("2d + 3a = 70.000 …(1)\n3d + 2a = 80.000 …(2)") +
      title("2. Samakan koefisien d (eliminasi)") +
      calc("(1) × 3 : 6d + 9a = 210.000\n(2) × 2 : 6d + 4a = 160.000\n―――――――――――――――― dikurangkan\n5a = 50.000  →  a = 10.000") +
      title("3. Substitusi ke persamaan (1)") +
      calc("2d + 3(10.000) = 70.000\n2d = 70.000 − 30.000 = 40.000\nd = 20.000") +
      "<p>Cek persamaan (2): 3(20.000) + 2(10.000) = 60.000 + 20.000 = 80.000. Cocok.</p>" +
      trap("Rp10.000 adalah harga tiket anak, bukan tiket dewasa. Soal menanyakan 1 tiket dewasa.") +
      jawab("C (Rp20.000)"),
  },

  /* ===== 9. Bentuk aljabar ===== */
  {
    n: 9,
    text:
      "Luas total dua kebun dinyatakan sebagai 4(2x − 3y) + 3(x + 2y) meter persegi.\n" +
      "Bentuk paling sederhana dari ekspresi tersebut adalah ...",
    html: P(
      "Luas total dua kebun dinyatakan sebagai 4(2<i>x</i> − 3<i>y</i>) + 3(<i>x</i> + 2<i>y</i>) meter persegi. Bentuk paling sederhana dari ekspresi tersebut adalah ..."
    ),
    options: ["11x − 6y", "11x + 6y", "5x − y", "7x − y"],
    answer: "A",
    explain:
      key("A (11x − 6y)", "Aljabar: operasi bentuk aljabar") +
      title("1. Kalikan masuk ke dalam kurung (sifat distributif)") +
      calc("4(2x − 3y) = 8x − 12y\n3(x + 2y) = 3x + 6y") +
      title("2. Jumlahkan suku sejenis") +
      calc("(8x − 12y) + (3x + 6y)\n= (8x + 3x) + (−12y + 6y)\n= 11x − 6y") +
      trap("Suku y dari kurung pertama bertanda negatif karena 4 × (−3y) = −12y, sedangkan dari kurung kedua positif karena 3 × 2y = +6y. Hasilnya −12y + 6y = −6y.") +
      jawab("A (11x − 6y)"),
  },

  /* ===== 10. Fungsi: range (diagram panah) ===== */
  {
    n: 10,
    text:
      "Fungsi f(x) = 2x − 3 memiliki domain {1, 2, 3, 4}. Tentukan range fungsi tersebut.",
    html:
      P("Fungsi <i>f</i>(<i>x</i>) = 2<i>x</i> − 3 memiliki domain {1, 2, 3, 4}. Tentukan <i>range</i> fungsi tersebut.") +
      IMG("img/tka14-q10.png"),
    options: ["{−1, 1, 3, 5}", "{1, 2, 3, 4}", "{−3, −1, 1, 3}", "{0, 2, 4, 6}"],
    answer: "A",
    explain:
      key("A ({−1, 1, 3, 5})", "Aljabar: fungsi (domain dan range)") +
      "<p>Domain adalah nilai x yang boleh dimasukkan, range adalah semua hasil f(x) dari domain itu.</p>" +
      title("1. Hitung f(x) untuk setiap anggota domain") +
      calc(
        "f(1) = 2(1) − 3 = −1\n" +
          "f(2) = 2(2) − 3 = 1\n" +
          "f(3) = 2(3) − 3 = 3\n" +
          "f(4) = 2(4) − 3 = 5"
      ) +
      title("2. Kumpulkan hasilnya") +
      calc("Range = {−1, 1, 3, 5}") +
      trap("Pilihan B ({1, 2, 3, 4}) adalah domainnya sendiri. Pilihan C berasal dari x = 0, 1, 2, 3, padahal domain dimulai dari 1.") +
      jawab("A ({−1, 1, 3, 5})"),
  },

  /* ===== 11. Fungsi: ongkos parkir ===== */
  {
    n: 11,
    text:
      "Ongkos parkir dinyatakan oleh fungsi f(x) = 3.000 + 2.000x (rupiah), dengan x = lama parkir dalam jam. Jika domain fungsi adalah {1, 2, 3, 4}, tentukan range fungsi tersebut.",
    html:
      P(
        "Ongkos parkir dinyatakan oleh fungsi <i>f</i>(<i>x</i>) = 3.000 + 2.000<i>x</i> (rupiah), dengan <i>x</i> = lama parkir dalam jam. Jika domain fungsi adalah {1, 2, 3, 4}, tentukan <i>range</i> fungsi tersebut."
      ) +
      tableV(["<i>x</i> (jam)", "1", "2", "3", "4"], [["<i>f</i>(<i>x</i>) (rupiah)", "…", "…", "…", "…"]]),
    options: ["{5.000, 7.000, 9.000, 11.000}", "{1, 2, 3, 4}", "{2.000, 4.000, 6.000, 8.000}", "{3.000, 5.000, 7.000, 9.000}"],
    answer: "A",
    explain:
      key("A ({5.000, 7.000, 9.000, 11.000})", "Aljabar: fungsi (domain dan range)") +
      title("1. Hitung ongkos untuk setiap lama parkir") +
      calc(
        "f(1) = 3.000 + 2.000(1) = 5.000\n" +
          "f(2) = 3.000 + 2.000(2) = 7.000\n" +
          "f(3) = 3.000 + 2.000(3) = 9.000\n" +
          "f(4) = 3.000 + 2.000(4) = 11.000"
      ) +
      title("2. Isi tabel dan tulis range") +
      tableV(["x (jam)", "1", "2", "3", "4"], [["f(x) (rupiah)", "5.000", "7.000", "9.000", "11.000"]]) +
      calc("Range = {5.000, 7.000, 9.000, 11.000}") +
      trap("Pilihan D ({3.000, 5.000, 7.000, 9.000}) muncul kalau memakai x = 0, 1, 2, 3, padahal domainnya mulai dari 1 jam. Pilihan C ({2.000, 4.000, 6.000, 8.000}) lupa menambahkan biaya tetap 3.000.") +
      jawab("A ({5.000, 7.000, 9.000, 11.000})"),
  },

  /* ===== 12. Barisan aritmetika: jumlah 10 suku ===== */
  {
    n: 12,
    text:
      "Seorang siswa menabung: minggu pertama Rp10.000, setiap minggu berikutnya menabung Rp5.000 lebih banyak dari minggu sebelumnya. Berapa total tabungan setelah 10 minggu?\n" +
      "(Tabungan minggu ke-1 sampai ke-4: Rp10.000, Rp15.000, Rp20.000, Rp25.000, dan seterusnya.)",
    html:
      P(
        "Seorang siswa menabung: minggu pertama Rp10.000, setiap minggu berikutnya menabung Rp5.000 lebih banyak dari minggu sebelumnya. Berapa total tabungan setelah 10 minggu?"
      ) +
      tableV(
        ["Minggu ke-", "1", "2", "3", "4", "…"],
        [["Tabungan (Rp)", "10.000", "15.000", "20.000", "25.000", "…"]]
      ),
    options: ["Rp275.000", "Rp300.000", "Rp325.000", "Rp350.000"],
    answer: "C",
    explain:
      key("C (Rp325.000)", "Aljabar: barisan dan deret aritmetika") +
      title("1. Kenali pola barisan") +
      calc("Suku pertama a = 10.000\nBeda b = 15.000 − 10.000 = 5.000\nBanyak suku n = 10") +
      title("2. Pakai rumus jumlah n suku pertama") +
      calc(`S<sub>n</sub> = ${frac("n", 2)} × (2a + (n − 1)b)`) +
      calc(`S<sub>10</sub> = ${frac(10, 2)} × (2 × 10.000 + 9 × 5.000)\n= 5 × (20.000 + 45.000)\n= 5 × 65.000 = 325.000`) +
      "<p>Cek dengan cara lain: suku ke-10 = 10.000 + 9 × 5.000 = 55.000, dan jumlahnya = 10 × (10.000 + 55.000) ÷ 2 = 325.000.</p>" +
      trap("Rp55.000 adalah tabungan di minggu ke-10 saja. Soal menanyakan total tabungan selama 10 minggu, jadi seluruh suku dijumlahkan.") +
      jawab("C (Rp325.000)"),
  },

  /* ===== 13. Sudut pada garis sejajar ===== */
  {
    n: 13,
    text:
      "Garis k sejajar garis l dipotong oleh garis transversal m. Sebuah sudut di garis k adalah (3x + 10)° dan sudut sehadapnya di garis l adalah (5x − 30)°.\n" +
      "Berapa besar sudut tersebut?",
    html:
      P(
        "Garis <i>k</i> sejajar garis <i>l</i> dipotong oleh garis transversal <i>m</i>. Sebuah sudut di garis <i>k</i> adalah (3<i>x</i> + 10)° dan sudut sehadapnya di garis <i>l</i> adalah (5<i>x</i> − 30)°. Berapa besar sudut tersebut?"
      ) + IMG("img/tka14-q13.png"),
    options: ["60°", "65°", "70°", "75°"],
    answer: "C",
    explain:
      key("C (70°)", "Geometri: sudut pada dua garis sejajar") +
      "<p>Dua sudut sehadap pada garis sejajar besarnya sama.</p>" +
      title("1. Samakan kedua sudut") +
      calc("3x + 10 = 5x − 30") +
      title("2. Selesaikan x") +
      calc("10 + 30 = 5x − 3x\n40 = 2x\nx = 20") +
      title("3. Hitung besar sudutnya") +
      calc("3x + 10 = 3(20) + 10 = 70°\n5x − 30 = 5(20) − 30 = 70°") +
      trap("Soal menanyakan besar sudutnya, bukan nilai x (20). Sudut 70° itulah jawabannya.") +
      jawab("C (70°)"),
  },

  /* ===== 14. Jumlah sudut segitiga ===== */
  {
    n: 14,
    text:
      "Sebuah segitiga memiliki tiga sudut: (x)°, (2x + 10)°, dan (3x − 10)°.\n" +
      "Berapa besar sudut terbesar segitiga tersebut?",
    html:
      P(
        "Sebuah segitiga memiliki tiga sudut: (<i>x</i>)°, (2<i>x</i> + 10)°, dan (3<i>x</i> − 10)°. Berapa besar sudut terbesar segitiga tersebut?"
      ) + IMG("img/tka14-q14.png"),
    options: ["30°", "60°", "70°", "80°"],
    answer: "D",
    explain:
      key("D (80°)", "Geometri: jumlah sudut dalam segitiga") +
      "<p>Jumlah ketiga sudut dalam segitiga adalah 180°.</p>" +
      title("1. Susun persamaan") +
      calc("x + (2x + 10) + (3x − 10) = 180") +
      title("2. Selesaikan x") +
      calc("6x + 0 = 180\nx = 30") +
      title("3. Hitung ketiga sudut, lalu pilih yang terbesar") +
      calc("x = 30°\n2x + 10 = 70°\n3x − 10 = 80°\nJumlah = 30° + 70° + 80° = 180°") +
      "<p>Sudut terbesar adalah 80°.</p>" +
      trap("Pilihan A (30°) hanyalah sudut yang berbentuk x, dan 70° adalah sudut kedua. Soal meminta sudut yang terbesar, yaitu 3x − 10 = 80°.") +
      jawab("D (80°)"),
  },

  /* ===== 15. Pythagoras: tangga ===== */
  {
    n: 15,
    text:
      "Sebuah tangga disandarkan pada dinding. Kaki tangga berjarak 5 m dari dinding, dan tangga menyentuh dinding pada ketinggian 12 m.\n" +
      "Berapa panjang tangga?",
    html:
      P(
        "Sebuah tangga disandarkan pada dinding. Kaki tangga berjarak 5 m dari dinding, dan tangga menyentuh dinding pada ketinggian 12 m. Berapa panjang tangga?"
      ) + IMG("img/tka14-q15.png"),
    options: ["12 m", "13 m", "14 m", "15 m"],
    answer: "B",
    explain:
      key("B (13 m)", "Geometri: teorema Pythagoras") +
      "<p>Dinding tegak lurus dengan tanah, sehingga dinding, tanah, dan tangga membentuk segitiga siku-siku. Tangga adalah sisi miring.</p>" +
      title("1. Tulis teorema Pythagoras") +
      calc("panjang tangga² = jarak kaki² + tinggi²") +
      title("2. Masukkan angkanya") +
      calc("panjang² = 5² + 12² = 25 + 144 = 169") +
      title("3. Tarik akar") +
      calc(`panjang = ${sqrt(169)} = 13 m`) +
      tip("Cara cepat", "Tripel Pythagoras 5-12-13 sering muncul. Kalau dua sisi siku-sikunya 5 dan 12, sisi miringnya langsung 13.") +
      trap("5 + 12 = 17 bukan panjang tangga, dan 12 m hanyalah tinggi dinding. Tangga adalah sisi miring sehingga harus lebih panjang dari kedua sisi siku-siku.") +
      jawab("B (13 m)"),
  },

  /* ===== 16. Pythagoras: kapal ===== */
  {
    n: 16,
    text:
      "Sebuah kapal berlayar 8 km ke utara, lalu 6 km ke timur.\n" +
      "Berapa jarak kapal dari titik awal (garis lurus)?",
    html:
      P("Sebuah kapal berlayar 8 km ke utara, lalu 6 km ke timur. Berapa jarak kapal dari titik awal (garis lurus)?") +
      IMG("img/tka14-q16.png"),
    options: ["8 km", "9 km", "10 km", "12 km"],
    answer: "C",
    explain:
      key("C (10 km)", "Geometri: teorema Pythagoras") +
      "<p>Arah utara dan timur saling tegak lurus, jadi lintasan kapal membentuk dua sisi siku-siku. Jarak garis lurus dari titik awal adalah sisi miringnya.</p>" +
      title("1. Tulis teorema Pythagoras") +
      calc("jarak² = 8² + 6²") +
      title("2. Hitung") +
      calc("jarak² = 64 + 36 = 100\n" + `jarak = ${sqrt(100)} = 10 km`) +
      tip("Cara cepat", "Tripel Pythagoras 6-8-10 (kelipatan 2 dari 3-4-5).") +
      trap("Total lintasan kapal 8 + 6 = 14 km, tetapi soal menanyakan jarak garis lurus dari titik awal, yaitu sisi miring segitiga.") +
      jawab("C (10 km)"),
  },

  /* ===== 17. Kekongruenan segitiga ===== */
  {
    n: 17,
    text:
      "Segitiga ABC dan PQR memiliki AB = PQ, sudut B = sudut Q, dan BC = QR. Berdasarkan kriteria kekongruenan, kedua segitiga tersebut kongruen menurut ...",
    html:
      P(
        "Segitiga <i>ABC</i> dan <i>PQR</i> memiliki <i>AB</i> = <i>PQ</i>, sudut <i>B</i> = sudut <i>Q</i>, dan <i>BC</i> = <i>QR</i>. Berdasarkan kriteria kekongruenan, kedua segitiga tersebut kongruen menurut …"
      ) + IMG("img/tka14-q17.png"),
    options: ["Sisi-Sisi-Sisi (SSS)", "Sisi-Sudut-Sisi (SAS)", "Sudut-Sudut (AA)", "Sudut-Sisi-Sudut (ASA)"],
    answer: "B",
    explain:
      key("B (Sisi-Sudut-Sisi, SAS)", "Geometri: kekongruenan segitiga") +
      title("1. Catat unsur yang sama") +
      calc("AB = PQ → sisi\n∠B = ∠Q → sudut\nBC = QR → sisi") +
      title("2. Perhatikan letak sudutnya") +
      "<p>Sudut B diapit oleh sisi AB dan BC, dan sudut Q diapit oleh sisi PQ dan QR. Jadi ada dua sisi yang sama panjang dan sudut yang diapit keduanya sama besar.</p>" +
      calc("sisi – sudut (apit) – sisi  →  SAS") +
      tip("Kriteria lain", "SSS butuh tiga pasang sisi sama. ASA butuh dua pasang sudut dan satu sisi di antaranya. AA hanya membuktikan kesebangunan, bukan kekongruenan.") +
      jawab("B (Sisi-Sudut-Sisi, SAS)"),
  },

  /* ===== 18. Kerucut: panjang busur selimut ===== */
  {
    n: 18,
    text:
      "Sebuah kerucut memiliki jari-jari alas 6 cm dan garis pelukis 10 cm. Jika kerucut ini dibuka menjadi jaring-jaring, berapa panjang busur juring yang membentuk selimut kerucut? (π = 3,14)",
    html:
      P(
        "Sebuah kerucut memiliki jari-jari alas 6 cm dan garis pelukis 10 cm. Jika kerucut ini dibuka menjadi jaring-jaring, berapa panjang busur juring yang membentuk selimut kerucut? (π = 3,14)"
      ) + IMG("img/tka14-q18.png"),
    options: ["18,84 cm", "31,4 cm", "37,68 cm", "62,8 cm"],
    answer: "C",
    explain:
      key("C (37,68 cm)", "Geometri: kerucut dan jaring-jaringnya") +
      "<p>Pada jaring-jaring kerucut, selimutnya berbentuk juring lingkaran. Busur juring itu menempel pada keliling lingkaran alas, jadi panjang busurnya sama dengan keliling alas kerucut.</p>" +
      title("1. Panjang busur = keliling alas") +
      calc("panjang busur = 2 × π × r") +
      title("2. Hitung") +
      calc("= 2 × 3,14 × 6\n= 37,68 cm") +
      "<p>Garis pelukis (10 cm) adalah jari-jari juring, dan tidak dipakai langsung untuk panjang busur.</p>" +
      trap("Rumus keliling lingkaran adalah 2πr, bukan πr. Pilihan A (18,84) adalah πr = setengah keliling alas. Pilihan B (31,4) adalah π × s, dan pilihan D (62,8) adalah 2 × π × s, yaitu keliling lingkaran penuh berjari-jari 10 cm, bukan busur selimut.") +
      jawab("C (37,68 cm)"),
  },

  /* ===== 19. Translasi ===== */
  {
    n: 19,
    text: "Titik A(3, 5) ditranslasikan oleh vektor (−2, 4). Tentukan koordinat bayangan titik A.",
    html: P(
      `Titik <i>A</i>(3, 5) ditranslasikan oleh vektor ${vec("−2", "4")}. Tentukan koordinat bayangan titik <i>A</i>.`
    ),
    options: ["(1, 9)", "(5, 1)", "(1, 1)", "(5, 9)"],
    answer: "A",
    explain:
      key("A ((1, 9))", "Geometri: transformasi (translasi)") +
      "<p>Translasi oleh vektor (a, b) menggeser titik (x, y) menjadi (x + a, y + b).</p>" +
      title("1. Masukkan titik dan vektor") +
      calc("A(3, 5), vektor (−2, 4)") +
      title("2. Tambahkan komponennya") +
      calc("x' = 3 + (−2) = 1\ny' = 5 + 4 = 9") +
      calc("A'(1, 9)") +
      trap("Geser ke kiri 2 berarti x berkurang 2 (3 − 2 = 1), geser ke atas 4 berarti y bertambah 4 (5 + 4 = 9). Pilihan D (5, 9) muncul kalau −2 salah dianggap +2.") +
      jawab("A ((1, 9))"),
  },

  /* ===== 20. Refleksi terhadap sumbu Y ===== */
  {
    n: 20,
    text: "Titik B(4, −3) dicerminkan terhadap sumbu Y. Tentukan koordinat bayangannya.",
    html: P("Titik <i>B</i>(4, −3) dicerminkan terhadap sumbu <i>Y</i>. Tentukan koordinat bayangannya."),
    options: ["(4, 3)", "(−4, −3)", "(−4, 3)", "(4, −3)"],
    answer: "B",
    explain:
      key("B ((−4, −3))", "Geometri: transformasi (refleksi)") +
      "<p>Pencerminan terhadap sumbu Y membalik tanda koordinat x, sedangkan koordinat y tetap: (x, y) → (−x, y).</p>" +
      title("1. Terapkan aturan pada B(4, −3)") +
      calc("x' = −4\ny' = −3 (tidak berubah)") +
      calc("B'(−4, −3)") +
      "<p>Titik B dan B' berada pada ketinggian yang sama (y = −3) dan jaraknya ke sumbu Y sama (4 satuan), hanya berada di sisi yang berlawanan.</p>" +
      trap("Pilihan A (4, 3) adalah hasil pencerminan terhadap sumbu X (y yang berubah tanda). Pilihan D adalah titik B itu sendiri.") +
      jawab("B ((−4, −3))"),
  },

  /* ===== 21. Rotasi 90° ===== */
  {
    n: 21,
    text:
      "Titik C(2, 5) dirotasikan 90° berlawanan arah jarum jam terhadap titik pusat O(0, 0). Tentukan koordinat bayangannya.",
    html:
      P(
        "Titik <i>C</i>(2, 5) dirotasikan 90° berlawanan arah jarum jam terhadap titik pusat <i>O</i>(0, 0). Tentukan koordinat bayangannya."
      ) + IMG("img/tka14-q21.png"),
    options: ["(−5, 2)", "(5, −2)", "(−2, 5)", "(5, 2)"],
    answer: "A",
    explain:
      key("A ((−5, 2))", "Geometri: transformasi (rotasi)") +
      "<p>Rotasi 90° berlawanan arah jarum jam dengan pusat O(0, 0) mengubah (x, y) menjadi (−y, x).</p>" +
      title("1. Terapkan aturan pada C(2, 5)") +
      calc("x' = −y = −5\ny' = x = 2") +
      calc("C'(−5, 2)") +
      "<p>Cek letak: C ada di kuadran I. Diputar 90° berlawanan arah jarum jam, bayangannya pindah ke kuadran II (x negatif, y positif), sesuai dengan (−5, 2).</p>" +
      trap("Pilihan B (5, −2) adalah hasil rotasi 90° searah jarum jam. Arah putaran yang berbeda memberi hasil yang berbeda, jadi perhatikan kata \"berlawanan\".") +
      jawab("A ((−5, 2))"),
  },

  /* ===== 22. Dilatasi ===== */
  {
    n: 22,
    text:
      "Titik D(6, 9) didilatasi dengan pusat O(0, 0) dan faktor skala 1/3. Tentukan koordinat bayangannya.",
    html:
      P(
        `Titik <i>D</i>(6, 9) didilatasi dengan pusat <i>O</i>(0, 0) dan faktor skala ${frac(1, 3)}. Tentukan koordinat bayangannya.`
      ) + IMG("img/tka14-q22.png"),
    options: ["(2, 3)", "(18, 27)", "(3, 2)", "(6, 3)"],
    answer: "A",
    explain:
      key("A ((2, 3))", "Geometri: transformasi (dilatasi)") +
      "<p>Dilatasi dengan pusat O(0, 0) dan faktor skala k mengubah (x, y) menjadi (kx, ky).</p>" +
      title("1. Kalikan kedua koordinat dengan k = 1/3") +
      calc(`x' = ${frac(1, 3)} × 6 = 2\ny' = ${frac(1, 3)} × 9 = 3`) +
      calc("D'(2, 3)") +
      trap("Faktor skala 1/3 (kurang dari 1) memperkecil bayangan, jadi koordinatnya mengecil. Pilihan B (18, 27) adalah hasil kali 3, bukan 1/3. Pilihan C menukar urutan x dan y.") +
      jawab("A ((2, 3))"),
  },

  /* ===== 23. Volume prisma ===== */
  {
    n: 23,
    text:
      "Alas sebuah prisma berbentuk segitiga siku-siku dengan kaki 6 cm dan 8 cm. Tinggi prisma 15 cm. Tentukan volume prisma tersebut.",
    html:
      P(
        "Alas sebuah prisma berbentuk segitiga siku-siku dengan kaki 6 cm dan 8 cm. Tinggi prisma 15 cm. Tentukan volume prisma tersebut."
      ) + IMG("img/tka14-q23.png"),
    options: ["180 cm³", "240 cm³", "360 cm³", "720 cm³"],
    optionsHtml: ["180 cm<sup>3</sup>", "240 cm<sup>3</sup>", "360 cm<sup>3</sup>", "720 cm<sup>3</sup>"],
    answer: "C",
    explain:
      key("C (360 cm<sup>3</sup>)", "Geometri: volume prisma") +
      "<p>Volume prisma = luas alas × tinggi prisma.</p>" +
      title("1. Hitung luas alas (segitiga siku-siku)") +
      calc(`L<sub>alas</sub> = ${frac(1, 2)} × 6 × 8 = 24 cm<sup>2</sup>`) +
      title("2. Kalikan dengan tinggi prisma") +
      calc("V = 24 × 15 = 360 cm<sup>3</sup>") +
      trap(`Pilihan D (720 cm<sup>3</sup>) muncul kalau lupa mengalikan ${frac(1, 2)} pada luas segitiga: 6 × 8 × 15 = 720. Pilihan B (240) adalah hasil memakai rumus limas (${frac(1, 3)} × 6 × 8 × 15), padahal bangun ini prisma.`) +
      jawab("C (360 cm<sup>3</sup>)"),
  },

  /* ===== 24. Modus ===== */
  {
    n: 24,
    text:
      "Data jumlah anak dalam 10 keluarga: 2, 3, 2, 4, 1, 3, 3, 2, 5, 3. Tentukan modus data tersebut.",
    html:
      P("Data jumlah anak dalam 10 keluarga: 2, 3, 2, 4, 1, 3, 3, 2, 5, 3. Tentukan modus data tersebut.") +
      tableV(
        ["Keluarga ke-", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"],
        [["Jumlah anak", "2", "3", "2", "4", "1", "3", "3", "2", "5", "3"]]
      ),
    options: ["2", "3", "4", "5"],
    answer: "B",
    explain:
      key("B (3)", "Statistika: modus") +
      "<p>Modus adalah nilai yang paling sering muncul.</p>" +
      title("1. Hitung frekuensi tiap nilai") +
      tableV(
        ["Jumlah anak", "1", "2", "3", "4", "5"],
        [["Banyak keluarga", "1", "3", "4", "1", "1"]]
      ) +
      title("2. Pilih frekuensi terbesar") +
      calc("Frekuensi terbesar = 4, yaitu untuk nilai 3\nModus = 3") +
      "<p>Cek jumlah frekuensi: 1 + 3 + 4 + 1 + 1 = 10 keluarga, sama dengan banyak data.</p>" +
      trap("Angka 4 (pilihan C) adalah frekuensi dari nilai 3, bukan modusnya. Modus adalah nilai datanya, yaitu 3.") +
      jawab("B (3)"),
  },

  /* ===== 25. Median ===== */
  {
    n: 25,
    text: "Data tinggi badan (cm) 8 siswa: 150, 152, 155, 158, 160, 162, 165, 168. Tentukan median.",
    html: P("Data tinggi badan (cm) 8 siswa: 150, 152, 155, 158, 160, 162, 165, 168. Tentukan median."),
    options: ["155", "158", "159", "160"],
    answer: "C",
    explain:
      key("C (159)", "Statistika: median") +
      "<p>Median adalah nilai tengah dari data yang sudah terurut. Data di soal sudah terurut dari kecil ke besar.</p>" +
      title("1. Tentukan letak nilai tengah") +
      calc("Banyak data n = 8 (genap)\nNilai tengahnya ada dua, yaitu data ke-4 dan ke-5") +
      title("2. Rata-ratakan kedua nilai tengah") +
      calc(`data ke-4 = 158, data ke-5 = 160\nMedian = ${frac("158 + 160", 2)} = ${frac(318, 2)} = 159`) +
      trap("Jumlah data genap, sehingga tidak ada satu nilai yang tepat di tengah. Jawaban 158 atau 160 hanya mengambil salah satu dari dua nilai tengah.") +
      jawab("C (159)"),
  },

  /* ===== 26. Sebaran data ===== */
  {
    n: 26,
    text:
      "Kelompok A: 60, 65, 70, 75, 80 (rata-rata 70).\n" +
      "Kelompok B: 40, 55, 70, 85, 100 (rata-rata 70).\n" +
      "Pernyataan yang paling tepat adalah ...",
    html: P(
      "Kelompok A: 60, 65, 70, 75, 80 (rata-rata 70).<br>Kelompok B: 40, 55, 70, 85, 100 (rata-rata 70).<br>Pernyataan yang paling tepat adalah …"
    ),
    options: [
      "Kedua kelompok memiliki sebaran data yang sama karena rata-ratanya sama",
      "Kelompok A memiliki sebaran data lebih kecil (lebih homogen) dibanding kelompok B",
      "Kelompok B lebih homogen karena rentang nilainya lebih besar",
      "Sebaran data tidak dapat dibandingkan tanpa median",
    ],
    answer: "B",
    explain:
      key("B (Kelompok A memiliki sebaran data lebih kecil (lebih homogen) dibanding kelompok B)", "Statistika: ukuran penyebaran data") +
      "<p>Rata-rata menunjukkan pusat data, sedangkan sebaran menunjukkan seberapa jauh data menyebar dari pusatnya. Dua kelompok bisa punya rata-rata sama tetapi sebaran berbeda.</p>" +
      title("1. Hitung rentang (jangkauan = data terbesar − data terkecil)") +
      calc("Kelompok A: 80 − 60 = 20\nKelompok B: 100 − 40 = 60") +
      title("2. Bandingkan") +
      "<p>Rentang A (20) jauh lebih kecil daripada rentang B (60), jadi data A lebih mengumpul di sekitar rata-ratanya (lebih homogen). Data B lebih menyebar.</p>" +
      title("3. Periksa tiap pernyataan") +
      evNo("A", "Rata-rata sama tidak berarti sebaran sama. Rentang kedua kelompok berbeda (20 dan 60).") +
      evOk("B", "Rentang A = 20 lebih kecil daripada rentang B = 60, sehingga A lebih homogen.") +
      evNo("C", "Rentang yang lebih besar berarti data lebih menyebar (kurang homogen), bukan lebih homogen.") +
      evNo("D", "Sebaran bisa dibandingkan lewat rentang atau ukuran penyebaran lain, tanpa perlu median.") +
      jawab("B (Kelompok A memiliki sebaran data lebih kecil (lebih homogen) dibanding kelompok B)"),
  },

  /* ===== 27. Rata-rata dari tabel ===== */
  {
    n: 27,
    text:
      "Data pengunjung perpustakaan selama 5 hari: Senin 20, Selasa 35, Rabu 25, Kamis 40, Jumat 30.\n" +
      "Berapa rata-rata pengunjung perpustakaan per hari?",
    html:
      P("Data pengunjung perpustakaan selama 5 hari disajikan pada tabel berikut.") +
      tableV(
        ["Hari", "Senin", "Selasa", "Rabu", "Kamis", "Jumat"],
        [["Jumlah Pengunjung", "20", "35", "25", "40", "30"]]
      ) +
      P("Berapa rata-rata pengunjung perpustakaan per hari?"),
    options: ["28", "30", "32", "35"],
    answer: "B",
    explain:
      key("B (30)", "Statistika: rata-rata (mean)") +
      title("1. Jumlahkan semua data") +
      calc("20 + 35 + 25 + 40 + 30 = 150") +
      title("2. Bagi dengan banyak hari") +
      calc(`Rata-rata = ${frac(150, 5)} = 30 pengunjung per hari`) +
      trap("Pembaginya adalah banyak hari (5). Pilihan D (35) hanyalah jumlah pengunjung pada hari Selasa, bukan rata-rata seluruh hari.") +
      jawab("B (30)"),
  },

  /* ===== 28. Peluang: bilangan prima ===== */
  {
    n: 28,
    text:
      "Dalam kotak terdapat 8 kartu bernomor 1 sampai 8. Diambil satu kartu secara acak. Berapa peluang terambil kartu bernomor prima?",
    html: P(
      "Dalam kotak terdapat 8 kartu bernomor 1 sampai 8. Diambil satu kartu secara acak. Berapa peluang terambil kartu bernomor prima?"
    ),
    options: ["1/4", "3/8", "1/2", "5/8"],
    optionsHtml: [frac(1, 4), frac(3, 8), frac(1, 2), frac(5, 8)],
    answer: "C",
    explain:
      key(`C (${frac(1, 2)})`, "Peluang: peluang kejadian sederhana") +
      title("1. Tentukan semua hasil yang mungkin") +
      calc("Ruang sampel = {1, 2, 3, 4, 5, 6, 7, 8}, jadi n(S) = 8") +
      title("2. Tentukan kejadian yang diminta (bilangan prima)") +
      calc("Prima = {2, 3, 5, 7}, jadi n(A) = 4") +
      title("3. Hitung peluang") +
      calc(`P(prima) = ${frac("n(A)", "n(S)")} = ${frac(4, 8)} = ${frac(1, 2)}`) +
      trap(`Bilangan 1 bukan bilangan prima (hanya punya satu faktor), jadi jangan dihitung. Kalau 1 ikut dihitung, hasilnya ${frac(5, 8)} (pilihan D). Bilangan 2 adalah prima genap satu-satunya; kalau terlewat, hasilnya ${frac(3, 8)} (pilihan B).`) +
      jawab(`C (${frac(1, 2)})`),
  },

  /* ===== 29. Frekuensi relatif ===== */
  {
    n: 29,
    text: "Sebuah dadu dilempar 50 kali, mata dadu 6 muncul sebanyak 12 kali. Tentukan frekuensi relatif munculnya mata dadu 6.",
    html: P(
      "Sebuah dadu dilempar 50 kali, mata dadu 6 muncul sebanyak 12 kali. Tentukan frekuensi relatif munculnya mata dadu 6."
    ),
    options: ["1/6", "0,20", "0,24", "0,30"],
    optionsHtml: [frac(1, 6), "0,20", "0,24", "0,30"],
    answer: "C",
    explain:
      key("C (0,24)", "Peluang: frekuensi relatif") +
      "<p>Frekuensi relatif adalah perbandingan banyak kejadian yang muncul dengan banyak percobaan.</p>" +
      title("1. Hitung perbandingannya") +
      calc(`Frekuensi relatif = ${frac("banyak muncul", "banyak percobaan")} = ${frac(12, 50)} = 0,24`) +
      trap(`Pilihan A (${frac(1, 6)}) adalah peluang teoretis mata dadu 6 (1 dari 6 sisi), bukan hasil percobaan. Frekuensi relatif dihitung dari data percobaan: 12 dari 50 lemparan.`) +
      jawab("C (0,24)"),
  },

  /* ===== 30. Frekuensi relatif vs peluang teoretis (tiga pernyataan) ===== */
  {
    n: 30,
    text:
      "Sebuah koin dilempar 40 kali, sisi angka muncul 18 kali. Peluang teoretis munculnya sisi angka pada koin adalah 1/2. Tentukan kebenaran pernyataan berikut:\n" +
      "1. Frekuensi relatif munculnya sisi angka adalah 0,45\n" +
      "2. Frekuensi relatif munculnya sisi angka sama persis dengan peluang teoretisnya\n" +
      "3. Selisih antara frekuensi relatif dan peluang teoretis adalah 0,05",
    html: P(
      `Sebuah koin dilempar 40 kali, sisi angka muncul 18 kali. Peluang teoretis munculnya sisi angka pada koin adalah ${frac(1, 2)}. Tentukan kebenaran pernyataan berikut:` +
        `<ol style="margin:8px 0 0 1.2em;padding:0"><li>Frekuensi relatif munculnya sisi angka adalah 0,45</li><li>Frekuensi relatif munculnya sisi angka sama persis dengan peluang teoretisnya</li><li>Selisih antara frekuensi relatif dan peluang teoretis adalah 0,05</li></ol>`
    ),
    options: ["1, 2 dan 3 benar", "1 dan 3 benar, 2 salah", "1 benar, 2 dan 3 salah", "2 dan 3 benar, 1 salah"],
    answer: "B",
    explain:
      key("B (1 dan 3 benar, 2 salah)", "Peluang: frekuensi relatif dan peluang teoretis") +
      title("1. Hitung dulu kedua nilai") +
      calc(`Frekuensi relatif angka = ${frac(18, 40)} = 0,45\nPeluang teoretis angka = ${frac(1, 2)} = 0,5`) +
      title("2. Periksa tiap pernyataan") +
      evOk("1", `Frekuensi relatif = ${frac(18, 40)} = 0,45.`) +
      evNo("2", "Frekuensi relatif (0,45) tidak sama dengan peluang teoretis (0,5). Hasil percobaan biasanya mendekati peluang teoretis, tetapi tidak harus sama persis.") +
      evOk("3", "Selisihnya 0,5 − 0,45 = 0,05.") +
      "<p>Pernyataan 1 benar, 2 salah, 3 benar.</p>" +
      jawab("B (1 dan 3 benar, 2 salah)"),
  },
];

// Pembahasan siswa = pembahasan guru (field explain). Kunci dan pembahasan tidak ikut dikirim ke siswa sebelum mereka menjawab.
export const EXPLAIN_SISWA = Object.fromEntries(QUESTIONS.map((q) => [String(q.n), q.explain]));
