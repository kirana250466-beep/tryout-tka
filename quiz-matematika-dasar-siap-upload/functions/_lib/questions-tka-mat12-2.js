// Bank soal TKA Matematika 12.2 (quiz id "tka122"): 30 soal dari PDF "TKA_11_1.pdf" (Soal Latihan TKA Matematika Kelas IX SMP/MTs;
// halaman 1 sampai 9 berisi soal, halaman 10 sampai 19 berisi "Kunci Jawaban dan Pengerjaan"; soal 1-4 muncul dua kali di bagian kunci
// dengan isi dan hasil yang sama).
// Susunan soal: 30 pilihan ganda A sampai D (satu jawaban benar), tanpa pilihan ganda kompleks dan tanpa Benar/Salah.
// Materi: bilangan (notasi ilmiah, bilangan irasional, KPK, perpangkatan, perbandingan berbalik nilai), aljabar (soal cerita umur,
// tarif, SPLDV, bentuk aljabar, fungsi, barisan), geometri (sudut sejajar, sudut segitiga, Pythagoras, kekongruenan, limas, prisma,
// transformasi geometri), statistika (mean, modus, diagram batang), dan peluang.
//
// Pembahasan guru dan siswa SAMA:
//  - Isi pembahasan ada di field explain tiap soal (HTML). Mode guru (login "Ferdi") menampilkannya langsung.
//  - Siswa menerima isi yang sama lewat EXPLAIN_SISWA di bawah file ini (dibuat otomatis dari field explain),
//    tepat setelah soal itu dijawab (lihat studentExplainOf di quizzes.js). Mengubah explain berarti mengubah keduanya.
//
// Kunci jawaban (semua dihitung ulang dari teks soal dan cocok dengan "Kunci Jawaban" di PDF):
//  1 C, 2 B, 3 B, 4 C, 5 A, 6 C, 7 C, 8 C, 9 C, 10 C, 11 A, 12 A, 13 C, 14 C, 15 C, 16 B, 17 C, 18 C, 19 A, 20 C,
//  21 A, 22 B, 23 B, 24 A, 25 C, 26 B, 27 B, 28 C, 29 A, 30 C.
//  (Di PDF memang tidak ada soal yang kuncinya D; 16 soal kuncinya C.)
//
// Catatan penyesuaian dari PDF:
//  - Semua soal sudah berupa pilihan ganda A sampai D dengan satu jawaban, jadi tidak ada soal yang diubah bentuknya.
//  - Soal 19, 20, dan 21 di PDF diawali label topik dalam kurung siku ([Kekongruenan], [Jaring-Jaring Bangun Ruang], [Translasi]);
//    label itu dipertahankan apa adanya.
//  - Tabel pada soal 7 dan soal 8 dibuat ulang sebagai tabel HTML (isinya sama dengan di PDF).
//  - Soal 15: kalimat soal menyebut "sudut dalam berseberangan" (kedua sudut sama besar), dan itu yang dipakai di kunci dan pembahasan
//    (x = 40, sudut 95°), sesuai kunci di PDF. Busur sudut pada gambar PDF tampak ditandai pada sisi yang sama dari garis r;
//    gambar tidak digambar sesuai skala, jadi yang dipegang adalah kalimat soalnya.
//  - Pecahan, akar, vektor, dan pangkat ditulis dengan HTML biasa (tanpa KaTeX). Pada pilihan jawaban yang berisi pecahan atau akar
//    (soal 3, 5, 29) dipakai field optionsHtml; field text dan options tetap berisi versi teks biasa.
//  - Gambar soal dipotong dari foto halaman PDF: img/tka122-q11.png, q12, q15 sampai q25, dan q28 (nomor sesuai nomor soal;
//    semuanya gambar yang memuat ukuran, koordinat, atau tanda kesamaan sisi). Gambar ilustrasi tanpa informasi tambahan (Bumi dan Bulan,
//    virus dan bakteri, taman persegi, mercusuar, mesin pabrik, tiket wahana, ayah dan anak) tidak dipasang karena semua datanya
//    sudah tertulis di teks soal.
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

