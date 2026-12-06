// Bank soal TKA Matematika 12 (quiz id "tka12"): 30 soal dari PDF "TKA_12.pdf" (Latihan Soal TKA Matematika Kelas IX SMP/MTs;
// halaman 1 sampai 9 berisi soal, halaman 10 sampai 15 berisi "Kunci Jawaban" dengan cara pengerjaan tiap soal).
// Susunan soal: 1-24 pilihan ganda A sampai D (satu jawaban), 25-27 pilihan ganda kompleks (pilih semua yang benar),
// 28-30 tabel pernyataan Benar / Salah (3 pernyataan).
// Materi: bilangan (pecahan, diskon, bilangan negatif, bentuk akar, perpangkatan, KPK, perbandingan), aljabar (penyederhanaan, persamaan
// dan pertidaksamaan linear, pola bilangan, SPLDV, fungsi), geometri (sudut segitiga, Pythagoras, luas, lingkaran, kesebangunan, kubus),
// statistika (nilai terbesar, jangkauan, median, modus, rata-rata), dan peluang.
//
// Pembahasan guru dan siswa SAMA:
//  - Isi pembahasan ada di field explain tiap soal (HTML). Mode guru (login "Ferdi") menampilkannya langsung.
//  - Siswa menerima isi yang sama lewat EXPLAIN_SISWA di bawah file ini (dibuat otomatis dari field explain),
//    tepat setelah soal itu dijawab (lihat studentExplainOf di quizzes.js). Mengubah explain berarti mengubah keduanya.
//
// Kunci jawaban (semua dihitung ulang dari teks soal dan cocok dengan "Kunci Jawaban" di PDF):
//  1 C, 2 C, 3 B, 4 A, 5 C, 6 C, 7 C, 8 A, 9 B, 10 A, 11 B, 12 C, 13 C, 14 C, 15 C, 16 B, 17 C, 18 B, 19 B, 20 C,
//  21 B, 22 B, 23 D, 24 C, 25 ABC, 26 ABCD, 27 ABC, 28 ABC, 29 AB, 30 AB.
//
// Catatan penyesuaian dari PDF:
//  - Soal 28-30 di PDF berupa tabel Benar (B) / Salah (S) dengan tiga pernyataan a, b, c. Website hanya mendukung pilihan ganda,
//    jadi soal itu dijadikan pilihan ganda kompleks seperti soal Benar/Salah pada tka7, tka9, dan tka10: tiap pernyataan menjadi satu
//    pilihan (A, B, C; hanya tiga pilihan, bukan empat) dan siswa memilih semua pernyataan yang benar. Kalimat "Tentukan Benar (B) atau Salah (S)"
//    diganti "Pilih semua pernyataan berikut yang benar." Kunci: soal 28 ABC (ketiganya benar), soal 29 AB (c salah: peluang hijau 2/10, bukan 3/10),
//    soal 30 AB (c salah: diagonal sama dengan akar 208, sekitar 14,42 cm, bukan 10 cm), sesuai kunci di PDF.
//  - Soal 25: pernyataan D ("Modus data adalah 80") salah karena semua nilai muncul sekali, jadi data tidak punya modus. Kunci ABC sesuai PDF.
//  - Soal 7: pilihan jawaban di PDF hanya angka (12, 18, 20, 24), dan ditulis apa adanya.
//  - Pecahan, akar, dan pangkat ditulis dengan HTML biasa (tanpa KaTeX). Pada pilihan jawaban yang berisi pecahan atau akar
//    (soal 1, 4, 26, 29) dipakai field optionsHtml; field text dan options tetap berisi versi teks biasa.
//  - Gambar soal dipotong dari foto halaman PDF: img/tka12-q15.png sampai q22, dan q30 (nomor sesuai nomor soal).
//    Gambar ilustrasi tanpa informasi tambahan (lampu, diagram batang perbandingan siswa, buku dan pensil, kotak bola) tidak dipasang
//    karena semua datanya sudah tertulis di teks soal. Gambar kotak bola soal 26 juga tidak dipasang.
//
// File ini hanya dibaca server, jadi kunci dan pembahasan tidak dikirim ke siswa sebelum mereka menjawab.

/* ---------- pembantu penulisan HTML ---------- */

// Pecahan bertumpuk tanpa KaTeX.
const frac = (a, b) =>
  `<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.2;margin:0 3px"><span style="padding:0 5px;border-bottom:1.5px solid currentColor">${a}</span><span style="padding:0 5px">${b}</span></span>`;
