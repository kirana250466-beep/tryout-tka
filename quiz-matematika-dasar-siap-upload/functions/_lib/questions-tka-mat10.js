// Bank soal TKA Matematika 10 (quiz id "tka10"): 30 soal dari PDF "TKA_15.pdf" (Latihan Soal TKA Matematika Kelas IX SMP/MTs;
// halaman 1 sampai 8 berisi soal, halaman 9 sampai 14 berisi kunci dan pembahasan).
// Materi: persentase (diskon bertingkat), skala, KPK, notasi ilmiah, perbandingan senilai dan berbalik nilai, bentuk akar, aljabar,
// persamaan dan pertidaksamaan linear, SPLDV, model linear, fungsi linear, pola bilangan, sudut bertolak belakang, Pythagoras,
// kesebangunan, luas gabungan, volume tabung, segitiga, statistika, persamaan kuadrat, peluang, dan luas jalur.
//
// Pembahasan guru dan siswa SAMA:
//  - Isi pembahasan ada di field explain tiap soal (HTML). Mode guru (login "Ferdi") menampilkannya langsung.
//  - Siswa menerima isi yang sama lewat EXPLAIN_SISWA di bawah file ini (dibuat otomatis dari field explain),
//    tepat setelah soal itu dijawab (lihat studentExplainOf di quizzes.js). Mengubah explain berarti mengubah keduanya.
//
// Jenis soal di PDF:
//  - Soal 1 sampai 20: pilihan ganda A sampai D, satu jawaban.
//  - Soal 21 sampai 25: pilihan ganda kompleks, pilih semua pernyataan yang benar. Kunci: 21 = A, B, D; 22 = A, C; 23 = A, B, C;
//    24 = A, B, D; 25 = A, B, C. Benar hanya jika pilihannya sama persis dengan kunci.
//  - Soal 26 sampai 30: tabel pernyataan Benar / Salah (4 pernyataan, A sampai D). Website hanya mendukung pilihan ganda, jadi dijadikan
//    pilihan ganda kompleks seperti soal Benar/Salah pada quiz tka7 dan tka9: tiap pernyataan menjadi satu pilihan dan siswa memilih semua
//    pernyataan yang benar. Kalimat "Tentukan Benar atau Salah untuk setiap pernyataan" diganti "Pilih semua pernyataan berikut yang benar."
//    Kunci: 26 = A, B, C, D; 27 = A, B, C; 28 = A, B, C, D; 29 = A, B, C, D; 30 = A, B, C, D.
//
// Catatan penyesuaian dari PDF:
//  - Soal 1: kunci di halaman pembahasan PDF tertulis B, tetapi hitungan di halaman yang sama (harga akhir 367.200 lawan 360.000) menunjukkan
//    harga dengan diskon bertingkat LEBIH MAHAL Rp7.200,00, yaitu pilihan C. Kunci di sini C (dihitung ulang dari teks soal).
//  - Soal 27: soal tercetak tidak cocok dengan pernyataan dan pembahasannya. Panjang x + 4 dan lebar x - 2 dengan luas 96 cm2 tidak memberi
//    x = 10, padahal pernyataan A, B (14 cm), dan C (8 cm) mengandaikan x = 10. Luas 112 cm2 membuat semuanya cocok ((x + 4)(x - 2) = 112
//    menjadi x2 + 2x - 120 = 0, jadi x = 10, panjang 14 cm, lebar 8 cm, keliling 44 cm) dan memberi kunci A, B, C yang sama dengan kunci PDF.
//    Karena itu angka luas di website diubah dari 96 menjadi 112. Pembahasan PDF memakai panjang x + 2 dan luas 96 (soal versi lama), jadi
//    pembahasan soal 27 di sini ditulis ulang. Cocokkan dengan soal aslinya.
//  - Soal 26, 28, 29, dan 30: keempat pernyataan benar semua, sesuai kunci PDF dan sudah dihitung ulang.
//  - Tabel pada soal 3, 12, 13, 22, 26, dan 30 ditulis ulang sebagai tabel HTML (field html, kelas "qtable"). Pecahan dan akar ditulis dengan
//    HTML biasa (tanpa KaTeX). Field text dan options tetap berisi versi teks biasa.
//  - Gambar soal dipotong dari foto halaman PDF: img/tka10-q02.png, q16, q17, q18, q19, q20, dan q28 (nomor sesuai nomor soal).
//  - Gambar kecil pada pembahasan PDF (segitiga siku-siku soal 17, bidang soal 19, dan sebagainya) tidak dipasang karena gambar soalnya sudah cukup.
//
// File ini hanya dibaca server, jadi kunci dan pembahasan tidak dikirim ke siswa sebelum mereka menjawab.

/* ---------- pembantu penulisan HTML ---------- */

// Pecahan bertumpuk tanpa KaTeX.
const frac = (a, b) =>
  `<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.2;margin:0 3px"><span style="padding:0 5px;border-bottom:1.5px solid currentColor">${a}</span><span style="padding:0 5px">${b}</span></span>`;

// Akar kuadrat dengan garis atas.
const sqrt = (x) => `√<span style="border-top:1.5px solid currentColor;padding:0 2px;margin-left:1px">${x}</span>`;

const P = (s) => `<div class="qp">${s}</div>`;
const IMG = (src) => `<div class="qp"><img class="qimg" src="${src}" alt="Gambar untuk soal ini"></div>`;