export const QUESTIONS = [
  /* ===== 1. Notasi ilmiah: pembagian ===== */
  {
    n: 1,
    text:
      "Massa Bumi diperkirakan 5,97×10²⁴ kg, sedangkan massa Bulan 7,3×10²² kg.\n" +
      "Massa Bumi adalah sekitar ... kali massa Bulan.",
    html: P(
      "Massa Bumi diperkirakan 5,97×10<sup>24</sup> kg, sedangkan massa Bulan 7,3×10<sup>22</sup> kg. Massa Bumi adalah sekitar ... kali massa Bulan."
    ),
    options: ["8,2", "18", "82", "820"],
    answer: "C",
    explain:
      key("C (82)", "Bilangan: notasi ilmiah") +
      title("1. Bagi kedua massa") +
      "<p>Untuk mengetahui berapa kali lipat, bagi massa Bumi dengan massa Bulan.</p>" +
      calc("(5,97 × 10<sup>24</sup>) ÷ (7,3 × 10<sup>22</sup>)") +
      title("2. Bagi koefisien, lalu kurangi pangkat sepuluh") +
      calc("5,97 ÷ 7,3 ≈ 0,818\n10<sup>24 − 22</sup> = 10<sup>2</sup>") +
      title("3. Gabungkan") +
      calc("0,818 × 10<sup>2</sup> = 81,8 ≈ 82") +
      trap("Pada pembagian, pangkat sepuluh dikurangi (24 − 22 = 2). Kalau pangkatnya salah menjadi 1 atau 3, hasilnya sekitar 8,2 atau sekitar 820.") +
      jawab("C (82)"),
  },

  /* ===== 2. Notasi ilmiah: pangkat negatif ===== */
  {
    n: 2,
    text:
      "Diameter sebuah virus adalah 3×10⁻⁸ m, sedangkan diameter bakteri adalah 1,5×10⁻⁶ m.\n" +
      "Bakteri tersebut berukuran ... kali lebih besar dari virus.",
    html: P(
      "Diameter sebuah virus adalah 3×10<sup>−8</sup> m, sedangkan diameter bakteri adalah 1,5×10<sup>−6</sup> m. Bakteri tersebut berukuran ... kali lebih besar dari virus."
    ),
    options: ["5", "50", "500", "0,5"],
    answer: "B",
    explain:
      key("B (50)", "Bilangan: notasi ilmiah dengan pangkat negatif") +
      title("1. Bagi diameter bakteri dengan diameter virus") +
      calc("(1,5 × 10<sup>−6</sup>) ÷ (3 × 10<sup>−8</sup>)") +
      title("2. Bagi koefisien, lalu kurangi pangkat") +
      calc("1,5 ÷ 3 = 0,5\n10<sup>−6 − (−8)</sup> = 10<sup>−6 + 8</sup> = 10<sup>2</sup>") +
      title("3. Gabungkan") +
      calc("0,5 × 10<sup>2</sup> = 50") +
      "<p>Cek: 3×10<sup>−8</sup> × 50 = 150×10<sup>−8</sup> = 1,5×10<sup>−6</sup>, sama dengan diameter bakteri.</p>" +
      trap("Mengurangi pangkat negatif berarti menambah: −6 − (−8) = −6 + 8 = 2, bukan −14.") +
      jawab("B (50)"),
  },

  /* ===== 3. Bilangan irasional ===== */
  {
    n: 3,
    text:
      "Sebuah taman berbentuk persegi memiliki luas 50 m². Panjang sisi taman dinyatakan dalam beberapa bentuk berikut: √50 m, √49 m, 6,25 m, 13/4 m.\n" +
      "Manakah yang merupakan bilangan irasional?",
    html: P(
      `Sebuah taman berbentuk persegi memiliki luas 50 m². Panjang sisi taman dinyatakan dalam beberapa bentuk berikut: ${sqrt(50)} m, ${sqrt(49)} m, 6,25 m, ${frac(13, 4)} m. Manakah yang merupakan bilangan irasional?`
    ),
    options: ["√49", "√50", "6,25", "13/4"],
    optionsHtml: [sqrt(49), sqrt(50), "6,25", frac(13, 4)],
    answer: "B",
    explain:
      key(`B (${sqrt(50)})`, "Bilangan: bilangan rasional dan irasional") +
      "<p>Bilangan rasional adalah bilangan yang bisa ditulis sebagai pecahan a/b dengan a dan b bilangan bulat (b ≠ 0). Bilangan irasional tidak bisa.</p>" +
      title("Periksa satu per satu") +
      calc(
        `${sqrt(49)} = 7 → bilangan bulat, rasional\n` +
          `6,25 = 25/4 → dapat dinyatakan sebagai pecahan, rasional\n` +
          `13/4 → sudah berbentuk pecahan, rasional\n` +
          `${sqrt(50)} → 7² = 49 dan 8² = 64, sedangkan 50 berada di antaranya`
      ) +
      "<p>Karena 50 bukan kuadrat sempurna, √50 tidak sama dengan bilangan bulat. Hasilnya desimal yang tidak berpola dan tidak berhenti (√50 = 5√2 ≈ 7,07…), yaitu ciri bilangan irasional.</p>" +
      jawab(`B (${sqrt(50)})`),
  },

  /* ===== 4. KPK ===== */
  {
    n: 4,
    text:
      "Tiga mercusuar memancarkan cahaya berkedip dengan interval berbeda: 18 detik, 24 detik, dan 30 detik. Ketiganya berkedip bersamaan pertama kali pada pukul 20.00.00.\n" +
      "Pada pukul berapa ketiganya berkedip bersamaan lagi?",
    options: ["20.04.00", "20.05.00", "20.06.00", "20.08.00"],
    answer: "C",
    explain:
      key("C (20.06.00)", "Bilangan: KPK dalam soal cerita") +
      title("1. Uraikan tiap interval menjadi faktor prima") +
      calc("18 = 2 × 3²\n24 = 2³ × 3\n30 = 2 × 3 × 5") +
      title("2. Ambil pangkat tertinggi setiap faktor (KPK)") +
      calc("KPK = 2³ × 3² × 5 = 8 × 9 × 5 = 360 detik") +
      title("3. Ubah ke menit, lalu tambahkan ke waktu awal") +
      calc("360 ÷ 60 = 6 menit\n20.00.00 + 6 menit = 20.06.00") +
      tip("Kata kunci", "Berkedip bersamaan lagi untuk pertama kali berarti KPK dari semua interval, bukan jumlah atau hasil kali interval.") +
      jawab("C (20.06.00)"),
  },

  /* ===== 5. Perpangkatan ===== */
  {
    n: 5,
    text: "Bentuk sederhana dari (3⁴ × 3⁻²) ÷ (3⁻³ × 3⁵) adalah ...",
    html: P("Bentuk sederhana dari (3<sup>4</sup> × 3<sup>−2</sup>) ÷ (3<sup>−3</sup> × 3<sup>5</sup>) adalah ..."),
    options: ["1", "3", "9", "1/3"],
    optionsHtml: ["1", "3", "9", frac(1, 3)],
    answer: "A",
    explain:
      key("A (1)", "Bilangan: sifat-sifat perpangkatan") +
      title("1. Sederhanakan bagian pertama (yang dibagi)") +
      calc("3<sup>4</sup> × 3<sup>−2</sup> = 3<sup>4 + (−2)</sup> = 3<sup>2</sup>") +
      title("2. Sederhanakan bagian kedua (pembagi)") +
      calc("3<sup>−3</sup> × 3<sup>5</sup> = 3<sup>−3 + 5</sup> = 3<sup>2</sup>") +
      title("3. Bagi keduanya") +
      calc("3<sup>2</sup> ÷ 3<sup>2</sup> = 3<sup>2 − 2</sup> = 3<sup>0</sup> = 1") +
      tip("Cara cepat", "Kedua bagian sama-sama bernilai 3², dan bilangan yang dibagi dengan dirinya sendiri hasilnya 1.") +
      jawab("A (1)"),
  },

  /* ===== 6. Perbandingan berbalik nilai ===== */
  {
    n: 6,
    text:
      "Sebuah pabrik dengan 8 mesin dapat menyelesaikan pesanan dalam 15 hari. Jika pesanan harus selesai dalam 10 hari dengan kecepatan kerja tiap mesin sama, berapa mesin tambahan yang diperlukan?",
    options: ["2", "3", "4", "5"],
    answer: "C",
    explain:
      key("C (4)", "Bilangan: perbandingan berbalik nilai") +
      "<p>Makin banyak mesin, makin sedikit hari yang dibutuhkan (berbalik nilai), jadi total \"kerja\" tetap.</p>" +
      title("1. Hitung total kerja") +
      calc("8 mesin × 15 hari = 120 satuan mesin-hari") +
      title("2. Cari mesin yang dibutuhkan untuk 10 hari") +
      calc("mesin = 120 ÷ 10 = 12 mesin") +
      title("3. Hitung tambahannya") +
      calc("12 − 8 = 4 mesin") +
      trap("Soal menanyakan mesin tambahan, bukan jumlah seluruh mesin (12).") +
      jawab("C (4)"),
  },

  /* ===== 7. Soal cerita umur (1 variabel) ===== */
  {
    n: 7,
    text:
      "Lima tahun lagi, umur Pak Joko akan menjadi dua kali umur anaknya lima tahun lagi. Jika umur anaknya sekarang 10 tahun, berapa umur Pak Joko sekarang?",
    html:
      P(
        "Lima tahun lagi, umur Pak Joko akan menjadi dua kali umur anaknya lima tahun lagi. Jika umur anaknya sekarang 10 tahun, berapa umur Pak Joko sekarang?"
      ) + tableV(["", "Sekarang", "5 Tahun Lagi"], [["Anak", "10 tahun", "10 + 5 tahun"], ["Pak Joko", "?", "? + 5 tahun"]]),
    options: ["20 tahun", "23 tahun", "25 tahun", "28 tahun"],
    answer: "C",
    explain:
      key("C (25 tahun)", "Aljabar: persamaan linear satu variabel (umur)") +
      title("1. Misalkan umur Pak Joko sekarang = x") +
      calc("Lima tahun lagi:\nUmur Pak Joko = x + 5\nUmur anak = 10 + 5 = 15") +
      title("2. Susun persamaan") +
      "<p>Umur Pak Joko lima tahun lagi adalah 2 kali umur anaknya lima tahun lagi.</p>" +
      calc("x + 5 = 2 × 15\nx + 5 = 30\nx = 30 − 5\nx = 25") +
      "<p>Cek: lima tahun lagi umur Pak Joko 30 tahun dan umur anaknya 15 tahun, dan 30 = 2 × 15.</p>" +
      jawab("C (25 tahun)"),
  },

  /* ===== 8. Pertidaksamaan linear (tarif parkir) ===== */
  {
    n: 8,
    text:
      "Tarif parkir sebuah mal adalah Rp5.000 untuk jam pertama, ditambah Rp3.000 untuk setiap jam berikutnya. Jika anggaran maksimal seseorang untuk parkir adalah Rp32.000, berapa lama maksimal ia bisa parkir?",
    html:
      P(
        "Tarif parkir sebuah mal adalah Rp5.000 untuk jam pertama, ditambah Rp3.000 untuk setiap jam berikutnya. Jika anggaran maksimal seseorang untuk parkir adalah Rp32.000, berapa lama maksimal ia bisa parkir?"
      ) +
      tableV(["Keterangan", "Tarif"], [["Jam pertama", "Rp5.000"], ["Setiap jam berikutnya", "Rp3.000 per jam"]]) +
      P("Total biaya ≤ Rp32.000"),
    options: ["8 jam", "9 jam", "10 jam", "11 jam"],
    answer: "C",
    explain:
      key("C (10 jam)", "Aljabar: pertidaksamaan linear satu variabel") +
      title("1. Tulis biaya parkir") +
      "<p>Misalkan lama parkir = x jam (x ≥ 1). Jam pertama Rp5.000, sedangkan jam berikutnya ada (x − 1) jam dengan tarif Rp3.000 per jam.</p>" +
      calc("Biaya = 5.000 + 3.000 × (x − 1)") +
      title("2. Susun dan selesaikan pertidaksamaan") +
      calc("5.000 + 3.000(x − 1) ≤ 32.000\n3.000(x − 1) ≤ 27.000\nx − 1 ≤ 9\nx ≤ 10") +
      "<p>Lama parkir paling banyak 10 jam. Cek: 5.000 + 3.000 × 9 = 32.000. Untuk 11 jam biayanya 35.000, sudah melebihi anggaran.</p>" +
      trap("Tarif Rp3.000 hanya berlaku untuk jam setelah jam pertama, yaitu (x − 1) jam, bukan x jam.") +
      jawab("C (10 jam)"),
  },

  /* ===== 9. SPLDV ===== */
  {
    n: 9,
    text:
      "Harga 3 tiket dewasa dan 2 tiket anak di sebuah wahana adalah Rp96.000. Harga 2 tiket dewasa dan 4 tiket anak adalah Rp88.000.\n" +
      "Berapa harga 1 tiket dewasa?",
    options: ["Rp22.000", "Rp24.000", "Rp26.000", "Rp28.000"],
    answer: "C",
    explain:
      key("C (Rp26.000)", "Aljabar: sistem persamaan linear dua variabel") +
      title("1. Buat persamaan") +
      "<p>Misalkan harga tiket dewasa = d dan tiket anak = a.</p>" +
      calc("3d + 2a = 96.000  ...(1)\n2d + 4a = 88.000  ...(2)") +
      title("2. Samakan koefisien a lalu kurangkan") +
      calc("(1) × 2:  6d + 4a = 192.000  ...(3)\n(3) − (2):  4d = 104.000\nd = 26.000") +
      title("3. Periksa") +
      calc("(2): 2(26.000) + 4a = 88.000 → 4a = 36.000 → a = 9.000\n(1): 3(26.000) + 2(9.000) = 78.000 + 18.000 = 96.000 ✓") +
      jawab("C (Rp26.000)"),
  },

  /* ===== 10. SPLDV (umur ayah dan anak) ===== */
  {
    n: 10,
    text:
      "Lima tahun yang lalu, umur seorang ayah adalah 4 kali umur anaknya. Lima tahun yang akan datang, umur ayah akan menjadi 2 kali umur anaknya.\n" +
      "Berapa umur ayah sekarang?",
    options: ["20 tahun", "22 tahun", "25 tahun", "30 tahun"],
    answer: "C",
    explain:
      key("C (25 tahun)", "Aljabar: sistem persamaan linear dua variabel (umur)") +
      title("1. Buat persamaan") +
      "<p>Misalkan umur ayah sekarang = x dan umur anak sekarang = y.</p>" +
      calc("5 tahun lalu:  x − 5 = 4(y − 5) → x = 4y − 15\n5 tahun lagi:  x + 5 = 2(y + 5) → x = 2y + 5") +
      title("2. Samakan kedua persamaan") +
      calc("4y − 15 = 2y + 5\n2y = 20\ny = 10") +
      title("3. Substitusi ke x") +
      calc("x = 2(10) + 5 = 25") +
      title("4. Verifikasi") +
      calc("5 tahun lalu:  x − 5 = 20  dan  4(y − 5) = 4(5) = 20 ✓\n5 tahun lagi:  x + 5 = 30  dan  2(y + 5) = 2(15) = 30 ✓") +
      jawab("C (25 tahun)"),
  },

  /* ===== 11. Bentuk aljabar ===== */
  {
    n: 11,
    text:
      "Keliling dua taman dinyatakan sebagai 2(3x + 4y) − (x − 2y) meter.\n" +
      "Bentuk paling sederhana dari ekspresi tersebut adalah ...",
    html:
      P("Keliling dua taman dinyatakan sebagai 2(3<i>x</i> + 4<i>y</i>) − (<i>x</i> − 2<i>y</i>) meter.") +
      IMG("img/tka122-q11.png") +
      P("Bentuk paling sederhana dari ekspresi tersebut adalah ..."),
    options: ["5x + 10y", "5x + 6y", "7x + 6y", "7x + 10y"],
    answer: "A",
    explain:
      key("A (5x + 10y)", "Aljabar: operasi dan penyederhanaan bentuk aljabar") +
      title("1. Distribusikan tiap suku") +
      calc("2(3x + 4y) = 6x + 8y\n−(x − 2y) = −x + 2y") +
      title("2. Gabungkan suku sejenis") +
      calc("(6x − x) + (8y + 2y) = 5x + 10y") +
      trap("Tanda minus di depan kurung berlaku untuk semua isi kurung: −(x − 2y) = −x + 2y. Kalau −2y tidak dibalik tandanya, hasilnya 5x + 6y (pilihan B).") +
      jawab("A (5x + 10y)"),
  },

  /* ===== 12. Fungsi: domain dan range ===== */
  {
    n: 12,
    text:
      "Biaya pengiriman paket dinyatakan oleh fungsi f(x) = 8.000 + 1.500x (rupiah), dengan x = berat paket dalam kg. Jika domain fungsi adalah {1, 3, 5, 7}, tentukan range fungsi tersebut.",
    html:
      P(
        "Biaya pengiriman paket dinyatakan oleh fungsi <i>f</i>(<i>x</i>) = 8.000 + 1.500<i>x</i> (rupiah), dengan <i>x</i> = berat paket dalam kg. Jika domain fungsi adalah {1, 3, 5, 7}, tentukan <i>range</i> fungsi tersebut."
      ) + IMG("img/tka122-q12.png"),
    options: ["{9.500, 12.500, 15.500, 18.500}", "{1, 3, 5, 7}", "{8.000, 9.500, 11.000, 12.500}", "{9.500, 11.000, 12.500, 14.000}"],
    answer: "A",
    explain:
      key("A ({9.500, 12.500, 15.500, 18.500})", "Aljabar: fungsi, domain, dan range") +
      "<p>Range adalah himpunan semua nilai f(x) untuk x di domain. Substitusikan tiap anggota domain ke fungsi.</p>" +
      calc(
        "f(1) = 8.000 + 1.500(1) = 8.000 + 1.500 = 9.500\n" +
          "f(3) = 8.000 + 1.500(3) = 8.000 + 4.500 = 12.500\n" +
          "f(5) = 8.000 + 1.500(5) = 8.000 + 7.500 = 15.500\n" +
          "f(7) = 8.000 + 1.500(7) = 8.000 + 10.500 = 18.500"
      ) +
      trap("Pilihan B adalah domainnya sendiri, bukan range. Pilihan C dan D berasal dari memakai x yang bukan anggota domain (x = 0, 1, 2, 3 dan x = 1, 2, 3, 4).") +
      jawab("A ({9.500, 12.500, 15.500, 18.500})"),
  },

  /* ===== 13. Barisan geometri ===== */
  {
    n: 13,
    text: "Perhatikan barisan geometri: 2, 6, 18, 54, ....\nSuku ke-7 dari barisan tersebut adalah ...",
    options: ["486", "972", "1.458", "4.374"],
    answer: "C",
    explain:
      key("C (1.458)", "Aljabar: barisan geometri") +
      title("1. Tentukan rasio") +
      calc("r = 6 ÷ 2 = 3") +
      title("2. Pakai rumus suku ke-n") +
      calc("U<sub>n</sub> = a × r<sup>n−1</sup>\nU<sub>7</sub> = 2 × 3<sup>6</sup>\n3<sup>6</sup> = 27² = 729\nU<sub>7</sub> = 2 × 729 = 1.458") +
      "<p>Cek dengan menuliskan barisannya: 2, 6, 18, 54, 162, 486, 1.458.</p>" +
      trap("Pilihan A (486) adalah suku ke-6 dan pilihan D (4.374) adalah suku ke-8. Hitung pangkatnya dengan teliti: suku ke-7 memakai r<sup>6</sup>.") +
      jawab("C (1.458)"),
  },

  /* ===== 14. Barisan aritmetika ===== */
  {
    n: 14,
    text: "Jumlah 10 suku pertama dari barisan aritmetika dengan suku pertama 7 dan beda 4 adalah ...",
    options: ["220", "230", "250", "270"],
    answer: "C",
    explain:
      key("C (250)", "Aljabar: deret aritmetika") +
      title("1. Pakai rumus jumlah n suku pertama") +
      calc("S<sub>n</sub> = n/2 × [2a + (n − 1)b]") +
      title("2. Substitusikan a = 7, b = 4, n = 10") +
      calc("S<sub>10</sub> = 10/2 × [2(7) + 9(4)]\n= 5 × [14 + 36]\n= 5 × 50\n= 250") +
      "<p>Cek: suku ke-10 = 7 + 9 × 4 = 43, sehingga S<sub>10</sub> = 10/2 × (7 + 43) = 250.</p>" +
      jawab("C (250)"),
  },

  /* ===== 15. Sudut pada dua garis sejajar ===== */
  {
    n: 15,
    text:
      "Perhatikan diagram berikut.\n" +
      "Garis p sejajar garis q, dipotong oleh garis transversal r. Sudut dalam berseberangan pada garis p adalah (2x + 15)°, dan pada garis q adalah (3x − 25)°. Besar sudut tersebut adalah ...",
    html:
      P("Perhatikan diagram berikut.") +
      IMG("img/tka122-q15.png") +
      P(
        "Garis <i>p</i> sejajar garis <i>q</i>, dipotong oleh garis transversal <i>r</i>. Sudut dalam berseberangan pada garis <i>p</i> adalah (2<i>x</i> + 15)°, dan pada garis <i>q</i> adalah (3<i>x</i> − 25)°. Besar sudut tersebut adalah ..."
      ),
    options: ["85°", "90°", "95°", "100°"],
    answer: "C",
    explain:
      key("C (95°)", "Geometri: sudut pada dua garis sejajar yang dipotong transversal") +
      title("1. Samakan kedua sudut") +
      "<p>Dua garis sejajar dipotong oleh transversal: sudut dalam berseberangan besarnya sama.</p>" +
      calc("2x + 15 = 3x − 25\n15 + 25 = 3x − 2x\nx = 40") +
      title("2. Hitung besar sudut") +
      calc("2(40) + 15 = 80 + 15 = 95°") +
      "<p>Verifikasi dengan ekspresi lain: 3(40) − 25 = 120 − 25 = 95°, hasilnya konsisten.</p>" +
      trap("Kata kunci \"dalam berseberangan\" berarti kedua sudut sama besar. Kalau sudutnya dalam sepihak (sama sisi), jumlahnya 180°, bukan sama besar.") +
      jawab("C (95°)"),
  },

  /* ===== 16. Jumlah sudut segitiga ===== */
  {
    n: 16,
    text: "Sebuah segitiga memiliki tiga sudut: (2x + 5)°, (3x − 5)°, dan (4x)°.\nTentukan sudut terkecil dari segitiga tersebut.",
    html:
      P("Sebuah segitiga memiliki tiga sudut: (2<i>x</i> + 5)°, (3<i>x</i> − 5)°, dan (4<i>x</i>)°.") +
      IMG("img/tka122-q16.png") +
      P("Tentukan sudut terkecil dari segitiga tersebut."),
    options: ["40°", "45°", "55°", "80°"],
    answer: "B",
    explain:
      key("B (45°)", "Geometri: jumlah sudut segitiga") +
      title("1. Jumlah sudut segitiga = 180°") +
      calc("(2x + 5) + (3x − 5) + 4x = 180\n9x = 180\nx = 20") +
      title("2. Hitung tiap sudut") +
      calc("Sudut pertama = 2(20) + 5 = 45°\nSudut kedua = 3(20) − 5 = 55°\nSudut ketiga = 4(20) = 80°") +
      "<p>Verifikasi: 45° + 55° + 80° = 180°. Sudut terkecil adalah 45°.</p>" +
      trap("Pilihan C dan D adalah sudut lain dari segitiga itu (55° dan 80°). Soal menanyakan yang terkecil, jadi bandingkan ketiganya.") +
      jawab("B (45°)"),
  },

  /* ===== 17. Pythagoras: jarak drone ===== */
  {
    n: 17,
    text: "Sebuah drone terbang dari titik pangkalan sejauh 9 km ke arah timur, kemudian 12 km ke arah utara. Berapa jarak drone dari pangkalan (garis lurus)?",
    html:
      P("Sebuah drone terbang dari titik pangkalan sejauh 9 km ke arah timur, kemudian 12 km ke arah utara. Berapa jarak drone dari pangkalan (garis lurus)?") +
      IMG("img/tka122-q17.png"),
    options: ["13 km", "14 km", "15 km", "16 km"],
    answer: "C",
    explain:
      key("C (15 km)", "Geometri: Teorema Pythagoras") +
      "<p>Lintasan ke timur dan ke utara membentuk sudut siku-siku, sehingga jarak lurus dari pangkalan adalah sisi miring segitiga siku-siku.</p>" +
      calc("jarak = √(9² + 12²)\n= √(81 + 144)\n= √225\n= 15 km") +
      tip("Cara cepat", "9, 12, 15 adalah kelipatan 3 dari tripel Pythagoras 3, 4, 5.") +
      jawab("C (15 km)"),
  },

  /* ===== 18. Pythagoras: mencari sisi siku-siku ===== */
  {
    n: 18,
    text:
      "Sebuah kapal berlayar dari pelabuhan sejauh 24 km ke arah barat, lalu berbelok tegak lurus dan berlayar sejauh d km, sehingga jaraknya dari pelabuhan menjadi 26 km (garis lurus). Berapa nilai d?",
    html:
      P(
        "Sebuah kapal berlayar dari pelabuhan sejauh 24 km ke arah barat, lalu berbelok tegak lurus dan berlayar sejauh <i>d</i> km, sehingga jaraknya dari pelabuhan menjadi 26 km (garis lurus). Berapa nilai <i>d</i>?"
      ) + IMG("img/tka122-q18.png"),
    options: ["8 km", "9 km", "10 km", "12 km"],
    answer: "C",
    explain:
      key("C (10 km)", "Geometri: Teorema Pythagoras (mencari sisi siku-siku)") +
      "<p>Kapal berbelok tegak lurus dari lintasan awal, jadi terbentuk segitiga siku-siku dengan sisi miring 26 km dan salah satu sisi siku-siku 24 km.</p>" +
      calc("d = √(26² − 24²)\n= √(676 − 576)\n= √100\n= 10 km") +
      tip("Cara cepat", "10, 24, 26 adalah dua kali tripel Pythagoras 5, 12, 13.") +
      trap("Sisi miring adalah 26 km (garis lurus dari pelabuhan ke posisi akhir), jadi 26² dikurangi 24², bukan dijumlahkan.") +
      jawab("C (10 km)"),
  },

  /* ===== 19. Kekongruenan ===== */
  {
    n: 19,
    text:
      "[Kekongruenan] Segitiga ABC dan DEF diketahui memiliki AB = DE, AC = DF, dan BC = EF. Berdasarkan kriteria kekongruenan, kedua segitiga tersebut kongruen menurut ...",
    html:
      P(
        "<b>[Kekongruenan]</b> Segitiga <i>ABC</i> dan <i>DEF</i> diketahui memiliki <i>AB</i> = <i>DE</i>, <i>AC</i> = <i>DF</i>, dan <i>BC</i> = <i>EF</i>. Berdasarkan kriteria kekongruenan, kedua segitiga tersebut kongruen menurut ..."
      ) + IMG("img/tka122-q19.png"),
    options: ["Sisi-Sisi-Sisi (SSS)", "Sisi-Sudut-Sisi (SAS)", "Sudut-Sisi-Sudut (ASA)", "Sudut-Sudut (AA)"],
    answer: "A",
    explain:
      key("A (Sisi-Sisi-Sisi, SSS)", "Geometri: kriteria kekongruenan segitiga") +
      "<p>Yang diketahui adalah ketiga pasang sisi yang bersesuaian sama panjang (AB = DE, AC = DF, BC = EF), tanpa informasi sudut sama sekali. Kriteria yang berlaku adalah Sisi-Sisi-Sisi (SSS).</p>" +
      calc("AB = DE\nAC = DF   → tiga pasang sisi sama panjang → SSS\nBC = EF") +
      trap("SAS membutuhkan dua sisi dan sudut yang diapit, ASA membutuhkan dua sudut dan satu sisi, sedangkan AA hanya menjamin kedua segitiga sebangun, bukan kongruen. Soal ini tidak memberi informasi sudut.") +
      jawab("A (SSS)"),
  },

  /* ===== 20. Luas permukaan limas ===== */
  {
    n: 20,
    text:
      "[Jaring-Jaring Bangun Ruang] Sebuah limas segiempat beraturan memiliki alas persegi bersisi 8 cm, dengan tinggi sisi tegak (apotema) 10 cm. Luas permukaan limas tersebut adalah ...",
    html:
      P(
        "<b>[Jaring-Jaring Bangun Ruang]</b> Sebuah limas segiempat beraturan memiliki alas persegi bersisi 8 cm, dengan tinggi sisi tegak (apotema) 10 cm. Luas permukaan limas tersebut adalah ..."
      ) + IMG("img/tka122-q20.png"),
    options: ["160 cm²", "192 cm²", "224 cm²", "256 cm²"],
    answer: "C",
    explain:
      key("C (224 cm²)", "Geometri: luas permukaan limas") +
      title("1. Hitung luas alas (persegi)") +
      calc("8 × 8 = 64 cm²") +
      title("2. Hitung luas selimut (4 segitiga sisi tegak yang identik)") +
      calc("Luas satu segitiga = 1/2 × alas × tinggi\n= 1/2 × 8 × 10\n= 40 cm²\nDikali 4 sisi = 4 × 40 = 160 cm²") +
      title("3. Jumlahkan luas alas dan luas selimut") +
      calc("64 + 160 = 224 cm²") +
      trap("Angka 10 cm adalah tinggi sisi tegak (apotema), yaitu tinggi tiap segitiga pada selimut. Jangan lupa menambahkan luas alas: 160 cm² adalah luas selimut saja.") +
      jawab("C (224 cm²)"),
  },

  /* ===== 21. Translasi ===== */
  {
    n: 21,
    text: "[Translasi] Titik G(−5, 3) ditranslasikan oleh vektor kolom (7, −9). Tentukan koordinat bayangannya.",
    html:
      P(`<b>[Translasi]</b> Titik <i>G</i>(−5, 3) ditranslasikan oleh vektor ${vec(7, "−9")}. Tentukan koordinat bayangannya.`) +
      IMG("img/tka122-q21.png"),
    options: ["(2, −6)", "(−2, 6)", "(2, 6)", "(12, −6)"],
    answer: "A",
    explain:
      key("A (2, −6)", "Geometri: transformasi (translasi)") +
      "<p>Translasi menambahkan komponen vektor ke koordinat semula.</p>" +
      calc("x' = −5 + 7 = 2\ny' = 3 + (−9) = −6") +
      "<p>Bayangan G' = (2, −6).</p>" +
      trap("Komponen kedua vektor adalah −9, jadi y' = 3 + (−9) = −6, bukan 3 + 9.") +
      jawab("A (2, −6)"),
  },

  /* ===== 22. Pencerminan terhadap y = x ===== */
  {
    n: 22,
    text: "Titik H(−6, 4) dicerminkan terhadap garis y = x. Tentukan koordinat bayangannya.",
    html: P("Titik <i>H</i>(−6, 4) dicerminkan terhadap garis <i>y</i> = <i>x</i>. Tentukan koordinat bayangannya.") + IMG("img/tka122-q22.png"),
    options: ["(−6, 4)", "(4, −6)", "(6, −4)", "(−4, 6)"],
    answer: "B",
    explain:
      key("B (4, −6)", "Geometri: transformasi (refleksi)") +
      "<p>Aturan pencerminan terhadap garis y = x adalah menukar posisi x dan y.</p>" +
      calc("(x, y) → (y, x)\nH(−6, 4) → H' = (4, −6)") +
      trap("Pencerminan terhadap garis y = −x aturannya (x, y) → (−y, −x), yang menghasilkan (−4, 6) (pilihan D). Soal ini memakai garis y = x.") +
      jawab("B (4, −6)"),
  },

  /* ===== 23. Rotasi 180° ===== */
  {
    n: 23,
    text: "Titik I(3, −4) dirotasikan 180° terhadap titik pusat O(0, 0). Tentukan koordinat bayangannya.",
    html: P("Titik <i>I</i>(3, −4) dirotasikan 180° terhadap titik pusat <i>O</i>(0, 0). Tentukan koordinat bayangannya.") + IMG("img/tka122-q23.png"),
    options: ["(3, 4)", "(−3, 4)", "(−3, −4)", "(4, −3)"],
    answer: "B",
    explain:
      key("B (−3, 4)", "Geometri: transformasi (rotasi)") +
      "<p>Rotasi 180° terhadap pusat O(0, 0) membalik tanda kedua koordinat.</p>" +
      calc("(x, y) → (−x, −y)\nI(3, −4) → I' = (−3, 4)") +
      trap("Kedua tanda harus berubah. Jika hanya satu koordinat yang berubah tanda, itu pencerminan terhadap sumbu (pilihan A dan C), bukan rotasi 180°.") +
      jawab("B (−3, 4)"),
  },

  /* ===== 24. Dilatasi dengan pusat bukan titik asal ===== */
  {
    n: 24,
    text: "Titik J(8, −12) didilatasi dengan pusat P(2, −2) dan faktor skala 1/2. Tentukan koordinat bayangannya.",
    html:
      P(`Titik <i>J</i>(8, −12) didilatasi dengan pusat <i>P</i>(2, −2) dan faktor skala ${frac(1, 2)}. Tentukan koordinat bayangannya.`) +
      IMG("img/tka122-q24.png"),
    options: ["(5, −7)", "(4, −6)", "(3, −5)", "(6, −8)"],
    answer: "A",
    explain:
      key("A (5, −7)", "Geometri: transformasi (dilatasi)") +
      "<p>Pusat dilatasi bukan titik asal O, jadi gunakan rumus umum dengan pusat (a, b) dan faktor skala k:</p>" +
      calc("x' = k(x − a) + a\ny' = k(y − b) + b") +
      title("Substitusikan J(8, −12), pusat P(2, −2), k = 1/2") +
      calc("x' = 0,5 × (8 − 2) + 2 = 0,5 × 6 + 2 = 3 + 2 = 5\ny' = 0,5 × (−12 − (−2)) + (−2) = 0,5 × (−10) − 2 = −5 − 2 = −7") +
      "<p>Bayangan J' = (5, −7).</p>" +
      trap("Pilihan B, (4, −6), adalah hasil jika pusat dilatasinya dianggap titik asal O (koordinat J dikali 1/2). Pusat soal ini adalah P(2, −2).") +
      jawab("A (5, −7)"),
  },

  /* ===== 25. Volume prisma ===== */
  {
    n: 25,
    text:
      "Sebuah prisma memiliki alas berbentuk trapesium dengan sisi sejajar 10 cm dan 6 cm serta tinggi trapesium 5 cm. Tinggi prisma adalah 12 cm. Volume prisma tersebut adalah ...",
    html:
      P(
        "Sebuah prisma memiliki alas berbentuk trapesium dengan sisi sejajar 10 cm dan 6 cm serta tinggi trapesium 5 cm. Tinggi prisma adalah 12 cm. Volume prisma tersebut adalah ..."
      ) + IMG("img/tka122-q25.png"),
    options: ["420 cm³", "450 cm³", "480 cm³", "500 cm³"],
    answer: "C",
    explain:
      key("C (480 cm³)", "Geometri: volume prisma") +
      title("1. Hitung luas alas (trapesium)") +
      calc("Luas = 1/2 × (sisi sejajar 1 + sisi sejajar 2) × tinggi trapesium\n= 1/2 × (10 + 6) × 5\n= 1/2 × 16 × 5\n= 40 cm²") +
      title("2. Kalikan dengan tinggi prisma") +
      calc("Volume = luas alas × tinggi prisma = 40 × 12 = 480 cm³") +
      trap("Ada dua \"tinggi\" pada soal ini: 5 cm adalah tinggi trapesium (dipakai untuk luas alas) dan 12 cm adalah tinggi prisma (pengali volume).") +
      jawab("C (480 cm³)"),
  },

  /* ===== 26. Mean dan modus ===== */
  {
    n: 26,
    text: "Data waktu tempuh (menit) 9 karyawan menuju kantor:\n18, 22, 26, 30, 30, 30, 34, 38, 42\nTentukan mean dan modus data tersebut secara berurutan.",
    options: ["28 dan 30", "30 dan 30", "30 dan 34", "32 dan 30"],
    answer: "B",
    explain:
      key("B (30 dan 30)", "Statistika: mean dan modus") +
      title("1. Mean = jumlah data ÷ banyak data") +
      calc("18 + 22 + 26 + 30 + 30 + 30 + 34 + 38 + 42 = 270\nMean = 270 ÷ 9 = 30") +
      title("2. Modus = nilai yang paling sering muncul") +
      "<p>Nilai 30 muncul 3 kali, paling banyak dibanding nilai lain yang masing-masing muncul 1 kali, jadi modus = 30.</p>" +
      "<p>Mean dan modus kebetulan sama-sama 30; data tersebar simetris di sekitar nilai tengah.</p>" +
      trap("Pilihan C memakai 34 sebagai modus, padahal 34 hanya muncul satu kali.") +
      jawab("B (30 dan 30)"),
  },

  /* ===== 27. Rata-rata gabungan ===== */
  {
    n: 27,
    text:
      "Rata-rata nilai suatu kelompok yang beranggotakan n siswa adalah 72. Setelah seorang siswa baru dengan nilai 90 bergabung, rata-rata kelompok menjadi 75. Berapa banyak siswa (n) sebelum penambahan tersebut?",
    options: ["4", "5", "6", "7"],
    answer: "B",
    explain:
      key("B (5)", "Statistika: rata-rata gabungan") +
      title("1. Tuliskan jumlah nilai sebelum dan sesudah") +
      calc("Sebelum: jumlah nilai = 72n\nSesudah: banyak siswa = n + 1, jumlah nilai = 72n + 90") +
      title("2. Pakai rata-rata baru = 75") +
      calc("(72n + 90) ÷ (n + 1) = 75\n72n + 90 = 75(n + 1) = 75n + 75\n90 − 75 = 75n − 72n\n15 = 3n\nn = 5") +
      "<p>Cek: 5 siswa × 72 = 360, ditambah 90 menjadi 450, dibagi 6 siswa = 75.</p>" +
      jawab("B (5)"),
  },

  /* ===== 28. Diagram batang: persentase kenaikan ===== */
  {
    n: 28,
    text:
      "Diagram batang menunjukkan jumlah buku terjual sebuah toko selama 5 bulan: Januari = 120, Februari = 150, Maret = 90, April = 180, Mei = 160.\n" +
      "Berapa persentase kenaikan penjualan dari Maret ke April?",
    html:
      P(
        "Diagram batang menunjukkan jumlah buku terjual sebuah toko selama 5 bulan: Januari = 120, Februari = 150, Maret = 90, April = 180, Mei = 160. Berapa persentase kenaikan penjualan dari Maret ke April?"
      ) + IMG("img/tka122-q28.png"),
    options: ["50%", "80%", "100%", "120%"],
    answer: "C",
    explain:
      key("C (100%)", "Statistika: diagram batang dan persentase kenaikan") +
      title("1. Hitung kenaikan dalam satuan buku") +
      calc("180 − 90 = 90 buku") +
      title("2. Hitung persentase kenaikan relatif terhadap nilai awal (Maret)") +
      calc("90 ÷ 90 × 100% = 100%") +
      trap("Persentase kenaikan dihitung terhadap nilai awal (Maret = 90), bukan nilai akhir. Jika dibagi nilai akhir (90 ÷ 180), hasilnya 50% (pilihan A).") +
      jawab("C (100%)"),
  },

  /* ===== 29. Peluang kejadian majemuk ===== */
  {
    n: 29,
    text:
      "Dalam sebuah kantong terdapat 15 kelereng bernomor 1 sampai 15. Diambil satu kelereng secara acak.\n" +
      "Tentukan peluang terambil kelereng bernomor kelipatan 3 atau kelipatan 5.",
    options: ["7/15", "8/15", "1/3", "1/2"],
    optionsHtml: [frac(7, 15), frac(8, 15), frac(1, 3), frac(1, 2)],
    answer: "A",
    explain:
      key(`A (${frac(7, 15)})`, "Peluang: kejadian majemuk (gabungan)") +
      title("1. Daftar bilangan yang memenuhi") +
      calc("Kelipatan 3 dari 1–15: 3, 6, 9, 12, 15 (5 bilangan)\nKelipatan 5 dari 1–15: 5, 10, 15 (3 bilangan)") +
      title("2. Hitung banyak bilangan yang berbeda") +
      "<p>Angka 15 muncul di kedua daftar (kelipatan 3 sekaligus kelipatan 5), jadi hanya dihitung sekali.</p>" +
      calc("5 + 3 − 1 = 7") +
      title("3. Hitung peluang") +
      calc(`P = ${frac(7, 15)}`) +
      trap(`Jika 15 dihitung dua kali (5 + 3 = 8), hasilnya ${frac(8, 15)} (pilihan B). Itu salah karena kelereng nomor 15 hanya satu.`) +
      jawab(`A (${frac(7, 15)})`),
  },

  /* ===== 30. Frekuensi relatif ===== */
  {
    n: 30,
    text: "Sebuah pabrik menguji 200 produk dan menemukan 14 produk cacat.\nTentukan frekuensi relatif produk yang tidak cacat.",
    options: ["0,07", "0,86", "0,93", "0,14"],
    answer: "C",
    explain:
      key("C (0,93)", "Peluang: frekuensi relatif") +
      title("1. Hitung banyak produk yang tidak cacat") +
      calc("200 − 14 = 186") +
      title("2. Frekuensi relatif = banyak kejadian yang diamati ÷ total percobaan") +
      calc(`${frac(186, 200)} = 0,93`) +
      trap("Pilihan A (0,07) adalah frekuensi relatif produk cacat (14 ÷ 200). Soal menanyakan produk yang tidak cacat.") +
      jawab("C (0,93)"),
  },
];

// Pembahasan siswa = pembahasan guru (field explain). Kunci dan pembahasan tidak ikut dikirim ke siswa sebelum mereka menjawab.
export const EXPLAIN_SISWA = Object.fromEntries(QUESTIONS.map((q) => [String(q.n), q.explain]));