const sqrt = (x) => `√<span style="border-top:1.5px solid currentColor;padding:0 2px;margin-left:1px">${x}</span>`;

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
  /* ===== 1. Operasi pecahan ===== */
  {
    n: 1,
    text: "Hasil dari 3/4 + 2/3 × 3/5 adalah ...",
    html: P(`Hasil dari ${frac(3, 4)} + ${frac(2, 3)} × ${frac(3, 5)} adalah ...`),
    options: ["7/10", "19/20", "23/20", "29/20"],
    optionsHtml: [frac(7, 10), frac(19, 20), frac(23, 20), frac(29, 20)],
    answer: "C",
    explain:
      key(`C (${frac(23, 20)})`, "Bilangan: operasi pecahan") +
      title("1. Kerjakan perkalian terlebih dahulu") +
      "<p>Dalam urutan operasi, perkalian dikerjakan sebelum penjumlahan.</p>" +
      calc(`${frac(2, 3)} × ${frac(3, 5)} = ${frac(6, 15)} = ${frac(2, 5)}`) +
      title("2. Jumlahkan dengan penyebut yang sama") +
      calc(`${frac(3, 4)} + ${frac(2, 5)} = ${frac(15, 20)} + ${frac(8, 20)} = ${frac(23, 20)}`) +
      trap(`Jika penjumlahan dikerjakan lebih dulu, hasilnya berbeda: (${frac(3, 4)} + ${frac(2, 3)}) × ${frac(3, 5)} = ${frac(17, 12)} × ${frac(3, 5)} = ${frac(17, 20)}. Soal ini menuntut perkalian lebih dulu.`) +
      jawab(`C (${frac(23, 20)})`),
  },

  /* ===== 2. Diskon ===== */
  {
    n: 2,
    text:
      "Sebuah toko memberikan diskon 20% untuk sebuah tas yang harga awalnya Rp250.000,00.\n" +
      "Harga yang harus dibayar setelah diskon adalah ...",
    options: ["Rp180.000,00", "Rp190.000,00", "Rp200.000,00", "Rp210.000,00"],
    answer: "C",
    explain:
      key("C (Rp200.000,00)", "Bilangan: persentase dan diskon") +
      title("1. Hitung besar diskon") +
      calc("Diskon = 20% × 250.000\n       = 0,20 × 250.000 = 50.000") +
      title("2. Kurangkan dari harga awal") +
      calc("250.000 − 50.000 = 200.000") +
      tip("💡 Cara cepat", "Bayar 80% dari harga awal: 0,8 × 250.000 = 200.000.") +
      jawab("C (Rp200.000,00)"),
  },

  /* ===== 3. Bilangan negatif ===== */
  {
    n: 3,
    text:
      "Suhu sebuah kota pada pagi hari adalah 4°C. Pada malam hari suhu turun 9°C.\n" +
      "Suhu pada malam hari adalah ...",
    options: ["−13°C", "−5°C", "5°C", "13°C"],
    answer: "B",
    explain:
      key("B (−5°C)", "Bilangan: bilangan bulat negatif") +
      "<p>Suhu turun 9°C berarti dikurangi 9.</p>" +
      calc("4 − 9 = −5") +
      "<p>Jadi suhu malam hari adalah −5°C.</p>" +
      jawab("B (−5°C)"),
  },

  /* ===== 4. Bentuk akar ===== */
  {
    n: 4,
    text: "Bentuk paling sederhana dari √72 adalah ...",
    html: P(`Bentuk paling sederhana dari ${sqrt(72)} adalah ...`),
    options: ["6√2", "8√2", "6√3", "12√2"],
    optionsHtml: [`6${sqrt(2)}`, `8${sqrt(2)}`, `6${sqrt(3)}`, `12${sqrt(2)}`],
    answer: "A",
    explain:
      key(`A (6${sqrt(2)})`, "Bilangan: bentuk akar") +
      title("1. Faktorkan 72 dengan faktor kuadrat sempurna") +
      calc("72 = 36 × 2") +
      title("2. Keluarkan akar dari faktor kuadrat sempurna") +
      calc(`${sqrt(72)} = ${sqrt("36 × 2")} = ${sqrt(36)} × ${sqrt(2)} = 6${sqrt(2)}`) +
      tip("💡 Cek", `(6${sqrt(2)})² = 36 × 2 = 72.`) +
      jawab(`A (6${sqrt(2)})`),
  },

  /* ===== 5. Perpangkatan ===== */
  {
    n: 5,
    text: "Nilai dari (2³ × 2⁴) / 2² adalah ...",
    html: P(`Nilai dari ${frac("2<sup>3</sup> × 2<sup>4</sup>", "2<sup>2</sup>")} adalah ...`),
    options: ["16", "24", "32", "64"],
    answer: "C",
    explain:
      key("C (32)", "Bilangan: sifat perpangkatan") +
      title("1. Gunakan sifat perpangkatan") +
      calc(`a<sup>m</sup> × a<sup>n</sup> = a<sup>m+n</sup>  dan  ${frac("a<sup>m</sup>", "a<sup>n</sup>")} = a<sup>m−n</sup>`) +
      title("2. Terapkan pada soal") +
      calc(`${frac("2<sup>3</sup> × 2<sup>4</sup>", "2<sup>2</sup>")} = 2<sup>3+4−2</sup> = 2<sup>5</sup> = 32`) +
      jawab("C (32)"),
  },

  /* ===== 6. KPK ===== */
  {
    n: 6,
    text:
      "Tiga lampu berkedip secara berkala. Lampu A berkedip setiap 6 detik, lampu B setiap 8 detik, dan lampu C setiap 12 detik.\n" +
      "Jika ketiganya berkedip bersama pada pukul 19.00.00, ketiganya akan berkedip bersama lagi setelah ...",
    options: ["12 detik", "18 detik", "24 detik", "48 detik"],
    answer: "C",
    explain:
      key("C (24 detik)", "Bilangan: KPK") +
      title("1. Cari KPK dari 6, 8, dan 12") +
      calc("6 = 2 × 3\n8 = 2³\n12 = 2² × 3\nKPK = 2³ × 3 = 24") +
      "<p>Jadi ketiga lampu berkedip bersama lagi setelah 24 detik, yaitu pukul 19.00.24.</p>" +
      jawab("C (24 detik)"),
  },

  /* ===== 7. Perbandingan ===== */
  {
    n: 7,
    text:
      "Perbandingan jumlah siswa laki-laki dan perempuan dalam suatu kelas adalah 3 : 5. Jika jumlah seluruh siswa 32 orang, jumlah siswa perempuan adalah ...",
    options: ["12", "18", "20", "24"],
    answer: "C",
    explain:
      key("C (20 orang)", "Bilangan: perbandingan") +
      title("1. Hitung jumlah bagian dan nilai satu bagian") +
      calc("Jumlah bagian = 3 + 5 = 8\nNilai satu bagian = 32 ÷ 8 = 4") +
      title("2. Hitung siswa perempuan") +
      calc("Perempuan = 5 × 4 = 20") +
      tip("💡 Cek", "Laki-laki = 3 × 4 = 12, dan 12 + 20 = 32.") +
      jawab("C (20 orang)"),
  },

  /* ===== 8. Penyederhanaan bentuk aljabar ===== */
  {
    n: 8,
    text: "Bentuk sederhana dari 5x + 3y − 2x + 4y adalah ...",
    options: ["3x + 7y", "7x + 2y", "3x − y", "7x + 7y"],
    answer: "A",
    explain:
      key("A (3x + 7y)", "Aljabar: suku sejenis") +
      "<p>Gabungkan suku-suku yang sejenis.</p>" +
      calc("5x − 2x = 3x\n3y + 4y = 7y") +
      "<p>Jadi bentuk sederhananya 3x + 7y.</p>" +
      jawab("A (3x + 7y)"),
  },

  /* ===== 9. Persamaan linear ===== */
  {
    n: 9,
    text: "Diketahui 3x + 7 = 25. Nilai x adalah ...",
    options: ["5", "6", "7", "8"],
    answer: "B",
    explain:
      key("B (6)", "Aljabar: persamaan linear satu variabel") +
      calc("3x + 7 = 25\n3x = 25 − 7\n3x = 18\nx = 6") +
      tip("💡 Cek", "3(6) + 7 = 18 + 7 = 25.") +
      jawab("B (6)"),
  },

  /* ===== 10. Pertidaksamaan linear ===== */
  {
    n: 10,
    text: "Himpunan penyelesaian dari 5x − 3 ≤ 17 adalah ...",
    options: ["x ≤ 4", "x ≤ 5", "x ≥ 4", "x ≥ 5"],
    answer: "A",
    explain:
      key("A (x ≤ 4)", "Aljabar: pertidaksamaan linear") +
      calc("5x − 3 ≤ 17\n5x ≤ 20\nx ≤ 4") +
      "<p>Kedua ruas dibagi bilangan positif (5), sehingga tanda pertidaksamaan tidak berubah.</p>" +
      jawab("A (x ≤ 4)"),
  },

  /* ===== 11. Barisan aritmetika ===== */
  {
    n: 11,
    text: "Perhatikan barisan: 4, 7, 10, 13, ...\nSuku ke-15 adalah ...",
    html:
      P("Perhatikan barisan:") +
      P('<b>4 &nbsp;→&nbsp; 7 &nbsp;→&nbsp; 10 &nbsp;→&nbsp; 13 &nbsp;→&nbsp; …</b>') +
      P("Suku ke-15 adalah ..."),
    options: ["43", "46", "49", "52"],
    answer: "B",
    explain:
      key("B (46)", "Aljabar: barisan aritmetika") +
      title("1. Tentukan suku pertama dan beda") +
      calc("a = 4\nb = 7 − 4 = 3") +
      title("2. Gunakan rumus suku ke-n") +
      calc("U<sub>n</sub> = a + (n − 1)b\nU<sub>15</sub> = 4 + (15 − 1)(3)\n     = 4 + 42 = 46") +
      jawab("B (46)"),
  },

  /* ===== 12. SPLDV ===== */
  {
    n: 12,
    text: "Diketahui sistem persamaan:\nx + y = 12\nx − y = 4\nNilai x adalah ...",
    html:
      P("Diketahui sistem persamaan:") +
      P("<b>x + y = 12</b>") +
      P("<b>x − y = 4</b>") +
      P("Nilai x adalah ..."),
    options: ["4", "6", "8", "10"],
    answer: "C",
    explain:
      key("C (8)", "Aljabar: sistem persamaan linear dua variabel") +
      title("1. Jumlahkan kedua persamaan (variabel y habis)") +
      calc("(x + y) + (x − y) = 12 + 4\n2x = 16\nx = 8") +
      tip("💡 Cek", "y = 12 − 8 = 4, dan x − y = 8 − 4 = 4 (sesuai persamaan kedua).") +
      jawab("C (8)"),
  },

  /* ===== 13. SPLDV cerita ===== */
  {
    n: 13,
    text:
      "Di sebuah toko, harga 2 buku dan 3 pensil adalah Rp19.000,00. Harga 3 buku dan 2 pensil adalah Rp21.000,00.\n" +
      "Harga satu buku adalah ...",
    html:
      P("Di sebuah toko, harga 2 buku dan 3 pensil adalah Rp19.000,00. Harga 3 buku dan 2 pensil adalah Rp21.000,00.") +
      tableV(["Pembelian", "Harga"], [["2 buku + 3 pensil", "Rp19.000,00"], ["3 buku + 2 pensil", "Rp21.000,00"]]) +
      P("Harga satu buku adalah ..."),
    options: ["Rp3.000,00", "Rp4.000,00", "Rp5.000,00", "Rp6.000,00"],
    answer: "C",
    explain:
      key("C (Rp5.000,00)", "Aljabar: sistem persamaan linear dua variabel") +
      title("1. Buat persamaan") +
      calc("Misal b = harga buku dan p = harga pensil\n2b + 3p = 19.000\n3b + 2p = 21.000") +
      title("2. Eliminasi b") +
      calc("Persamaan pertama × 3: 6b + 9p = 57.000\nPersamaan kedua × 2: 6b + 4p = 42.000\nKurangkan: 5p = 15.000 → p = 3.000") +
      title("3. Substitusi ke persamaan kedua") +
      calc("3b + 2(3.000) = 21.000\n3b = 15.000\nb = 5.000") +
      tip("💡 Cek", "2(5.000) + 3(3.000) = 10.000 + 9.000 = 19.000.") +
      jawab("C (Rp5.000,00)"),
  },

  /* ===== 14. Fungsi ===== */
  {
    n: 14,
    text: "Diketahui fungsi f(x) = 2x − 3. Nilai f(7) adalah ...",
    options: ["8", "10", "11", "14"],
    answer: "C",
    explain:
      key("C (11)", "Aljabar: nilai fungsi") +
      calc("f(7) = 2(7) − 3\n     = 14 − 3\n     = 11") +
      jawab("C (11)"),
  },

  /* ===== 15. Sudut segitiga ===== */
  {
    n: 15,
    text: "Sebuah segitiga mempunyai dua sudut masing-masing 50° dan 65°.\nBesar sudut ketiga adalah ...",
    html:
      P("Sebuah segitiga mempunyai dua sudut masing-masing 50° dan 65°.") +
      IMG("img/tka12-q15.png") +
      P("Besar sudut ketiga adalah ..."),
    options: ["55°", "60°", "65°", "75°"],
    answer: "C",
    explain:
      key("C (65°)", "Geometri: jumlah sudut segitiga") +
      "<p>Jumlah ketiga sudut dalam segitiga adalah 180°.</p>" +
      calc("x = 180° − 50° − 65°\nx = 65°") +
      jawab("C (65°)"),
  },

  /* ===== 16. Pythagoras ===== */
  {
    n: 16,
    text: "Sebuah segitiga siku-siku mempunyai sisi siku-siku 6 cm dan 8 cm.\nPanjang sisi miringnya adalah ...",
    html:
      P("Sebuah segitiga siku-siku mempunyai sisi siku-siku 6 cm dan 8 cm.") +
      IMG("img/tka12-q16.png") +
      P("Panjang sisi miringnya adalah ..."),
    options: ["9 cm", "10 cm", "12 cm", "14 cm"],
    answer: "B",
    explain:
      key("B (10 cm)", "Geometri: teorema Pythagoras") +
      calc(`c² = a² + b²\nc² = 6² + 8²\nc² = 36 + 64 = 100\nc = ${sqrt(100)} = 10`) +
      tip("💡 Trik", "6, 8, 10 adalah tripel Pythagoras (kelipatan 2 dari 3, 4, 5).") +
      jawab("B (10 cm)"),
  },

  /* ===== 17. Luas persegi panjang ===== */
  {
    n: 17,
    text: "Sebuah persegi panjang memiliki panjang 18 cm dan lebar 7 cm.\nLuasnya adalah ...",
    html:
      P("Sebuah persegi panjang memiliki panjang 18 cm dan lebar 7 cm.") +
      IMG("img/tka12-q17.png") +
      P("Luasnya adalah ..."),
    options: ["50 cm²", "86 cm²", "126 cm²", "144 cm²"],
    answer: "C",
    explain:
      key("C (126 cm²)", "Geometri: luas persegi panjang") +
      calc("L = p × l\nL = 18 × 7\nL = 126 cm²") +
      jawab("C (126 cm²)"),
  },

  /* ===== 18. Luas daerah di luar kolam ===== */
  {
    n: 18,
    text:
      "Sebuah taman berbentuk persegi panjang berukuran 20 m × 14 m. Di tengah taman terdapat kolam berbentuk persegi dengan panjang sisi 6 m.\n" +
      "Luas taman yang tidak digunakan untuk kolam adalah ...",
    html:
      P("Sebuah taman berbentuk persegi panjang berukuran 20 m × 14 m. Di tengah taman terdapat kolam berbentuk persegi dengan panjang sisi 6 m.") +
      IMG("img/tka12-q18.png") +
      P("Luas taman yang tidak digunakan untuk kolam adalah ..."),
    options: ["224 m²", "244 m²", "264 m²", "280 m²"],
    answer: "B",
    explain:
      key("B (244 m²)", "Geometri: luas gabungan dan selisih luas") +
      title("1. Hitung luas taman dan luas kolam") +
      calc("Luas taman = 20 × 14 = 280 m²\nLuas kolam = 6 × 6 = 36 m²") +
      title("2. Kurangkan") +
      calc("280 − 36 = 244 m²") +
      jawab("B (244 m²)"),
  },

  /* ===== 19. Luas lingkaran ===== */
  {
    n: 19,
    text: "Sebuah lingkaran mempunyai jari-jari 14 cm. Jika π = 22/7, luas lingkaran adalah ...",
    html:
      P(`Sebuah lingkaran mempunyai jari-jari 14 cm. Jika π = ${frac(22, 7)}, luas lingkaran adalah ...`) +
      IMG("img/tka12-q19.png"),
    options: ["308 cm²", "616 cm²", "924 cm²", "1.232 cm²"],
    answer: "B",
    explain:
      key("B (616 cm²)", "Geometri: luas lingkaran") +
      calc(`L = πr²\n  = ${frac(22, 7)} × 14²\n  = ${frac(22, 7)} × 196\n  = 22 × 28 = 616`) +
      trap("Pilihan A (308 cm²) hanya setengah dari luas lingkaran. Pastikan jari-jari dikuadratkan penuh: 14² = 196.") +
      jawab("B (616 cm²)"),
  },

  /* ===== 20. Tangga dan dinding ===== */
  {
    n: 20,
    text:
      "Sebuah tangga sepanjang 10 m disandarkan pada dinding. Ujung bawah tangga berjarak 6 m dari dinding.\n" +
      "Tinggi dinding yang dicapai ujung tangga adalah ...",
    html:
      P("Sebuah tangga sepanjang 10 m disandarkan pada dinding. Ujung bawah tangga berjarak 6 m dari dinding.") +
      IMG("img/tka12-q20.png") +
      P("Tinggi dinding yang dicapai ujung tangga adalah ..."),
    options: ["6 m", "7 m", "8 m", "9 m"],
    answer: "C",
    explain:
      key("C (8 m)", "Geometri: teorema Pythagoras") +
      "<p>Tangga (10 m) adalah sisi miring segitiga siku-siku.</p>" +
      calc("10² = 6² + h²\n100 = 36 + h²\nh² = 64\nh = 8") +
      jawab("C (8 m)"),
  },

  /* ===== 21. Kesebangunan ===== */
  {
    n: 21,
    text:
      "Dua segitiga sebangun. Sisi-sisi segitiga pertama adalah 6 cm, 8 cm, dan 10 cm. Sisi yang bersesuaian dengan sisi 6 cm pada segitiga kedua panjangnya 9 cm.\n" +
      "Panjang sisi yang bersesuaian dengan sisi 8 cm adalah ...",
    html:
      P("Dua segitiga sebangun. Sisi-sisi segitiga pertama adalah 6 cm, 8 cm, dan 10 cm. Sisi yang bersesuaian dengan sisi 6 cm pada segitiga kedua panjangnya 9 cm.") +
      IMG("img/tka12-q21.png") +
      P("Panjang sisi yang bersesuaian dengan sisi 8 cm adalah ..."),
    options: ["10 cm", "12 cm", "14 cm", "15 cm"],
    answer: "B",
    explain:
      key("B (12 cm)", "Geometri: kesebangunan") +
      title("1. Cari faktor skala") +
      calc(`Faktor skala = ${frac(9, 6)} = ${frac(3, 2)}`) +
      title("2. Kalikan sisi 8 cm dengan faktor skala") +
      calc(`8 × ${frac(3, 2)} = 12`) +
      tip("💡 Cek", "Sisi miringnya 10 × 3/2 = 15 cm, jadi segitiga kedua bersisi 9, 12, 15 (juga tripel Pythagoras).") +
      jawab("B (12 cm)"),
  },

  /* ===== 22. Luas permukaan kubus ===== */
  {
    n: 22,
    text: "Sebuah kubus mempunyai panjang rusuk 8 cm. Luas seluruh permukaan kubus adalah ...",
    html:
      P("Sebuah kubus mempunyai panjang rusuk 8 cm. Luas seluruh permukaan kubus adalah ...") +
      IMG("img/tka12-q22.png"),
    options: ["256 cm²", "384 cm²", "512 cm²", "768 cm²"],
    answer: "B",
    explain:
      key("B (384 cm²)", "Geometri: luas permukaan kubus") +
      "<p>Kubus mempunyai 6 sisi berbentuk persegi yang sama besar.</p>" +
      calc("L = 6s²\n  = 6(8²)\n  = 6(64) = 384 cm²") +
      trap("Pilihan C (512 cm²) adalah volume kubus (8³), bukan luas permukaannya.") +
      jawab("B (384 cm²)"),
  },

  /* ===== 23. Membaca tabel ===== */
  {
    n: 23,
    text:
      "Data jumlah pengunjung perpustakaan selama lima hari ditunjukkan berikut.\n" +
      "Senin: 32\nSelasa: 45\nRabu: 38\nKamis: 50\nJumat: 35\n" +
      "Hari dengan jumlah pengunjung terbanyak adalah ...",
    html:
      P("Data jumlah pengunjung perpustakaan selama lima hari ditunjukkan berikut.") +
      tableV(["Hari", "Pengunjung"], [["Senin", "32"], ["Selasa", "45"], ["Rabu", "38"], ["Kamis", "50"], ["Jumat", "35"]]) +
      P("Hari dengan jumlah pengunjung terbanyak adalah ..."),
    options: ["Senin", "Selasa", "Rabu", "Kamis"],
    answer: "D",
    explain:
      key("D (Kamis)", "Data: membaca tabel") +
      "<p>Jumlah pengunjung terbesar pada tabel adalah 50, dan angka itu terjadi pada hari Kamis.</p>" +
      jawab("D (Kamis)"),
  },

  /* ===== 24. Jangkauan ===== */
  {
    n: 24,
    text: "Perhatikan data berikut:\n72, 65, 80, 74, 91, 68\nJangkauan data tersebut adalah ...",
    html:
      P("Perhatikan data berikut:") +
      P("<b>72 &nbsp;&nbsp; 65 &nbsp;&nbsp; 80 &nbsp;&nbsp; 74 &nbsp;&nbsp; 91 &nbsp;&nbsp; 68</b>") +
      P("Jangkauan data tersebut adalah ..."),
    options: ["24", "25", "26", "27"],
    answer: "C",
    explain:
      key("C (26)", "Data: jangkauan") +
      "<p>Jangkauan = nilai terbesar − nilai terkecil.</p>" +
      calc("Nilai terbesar = 91\nNilai terkecil = 65\nJ = 91 − 65 = 26") +
      jawab("C (26)"),
  },

  /* ===== 25. Pilih semua: statistika ===== */
  {
    n: 25,
    text: "Diberikan data: 70, 75, 80, 85, 90\nPilih semua pernyataan yang benar.",
    html:
      P("Diberikan data:") +
      P("<b>70 &nbsp;&nbsp; 75 &nbsp;&nbsp; 80 &nbsp;&nbsp; 85 &nbsp;&nbsp; 90</b>") +
      P("Pilih semua pernyataan yang benar."),
    options: ["Rata-rata data adalah 80.", "Median data adalah 80.", "Jangkauan data adalah 20.", "Modus data adalah 80."],
    answer: "ABC",
    explain:
      key("A, B, C", "Data: rata-rata, median, jangkauan, modus") +
      "<p>Jumlah data = 70 + 75 + 80 + 85 + 90 = 400.</p>" +
      evOk("A", `Rata-rata = ${frac(400, 5)} = 80.`) +
      evOk("B", "Data sudah terurut dan nilai tengahnya (ke-3) adalah 80.") +
      evOk("C", "Jangkauan = 90 − 70 = 20.") +
      evNo("D", "Tidak ada angka yang muncul lebih dari satu kali, sehingga data tidak memiliki modus. Angka 80 hanya muncul sekali.") +
      jawab("A, B, dan C"),
  },

  /* ===== 26. Pilih semua: peluang ===== */
  {
    n: 26,
    text:
      "Sebuah kotak berisi 4 bola merah, 3 bola biru, dan 3 bola hijau. Satu bola diambil secara acak.\n" +
      "Pilih semua pernyataan yang benar.",
    options: [
      "Peluang mengambil bola merah adalah 2/5.",
      "Peluang mengambil bola biru adalah 3/10.",
      "Peluang mengambil bola hijau adalah 3/10.",
      "Peluang mengambil bola bukan biru adalah 7/10.",
    ],
    optionsHtml: [
      `Peluang mengambil bola merah adalah ${frac(2, 5)}.`,
      `Peluang mengambil bola biru adalah ${frac(3, 10)}.`,
      `Peluang mengambil bola hijau adalah ${frac(3, 10)}.`,
      `Peluang mengambil bola bukan biru adalah ${frac(7, 10)}.`,
    ],
    answer: "ABCD",
    explain:
      key("A, B, C, D (keempat pernyataan benar)", "Peluang") +
      "<p>Jumlah bola = 4 + 3 + 3 = 10.</p>" +
      evOk("A", `P(merah) = ${frac(4, 10)} = ${frac(2, 5)}.`) +
      evOk("B", `P(biru) = ${frac(3, 10)}.`) +
      evOk("C", `P(hijau) = ${frac(3, 10)}.`) +
      evOk("D", `P(bukan biru) = 1 − ${frac(3, 10)} = ${frac(7, 10)}. Cara lain: bola bukan biru ada 4 + 3 = 7 dari 10.`) +
      jawab("A, B, C, dan D"),
  },

  /* ===== 27. Pilih semua: fungsi ===== */
  {
    n: 27,
    text: "Diketahui fungsi f(x) = 3x − 2.\nPilih semua pernyataan yang benar.",
    html: P("Diketahui fungsi:") + P("<b>f(x) = 3x − 2</b>") + P("Pilih semua pernyataan yang benar."),
    options: ["f(4) = 10", "f(0) = −2", "Jika f(x) = 13, maka x = 5", "f(−2) = 8"],
    answer: "ABC",
    explain:
      key("A, B, C", "Aljabar: nilai fungsi") +
      evOk("A", "f(4) = 3(4) − 2 = 12 − 2 = 10.") +
      evOk("B", "f(0) = 3(0) − 2 = −2.") +
      evOk("C", "3x − 2 = 13 → 3x = 15 → x = 5.") +
      evNo("D", "f(−2) = 3(−2) − 2 = −6 − 2 = −8, bukan 8.") +
      jawab("A, B, dan C"),
  },

  /* ===== 28. Benar/Salah (diubah menjadi pilih semua): median, modus, rata-rata ===== */
  {
    n: 28,
    text: "Perhatikan data: 6, 7, 7, 8, 12\nPilih semua pernyataan berikut yang benar.",
    html: P("Perhatikan data:") + P("<b>6, &nbsp; 7, &nbsp; 7, &nbsp; 8, &nbsp; 12</b>") + P("Pilih semua pernyataan berikut yang benar."),
    options: ["Median data adalah 7.", "Modus data adalah 7.", "Rata-rata data adalah 8."],
    answer: "ABC",
    explain:
      key("A, B, C (ketiga pernyataan benar)", "Data: median, modus, rata-rata") +
      evOk("A", "Data sudah terurut: 6, 7, <b>7</b>, 8, 12. Nilai tengah (ke-3) adalah 7.") +
      evOk("B", "Modus adalah nilai yang paling sering muncul, yaitu 7 (muncul dua kali).") +
      evOk("C", `Rata-rata = ${frac("6 + 7 + 7 + 8 + 12", 5)} = ${frac(40, 5)} = 8.`) +
      jawab("A, B, dan C"),
  },

  /* ===== 29. Benar/Salah (diubah menjadi pilih semua): peluang ===== */
  {
    n: 29,
    text:
      "Sebuah kotak berisi 5 bola merah, 3 bola biru, dan 2 bola hijau. Satu bola diambil secara acak.\n" +
      "Pilih semua pernyataan berikut yang benar.",
    options: [
      "Peluang mengambil bola merah adalah 1/2.",
      "Peluang mengambil bola biru adalah 3/10.",
      "Peluang mengambil bola hijau adalah 3/10.",
    ],
    optionsHtml: [
      `Peluang mengambil bola merah adalah ${frac(1, 2)}.`,
      `Peluang mengambil bola biru adalah ${frac(3, 10)}.`,
      `Peluang mengambil bola hijau adalah ${frac(3, 10)}.`,
    ],
    answer: "AB",
    explain:
      key("A, B", "Peluang") +
      "<p>Jumlah bola = 5 + 3 + 2 = 10.</p>" +
      evOk("A", `P(merah) = ${frac(5, 10)} = ${frac(1, 2)}.`) +
      evOk("B", `P(biru) = ${frac(3, 10)}.`) +
      evNo("C", `P(hijau) = ${frac(2, 10)} = ${frac(1, 5)}, bukan ${frac(3, 10)}.`) +
      jawab("A dan B"),
  },

  /* ===== 30. Benar/Salah (diubah menjadi pilih semua): persegi panjang ===== */
  {
    n: 30,
    text:
      "Sebuah persegi panjang mempunyai panjang 12 cm dan lebar 8 cm.\n" +
      "Pilih semua pernyataan berikut yang benar.",
    html:
      P("Sebuah persegi panjang mempunyai panjang 12 cm dan lebar 8 cm.") +
      IMG("img/tka12-q30.png") +
      P("Pilih semua pernyataan berikut yang benar."),
    options: [
      "Luas persegi panjang adalah 96 cm².",
      "Keliling persegi panjang adalah 40 cm.",
      "Panjang diagonal persegi panjang adalah 10 cm.",
    ],
    answer: "AB",
    explain:
      key("A, B", "Geometri: luas, keliling, dan diagonal persegi panjang") +
      evOk("A", "L = p × l = 12 × 8 = 96 cm².") +
      evOk("B", "K = 2(p + l) = 2(12 + 8) = 40 cm.") +
      evNo("C", `Diagonal dihitung dengan Pythagoras: d² = 12² + 8² = 144 + 64 = 208, sehingga d = ${sqrt(208)} = 4${sqrt(13)} ≈ 14,42 cm, bukan 10 cm.`) +
      jawab("A dan B"),
  },
];

// Pembahasan siswa = pembahasan guru (field explain). Kunci dan pembahasan tidak ikut dikirim ke siswa sebelum mereka menjawab.
export const EXPLAIN_SISWA = Object.fromEntries(QUESTIONS.map((q) => [String(q.n), q.explain]));
