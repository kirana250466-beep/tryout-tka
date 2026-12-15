// Bank soal TKA Matematika 15 (quiz id "tka15"): 30 soal dari PDF "TKA_8_1.pdf" (Latihan TKA Matematika Kelas IX SMP/MTs;
// halaman 1 sampai 9 berisi soal, halaman 10 sampai 17 berisi "Pembahasan & Cara Pengerjaan" / "Kunci Jawaban"; soal 7 sampai 10
// muncul dua kali di bagian soal dengan tampilan berbeda, isi dan hasilnya sama).
// Susunan soal: 28 pilihan ganda A sampai D (satu jawaban benar) dan 2 soal "kompleks Benar/Salah" (soal 19 dan 30).
// Materi: bilangan (operasi bilangan bulat, pecahan, perpangkatan, KPK), aljabar (persamaan, pertidaksamaan, SPLDV, barisan
// aritmetika, persamaan kuadrat, fungsi kuadrat, pertumbuhan eksponensial), geometri dan pengukuran (bangun datar dan ruang gabungan,
// skala, kesebangunan, luas permukaan, bola, arah mata angin/bearing), serta data dan peluang.
//
// Pembahasan guru dan siswa SAMA:
//  - Isi pembahasan ada di field explain tiap soal (HTML). Mode guru (login "Ferdi") menampilkannya langsung.
//  - Siswa menerima isi yang sama lewat EXPLAIN_SISWA di bawah file ini (dibuat otomatis dari field explain),
//    tepat setelah soal itu dijawab (lihat studentExplainOf di quizzes.js). Mengubah explain berarti mengubah keduanya.
//
// Kunci jawaban (semua dihitung ulang dari teks soal dan cocok dengan kunci di PDF):
//  1 A, 2 B, 3 A, 4 C, 5 A, 6 C, 7 C, 8 C, 9 B, 10 C, 11 C, 12 B, 13 A, 14 C, 15 C, 16 B, 17 B, 18 B, 19 A+B, 20 C,
//  21 C, 22 C, 23 B, 24 B, 25 C, 26 C, 27 B, 28 B, 29 A, 30 A.
//
// Catatan penyesuaian dari PDF:
//  - Soal 19 dan 30 di PDF berupa tabel pernyataan Benar / Salah (tiga pernyataan). Website hanya mendukung pilihan ganda, jadi
//    (seperti soal Benar/Salah pada tka7, tka9, tka10, tka12) tiap pernyataan dijadikan satu pilihan (pernyataan 1 = A, 2 = B, 3 = C).
//    Soal 19 (kunci PDF: Benar, Benar, Salah) menjadi pilihan ganda kompleks dengan kunci A dan B, kalimatnya "Pilih semua pernyataan
//    berikut yang benar." Soal 30 (kunci PDF: Benar, Salah, Salah) hanya punya satu pernyataan benar, jadi menjadi pilihan tunggal
//    dengan kunci A, kalimatnya "Pilih pernyataan berikut yang benar." Hanya tiga pilihan (A sampai C), tanpa D.
//  - Soal 6: kunci PDF 144 detik (C). Kalimat soal menyebut ketiga lampu menyala bersamaan "pertama kali pada detik ke-0" lalu menanyakan
//    "untuk kedua kalinya". Pembahasan PDF menghitung pertemuan sesudah detik ke-0 (72 lalu 144), jadi kunci C dipertahankan dan
//    pembahasan di sini menulis tafsir itu dengan jelas. Bila detik ke-0 dihitung sebagai pertemuan pertama, jawabannya 72 (A).
//  - Soal 1: gambar garis waktu di PDF hanya menampilkan panah turun pada 08.15 dan 08.30 (tanpa kenaikan 2 derajat pada menit itu),
//    sehingga tidak cocok dengan kunci (6 kenaikan dan 2 penurunan, hasil -22). Gambar itu tidak dipasang.
//  - Soal 22: gambar arah kapal di PDF menggambar titik C di arah barat daya, tidak cocok dengan kunci 180 derajat (selatan).
//    Gambar itu tidak dipasang; seluruh data ada di teks soal.
//  - Soal 18: teks soal di PDF menulis "bayangan 10, 5 m" (ada spasi); gambar dan pembahasan menulis 10,5 m. Di sini ditulis 10,5 m.
//    Pembahasan di PDF juga memuat sisa kalimat dari soal 16 di akhir soal 18 (soal volume kerucut); bagian itu tidak dipakai.
//  - Soal 7 sampai 10: di PDF tampil dua kali (halaman 3 dan 4) dengan tata letak berbeda; teks dan angkanya sama. Yang dipasang
//    isi soalnya, dengan tabel dibuat ulang sebagai tabel HTML.
//  - Tabel pada soal 2, 6, 7, 8, 9, 10, 11, 23, 26, dan 28 dibuat ulang sebagai tabel HTML (isinya sama dengan di PDF). Data soal 26, 28,
//    dan 30 yang di PDF hanya ada di tabel atau diagram juga ditulis di teks soal.
//  - Pecahan, akar, dan pangkat ditulis dengan HTML biasa (tanpa KaTeX). Pada pilihan jawaban yang berisi pecahan atau pangkat
//    (soal 4, 15, 16, 17, 19, 20, 21, 24, 27, 29) dipakai field optionsHtml; field text dan options tetap berisi versi teks biasa.
//  - Gambar soal dipotong dari foto halaman PDF: img/tka15-q15.png, q16, q18, q19, q21, dan q30 (nomor sesuai nomor soal; semuanya
//    gambar yang memuat ukuran, sudut, atau data diagram). Gambar yang membocorkan jawaban atau hanya ilustrasi tidak dipasang
//    (soal 5 memuat hasil antar-langkah +17, +20, +4; soal 14 memuat 500, 1.000, 2.000, 4.000, 8.000; soal 1 dan 22 lihat di atas;
//    dan ilustrasi soal 3, 4, 10, 12, 17, 20, 24, 27, 29 tidak memuat informasi tambahan).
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
const evOk = (L, t) => `<p class="ev ok"><b>${L}. Pernyataan benar.</b> ${t}</p>`;
const evNo = (L, t) => `<p class="ev no"><b>${L}. Pernyataan salah.</b> ${t}</p>`;