// Tabel dengan baris judul di atas (th) lalu baris data.
const tableV = (head, rows) =>
  `<table class="qtable"><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`)
    .join("")}</tbody></table>`;

// Tabel satu baris tanpa judul.
const tableRow = (cells) =>
  `<table class="qtable"><tbody><tr>${cells.map((c) => `<td>${c}</td>`).join("")}</tr></tbody></table>`;

/* ---------- pembantu penulisan pembahasan ---------- */

const key = (t, topic) => `<p class="keystatus ok"><b>Jawaban: ${t}</b> · Topik: ${topic}</p>`;
const title = (t) => `<h4 class="steps-title">${t}</h4>`;
const calc = (t) => `<div class="calc">${t}</div>`;
const jawab = (t) => `<section class="box jawab"><p><b>Jadi, jawaban yang tepat adalah ${t}.</b></p></section>`;
const evOk = (L, t) => `<p class="ev ok"><b>${L}. Pernyataan benar.</b> ${t}</p>`;
const evNo = (L, t) => `<p class="ev no"><b>${L}. Pernyataan salah.</b> ${t}</p>`;
const tip = (h, t) => `<section class="box cepat"><h4>${h}</h4><p>${t}</p></section>`;
const trap = (t) => `<section class="box jebakan"><h4>Awas jebakan</h4><p>${t}</p></section>`;

export const QUESTIONS = [
  /* ===== 1. Diskon bertingkat ===== */
  {
    n: 1,
    text:
      "Sebuah toko memberikan dua tahap potongan harga untuk sebuah tas. Harga awal tas tersebut adalah Rp480.000,00. " +
      "Pada tahap pertama diberikan diskon 15%, kemudian harga setelah diskon pertama mendapat diskon tambahan 10%.\n" +
      "Seorang pembeli berpendapat bahwa dua diskon tersebut sama saja dengan diskon tunggal sebesar 25%.\n" +
      "Berdasarkan informasi tersebut, pernyataan yang tepat adalah ...",
    options: [
      "Harga akhir sama, karena 15% + 10% = 25%",
      "Harga akhir lebih murah Rp7.200,00 daripada jika diberikan diskon tunggal 25%",
      "Harga akhir lebih mahal Rp7.200,00 daripada jika diberikan diskon tunggal 25%",
      "Harga akhir lebih murah Rp12.000,00 daripada jika diberikan diskon tunggal 25%",
    ],
    answer: "C",
    explain:
      key("C (lebih mahal Rp7.200,00)", "Diskon bertingkat") +
      title("1. Hitung harga setelah dua diskon") +
      calc("Diskon pertama: 15% × 480.000 = 72.000\nHarga setelah diskon pertama: 480.000 − 72.000 = 408.000\nDiskon kedua: 10% × 408.000 = 40.800\nHarga akhir: 408.000 − 40.800 = 367.200") +
      title("2. Bandingkan dengan diskon tunggal 25%") +
      calc("25% × 480.000 = 120.000\nHarga akhir: 480.000 − 120.000 = 360.000\nSelisih: 367.200 − 360.000 = 7.200") +
      "<p>Harga dengan diskon bertingkat (Rp367.200,00) lebih besar daripada harga dengan diskon tunggal (Rp360.000,00), jadi <b>lebih mahal Rp7.200,00</b>.</p>" +
      trap("Diskon bertingkat tidak boleh dijumlahkan (15% + 10% ≠ 25%), karena diskon kedua dihitung dari harga yang sudah turun, bukan dari harga awal. Dua diskon itu setara dengan diskon tunggal 23,5%, sebab 0,85 × 0,90 = 0,765.") +
      jawab("C"),
  },

  /* ===== 2. Skala ===== */
  {
    n: 2,
    text:
      "Sebuah peta memiliki skala 1 : 300.000. Pada peta tersebut, rute perjalanan dari Desa A menuju Desa B terdiri atas dua ruas jalan yang panjangnya masing-masing 4,5 cm dan 3,2 cm.\n" +
      "Jika perjalanan mengikuti seluruh ruas tersebut, jarak sebenarnya dari Desa A ke Desa B adalah ...",
    html:
      P("Sebuah peta memiliki skala 1 : 300.000. Pada peta tersebut, rute perjalanan dari Desa A menuju Desa B terdiri atas dua ruas jalan yang panjangnya masing-masing 4,5 cm dan 3,2 cm.") +
      IMG("img/tka10-q02.png") +
      P("Jika perjalanan mengikuti seluruh ruas tersebut, jarak sebenarnya dari Desa A ke Desa B adalah ..."),
    options: ["2,31 km", "23,1 km", "231 km", "2.310 km"],
    answer: "B",
    explain:
      key("B (23,1 km)", "Skala") +
      title("1. Jumlahkan panjang kedua ruas pada peta") +
      calc("4,5 + 3,2 = 7,7 cm") +
      title("2. Kalikan dengan penyebut skala") +
      calc("7,7 × 300.000 = 2.310.000 cm") +
      title("3. Ubah ke kilometer") +
      calc("2.310.000 cm = 23.100 m = 23,1 km") +
      tip("💡 Trik", "1 km = 100.000 cm, jadi cukup bagi hasil dalam cm dengan 100.000: 2.310.000 ÷ 100.000 = 23,1.") +
      jawab("B"),
  },

  /* ===== 3. KPK ===== */
  {
    n: 3,
    text:
      "Tiga lampu otomatis menyala secara berkala.\n" +
      "Lampu P: interval 18 detik\nLampu Q: interval 24 detik\nLampu R: interval 30 detik\n" +
      "Ketiga lampu menyala bersamaan pada pukul 08.15.00.\n" +
      "Jika pola tersebut berlangsung teratur, ketiga lampu akan kembali menyala bersamaan pada pukul ...",
    html:
      P("Tiga lampu otomatis menyala secara berkala.") +
      tableV(["Lampu", "Interval Menyala"], [["P", "18 detik"], ["Q", "24 detik"], ["R", "30 detik"]]) +
      P("Ketiga lampu menyala bersamaan pada pukul 08.15.00.") +
      P("Jika pola tersebut berlangsung teratur, ketiga lampu akan kembali menyala bersamaan pada pukul ..."),
    options: ["08.19.00", "08.20.00", "08.21.00", "08.22.00"],
    answer: "C",
    explain:
      key("C (08.21.00)", "KPK") +
      title("1. Cari KPK dari 18, 24, dan 30") +
      "<p>Ketiga lampu menyala bersamaan lagi setelah selang waktu sebesar KPK ketiga interval.</p>" +
      calc("18 = 2 × 3²\n24 = 2³ × 3\n30 = 2 × 3 × 5\nKPK = 2³ × 3² × 5 = 360") +
      title("2. Ubah ke menit lalu tambahkan ke waktu awal") +
      calc("360 detik = 6 menit\n08.15.00 + 6 menit = 08.21.00") +
      jawab("C"),
  },

  /* ===== 4. Notasi ilmiah ===== */
  {
    n: 4,
    text:
      "Sebuah laboratorium mencatat bahwa suatu partikel bergerak dengan kecepatan sekitar 4,8 × 10⁻⁶ m/s.\n" +
      "Dalam suatu proses berikutnya, nilai tersebut dikalikan dengan 3 × 10⁵.\n" +
      "Hasil perkalian tersebut dalam bentuk desimal adalah ...",
    html:
      P("Sebuah laboratorium mencatat bahwa suatu partikel bergerak dengan kecepatan sekitar 4,8 × 10<sup>−6</sup> m/s.") +
      P("Dalam suatu proses berikutnya, nilai tersebut dikalikan dengan 3 × 10<sup>5</sup>.") +
      P("Hasil perkalian tersebut dalam bentuk desimal adalah ..."),
    options: ["0,0144", "0,144", "1,44", "14,4"],
    answer: "C",
    explain:
      key("C (1,44)", "Notasi ilmiah") +
      calc("(4,8 × 10<sup>−6</sup>)(3 × 10<sup>5</sup>)") +
      title("1. Kalikan koefisiennya") +
      calc("4,8 × 3 = 14,4") +
      title("2. Kalikan bilangan berpangkatnya") +
      calc("10<sup>−6</sup> × 10<sup>5</sup> = 10<sup>−1</sup>") +
      title("3. Gabungkan") +
      calc("14,4 × 10<sup>−1</sup> = 1,44") +
      trap("Jangan berhenti pada 14,4. Pangkat 10<sup>−1</sup> berarti geser koma satu tempat ke kiri.") +
      jawab("C"),
  },

  /* ===== 5. Perbandingan ===== */
  {
    n: 5,
    text:
      "Seorang penjual membuat campuran sirup dan air dengan perbandingan volume 3 : 5. Ia ingin membuat tepat 6,4 liter campuran.\n" +
      "Ia kemudian menyatakan bahwa sirup yang diperlukan adalah 2,8 liter.\n" +
      "Pernyataan tersebut ...",
    options: [
      "benar, karena 6,4 × 3/5 = 3,84 liter",
      "benar, karena perbandingan sirup terhadap campuran adalah 3 : 5",
      "salah, karena sirup yang diperlukan adalah 2,4 liter",
      "salah, karena sirup yang diperlukan adalah 4 liter",
    ],
    optionsHtml: [
      `benar, karena 6,4 × ${frac(3, 5)} = 3,84 liter`,
      "benar, karena perbandingan sirup terhadap campuran adalah 3 : 5",
      "salah, karena sirup yang diperlukan adalah 2,4 liter",
      "salah, karena sirup yang diperlukan adalah 4 liter",
    ],
    answer: "C",
    explain:
      key("C (salah, sirup 2,4 liter)", "Perbandingan") +
      title("1. Tentukan jumlah bagian") +
      calc("Sirup : air = 3 : 5\nJumlah bagian = 3 + 5 = 8") +
      title("2. Hitung sirup yang diperlukan") +
      calc(`Sirup = ${frac(3, 8)} × 6,4 = 2,4 liter`) +
      "<p>Jadi sirup yang diperlukan adalah <b>2,4 liter</b>, bukan 2,8 liter, sehingga pernyataan penjual salah.</p>" +
      trap("Perbandingan 3 : 5 membandingkan sirup dengan <b>air</b>, bukan dengan seluruh campuran. Bagian sirup terhadap campuran adalah 3/8. Pecahan 3/5 pada pilihan A keliru, dan 4 liter pada pilihan D adalah banyaknya air (5/8 × 6,4).") +
      jawab("C"),
  },

  /* ===== 6. Perbandingan berbalik nilai ===== */
  {
    n: 6,
    text:
      "Sebuah proyek pembangunan diperkirakan selesai dalam 15 hari jika dikerjakan oleh 8 pekerja dengan kemampuan kerja yang sama.\n" +
      "Karena proyek harus selesai lebih cepat, jumlah pekerja ditambah menjadi 12 orang. Anggap seluruh pekerja bekerja dengan produktivitas yang sama dan tidak ada perubahan kondisi pekerjaan.\n" +
      "Waktu minimum yang diperlukan untuk menyelesaikan proyek tersebut adalah ...",
    options: ["8 hari", "9 hari", "10 hari", "12 hari"],
    answer: "C",
    explain:
      key("C (10 hari)", "Perbandingan berbalik nilai") +
      "<p>Jumlah pekerja dan waktu penyelesaian berbanding <b>terbalik</b>: pekerja lebih banyak, waktu lebih singkat.</p>" +
      calc("8 × 15 = 12 × x\n120 = 12x\nx = 10") +
      "<p>Jadi proyek selesai dalam 10 hari.</p>" +
      tip("💡 Trik", "Hasil kali pekerja × hari tetap, yaitu 120 pekerja-hari. Bagi dengan 12 pekerja: 120 ÷ 12 = 10 hari.") +
      jawab("C"),
  },

  /* ===== 7. Bentuk akar ===== */
  {
    n: 7,
    text:
      "Perhatikan beberapa bentuk bilangan berikut.\n5√18 − 2√50\n" +
      "Seorang siswa menyederhanakannya menjadi 5√2.\n" +
      "Hasil penyederhanaan yang benar adalah ...",
    html:
      P("Perhatikan beberapa bentuk bilangan berikut.") +
      `<div class="qp" style="text-align:center">5${sqrt(18)} − 2${sqrt(50)}</div>` +
      P(`Seorang siswa menyederhanakannya menjadi 5${sqrt(2)}.`) +
      P("Hasil penyederhanaan yang benar adalah ..."),
    options: ["3√2", "5√2", "7√2", "10√2"],
    optionsHtml: [`3${sqrt(2)}`, `5${sqrt(2)}`, `7${sqrt(2)}`, `10${sqrt(2)}`],
    answer: "B",
    explain:
      key(`B (5${sqrt(2)})`, "Bentuk akar") +
      title("1. Sederhanakan tiap akar") +
      calc(`${sqrt(18)} = ${sqrt("9 × 2")} = 3${sqrt(2)}\n${sqrt(50)} = ${sqrt("25 × 2")} = 5${sqrt(2)}`) +
      title("2. Substitusikan") +
      calc(`5(3${sqrt(2)}) − 2(5${sqrt(2)})\n= 15${sqrt(2)} − 10${sqrt(2)}\n= 5${sqrt(2)}`) +
      "<p>Hasil yang dikerjakan siswa itu ternyata sudah benar.</p>" +
      jawab("B"),
  },

  /* ===== 8. Operasi bentuk aljabar ===== */
  {
    n: 8,
    text:
      "Sebuah toko menggunakan model aljabar untuk menghitung perubahan stok barang. Perubahan stok dinyatakan dengan\n2(3x − 4) − 3(x + 2).\n" +
      "Bentuk paling sederhana dari model tersebut adalah ...",
    options: ["3x − 14", "3x − 2", "9x − 14", "9x − 2"],
    answer: "A",
    explain:
      key("A (3x − 14)", "Operasi bentuk aljabar") +
      title("1. Distribusikan") +
      calc("2(3x − 4) − 3(x + 2)\n= 6x − 8 − 3x − 6") +
      title("2. Gabungkan suku sejenis") +
      calc("= (6x − 3x) + (−8 − 6)\n= 3x − 14") +
      trap("Tanda minus di depan 3 mengalikan kedua suku di dalam kurung: −3(x + 2) = −3x − 6. Jika −3 × 2 dihitung +6, hasilnya 3x − 2 (pilihan B yang keliru).") +
      jawab("A"),
  },

  /* ===== 9. Persamaan linear ===== */
  {
    n: 9,
    text:
      "Sebuah perusahaan percetakan menetapkan biaya tetap Rp15.000,00 untuk setiap pesanan dan biaya Rp5.000,00 untuk setiap buku yang dicetak.\n" +
      "Pada suatu pesanan, total biaya yang harus dibayar adalah Rp40.000,00.\n" +
      "Jika x menyatakan banyak buku yang dicetak, model persamaan yang sesuai adalah\n5.000x + 15.000 = 40.000.\n" +
      "Nilai x adalah ...",
    options: ["4", "5", "6", "7"],
    answer: "B",
    explain:
      key("B (5)", "Persamaan linear") +
      calc("5.000x + 15.000 = 40.000\n5.000x = 40.000 − 15.000\n5.000x = 25.000\nx = 5") +
      "<p>Jadi banyak buku yang dicetak adalah 5.</p>" +
      "<p>Cek: 5.000 × 5 + 15.000 = 25.000 + 15.000 = 40.000 ✔</p>" +
      jawab("B"),
  },

  /* ===== 10. Pertidaksamaan linear ===== */
  {
    n: 10,
    text:
      "Sebuah sekolah memiliki anggaran maksimal Rp280.000,00 untuk membeli beberapa paket alat tulis. Setiap paket berharga Rp35.000,00, sedangkan sekolah sudah memiliki biaya tetap lain sebesar Rp35.000,00.\n" +
      "Jika x adalah banyak paket alat tulis yang dapat dibeli, pertidaksamaan yang sesuai adalah\n35.000x + 35.000 ≤ 280.000.\n" +
      "Nilai maksimum x adalah ...",
    options: ["6", "7", "8", "9"],
    answer: "B",
    explain:
      key("B (7)", "Pertidaksamaan linear") +
      calc("35.000x + 35.000 ≤ 280.000\n35.000x ≤ 245.000\nx ≤ 7") +
      "<p>Nilai x terbesar yang memenuhi adalah 7, jadi jumlah maksimum paket adalah 7.</p>" +
      "<p>Cek: 35.000 × 7 + 35.000 = 280.000, tepat sama dengan anggaran ✔</p>" +
      jawab("B"),
  },

  /* ===== 11. SPLDV ===== */
  {
    n: 11,
    text:
      "Dalam sebuah koperasi sekolah:\n" +
      "• 2 buku tulis dan 3 pulpen berharga Rp39.000,00.\n" +
      "• 3 buku tulis dan 2 pulpen berharga Rp41.000,00.\n" +
      "Harga sebuah buku tulis dan sebuah pulpen berturut-turut adalah ...",
    options: [
      "Rp7.000,00 dan Rp9.000,00",
      "Rp8.000,00 dan Rp8.000,00",
      "Rp9.000,00 dan Rp7.000,00",
      "Rp10.000,00 dan Rp6.000,00",
    ],
    answer: "C",
    explain:
      key("C (buku Rp9.000,00 dan pulpen Rp7.000,00)", "SPLDV") +
      title("1. Buat model") +
      calc("x = harga buku tulis, y = harga pulpen\n2x + 3y = 39.000\n3x + 2y = 41.000") +
      title("2. Eliminasi y") +
      calc("Persamaan pertama × 2: 4x + 6y = 78.000\nPersamaan kedua × 3: 9x + 6y = 123.000\nKurangkan: 5x = 45.000\nx = 9.000") +
      title("3. Substitusikan ke persamaan kedua") +
      calc("3(9.000) + 2y = 41.000\n27.000 + 2y = 41.000\n2y = 14.000\ny = 7.000") +
      "<p>Cek persamaan pertama: 2(9.000) + 3(7.000) = 18.000 + 21.000 = 39.000 ✔</p>" +
      jawab("C"),
  },

  /* ===== 12. Membandingkan dua model linear ===== */
  {
    n: 12,
    text:
      "Dua perusahaan taksi menawarkan tarif sebagai berikut.\n" +
      "Taksi A: tarif awal Rp8.000, tarif setiap km Rp4.000\nTaksi B: tarif awal Rp14.000, tarif setiap km Rp3.000\n" +
      "Seorang penumpang ingin memilih taksi dengan biaya paling rendah. Jika jarak perjalanan adalah x km, biaya kedua taksi dapat dimodelkan sebagai:\n" +
      "A = 8.000 + 4.000x\nB = 14.000 + 3.000x\n" +
      "Untuk perjalanan sejauh lebih dari 6 km, kesimpulan yang tepat adalah ...",
    html:
      P("Dua perusahaan taksi menawarkan tarif sebagai berikut.") +
      tableV(["Taksi", "Tarif awal", "Tarif setiap km"], [["A", "Rp8.000", "Rp4.000"], ["B", "Rp14.000", "Rp3.000"]]) +
      P("Seorang penumpang ingin memilih taksi dengan biaya paling rendah. Jika jarak perjalanan adalah x km, biaya kedua taksi dapat dimodelkan sebagai:") +
      `<div class="qp" style="text-align:center">A = 8.000 + 4.000x<br>B = 14.000 + 3.000x</div>` +
      P("Untuk perjalanan sejauh <b>lebih dari 6 km</b>, kesimpulan yang tepat adalah ..."),
    options: [
      "Taksi A selalu lebih murah",
      "Taksi B selalu lebih murah",
      "Kedua taksi selalu memiliki tarif sama",
      "Taksi A lebih murah jika jarak lebih dari 6 km",
    ],
    answer: "B",
    explain:
      key("B (Taksi B selalu lebih murah)", "Membandingkan dua model linear") +
      title("1. Cari jarak ketika tarif kedua taksi sama") +
      calc("8.000 + 4.000x = 14.000 + 3.000x\n4.000x − 3.000x = 14.000 − 8.000\nx = 6") +
      title("2. Tentukan siapa yang lebih murah setelah 6 km") +
      "<p>Taksi A naik Rp4.000 tiap km, sedangkan taksi B hanya Rp3.000 tiap km. Setelah titik sama di 6 km, tarif A naik lebih cepat, sehingga <b>taksi B lebih murah</b>.</p>" +
      calc("Contoh x = 8:\nA = 8.000 + 4.000(8) = 40.000\nB = 14.000 + 3.000(8) = 38.000") +
      trap("Pada tepat 6 km kedua tarif sama (Rp32.000,00). Soal ini menanyakan jarak lebih dari 6 km, saat taksi B selalu lebih murah. Pilihan D terbalik.") +
      jawab("B"),
  },

  /* ===== 13. Fungsi linear ===== */
  {
    n: 13,
    text:
      "Sebuah mesin menghasilkan bilangan berdasarkan fungsi linear f(x) = ax + b.\n" +
      "Dari hasil pengujian diperoleh:\nInput x = 2, output f(x) = 7\nInput x = 5, output f(x) = 16\n" +
      "Jika pola fungsi tersebut tetap, output mesin ketika inputnya 8 adalah ...",
    html:
      P("Sebuah mesin menghasilkan bilangan berdasarkan fungsi linear f(x) = ax + b.") +
      P("Dari hasil pengujian diperoleh:") +
      tableV(["Input x", "Output f(x)"], [[2, 7], [5, 16]]) +
      P("Jika pola fungsi tersebut tetap, output mesin ketika inputnya 8 adalah ..."),
    options: ["22", "23", "24", "25"],
    answer: "D",
    explain:
      key("D (25)", "Fungsi linear") +
      title("1. Susun dua persamaan dari data") +
      calc("f(2) = 2a + b = 7\nf(5) = 5a + b = 16") +
      title("2. Cari a dan b") +
      calc("Kurangkan: 3a = 9, jadi a = 3\nSubstitusi: 2(3) + b = 7, jadi b = 1\nf(x) = 3x + 1") +
      title("3. Hitung f(8)") +
      calc("f(8) = 3(8) + 1 = 24 + 1 = 25") +
      tip("💡 Trik", "Input naik 3 (dari 2 ke 5) membuat output naik 9, jadi tiap kenaikan input 1 menaikkan output 3. Dari input 5 ke 8 (naik 3) output naik 9 lagi: 16 + 9 = 25.") +
      jawab("D"),
  },

  /* ===== 14. Pola bilangan ===== */
  {
    n: 14,
    text:
      "Sebuah pola bilangan tercatat sebagai berikut:\n3, 8, 15, 24, 35, …\n" +
      "Seorang siswa menyatakan bahwa pola tersebut bertambah dengan selisih tetap sehingga suku berikutnya dapat ditemukan dengan menambahkan 12.\n" +
      "Berdasarkan pola yang sebenarnya, nilai suku ke-10 adalah ...",
    options: ["100", "110", "120", "130"],
    answer: "C",
    explain:
      key("C (120)", "Pola bilangan") +
      title("1. Periksa selisih antarsuku") +
      calc("8 − 3 = 5\n15 − 8 = 7\n24 − 15 = 9\n35 − 24 = 11") +
      "<p>Selisihnya <b>tidak tetap</b>: bertambah 2 setiap kali. Jadi dugaan siswa itu keliru.</p>" +
      title("2. Cari rumus suku ke-n") +
      calc("Un = n(n + 2)") +
      "<p>Cek: U₁ = 1(3) = 3, U₂ = 2(4) = 8, U₃ = 3(5) = 15, U₄ = 4(6) = 24, U₅ = 5(7) = 35 ✔</p>" +
      title("3. Hitung suku ke-10") +
      calc("U₁₀ = 10(10 + 2) = 10 × 12 = 120") +
      jawab("C"),
  },

  /* ===== 15. Luas persegi panjang ===== */
  {
    n: 15,
    text:
      "Sebuah taman berbentuk persegi panjang memiliki keliling 50 meter. Panjang taman direncanakan 5 meter lebih besar daripada lebarnya.\n" +
      "Pengelola ingin mengetahui luas taman sebelum menentukan jumlah rumput yang harus dibeli.\n" +
      "Luas taman tersebut adalah ...",
    options: ["125 m²", "140 m²", "150 m²", "175 m²"],
    answer: "C",
    explain:
      key("C (150 m²)", "Luas persegi panjang") +
      title("1. Misalkan ukuran taman") +
      calc("Lebar = x\nPanjang = x + 5") +
      title("2. Gunakan keliling") +
      calc("2(p + l) = 50\np + l = 25\n(x + 5) + x = 25\n2x = 20\nx = 10") +
      "<p>Lebar = 10 m dan panjang = 10 + 5 = 15 m.</p>" +
      title("3. Hitung luas") +
      calc("L = p × l = 15 × 10 = 150 m²") +
      jawab("C"),
  },

  /* ===== 16. Sudut bertolak belakang ===== */
  {
    n: 16,
    text:
      "Dua garis berpotongan membentuk pasangan sudut bertolak belakang. Besar salah satu sudut dinyatakan dengan (3x + 10)° sedangkan sudut yang bertolak belakang dengannya dinyatakan dengan (5x − 30)°.\n" +
      "Besar sudut tersebut adalah ...",
    html:
      P("Dua garis berpotongan membentuk pasangan sudut bertolak belakang. Besar salah satu sudut dinyatakan dengan (3x + 10)° sedangkan sudut yang bertolak belakang dengannya dinyatakan dengan (5x − 30)°.") +
      IMG("img/tka10-q16.png") +
      P("Besar sudut tersebut adalah ..."),
    options: ["60°", "65°", "70°", "75°"],
    answer: "C",
    explain:
      key("C (70°)", "Sudut bertolak belakang") +
      "<p>Sudut yang bertolak belakang <b>sama besar</b>.</p>" +
      calc("3x + 10 = 5x − 30\n40 = 2x\nx = 20") +
      title("Besar sudut") +
      calc("3(20) + 10 = 70°\nCek: 5(20) − 30 = 70° ✔") +
      jawab("C"),
  },

  /* ===== 17. Teorema Pythagoras ===== */
  {
    n: 17,
    text:
      "Sebuah tiang penyangga dipasang dari tanah menuju bagian atas sebuah menara. Jarak kaki tiang dari dasar menara adalah 36 m, sedangkan tinggi menara yang dicapai tiang adalah 15 m.\n" +
      "Panjang tiang penyangga tersebut adalah ...",
    html:
      P("Sebuah tiang penyangga dipasang dari tanah menuju bagian atas sebuah menara. Jarak kaki tiang dari dasar menara adalah 36 m, sedangkan tinggi menara yang dicapai tiang adalah 15 m.") +
      IMG("img/tka10-q17.png") +
      P("Panjang tiang penyangga tersebut adalah ..."),
    options: ["37 m", "38 m", "39 m", "40 m"],
    answer: "C",
    explain:
      key("C (39 m)", "Teorema Pythagoras") +
      "<p>Menara tegak lurus tanah, jadi tiang penyangga adalah sisi miring segitiga siku-siku dengan sisi tegak 15 m dan sisi mendatar 36 m.</p>" +
      calc("c = √(15² + 36²)\n= √(225 + 1.296)\n= √1.521\n= 39") +
      "<p>Jadi panjang tiang penyangga adalah 39 m.</p>" +
      tip("💡 Trik", "15 : 36 = 5 : 12, tripel Pythagoras 5-12-13. Kalikan 3: 15-36-39.") +
      jawab("C"),
  },

  /* ===== 18. Kesebangunan ===== */
  {
    n: 18,
    text:
      "Pada waktu yang sama, sebuah tongkat setinggi 1,2 m memiliki bayangan sepanjang 1,5 m. Pada lokasi yang sama, sebuah menara menghasilkan bayangan sepanjang 8,75 m.\n" +
      "Dengan menganggap sinar matahari datang dengan arah yang sama, tinggi menara tersebut adalah ...",
    html:
      P("Pada waktu yang sama, sebuah tongkat setinggi 1,2 m memiliki bayangan sepanjang 1,5 m. Pada lokasi yang sama, sebuah menara menghasilkan bayangan sepanjang 8,75 m.") +
      IMG("img/tka10-q18.png") +
      P("Dengan menganggap sinar matahari datang dengan arah yang sama, tinggi menara tersebut adalah ..."),
    options: ["6 m", "7 m", "7,5 m", "8 m"],
    answer: "B",
    explain:
      key("B (7 m)", "Kesebangunan") +
      "<p>Sinar matahari sejajar, sehingga kedua segitiga (tongkat dan bayangannya, menara dan bayangannya) sebangun. Perbandingan tinggi terhadap bayangan sama.</p>" +
      calc(`${frac("1,2", "1,5")} = ${frac("x", "8,75")}\n${frac(4, 5)} = ${frac("x", "8,75")}\nx = 8,75 × ${frac(4, 5)} = 7`) +
      "<p>Jadi tinggi menara adalah 7 meter.</p>" +
      jawab("B"),
  },

  /* ===== 19. Luas gabungan ===== */
  {
    n: 19,
    text:
      "Sebuah taman berbentuk persegi panjang berukuran 28 m × 14 m. Pada salah satu sisi taman dibuat kolam berbentuk setengah lingkaran dengan diameter 14 m. Bagian kolam tidak ditanami rumput.\n" +
      "Gunakan π = 22/7.\n" +
      "Luas bagian taman yang dapat ditanami rumput adalah ...",
    html:
      P("Sebuah taman berbentuk persegi panjang berukuran 28 m × 14 m. Pada salah satu sisi taman dibuat kolam berbentuk setengah lingkaran dengan diameter 14 m. Bagian kolam tidak ditanami rumput.") +
      IMG("img/tka10-q19.png") +
      P(`Gunakan π = ${frac(22, 7)}.`) +
      P("Luas bagian taman yang dapat ditanami rumput adalah ..."),
    options: ["294 m²", "315 m²", "329 m²", "392 m²"],
    answer: "B",
    explain:
      key("B (315 m²)", "Luas gabungan") +
      title("1. Luas persegi panjang") +
      calc("28 × 14 = 392 m²") +
      title("2. Luas kolam (setengah lingkaran, diameter 14 m, r = 7 m)") +
      calc(`Luas lingkaran penuh = ${frac(22, 7)} × 7² = 154 m²\nLuas setengah lingkaran = ½ × 154 = 77 m²`) +
      title("3. Luas yang ditanami rumput") +
      calc("392 − 77 = 315 m²") +
      trap("Kolam dikurangkan dari taman karena tidak ditanami rumput. Jari-jari kolam adalah setengah diameter (7 m), dan kolamnya hanya setengah lingkaran, jadi luasnya 77 m², bukan 154 m² (lingkaran penuh).") +
      jawab("B"),
  },

  /* ===== 20. Volume tabung ===== */
  {
    n: 20,
    text:
      "Sebuah tangki air berbentuk tabung memiliki jari-jari 7 cm dan tinggi 10 cm. Gunakan π = 22/7.\n" +
      "Jika tangki diisi penuh, volume air yang dapat ditampung adalah ...",
    html:
      P(`Sebuah tangki air berbentuk tabung memiliki jari-jari 7 cm dan tinggi 10 cm. Gunakan π = ${frac(22, 7)}.`) +
      P("Jika tangki diisi penuh, volume air yang dapat ditampung adalah ...") +
      IMG("img/tka10-q20.png"),
    options: ["770 cm³", "980 cm³", "1.400 cm³", "1.540 cm³"],
    answer: "D",
    explain:
      key("D (1.540 cm³)", "Volume tabung") +
      calc(`V = πr²t\nV = ${frac(22, 7)} × 7² × 10\n= ${frac(22, 7)} × 49 × 10\n= 22 × 7 × 10\n= 1.540 cm³`) +
      trap("Jari-jari sudah diberikan (7 cm), jadi tidak perlu dibagi 2 lagi. Volume tabung adalah πr²t, tanpa faktor ⅓ (itu rumus kerucut).") +
      jawab("D"),
  },

  /* ===== 21. Segitiga 6, 8, 10 (pilih semua) ===== */
  {
    n: 21,
    text:
      "Sebuah segitiga memiliki panjang sisi 6 cm, 8 cm, dan 10 cm.\n" +
      "Berdasarkan informasi tersebut, pernyataan yang benar adalah ...",
    options: [
      "Segitiga tersebut merupakan segitiga siku-siku.",
      "Luas segitiga tersebut adalah 24 cm².",
      "Keliling segitiga tersebut adalah 26 cm.",
      "Tinggi segitiga terhadap sisi 8 cm adalah 6 cm.",
    ],
    answer: "ABD",
    explain:
      key("A, B, D (3 pernyataan benar)", "Segitiga siku-siku") +
      evOk("A", "Cek Pythagoras: 6² + 8² = 36 + 64 = 100 = 10². Jadi segitiga siku-siku, dengan sisi miring 10 cm.") +
      evOk("B", "L = ½ × 6 × 8 = 24 cm².") +
      evNo("C", "Keliling = 6 + 8 + 10 = 24 cm, bukan 26 cm.") +
      evOk("D", "Jika sisi 8 cm dijadikan alas, tinggi segitiga siku-siku itu adalah sisi tegak lainnya, yaitu 6 cm. Cek: ½ × 8 × 6 = 24 cm² ✔") +
      jawab("A, B, dan D"),
  },

  /* ===== 22. Statistika (pilih semua) ===== */
  {
    n: 22,
    text: "Nilai ujian lima siswa adalah:\n12, 15, 15, 18, 20\nPilih semua pernyataan yang benar.",
    html:
      P("Nilai ujian lima siswa adalah:") +
      tableRow([12, 15, 15, 18, 20]) +
      P("Pilih semua pernyataan yang benar."),
    options: [
      "Rata-rata data adalah 16.",
      "Median data adalah 16.",
      "Jangkauan data adalah 8.",
      "Modus data adalah 18.",
    ],
    answer: "AC",
    explain:
      key("A, C (2 pernyataan benar)", "Statistika") +
      evOk("A", "Jumlah = 12 + 15 + 15 + 18 + 20 = 80, rata-rata = 80 ÷ 5 = 16.") +
      evNo("B", "Data sudah terurut. Median adalah nilai tengah (data ke-3), yaitu 15, bukan 16.") +
      evOk("C", "Jangkauan = nilai terbesar − nilai terkecil = 20 − 12 = 8.") +
      evNo("D", "Modus adalah nilai yang paling sering muncul, yaitu 15 (muncul dua kali), bukan 18.") +
      jawab("A dan C"),
  },

  /* ===== 23. Hubungan x + y dan xy (pilih semua) ===== */
  {
    n: 23,
    text: "Diketahui dua bilangan x dan y memenuhi\nx + y = 12\ndan\nxy = 35.\nPilih semua pernyataan yang benar.",
    options: [
      "Nilai x dan y dapat berupa 5 dan 7.",
      "x² + y² = 74.",
      "(x − y)² = 4.",
      "x² + y² = 169.",
    ],
    answer: "ABC",
    explain:
      key("A, B, C (3 pernyataan benar)", "Hubungan x + y dan xy") +
      evOk("A", "5 + 7 = 12 dan 5 × 7 = 35. Keduanya memenuhi.") +
      evOk("B", "x² + y² = (x + y)² − 2xy = 12² − 2(35) = 144 − 70 = 74.") +
      evOk("C", "(x − y)² = (x + y)² − 4xy = 144 − 4(35) = 144 − 140 = 4.") +
      evNo("D", "Nilai x² + y² adalah 74, bukan 169.") +
      tip("💡 Trik", "Identitas (x + y)² = x² + y² + 2xy dan (x − y)² = x² + y² − 2xy menghubungkan jumlah, hasil kali, dan jumlah kuadrat tanpa mencari x dan y.") +
      jawab("A, B, dan C"),
  },

  /* ===== 24. Persegi panjang 18 × 12 (pilih semua) ===== */
  {
    n: 24,
    text: "Sebuah persegi panjang memiliki panjang 18 cm dan lebar 12 cm.\nPilih semua pernyataan yang benar.",
    options: [
      "Luas persegi panjang adalah 216 cm².",
      "Keliling persegi panjang adalah 60 cm.",
      "Panjang diagonalnya adalah 30 cm.",
      "Jika kedua ukuran panjang dan lebar dikalikan 2, luasnya menjadi 864 cm².",
    ],
    answer: "ABD",
    explain:
      key("A, B, D (3 pernyataan benar)", "Persegi panjang") +
      evOk("A", "L = 18 × 12 = 216 cm².") +
      evOk("B", "K = 2(18 + 12) = 2(30) = 60 cm.") +
      evNo("C", `Diagonal = ${sqrt("18² + 12²")} = ${sqrt("324 + 144")} = ${sqrt(468)} = 6${sqrt(13)} ≈ 21,6 cm, bukan 30 cm. (18 + 12 = 30 adalah jumlah panjang dan lebar, bukan diagonal.)`) +
      evOk("D", "Panjang menjadi 36 cm dan lebar 24 cm, luas = 36 × 24 = 864 cm². Luas menjadi 4 kali lipat: 216 × 4 = 864.") +
      jawab("A, B, dan D"),
  },

  /* ===== 25. Peluang bola (pilih semua) ===== */
  {
    n: 25,
    text:
      "Sebuah kotak berisi 5 bola merah, 4 bola biru, dan 3 bola hijau. Satu bola diambil secara acak.\n" +
      "Pilih semua pernyataan yang benar.",
    options: [
      "Peluang mengambil bola merah adalah 5/12.",
      "Peluang tidak mengambil bola biru adalah 2/3.",
      "Peluang mengambil bola merah atau biru adalah 3/4.",
      "Peluang mengambil bola merah atau hijau adalah 1/2.",
    ],
    optionsHtml: [
      `Peluang mengambil bola merah adalah ${frac(5, 12)}.`,
      `Peluang tidak mengambil bola biru adalah ${frac(2, 3)}.`,
      `Peluang mengambil bola merah atau biru adalah ${frac(3, 4)}.`,
      `Peluang mengambil bola merah atau hijau adalah ${frac(1, 2)}.`,
    ],
    answer: "ABC",
    explain:
      key("A, B, C (3 pernyataan benar)", "Peluang") +
      "<p>Jumlah seluruh bola = 5 + 4 + 3 = 12.</p>" +
      evOk("A", `P(merah) = ${frac(5, 12)}.`) +
      evOk("B", `Tidak biru berarti merah atau hijau: 5 + 3 = 8, jadi P = ${frac(8, 12)} = ${frac(2, 3)}.`) +
      evOk("C", `Merah atau biru: 5 + 4 = 9, jadi P = ${frac(9, 12)} = ${frac(3, 4)}.`) +
      evNo("D", `Merah atau hijau: 5 + 3 = 8, jadi P = ${frac(8, 12)} = ${frac(2, 3)}, bukan ${frac(1, 2)}.`) +
      jawab("A, B, dan C"),
  },

  /* ===== 26. Data penjualan (pilih semua) ===== */
  {
    n: 26,
    text:
      "Sebuah toko mencatat jumlah produk yang terjual selama lima hari.\n" +
      "Senin: 24\nSelasa: 30\nRabu: 18\nKamis: 36\nJumat: 42\n" +
      "Pilih semua pernyataan berikut yang benar.",
    html:
      P("Sebuah toko mencatat jumlah produk yang terjual selama lima hari.") +
      tableV(["Hari", "Produk terjual"], [["Senin", 24], ["Selasa", 30], ["Rabu", 18], ["Kamis", 36], ["Jumat", 42]]) +
      P("Pilih semua pernyataan berikut yang benar."),
    options: [
      "Rata-rata penjualan per hari adalah 30 produk.",
      "Penjualan pada Kamis dua kali penjualan pada Rabu.",
      "Selisih penjualan tertinggi dan terendah adalah 24 produk.",
      "Jika target rata-rata dinaikkan menjadi 32 produk per hari, toko membutuhkan tambahan 10 produk dari total penjualan selama lima hari.",
    ],
    answer: "ABCD",
    explain:
      key("A, B, C, D (keempat pernyataan benar)", "Analisis data") +
      "<p>Data: 24, 30, 18, 36, 42. Jumlah = 24 + 30 + 18 + 36 + 42 = 150.</p>" +
      evOk("A", "Rata-rata = 150 ÷ 5 = 30.") +
      evOk("B", "Kamis 36 = 2 × 18 (penjualan Rabu).") +
      evOk("C", "Selisih tertinggi dan terendah = 42 − 18 = 24.") +
      evOk("D", "Target rata-rata 32 per hari berarti total 32 × 5 = 160. Total sekarang 150, jadi perlu tambahan 160 − 150 = 10 produk.") +
      jawab("A, B, C, dan D"),
  },

  /* ===== 27. Persegi panjang dengan aljabar (pilih semua) ===== */
  {
    n: 27,
    text:
      "Sebuah persegi panjang memiliki panjang x + 4 cm dan lebar x − 2 cm. Luas persegi panjang tersebut adalah 112 cm².\n" +
      "Pilih semua pernyataan berikut yang benar.",
    options: [
      "Nilai x yang memenuhi adalah 10.",
      "Panjang persegi panjang adalah 14 cm.",
      "Lebarnya adalah 8 cm.",
      "Keliling persegi panjang adalah 48 cm.",
    ],
    answer: "ABC",
    explain:
      key("A, B, C (3 pernyataan benar)", "Persamaan kuadrat sederhana") +
      title("1. Susun persamaan dari luas") +
      calc("(x + 4)(x − 2) = 112\nx² + 2x − 8 = 112\nx² + 2x − 120 = 0\n(x + 12)(x − 10) = 0") +
      "<p>x = −12 atau x = 10. Ukuran harus positif, jadi <b>x = 10</b>.</p>" +
      title("2. Hitung ukuran persegi panjang") +
      calc("Panjang = 10 + 4 = 14 cm\nLebar = 10 − 2 = 8 cm\nCek luas: 14 × 8 = 112 cm² ✔\nKeliling = 2(14 + 8) = 44 cm") +
      evOk("A", "x = 10.") +
      evOk("B", "Panjang = 14 cm.") +
      evOk("C", "Lebar = 8 cm.") +
      evNo("D", "Keliling = 44 cm, bukan 48 cm.") +
      jawab("A, B, dan C"),
  },

  /* ===== 28. Lapangan dan jalur (pilih semua) ===== */
  {
    n: 28,
    text:
      "Sebuah lapangan berbentuk persegi memiliki sisi 20 m. Di sekeliling bagian luar lapangan dibuat jalur selebar 2 m.\n" +
      "Dengan demikian, ukuran keseluruhan daerah yang terdiri atas lapangan dan jalur tersebut menjadi 24 m × 24 m.\n" +
      "Pilih semua pernyataan berikut yang benar.",
    html:
      P("Sebuah lapangan berbentuk persegi memiliki sisi 20 m. Di sekeliling bagian luar lapangan dibuat jalur selebar 2 m.") +
      IMG("img/tka10-q28.png") +
      P("Dengan demikian, ukuran keseluruhan daerah yang terdiri atas lapangan dan jalur tersebut menjadi 24 m × 24 m.") +
      P("Pilih semua pernyataan berikut yang benar."),
    options: [
      "Luas lapangan semula adalah 400 m².",
      "Luas seluruh daerah setelah ditambah jalur adalah 576 m².",
      "Luas jalur adalah 176 m².",
      "Luas jalur lebih kecil daripada luas lapangan semula.",
    ],
    answer: "ABCD",
    explain:
      key("A, B, C, D (keempat pernyataan benar)", "Luas jalur") +
      evOk("A", "Luas lapangan = 20² = 400 m².") +
      evOk("B", "Luas seluruh daerah = 24 × 24 = 576 m².") +
      evOk("C", "Luas jalur = luas seluruh daerah − luas lapangan = 576 − 400 = 176 m².") +
      evOk("D", "176 m² lebih kecil daripada 400 m².") +
      jawab("A, B, C, dan D"),
  },

  /* ===== 29. Peluang kartu (pilih semua) ===== */
  {
    n: 29,
    text:
      "Dalam sebuah permainan, sebuah kartu dipilih secara acak dari satu set yang terdiri atas 10 kartu bernomor 1 sampai 10. Pemain memperoleh poin jika nomor kartu memenuhi kondisi tertentu.\n" +
      "Pilih semua pernyataan berikut yang benar.",
    options: [
      "Peluang terambil bilangan genap adalah 1/2.",
      "Peluang terambil bilangan prima adalah 2/5.",
      "Peluang terambil bilangan lebih dari 7 adalah 3/10.",
      "Peluang terambil bilangan kelipatan 3 atau 5 adalah 1/2.",
    ],
    optionsHtml: [
      `Peluang terambil bilangan genap adalah ${frac(1, 2)}.`,
      `Peluang terambil bilangan prima adalah ${frac(2, 5)}.`,
      `Peluang terambil bilangan lebih dari 7 adalah ${frac(3, 10)}.`,
      `Peluang terambil bilangan kelipatan 3 atau 5 adalah ${frac(1, 2)}.`,
    ],
    answer: "ABCD",
    explain:
      key("A, B, C, D (keempat pernyataan benar)", "Peluang") +
      "<p>Ruang sampel: 1, 2, 3, …, 10 (ada 10 kartu).</p>" +
      evOk("A", `Genap: 2, 4, 6, 8, 10 (ada 5), P = ${frac(5, 10)} = ${frac(1, 2)}.`) +
      evOk("B", `Prima: 2, 3, 5, 7 (ada 4), P = ${frac(4, 10)} = ${frac(2, 5)}.`) +
      evOk("C", `Lebih dari 7: 8, 9, 10 (ada 3), P = ${frac(3, 10)}.`) +
      evOk("D", `Kelipatan 3: 3, 6, 9. Kelipatan 5: 5, 10. Gabungan: 3, 5, 6, 9, 10 (ada 5), P = ${frac(5, 10)} = ${frac(1, 2)}.`) +
      jawab("A, B, C, dan D"),
  },

  /* ===== 30. Survei ekstrakurikuler (pilih semua) ===== */
  {
    n: 30,
    text:
      "Sebuah sekolah melakukan survei terhadap 120 siswa mengenai pilihan kegiatan ekstrakurikuler. Hasilnya ditampilkan sebagai berikut.\n" +
      "Olahraga: 48 siswa\nSeni: 30 siswa\nSains: 24 siswa\nBahasa: 18 siswa\n" +
      "Setiap siswa hanya memilih satu kegiatan.\n" +
      "Sekolah kemudian menetapkan bahwa kegiatan dengan jumlah peminat minimal 25% dari seluruh siswa akan memperoleh tambahan fasilitas.\n" +
      "Pilih semua pernyataan berikut yang benar.",
    html:
      P("Sebuah sekolah melakukan survei terhadap 120 siswa mengenai pilihan kegiatan ekstrakurikuler. Hasilnya ditampilkan sebagai berikut.") +
      tableV(["Ekstrakurikuler", "Jumlah siswa"], [["Olahraga", 48], ["Seni", 30], ["Sains", 24], ["Bahasa", 18]]) +
      P("Setiap siswa hanya memilih satu kegiatan.") +
      P("Sekolah kemudian menetapkan bahwa kegiatan dengan jumlah peminat <b>minimal 25%</b> dari seluruh siswa akan memperoleh tambahan fasilitas.") +
      P("Pilih semua pernyataan berikut yang benar."),
    options: [
      "Olahraga memenuhi syarat memperoleh tambahan fasilitas.",
      "Seni memenuhi syarat memperoleh tambahan fasilitas.",
      "Sains tidak memenuhi syarat memperoleh tambahan fasilitas.",
      "Jika 6 siswa dari Bahasa berpindah ke Sains, Sains akan memenuhi syarat memperoleh tambahan fasilitas.",
    ],
    answer: "ABCD",
    explain:
      key("A, B, C, D (keempat pernyataan benar)", "Persentase dan analisis data") +
      title("Batas minimal") +
      calc(`25% × 120 = ${frac(1, 4)} × 120 = 30 siswa`) +
      "<p>Kegiatan harus memiliki peminat <b>minimal 30 siswa</b>.</p>" +
      evOk("A", "Olahraga: 48 ≥ 30, memenuhi.") +
      evOk("B", "Seni: 30 ≥ 30. Syaratnya \"minimal\" 25%, jadi tepat 30 siswa tetap memenuhi.") +
      evOk("C", "Sains: 24 < 30, memang tidak memenuhi.") +
      evOk("D", "Jika 6 siswa Bahasa pindah ke Sains, Sains menjadi 24 + 6 = 30, tepat sama dengan batas minimum, sehingga memenuhi.") +
      jawab("A, B, C, dan D"),
  },
];

// Pembahasan untuk siswa = pembahasan guru (field explain). Kunci peta adalah nomor soal.
export const EXPLAIN_SISWA = Object.fromEntries(QUESTIONS.map((q) => [String(q.n), q.explain]));