export const QUESTIONS = [
  /* ===== 1. Operasi bilangan bulat: suhu freezer ===== */
  {
    n: 1,
    text:
      "Sebuah freezer penyimpanan es krim diatur pada suhu awal −18°C. Karena pintu sering dibuka, suhu naik 2°C setiap 5 menit. Sistem otomatis menurunkan kembali suhu sebesar 8°C setiap 15 menit.\n" +
      "Jika pengamatan dimulai pukul 08.00 pada suhu −18°C, berapa suhu freezer pada pukul 08.30?",
    html: P(
      "Sebuah freezer penyimpanan es krim diatur pada suhu awal −18°C. Karena pintu sering dibuka, suhu naik 2°C setiap 5 menit. Sistem otomatis menurunkan kembali suhu sebesar 8°C setiap 15 menit. Jika pengamatan dimulai pukul 08.00 pada suhu −18°C, berapa suhu freezer pada pukul 08.30?"
    ),
    options: ["−22°C", "−14°C", "−6°C", "−30°C"],
    answer: "A",
    explain:
      key("A (−22°C)", "Bilangan: operasi bilangan bulat dalam soal cerita") +
      title("1. Tentukan lama pengamatan") +
      calc("08.00 sampai 08.30 = 30 menit") +
      title("2. Hitung total kenaikan suhu") +
      calc("Naik setiap 5 menit → 30 ÷ 5 = 6 kali\nTotal naik = 6 × 2°C = 12°C") +
      title("3. Hitung total penurunan suhu") +
      calc("Turun setiap 15 menit → 30 ÷ 15 = 2 kali\nTotal turun = 2 × 8°C = 16°C") +
      title("4. Gabungkan menjadi perubahan bersih") +
      calc("12 − 16 = −4°C\n(suhu justru turun 4°C secara keseluruhan)") +
      title("5. Hitung suhu akhir") +
      calc("−18°C + (−4°C) = −22°C") +
      "<p>Cek per 15 menit: ada 3 kenaikan (3 × 2 = +6°C) dan 1 penurunan (−8°C), jadi bersih −2°C. Untuk 30 menit ada 2 periode: 2 × (−2°C) = −4°C. Hasilnya sama.</p>" +
      trap("−6°C muncul kalau hanya kenaikan yang dihitung (−18 + 12). −14°C muncul kalau perubahan bersihnya dianggap +4°C, padahal 12 − 16 = −4.") +
      jawab("A (−22°C)"),
  },

  /* ===== 2. Arus kas kios ===== */
  {
    n: 2,
    text:
      "Pak Made mencatat arus kas kiosnya setiap hari: pengeluaran Rp60.000 untuk beli bahan di pagi hari, lalu pemasukan Rp45.000 di sore hari, dengan pola yang sama setiap hari. Jika modal awal Rp150.000, berapa saldo kios setelah 3 hari?",
    html:
      P(
        "Pak Made mencatat arus kas kiosnya setiap hari: pengeluaran Rp60.000 untuk beli bahan di pagi hari, lalu pemasukan Rp45.000 di sore hari, dengan pola yang sama setiap hari. Jika modal awal Rp150.000, berapa saldo kios setelah 3 hari?"
      ) +
      tableV(
        ["Hari", "Pengeluaran", "Pemasukan"],
        [
          ["Hari 1", "Rp60.000", "Rp45.000"],
          ["Hari 2", "Rp60.000", "Rp45.000"],
          ["Hari 3", "Rp60.000", "Rp45.000"],
        ]
      ),
    options: ["Rp90.000", "Rp105.000", "Rp120.000", "Rp135.000"],
    answer: "B",
    explain:
      key("B (Rp105.000)", "Bilangan: operasi bilangan bulat negatif dalam soal cerita") +
      title("1. Hitung perubahan bersih dalam satu hari") +
      calc("perubahan harian = pemasukan − pengeluaran\n= 45.000 − 60.000 = −15.000") +
      "<p>Artinya tiap hari saldo kios berkurang Rp15.000 (meski ada pemasukan, pengeluarannya lebih besar).</p>" +
      title("2. Kalikan dengan banyak hari") +
      calc("3 × (−15.000) = −45.000") +
      title("3. Hitung saldo akhir") +
      calc("150.000 + (−45.000) = 105.000") +
      "<p>Cek hari demi hari:</p>" +
      calc("Hari 1: 150.000 − 60.000 + 45.000 = 135.000\nHari 2: 135.000 − 60.000 + 45.000 = 120.000\nHari 3: 120.000 − 60.000 + 45.000 = 105.000") +
      trap("Rp135.000 dan Rp120.000 adalah saldo setelah hari ke-1 dan ke-2, bukan setelah 3 hari.") +
      jawab("B (Rp105.000)"),
  },

  /* ===== 3. Pecahan: produksi roti ===== */
  {
    n: 3,
    text:
      "Sebuah pabrik roti memproduksi 3/5 dari total 800 buah roti harian sebagai roti tawar, sisanya dibagi rata antara roti manis dan roti keju. Pada suatu hari, permintaan roti keju naik sehingga produksinya ditambah 40 buah yang diambil dari alokasi roti manis.\n" +
      "Berapa banyak roti manis yang diproduksi hari itu?",
    html: P(
      `Sebuah pabrik roti memproduksi ${frac(3, 5)} dari total 800 buah roti harian sebagai roti tawar, sisanya dibagi rata antara roti manis dan roti keju. Pada suatu hari, permintaan roti keju naik sehingga produksinya ditambah 40 buah yang diambil dari alokasi roti manis. Berapa banyak roti manis yang diproduksi hari itu?`
    ),
    options: ["120", "140", "160", "200"],
    answer: "A",
    explain:
      key("A (120)", "Bilangan: pecahan dalam soal cerita") +
      title("1. Hitung roti tawar") +
      calc(`roti tawar = ${frac(3, 5)} × 800 = (800 ÷ 5) × 3 = 160 × 3 = 480 buah`) +
      title("2. Hitung sisa untuk roti manis dan roti keju") +
      calc("sisa = 800 − 480 = 320 buah") +
      title("3. Bagi rata") +
      calc("320 ÷ 2 = 160\nawalnya roti manis = 160 dan roti keju = 160") +
      title("4. Terapkan tambahan 40 buah roti keju yang diambil dari roti manis") +
      calc("roti manis = 160 − 40 = 120 buah\nroti keju = 160 + 40 = 200 buah") +
      "<p>Cek total: 480 + 120 + 200 = 800 buah, sama dengan total produksi.</p>" +
      trap("160 adalah roti manis sebelum dikurangi 40, dan 200 adalah roti keju setelah ditambah 40. Soal menanyakan roti manis setelah penyesuaian.") +
      jawab("A (120)"),
  },

  /* ===== 4. Volume kubus diperbesar ===== */
  {
    n: 4,
    text:
      "Sebuah wadah kubus memiliki volume 3.375 cm³. Pemilik ingin membuat wadah baru dengan panjang rusuk 2 kali lipat dari rusuk wadah lama.\n" +
      "Berapa volume wadah baru?",
    html: P(
      "Sebuah wadah kubus memiliki volume 3.375 cm<sup>3</sup>. Pemilik ingin membuat wadah baru dengan panjang rusuk 2 kali lipat dari rusuk wadah lama. Berapa volume wadah baru?"
    ),
    options: ["6.750 cm³", "13.500 cm³", "27.000 cm³", "54.000 cm³"],
    optionsHtml: ["6.750 cm<sup>3</sup>", "13.500 cm<sup>3</sup>", "27.000 cm<sup>3</sup>", "54.000 cm<sup>3</sup>"],
    answer: "C",
    explain:
      key("C (27.000 cm<sup>3</sup>)", "Geometri: volume kubus dan perubahan ukuran") +
      title("1. Cari rusuk kubus lama") +
      calc("V = s³ = 3.375 → s = ∛3.375\nCoba 15: 15 × 15 = 225, lalu 225 × 15 = 3.375. Jadi s = 15 cm") +
      title("2. Rusuk baru = 2 × rusuk lama") +
      calc("s baru = 2 × 15 = 30 cm") +
      title("3. Hitung volume kubus baru") +
      calc("V baru = 30³ = 30 × 30 × 30 = 27.000 cm<sup>3</sup>") +
      tip("Cara cepat", "Kalau rusuk diperbesar k kali, volume menjadi k³ kali. Di sini k = 2, jadi volume menjadi 2³ = 8 kali: 3.375 × 8 = 27.000.") +
      trap("Banyak yang mengira volume ikut dikali 2 saja (6.750, pilihan A) atau dikali 4 (13.500, pilihan B). Volume dihitung dari rusuk yang dipangkatkan tiga, jadi dikali 8.") +
      jawab("C (27.000 cm<sup>3</sup>)"),
  },

  /* ===== 5. Ketinggian drone ===== */
  {
    n: 5,
    text:
      "Ketinggian sebuah drone diukur relatif terhadap atap gedung. Awalnya drone berada 25 m di atas atap. Drone turun 8 m, naik 3 m, lalu turun lagi sejauh dua kali penurunan pertama.\n" +
      "Berapa ketinggian akhir drone relatif terhadap atap gedung?",
    html: P(
      "Ketinggian sebuah drone diukur relatif terhadap atap gedung. Awalnya drone berada 25 m di atas atap. Drone turun 8 m, naik 3 m, lalu turun lagi sejauh dua kali penurunan pertama. Berapa ketinggian akhir drone relatif terhadap atap gedung?"
    ),
    options: ["4 m", "8 m", "12 m", "−4 m"],
    answer: "A",
    explain:
      key("A (4 m)", "Bilangan: operasi bilangan bulat") +
      title("1. Catat posisi awal") +
      calc("+25 m (di atas atap)") +
      title("2. Ikuti setiap perpindahan") +
      calc("Turun 8 m  → 25 − 8 = 17\nNaik 3 m   → 17 + 3 = 20\nTurun lagi sejauh 2 × 8 = 16 m → 20 − 16 = 4") +
      "<p>Dalam satu baris: 25 − 8 + 3 − 16 = 4. Drone masih 4 m di atas atap.</p>" +
      trap("Penurunan ketiga bukan 8 m, melainkan dua kali penurunan pertama = 16 m. Kalau dihitung 8 m lagi, hasilnya 12 m (pilihan C).") +
      jawab("A (4 m)"),
  },

  /* ===== 6. KPK tiga lampu ===== */
  {
    n: 6,
    text:
      "Tiga lampu sorot berkedip dengan interval berbeda: lampu A setiap 8 detik, B setiap 12 detik, C setiap 18 detik. Ketiganya menyala bersamaan pertama kali pada detik ke-0.\n" +
      "Pada detik ke berapa ketiganya menyala bersamaan untuk kedua kalinya?",
    html:
      P(
        "Tiga lampu sorot berkedip dengan interval berbeda: lampu A setiap 8 detik, B setiap 12 detik, C setiap 18 detik. Ketiganya menyala bersamaan pertama kali pada detik ke-0. Pada detik ke berapa ketiganya menyala bersamaan untuk kedua kalinya?"
      ) +
      tableV(["Lampu Sorot", "Interval Berkedip"], [["Lampu A", "Setiap 8 detik"], ["Lampu B", "Setiap 12 detik"], ["Lampu C", "Setiap 18 detik"]]),
    options: ["72", "108", "144", "216"],
    answer: "C",
    explain:
      key("C (144)", "Bilangan: KPK dalam soal cerita") +
      title("1. Uraikan tiap interval menjadi faktor prima") +
      calc("8 = 2³\n12 = 2² × 3\n18 = 2 × 3²") +
      title("2. KPK = faktor prima dengan pangkat tertinggi") +
      calc("KPK = 2³ × 3² = 8 × 9 = 72") +
      "<p>Jadi ketiga lampu menyala bersamaan lagi setiap 72 detik. Detik ke-0 adalah kondisi awal. Pertemuan bersamaan sesudahnya terjadi pada detik 72, lalu 144, lalu 216, dan seterusnya. Pertemuan kedua (kelipatan kedua dari 72) adalah detik 144.</p>" +
      calc("2 × 72 = 144") +
      "<p>Cek: 144 ÷ 8 = 18, 144 ÷ 12 = 12, dan 144 ÷ 18 = 8. Semuanya bilangan bulat.</p>" +
      trap("72 adalah pertemuan pertama sesudah detik ke-0, bukan yang kedua. 216 adalah pertemuan ketiga. 108 bukan kelipatan 8 (108 ÷ 8 = 13,5), jadi lampu A tidak menyala pada detik itu.") +
      jawab("C (144)"),
  },

  /* ===== 7. Persamaan linear: tarif taksi ===== */
  {
    n: 7,
    text:
      "Tarif taksi online terdiri dari biaya buka pintu Rp7.000 ditambah Rp3.500 per km. Seorang penumpang membayar total Rp42.000.\n" +
      "Berapa jarak yang ditempuh?",
    html:
      P(
        "Tarif taksi online terdiri dari biaya buka pintu Rp7.000 ditambah Rp3.500 per km. Seorang penumpang membayar total Rp42.000. Berapa jarak yang ditempuh?"
      ) +
      tableV(
        ["Tarif Taksi Online", ""],
        [
          ["Biaya buka pintu", "Rp7.000"],
          ["Tarif per km", "Rp3.500"],
          ["Total pembayaran", "Rp42.000"],
        ]
      ),
    options: ["8 km", "9 km", "10 km", "12 km"],
    answer: "C",
    explain:
      key("C (10 km)", "Aljabar: persamaan linear satu variabel") +
      title("1. Misalkan jarak = x km, lalu susun biayanya") +
      calc("Total biaya = 7.000 + 3.500x") +
      title("2. Samakan dengan yang dibayar") +
      calc("7.000 + 3.500x = 42.000") +
      title("3. Selesaikan") +
      calc("3.500x = 42.000 − 7.000 = 35.000\nx = 35.000 ÷ 3.500 = 10") +
      "<p>Cek: 7.000 + 3.500 × 10 = 7.000 + 35.000 = 42.000.</p>" +
      trap("12 km (pilihan D) muncul kalau 42.000 langsung dibagi 3.500 tanpa mengurangi biaya buka pintu Rp7.000 terlebih dahulu.") +
      jawab("C (10 km)"),
  },

  /* ===== 8. SPLDV: apel dan jeruk ===== */
  {
    n: 8,
    text:
      "Rina membeli 3 kg apel dan 2 kg jeruk seharga Rp96.000. Dedi membeli 2 kg apel dan 3 kg jeruk seharga Rp94.000.\n" +
      "Berapa harga 1 kg apel?",
    html:
      P(
        "Rina membeli 3 kg apel dan 2 kg jeruk seharga Rp96.000. Dedi membeli 2 kg apel dan 3 kg jeruk seharga Rp94.000. Berapa harga 1 kg apel?"
      ) +
      tableV(
        ["Pembeli", "Apel", "Jeruk", "Total Harga"],
        [
          ["Rina", "3 kg", "2 kg", "Rp96.000"],
          ["Dedi", "2 kg", "3 kg", "Rp94.000"],
        ]
      ),
    options: ["Rp16.000", "Rp18.000", "Rp20.000", "Rp22.000"],
    answer: "C",
    explain:
      key("C (Rp20.000)", "Aljabar: sistem persamaan linear dua variabel (SPLDV)") +
      title("1. Misalkan a = harga 1 kg apel, j = harga 1 kg jeruk") +
      calc("3a + 2j = 96.000 …(1)\n2a + 3j = 94.000 …(2)") +
      title("2. Samakan koefisien j (eliminasi)") +
      calc("(1) × 3 : 9a + 6j = 288.000\n(2) × 2 : 4a + 6j = 188.000\n―――――――――――――――― dikurangkan\n5a = 100.000  →  a = 20.000") +
      title("3. Substitusi ke persamaan (1)") +
      calc("3(20.000) + 2j = 96.000\n60.000 + 2j = 96.000\n2j = 36.000  →  j = 18.000") +
      "<p>Cek persamaan (2): 2(20.000) + 3(18.000) = 40.000 + 54.000 = 94.000. Cocok.</p>" +
      trap("Rp18.000 adalah harga 1 kg jeruk, bukan apel. Soal menanyakan harga 1 kg apel.") +
      jawab("C (Rp20.000)"),
  },

  /* ===== 9. Pertidaksamaan: kapasitas lift ===== */
  {
    n: 9,
    text:
      "Sebuah lift memiliki kapasitas maksimal 800 kg. Seorang petugas membawa kotak barang seberat 90 kg, dan tiap orang dewasa diasumsikan seberat 65 kg.\n" +
      "Berapa banyak orang dewasa maksimal yang bisa naik bersama petugas dan kotak barang tersebut?",
    html:
      P(
        "Sebuah lift memiliki kapasitas maksimal 800 kg. Seorang petugas membawa kotak barang seberat 90 kg, dan tiap orang dewasa diasumsikan seberat 65 kg. Berapa banyak orang dewasa maksimal yang bisa naik bersama petugas dan kotak barang tersebut?"
      ) +
      tableV(["Kapasitas Lift", ""], [["Maksimum", "800 kg"], ["Kotak barang", "90 kg"], ["Berat 1 orang", "65 kg"]]),
    options: ["9", "10", "11", "12"],
    answer: "B",
    explain:
      key("B (10)", "Aljabar: pertidaksamaan linear satu variabel") +
      title("1. Misalkan banyak orang dewasa = n, lalu susun pertidaksamaannya") +
      calc("65n + 90 ≤ 800") +
      title("2. Selesaikan") +
      calc("65n ≤ 800 − 90 = 710\nn ≤ 710 ÷ 65 = 10,92…") +
      title("3. Karena n banyak orang (bilangan bulat), ambil bilangan bulat terbesar yang memenuhi") +
      calc("n = 10") +
      "<p>Cek: n = 10 → 65 × 10 + 90 = 740 kg (di bawah 800 kg, boleh). n = 11 → 65 × 11 + 90 = 805 kg (melebihi 800 kg, tidak boleh).</p>" +
      trap("12 (pilihan D) muncul kalau 800 langsung dibagi 65 tanpa mengurangi berat kotak 90 kg. Bila 10,92 dibulatkan ke atas menjadi 11, lift akan melebihi kapasitas. Untuk batas maksimal, pecahan dibulatkan ke bawah.") +
      jawab("B (10)"),
  },

  /* ===== 10. Barisan aritmetika: total kursi ===== */
  {
    n: 10,
    text:
      "Sebuah bioskop memiliki susunan kursi berbentuk barisan aritmetika: baris pertama 12 kursi, setiap baris berikutnya bertambah 4 kursi (baris 2 = 16 kursi, baris 3 = 20 kursi, dan seterusnya).\n" +
      "Jika ada 15 baris, berapa total kursi?",
    html:
      P(
        "Sebuah bioskop memiliki susunan kursi berbentuk barisan aritmetika: baris pertama 12 kursi, setiap baris berikutnya bertambah 4 kursi. Jika ada 15 baris, berapa total kursi?"
      ) +
      tableV(["Baris ke-", "1", "2", "3", "…", "15"], [["Jumlah kursi", "12", "16", "20", "…", "?"]]),
    options: ["540", "570", "600", "630"],
    answer: "C",
    explain:
      key("C (600)", "Aljabar: barisan dan deret aritmetika") +
      title("1. Kenali pola") +
      calc("a = 12, beda b = 4, banyak baris n = 15") +
      title("2. Cari suku terakhir (kursi di baris ke-15)") +
      calc("U<sub>15</sub> = a + (n − 1)b = 12 + 14 × 4 = 12 + 56 = 68") +
      title("3. Jumlah = rata-rata suku pertama dan terakhir × banyak baris") +
      calc(`S<sub>15</sub> = ${frac("12 + 68", 2)} × 15 = ${frac(80, 2)} × 15 = 40 × 15 = 600`) +
      "<p>Cek dengan rumus lain: S<sub>n</sub> = n/2 × (2a + (n − 1)b) = 15/2 × (24 + 56) = 15/2 × 80 = 600.</p>" +
      trap("68 adalah jumlah kursi di baris ke-15 saja. Soal menanyakan total semua kursi dari baris 1 sampai 15.") +
      jawab("C (600)"),
  },

  /* ===== 11. Optimasi keuntungan ===== */
  {
    n: 11,
    text:
      "Sebuah UMKM memproduksi kue A (untung Rp5.000/buah) dan kue B (untung Rp8.000/buah), dengan kapasitas produksi maksimal 50 buah gabungan per hari. Jika hari ini sudah diproduksi 20 kue A, berapa keuntungan maksimal yang bisa dicapai hari itu (sisa kapasitas dioptimalkan)?",
    html:
      P(
        "Sebuah UMKM memproduksi kue A (untung Rp5.000/buah) dan kue B (untung Rp8.000/buah), dengan kapasitas produksi maksimal 50 buah gabungan per hari. Jika hari ini sudah diproduksi 20 kue A, berapa keuntungan maksimal yang bisa dicapai hari itu (sisa kapasitas dioptimalkan)?"
      ) +
      tableV(["Jenis Kue", "Untung per Buah"], [["Kue A", "Rp5.000"], ["Kue B", "Rp8.000"], ["Kapasitas maksimal gabungan per hari", "50 buah"]]),
    options: ["Rp250.000", "Rp300.000", "Rp340.000", "Rp400.000"],
    answer: "C",
    explain:
      key("C (Rp340.000)", "Aljabar: optimasi sederhana (keuntungan maksimal)") +
      title("1. Hitung sisa kapasitas") +
      calc("50 − 20 = 30 buah") +
      title("2. Isi sisa kapasitas dengan kue yang keuntungannya lebih besar") +
      "<p>Kue B untung Rp8.000 per buah, lebih besar daripada kue A (Rp5.000), jadi seluruh sisa 30 buah dibuat kue B.</p>" +
      title("3. Hitung keuntungan") +
      calc("kue A: 20 × 5.000 = 100.000\nkue B: 30 × 8.000 = 240.000\ntotal = 100.000 + 240.000 = 340.000") +
      "<p>Pembanding: kalau sisa 30 buah diisi kue A, untungnya hanya 100.000 + 150.000 = 250.000 (lebih kecil dari 340.000).</p>" +
      trap("Rp250.000 (pilihan A) berasal dari mengisi sisa kapasitas dengan kue A. Rp400.000 (pilihan D) berasal dari menganggap ke-50 kue semuanya kue B, padahal 20 kue A sudah diproduksi.") +
      jawab("C (Rp340.000)"),
  },

  /* ===== 12. Persamaan kuadrat: lebar kolam ===== */
  {
    n: 12,
    text:
      "Sebuah kolam renang berbentuk persegi panjang memiliki panjang 4 meter lebih besar dari lebarnya. Luas kolam adalah 96 m².\n" +
      "Berapa lebar kolam?",
    html: P(
      "Sebuah kolam renang berbentuk persegi panjang memiliki panjang 4 meter lebih besar dari lebarnya. Luas kolam adalah 96 m<sup>2</sup>. Berapa lebar kolam?"
    ),
    options: ["6 m", "8 m", "10 m", "12 m"],
    answer: "B",
    explain:
      key("B (8 m)", "Aljabar: persamaan kuadrat") +
      title("1. Misalkan lebar = w, maka panjang = w + 4") +
      calc("luas = panjang × lebar\n(w + 4) × w = 96") +
      title("2. Ubah ke bentuk persamaan kuadrat") +
      calc("w² + 4w = 96\nw² + 4w − 96 = 0") +
      title("3. Faktorkan") +
      "<p>Cari dua bilangan yang hasil kalinya −96 dan jumlahnya 4: yaitu 12 dan −8 (12 × (−8) = −96 dan 12 + (−8) = 4).</p>" +
      calc("(w + 12)(w − 8) = 0\nw = −12  atau  w = 8") +
      title("4. Pilih yang masuk akal") +
      "<p>Lebar kolam tidak mungkin negatif, jadi w = 8 m.</p>" +
      "<p>Cek: panjang = 8 + 4 = 12 m, luas = 12 × 8 = 96 m<sup>2</sup>.</p>" +
      trap("12 m (pilihan D) adalah panjang kolam, bukan lebarnya.") +
      jawab("B (8 m)"),
  },

  /* ===== 13. Fungsi kuadrat: selisih biaya ===== */
  {
    n: 13,
    text:
      "Biaya produksi suatu barang dirumuskan B(x) = 3x² − 24x + 200 (ribuan rupiah), dengan x = jumlah barang dalam lusin.\n" +
      "Berapa selisih biaya antara memproduksi 2 lusin dan 6 lusin?",
    html: P(
      "Biaya produksi suatu barang dirumuskan <i>B</i>(<i>x</i>) = 3<i>x</i><sup>2</sup> − 24<i>x</i> + 200 (ribuan rupiah), dengan <i>x</i> = jumlah barang dalam lusin. Berapa selisih biaya antara memproduksi 2 lusin dan 6 lusin?"
    ),
    options: ["0", "24", "48", "72"],
    answer: "A",
    explain:
      key("A (0)", "Aljabar: fungsi kuadrat") +
      title("1. Hitung B(2)") +
      calc("B(2) = 3(2²) − 24(2) + 200\n= 12 − 48 + 200 = 164") +
      title("2. Hitung B(6)") +
      calc("B(6) = 3(6²) − 24(6) + 200\n= 108 − 144 + 200 = 164") +
      title("3. Hitung selisihnya") +
      calc("B(6) − B(2) = 164 − 164 = 0") +
      tip("Mengapa bisa sama?", "Titik puncak fungsi ini ada di x = −(−24) ÷ (2 × 3) = 4. Nilai x = 2 dan x = 6 sama-sama berjarak 2 dari x = 4, dan grafik parabola simetris terhadap garis x = 4, sehingga nilainya sama.") +
      jawab("A (0)"),
  },

  /* ===== 14. Pertumbuhan eksponensial ===== */
  {
    n: 14,
    text:
      "Populasi bakteri dalam kultur berlipat dua setiap 3 jam. Jika populasi awal 500 bakteri, berapa populasi setelah 12 jam?",
    html: P(
      "Populasi bakteri dalam kultur berlipat dua setiap 3 jam. Jika populasi awal 500 bakteri, berapa populasi setelah 12 jam?"
    ),
    options: ["2.000", "4.000", "8.000", "16.000"],
    answer: "C",
    explain:
      key("C (8.000)", "Aljabar: pertumbuhan eksponensial") +
      title("1. Hitung berapa kali populasi berlipat dua") +
      calc("12 jam ÷ 3 jam = 4 kali") +
      title("2. Kalikan populasi awal dengan 2 sebanyak 4 kali") +
      calc("populasi akhir = 500 × 2⁴ = 500 × 16 = 8.000") +
      "<p>Cek bertahap: 0 jam = 500, 3 jam = 1.000, 6 jam = 2.000, 9 jam = 4.000, 12 jam = 8.000.</p>" +
      trap("Hitung banyaknya periode 3 jam (ada 4), bukan banyaknya titik waktu (0, 3, 6, 9, 12 ada 5 titik). Kalau dikali 2 sebanyak 5 kali, hasilnya 16.000 (pilihan D).") +
      jawab("C (8.000)"),
  },

  /* ===== 15. Luas bangun gabungan ===== */
  {
    n: 15,
    text:
      "Sebuah taman berbentuk gabungan persegi panjang (20 m × 14 m) dengan setengah lingkaran di salah satu ujungnya, berdiameter sama dengan lebar persegi panjang (14 m). Berapa luas total taman? (π = 22/7)",
    html:
      P(
        `Sebuah taman berbentuk gabungan persegi panjang (20 m × 14 m) dengan setengah lingkaran di salah satu ujungnya, berdiameter sama dengan lebar persegi panjang (14 m). Berapa luas total taman? (π = ${frac(22, 7)})`
      ) + IMG("img/tka15-q15.png"),
    options: ["280 m²", "332 m²", "357 m²", "434 m²"],
    optionsHtml: ["280 m<sup>2</sup>", "332 m<sup>2</sup>", "357 m<sup>2</sup>", "434 m<sup>2</sup>"],
    answer: "C",
    explain:
      key("C (357 m<sup>2</sup>)", "Geometri: luas bangun datar gabungan") +
      title("1. Pecah menjadi dua bagian") +
      "<p>Persegi panjang dan setengah lingkaran.</p>" +
      title("2. Luas persegi panjang") +
      calc("20 × 14 = 280 m<sup>2</sup>") +
      title("3. Luas setengah lingkaran") +
      calc(`diameter = 14 m → jari-jari r = 7 m\nluas lingkaran penuh = π × r² = ${frac(22, 7)} × 49 = 22 × 7 = 154 m<sup>2</sup>\nluas setengah lingkaran = 154 ÷ 2 = 77 m<sup>2</sup>`) +
      title("4. Jumlahkan") +
      calc("280 + 77 = 357 m<sup>2</sup>") +
      trap("280 m<sup>2</sup> (pilihan A) adalah luas persegi panjang saja. 434 m<sup>2</sup> (pilihan D) muncul kalau lingkaran penuh (154) yang ditambahkan, padahal hanya setengahnya (77).") +
      jawab("C (357 m<sup>2</sup>)"),
  },

  /* ===== 16. Volume bangun ruang gabungan: silo ===== */
  {
    n: 16,
    text:
      "Sebuah silo gandum berbentuk tabung (tinggi 6 m, jari-jari 7 m) dengan atap kerucut (tinggi 3 m, jari-jari 7 m). Berapa volume total silo? (π = 22/7)",
    html:
      P(
        `Sebuah silo gandum berbentuk tabung (tinggi 6 m, jari-jari 7 m) dengan atap kerucut (tinggi 3 m, jari-jari 7 m). Berapa volume total silo? (π = ${frac(22, 7)})`
      ) + IMG("img/tka15-q16.png"),
    options: ["924 m³", "1.078 m³", "1.232 m³", "1.386 m³"],
    optionsHtml: ["924 m<sup>3</sup>", "1.078 m<sup>3</sup>", "1.232 m<sup>3</sup>", "1.386 m<sup>3</sup>"],
    answer: "B",
    explain:
      key("B (1.078 m<sup>3</sup>)", "Geometri: volume tabung dan kerucut") +
      title("1. Volume tabung (badan silo)") +
      calc(`V = π × r² × t = ${frac(22, 7)} × 7² × 6\n(22/7) × 49 = 22 × 7 = 154\nV tabung = 154 × 6 = 924 m<sup>3</sup>`) +
      title("2. Volume kerucut (atap silo)") +
      calc(`V = ${frac(1, 3)} × π × r² × t = ${frac(1, 3)} × 154 × 3 = 154 m<sup>3</sup>`) +
      title("3. Jumlahkan") +
      calc("924 + 154 = 1.078 m<sup>3</sup>") +
      trap("924 m<sup>3</sup> (pilihan A) hanya volume tabung dan belum menghitung atap kerucut. Kerucut punya faktor 1/3; kalau faktor itu lupa dipakai, volume kerucut menjadi 462 dan totalnya 1.386 m<sup>3</sup> (pilihan D).") +
      jawab("B (1.078 m<sup>3</sup>)"),
  },

  /* ===== 17. Skala peta ke luas sebenarnya ===== */
  {
    n: 17,
    text:
      "Sebuah peta memiliki skala 1 : 50.000. Luas sebuah danau pada peta adalah 8 cm².\n" +
      "Berapa luas danau sebenarnya dalam km²?",
    html: P(
      "Sebuah peta memiliki skala 1 : 50.000. Luas sebuah danau pada peta adalah 8 cm<sup>2</sup>. Berapa luas danau sebenarnya dalam km<sup>2</sup>?"
    ),
    options: ["1 km²", "2 km²", "4 km²", "5 km²"],
    optionsHtml: ["1 km<sup>2</sup>", "2 km<sup>2</sup>", "4 km<sup>2</sup>", "5 km<sup>2</sup>"],
    answer: "B",
    explain:
      key("B (2 km<sup>2</sup>)", "Geometri: skala dan luas") +
      title("1. Skala luas = kuadrat dari skala panjang") +
      "<p>Skala 1 : 50.000 berlaku untuk panjang. Karena luas adalah panjang × lebar, skala luasnya dikuadratkan.</p>" +
      calc("skala luas = 50.000² = 2.500.000.000") +
      title("2. Luas sebenarnya (dalam cm<sup>2</sup>)") +
      calc("8 × 2.500.000.000 = 20.000.000.000 cm<sup>2</sup>") +
      title("3. Ubah ke km<sup>2</sup>") +
      calc("1 km = 100.000 cm\n1 km<sup>2</sup> = 100.000² = 10.000.000.000 cm<sup>2</sup>\n20.000.000.000 ÷ 10.000.000.000 = 2 km<sup>2</sup>") +
      trap("Jangan mengalikan 8 dengan 50.000 saja. Skala panjang tidak bisa dipakai langsung untuk luas; harus dikuadratkan dulu.") +
      jawab("B (2 km<sup>2</sup>)"),
  },

  /* ===== 18. Kesebangunan: tinggi tiang bendera ===== */
  {
    n: 18,
    text:
      "Dua tiang bendera berdiri pada waktu bersamaan. Tiang pertama tinggi 4 m dengan bayangan 6 m. Tiang kedua memiliki bayangan 10,5 m.\n" +
      "Berapa tinggi tiang kedua?",
    html:
      P(
        "Dua tiang bendera berdiri pada waktu bersamaan. Tiang pertama tinggi 4 m dengan bayangan 6 m. Tiang kedua memiliki bayangan 10,5 m. Berapa tinggi tiang kedua?"
      ) + IMG("img/tka15-q18.png"),
    options: ["6 m", "7 m", "8 m", "9 m"],
    answer: "B",
    explain:
      key("B (7 m)", "Geometri: kesebangunan dan perbandingan") +
      "<p>Pada waktu yang sama, sinar matahari memiliki sudut datang yang sama. Jadi perbandingan tinggi tiang terhadap bayangannya sama untuk kedua tiang (segitiga yang terbentuk sebangun).</p>" +
      title("1. Tulis perbandingan") +
      calc(`${frac("tinggi tiang kedua", "bayangan tiang kedua")} = ${frac("tinggi tiang pertama", "bayangan tiang pertama")}`) +
      calc(`${frac("h", "10,5")} = ${frac(4, 6)}`) +
      title("2. Kali silang") +
      calc("h × 6 = 4 × 10,5 = 42\nh = 42 ÷ 6 = 7") +
      "<p>Cek: 4 : 6 = 2 : 3, dan 7 : 10,5 = 2 : 3 (bagi keduanya dengan 3,5). Perbandingannya sama.</p>" +
      jawab("B (7 m)"),
  },

  /* ===== 19. Volume gabungan balok dan limas (Benar/Salah -> pilih semua yang benar) ===== */
  {
    n: 19,
    text:
      "Sebuah gudang berbentuk gabungan balok dan limas segiempat. Bagian bawah gudang berbentuk balok dengan panjang 10 m, lebar 8 m, dan tinggi 4 m. Atap gudang berbentuk limas segiempat dengan alas sama seperti bagian atas balok dan tinggi limas 3 m.\n" +
      "Pilih semua pernyataan berikut yang benar.",
    html:
      P(
        "Sebuah gudang berbentuk gabungan balok dan limas segiempat. Bagian bawah gudang berbentuk balok dengan panjang 10 m, lebar 8 m, dan tinggi 4 m. Atap gudang berbentuk limas segiempat dengan alas sama seperti bagian atas balok dan tinggi limas 3 m."
      ) +
      IMG("img/tka15-q19.png") +
      P("Pilih semua pernyataan berikut yang benar."),
    options: [
      "Volume balok bagian bawah adalah 320 m³",
      "Volume limas atap adalah 80 m³",
      "Volume total gudang lebih dari 500 m³",
    ],
    optionsHtml: [
      "Volume balok bagian bawah adalah 320 m<sup>3</sup>",
      "Volume limas atap adalah 80 m<sup>3</sup>",
      "Volume total gudang lebih dari 500 m<sup>3</sup>",
    ],
    answer: "AB",
    explain:
      key("A, B (pernyataan A dan B benar, C salah)", "Geometri: volume balok dan limas") +
      "<p>Hitung dulu volume masing-masing bagian, lalu bandingkan dengan tiap pernyataan.</p>" +
      evOk("A", "Volume balok = p × l × t = 10 × 8 × 4 = 80 × 4 = 320 m<sup>3</sup>.") +
      evOk("B", `Alas limas sama dengan alas balok: 10 × 8 = 80 m<sup>2</sup>. Volume limas = ${frac(1, 3)} × luas alas × tinggi = ${frac(1, 3)} × 80 × 3 = 80 m<sup>3</sup>.`) +
      evNo("C", "Volume total = 320 + 80 = 400 m<sup>3</sup>. Nilai 400 lebih kecil dari 500, jadi pernyataan \"lebih dari 500 m<sup>3</sup>\" salah.") +
      tip("Poin penting", "Hitung volume tiap bangun secara terpisah, lalu jumlahkan, baru bandingkan dengan pernyataan. Jangan hanya menghitung salah satu bangun.") +
      jawab("A dan B"),
  },

  /* ===== 20. Luas permukaan kubus + 15% ===== */
  {
    n: 20,
    text:
      "Sebuah kotak kado berbentuk kubus dengan panjang rusuk 12 cm akan dibungkus menggunakan kertas kado. Untuk keperluan lipatan, diperlukan tambahan kertas sebesar 15% dari luas permukaan kubus.\n" +
      "Berapa luas minimal kertas kado yang dibutuhkan?",
    html: P(
      "Sebuah kotak kado berbentuk kubus dengan panjang rusuk 12 cm akan dibungkus menggunakan kertas kado. Untuk keperluan lipatan, diperlukan tambahan kertas sebesar 15% dari luas permukaan kubus. Berapa luas minimal kertas kado yang dibutuhkan?"
    ),
    options: ["864 cm²", "950,4 cm²", "993,6 cm²", "1.036,8 cm²"],
    optionsHtml: ["864 cm<sup>2</sup>", "950,4 cm<sup>2</sup>", "993,6 cm<sup>2</sup>", "1.036,8 cm<sup>2</sup>"],
    answer: "C",
    explain:
      key("C (993,6 cm<sup>2</sup>)", "Geometri: luas permukaan kubus dan persentase") +
      title("1. Luas permukaan kubus") +
      calc("L = 6 × s² = 6 × 12² = 6 × 144 = 864 cm<sup>2</sup>") +
      title("2. Tambahan 15% untuk lipatan") +
      calc("15% × 864 = 0,15 × 864 = 129,6 cm<sup>2</sup>") +
      title("3. Total kertas") +
      calc("864 + 129,6 = 993,6 cm<sup>2</sup>") +
      "<p>Cek: 993,6 ÷ 864 = 1,15, yaitu 115% dari luas permukaan (100% + 15%).</p>" +
      trap("864 cm<sup>2</sup> (pilihan A) belum ditambah 15% untuk lipatan. 950,4 adalah tambahan 10% (864 × 1,10) dan 1.036,8 adalah tambahan 20% (864 × 1,20).") +
      jawab("C (993,6 cm<sup>2</sup>)"),
  },

  /* ===== 21. Volume bola: air tumpah ===== */
  {
    n: 21,
    text:
      "Sebuah bola pejal berjari-jari 6 cm dimasukkan sepenuhnya ke dalam sebuah kotak berbentuk kubus berongga dengan panjang rusuk 12 cm yang semula terisi penuh air.\n" +
      "Berapa volume air yang tumpah keluar? (Gunakan π = 3,14)",
    html:
      P(
        "Sebuah bola pejal berjari-jari 6 cm dimasukkan sepenuhnya ke dalam sebuah kotak berbentuk kubus berongga dengan panjang rusuk 12 cm yang semula terisi penuh air."
      ) +
      IMG("img/tka15-q21.png") +
      P("Berapa volume air yang tumpah keluar? (Gunakan π = 3,14)"),
    options: ["452,16 cm³", "824,00 cm³", "904,32 cm³", "1.728,00 cm³"],
    optionsHtml: ["452,16 cm<sup>3</sup>", "824,00 cm<sup>3</sup>", "904,32 cm<sup>3</sup>", "1.728,00 cm<sup>3</sup>"],
    answer: "C",
    explain:
      key("C (904,32 cm<sup>3</sup>)", "Geometri: volume bola") +
      "<p>Kubus sudah penuh air, jadi air yang tumpah sama dengan volume bola yang dimasukkan.</p>" +
      title("1. Rumus volume bola") +
      calc(`V = ${frac(4, 3)} × π × r³`) +
      title("2. Masukkan r = 6 cm dan π = 3,14") +
      calc(`6³ = 216\nV = ${frac(4, 3)} × 3,14 × 216\n4 × 216 = 864, lalu 864 ÷ 3 = 288\nV = 288 × 3,14 = 904,32 cm<sup>3</sup>`) +
      "<p>Cek: volume kubus = 12³ = 1.728 cm<sup>3</sup>. Karena 904,32 < 1.728, bola memang muat di dalam kubus.</p>" +
      trap("1.728 cm<sup>3</sup> (pilihan D) adalah volume kubus, bukan volume bola. Air yang tumpah hanya sebanyak volume benda yang dimasukkan.") +
      jawab("C (904,32 cm<sup>3</sup>)"),
  },

  /* ===== 22. Bearing (arah kapal) ===== */
  {
    n: 22,
    text:
      "Sebuah kapal berlayar dari titik A menuju titik B dengan arah 070°, diukur dari arah utara searah jarum jam. Dari titik B menuju titik C, arah kapal berubah 110° searah jarum jam dari arah sebelumnya.\n" +
      "Berapa arah kapal saat berlayar dari B ke C?",
    html: P(
      "Sebuah kapal berlayar dari titik <i>A</i> menuju titik <i>B</i> dengan arah 070°, diukur dari arah utara searah jarum jam. Dari titik <i>B</i> menuju titik <i>C</i>, arah kapal berubah 110° searah jarum jam dari arah sebelumnya. Berapa arah kapal saat berlayar dari <i>B</i> ke <i>C</i>?"
    ),
    options: ["140°", "160°", "180°", "200°"],
    answer: "C",
    explain:
      key("C (180°)", "Geometri: arah mata angin (bearing)") +
      title("1. Pahami sistem bearing") +
      "<p>Bearing diukur dalam derajat searah jarum jam mulai dari arah utara: utara = 000°, timur = 090°, selatan = 180°, barat = 270°.</p>" +
      title("2. Tambahkan perubahan arah yang searah jarum jam") +
      calc("arah awal = 070°\narah baru = 070° + 110° = 180°") +
      "<p>Bearing 180° berarti kapal mengarah tepat ke selatan.</p>" +
      tip("Cara cek", "Arah awal 070° berada di antara utara (000°) dan timur (090°). Berputar 110° searah jarum jam melewati timur (090°) dan berhenti di selatan (180°).") +
      jawab("C (180°)"),
  },

  /* ===== 23. Rata-rata gabungan ===== */
  {
    n: 23,
    text:
      "Rata-rata nilai matematika kelas 9A (30 siswa) adalah 78, sedangkan kelas 9B (20 siswa) adalah 83.\n" +
      "Berapa rata-rata gabungan kedua kelas?",
    html:
      P(
        "Rata-rata nilai matematika kelas 9A (30 siswa) adalah 78, sedangkan kelas 9B (20 siswa) adalah 83. Berapa rata-rata gabungan kedua kelas?"
      ) +
      tableV(["Kelas", "Jumlah Siswa", "Rata-rata Nilai"], [["9A", "30 siswa", "78"], ["9B", "20 siswa", "83"]]),
    options: ["79", "80", "80,5", "81"],
    answer: "B",
    explain:
      key("B (80)", "Statistika: rata-rata gabungan") +
      "<p>Karena jumlah siswa kedua kelas berbeda, kedua rata-rata tidak boleh langsung dijumlahkan lalu dibagi 2. Ubah dulu setiap rata-rata menjadi total nilai.</p>" +
      title("1. Total nilai tiap kelas") +
      calc("kelas 9A: 78 × 30 = 2.340\nkelas 9B: 83 × 20 = 1.660") +
      title("2. Total nilai dan jumlah siswa gabungan") +
      calc("2.340 + 1.660 = 4.000\n30 + 20 = 50 siswa") +
      title("3. Rata-rata gabungan") +
      calc("4.000 ÷ 50 = 80") +
      "<p>Masuk akal: 80 lebih dekat ke 78 (kelas dengan 30 siswa) daripada ke 83 (kelas dengan 20 siswa).</p>" +
      trap("(78 + 83) ÷ 2 = 80,5 (pilihan C) hanya benar kalau jumlah siswa kedua kelas sama. Di sini 30 dan 20, jadi kelas 9A \"lebih berbobot\".") +
      jawab("B (80)"),
  },

  /* ===== 24. Peluang tanpa pengembalian ===== */
  {
    n: 24,
    text:
      "Dalam sebuah kotak terdapat 4 bola merah dan 6 bola putih. Diambil 2 bola secara berurutan tanpa pengembalian.\n" +
      "Berapa peluang kedua bola yang terambil berwarna merah?",
    html: P(
      "Dalam sebuah kotak terdapat 4 bola merah dan 6 bola putih. Diambil 2 bola secara berurutan tanpa pengembalian. Berapa peluang kedua bola yang terambil berwarna merah?"
    ),
    options: ["1/15", "2/15", "4/25", "1/5"],
    optionsHtml: [frac(1, 15), frac(2, 15), frac(4, 25), frac(1, 5)],
    answer: "B",
    explain:
      key(`B (${frac(2, 15)})`, "Peluang: kejadian majemuk tanpa pengembalian") +
      title("1. Pengambilan pertama (total 10 bola, 4 merah)") +
      calc(`P(merah pertama) = ${frac(4, 10)}`) +
      title("2. Pengambilan kedua (bola tidak dikembalikan)") +
      "<p>Sisa bola: 3 merah dan 6 putih, total 9 bola.</p>" +
      calc(`P(merah kedua) = ${frac(3, 9)}`) +
      title("3. Kalikan kedua peluang") +
      calc(`${frac(4, 10)} × ${frac(3, 9)} = ${frac(12, 90)} = ${frac(2, 15)}`) +
      "<p>(12 dan 90 dibagi 6: 12 ÷ 6 = 2 dan 90 ÷ 6 = 15.)</p>" +
      trap(`Kalau bola dikembalikan, peluangnya ${frac(4, 10)} × ${frac(4, 10)} = ${frac(4, 25)} (pilihan C). Soal ini tanpa pengembalian, jadi penyebut pengambilan kedua menjadi 9, bukan 10.`) +
      jawab(`B (${frac(2, 15)})`),
  },

  /* ===== 25. Median dan modus ===== */
  {
    n: 25,
    text:
      "Data ukuran sepatu yang terjual dalam sehari adalah: 38, 39, 39, 40, 40, 40, 41, 42, 43.\n" +
      "Tentukan median dan modus data tersebut secara berurutan.",
    html:
      P("Data ukuran sepatu yang terjual dalam sehari adalah: 38, 39, 39, 40, 40, 40, 41, 42, 43. Tentukan median dan modus data tersebut secara berurutan.") +
      tableV(["Data ke-", "1", "2", "3", "4", "5", "6", "7", "8", "9"], [["Ukuran sepatu", "38", "39", "39", "40", "40", "40", "41", "42", "43"]]),
    options: ["Median = 39, Modus = 40", "Median = 40, Modus = 39", "Median = 40, Modus = 40", "Median = 41, Modus = 40"],
    answer: "C",
    explain:
      key("C (Median = 40, Modus = 40)", "Statistika: median dan modus") +
      title("Median (nilai tengah)") +
      "<p>Data sudah terurut dari kecil ke besar. Banyak data = 9 (ganjil), jadi median adalah data ke-(9 + 1) ÷ 2 = ke-5.</p>" +
      calc("38 (1), 39 (2), 39 (3), 40 (4), 40 (5)\ndata ke-5 = 40, jadi median = 40") +
      title("Modus (nilai paling sering muncul)") +
      calc("38 muncul 1 kali\n39 muncul 2 kali\n40 muncul 3 kali\n41, 42, 43 muncul 1 kali") +
      "<p>Frekuensi terbesar adalah 3, yaitu untuk nilai 40, jadi modus = 40.</p>" +
      trap("Median adalah nilai di posisi tengah, sedangkan modus adalah nilai yang paling sering muncul. Dua konsep ini berbeda meski bisa sama pada data tertentu (di sini sama-sama 40).") +
      jawab("C (Median = 40, Modus = 40)"),
  },

  /* ===== 26. Jangkauan ===== */
  {
    n: 26,
    text:
      "Perhatikan data curah hujan mingguan berikut: Senin 12 mm, Selasa 18 mm, Rabu 9 mm, Kamis 25 mm, Jumat 14 mm.\n" +
      "Berapa jangkauan (range) dari data tersebut?",
    html:
      P("Perhatikan data curah hujan mingguan berikut.") +
      tableV(
        ["Hari", "Senin", "Selasa", "Rabu", "Kamis", "Jumat"],
        [["Curah Hujan (mm)", "12", "18", "9", "25", "14"]]
      ) +
      P("Berapa jangkauan (range) dari data tersebut?"),
    options: ["9", "13", "16", "25"],
    answer: "C",
    explain:
      key("C (16)", "Statistika: jangkauan (range)") +
      "<p>Jangkauan = nilai terbesar − nilai terkecil.</p>" +
      title("1. Cari nilai terbesar dan terkecil dari semua data") +
      calc("Data: 12, 18, 9, 25, 14\nterbesar = 25\nterkecil = 9") +
      title("2. Kurangkan") +
      calc("jangkauan = 25 − 9 = 16") +
      trap("Data belum terurut, jadi data pertama (12) bukan yang terkecil dan data terakhir (14) bukan yang terbesar. Kalau 25 dikurangi 12, hasilnya 13 (pilihan B). Periksa semua data satu per satu.") +
      jawab("C (16)"),
  },

  /* ===== 27. Peluang dua dadu ===== */
  {
    n: 27,
    text: "Sebuah dadu dilempar dua kali berturut-turut. Berapa peluang jumlah kedua mata dadu adalah 8?",
    html: P("Sebuah dadu dilempar dua kali berturut-turut. Berapa peluang jumlah kedua mata dadu adalah 8?"),
    options: ["1/6", "5/36", "1/9", "5/18"],
    optionsHtml: [frac(1, 6), frac(5, 36), frac(1, 9), frac(5, 18)],
    answer: "B",
    explain:
      key(`B (${frac(5, 36)})`, "Peluang: dua dadu") +
      title("1. Ruang sampel") +
      calc("Tiap lemparan punya 6 kemungkinan, jadi n(S) = 6 × 6 = 36") +
      title("2. Pasangan (lemparan pertama, kedua) yang berjumlah 8") +
      calc("(2, 6), (3, 5), (4, 4), (5, 3), (6, 2)\nbanyaknya = 5") +
      "<p>Pasangan (2, 6) dan (6, 2) dihitung sebagai dua kemungkinan berbeda, karena urutan lemparan pertama dan kedua penting.</p>" +
      title("3. Hitung peluang") +
      calc(`P = ${frac(5, 36)}`) +
      trap("Pasangan seperti (1, 7) tidak ada, karena mata dadu paling besar 6. Pastikan juga tidak ada pasangan yang terlewat atau terhitung dua kali.") +
      jawab(`B (${frac(5, 36)})`),
  },

  /* ===== 28. Rata-rata dan nilai ekstrem ===== */
  {
    n: 28,
    text:
      "Gaji bulanan 5 karyawan usaha kecil (juta rupiah): karyawan 1 = 3, karyawan 2 = 3,5, karyawan 3 = 4, karyawan 4 = 4,5, karyawan 5 = 25.\n" +
      "Pemilik usaha mengklaim: \"Rata-rata gaji karyawan Rp8 juta, jadi kesejahteraan sudah baik.\"\n" +
      "Pernyataan paling tepat untuk mengevaluasi klaim ini adalah ...",
    html:
      P("Gaji bulanan 5 karyawan usaha kecil (juta rupiah):") +
      tableV(["Karyawan", "1", "2", "3", "4", "5"], [["Gaji (juta rupiah)", "3", "3,5", "4", "4,5", "25"]]) +
      P("Pemilik usaha mengklaim: \"Rata-rata gaji karyawan Rp8 juta, jadi kesejahteraan sudah baik.\"") +
      P("Pernyataan paling tepat untuk mengevaluasi klaim ini adalah …"),
    options: [
      "Klaim valid karena rata-rata dihitung benar",
      "Klaim menyesatkan karena satu nilai ekstrem (25 juta) menaikkan rata-rata jauh di atas gaji mayoritas karyawan",
      "Klaim tidak bisa dievaluasi tanpa mengetahui modus",
      "Klaim salah karena rata-rata seharusnya dihitung dari median",
    ],
    answer: "B",
    explain:
      key("B (Klaim menyesatkan karena satu nilai ekstrem (25 juta) menaikkan rata-rata jauh di atas gaji mayoritas karyawan)", "Statistika: rata-rata dan nilai ekstrem (outlier)") +
      title("1. Periksa dulu hitungan rata-ratanya") +
      calc(`total gaji = 3 + 3,5 + 4 + 4,5 + 25 = 40\nrata-rata = 40 ÷ 5 = 8 juta`) +
      "<p>Jadi angka rata-rata Rp8 juta memang benar secara hitungan.</p>" +
      title("2. Lihat sebarannya") +
      "<p>Empat dari lima karyawan bergaji antara 3 sampai 4,5 juta, jauh di bawah 8 juta. Hanya satu orang (25 juta) yang sangat tinggi dan menarik rata-rata naik. Nilai seperti itu disebut nilai ekstrem (<i>outlier</i>).</p>" +
      title("3. Periksa tiap pernyataan") +
      evNo("A", "Hitungannya benar, tetapi rata-rata di sini tidak menggambarkan kondisi mayoritas karyawan, jadi klaim kesejahteraannya belum valid.") +
      evOk("B", "Satu nilai ekstrem (25 juta) menaikkan rata-rata menjadi 8 juta, padahal mayoritas karyawan bergaji jauh di bawahnya. Klaim itu menyesatkan.") +
      evNo("C", "Klaim bisa dievaluasi lewat sebaran data. Modus bukan syarat untuk menilainya.") +
      evNo("D", "Rata-rata tidak salah dihitung; median hanyalah ukuran lain yang tidak terpengaruh nilai ekstrem. Yang bermasalah adalah kesimpulan dari rata-ratanya.") +
      jawab("B (Klaim menyesatkan karena satu nilai ekstrem (25 juta) menaikkan rata-rata jauh di atas gaji mayoritas karyawan)"),
  },

  /* ===== 29. Peluang kombinasi ===== */
  {
    n: 29,
    text:
      "Dari 5 kandidat (3 laki-laki, 2 perempuan) dipilih 2 orang secara acak sebagai perwakilan kelas.\n" +
      "Berapa peluang kedua perwakilan berjenis kelamin perempuan?",
    html: P(
      "Dari 5 kandidat (3 laki-laki, 2 perempuan) dipilih 2 orang secara acak sebagai perwakilan kelas. Berapa peluang kedua perwakilan berjenis kelamin perempuan?"
    ),
    options: ["1/10", "1/5", "2/5", "3/10"],
    optionsHtml: [frac(1, 10), frac(1, 5), frac(2, 5), frac(3, 10)],
    answer: "A",
    explain:
      key(`A (${frac(1, 10)})`, "Peluang: kombinasi") +
      "<p>Yang dipilih hanya 2 orang tanpa memperhatikan siapa yang pertama atau kedua, jadi dipakai kombinasi.</p>" +
      title("1. Semua cara memilih 2 orang dari 5") +
      calc(`C(5, 2) = ${frac("5!", "2! × 3!")} = ${frac(120, "2 × 6")} = 10`) +
      title("2. Cara memilih 2 perempuan dari 2 perempuan") +
      calc(`C(2, 2) = 1`) +
      title("3. Hitung peluang") +
      calc(`P = ${frac("C(2, 2)", "C(5, 2)")} = ${frac(1, 10)}`) +
      "<p>Cek dengan peluang bertahap: P(perempuan pertama) = 2/5, lalu P(perempuan kedua) = 1/4. Hasil kali: 2/5 × 1/4 = 2/20 = 1/10. Sama.</p>" +
      trap(`${frac(2, 5)} (pilihan C) hanyalah peluang pilihan pertama perempuan. Soal meminta kedua perwakilan perempuan, jadi harus dikalikan dengan peluang pilihan kedua (${frac(1, 4)}).`) +
      jawab(`A (${frac(1, 10)})`),
  },

  /* ===== 30. Diagram lingkaran (Benar/Salah -> pilih pernyataan yang benar) ===== */
  {
    n: 30,
    text:
      "Diagram lingkaran menunjukkan pengeluaran bulanan sebuah keluarga: Makanan 40%, Pendidikan 25%, Transportasi 15%, Tabungan 12%, Lain-lain 8%. Total pengeluaran: Rp6.000.000.\n" +
      "Pilih pernyataan berikut yang benar.",
    html:
      P("Diagram lingkaran berikut menunjukkan pengeluaran bulanan sebuah keluarga.") +
      IMG("img/tka15-q30.png") +
      P("Pilih pernyataan berikut yang benar."),
    options: [
      "Pengeluaran makanan adalah Rp2.400.000",
      "Pengeluaran pendidikan lebih besar daripada gabungan transportasi dan tabungan",
      "Jumlah tabungan dan lain-lain adalah Rp1.000.000",
    ],
    answer: "A",
    explain:
      key("A (Pengeluaran makanan adalah Rp2.400.000)", "Data: diagram lingkaran dan persentase") +
      "<p>Ubah persentase menjadi rupiah dengan mengalikannya dengan total pengeluaran Rp6.000.000.</p>" +
      evOk("A", "Makanan = 40% × 6.000.000 = 0,40 × 6.000.000 = Rp2.400.000.") +
      evNo("B", "Pendidikan = 25% (Rp1.500.000). Transportasi + tabungan = 15% + 12% = 27% (Rp1.620.000). Karena 25% < 27%, pendidikan lebih kecil, bukan lebih besar.") +
      evNo("C", "Tabungan + lain-lain = 12% + 8% = 20%, yaitu 20% × 6.000.000 = Rp1.200.000, bukan Rp1.000.000.") +
      "<p>Hanya pernyataan A yang benar.</p>" +
      jawab("A (Pengeluaran makanan adalah Rp2.400.000)"),
  },
];

// Pembahasan siswa = pembahasan guru (field explain). Kunci dan pembahasan tidak ikut dikirim ke siswa sebelum mereka menjawab.
export const EXPLAIN_SISWA = Object.fromEntries(QUESTIONS.map((q) => [String(q.n), q.explain]));
