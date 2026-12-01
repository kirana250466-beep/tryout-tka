// Bank soal TKA Matematika 9 (quiz id "tka9"): 30 soal dari "Latihan_Soal_TKA_Matematika_30_Soal_Pembahasan.docx" (soal, kunci, dan pembahasan).
// Materi: eksponen dan pertumbuhan, perbandingan dan debit, aritmetika sosial, SPLDV, pertidaksamaan linear, barisan geometri dan aritmetika,
// fungsi linear dan grafik, Pythagoras, kesebangunan, keliling lingkaran, volume bola, tabung, kerucut dan balok, peluang, statistika,
// transformasi geometri, luas permukaan prisma, garis singgung persekutuan lingkaran, notasi ilmiah, diagram lingkaran, dan segitiga sama kaki.
//
// Pembahasan guru dan siswa SAMA:
//  - Isi pembahasan ada di field explain tiap soal (HTML). Mode guru (login "Ferdi") menampilkannya langsung.
//  - Siswa menerima isi yang sama lewat EXPLAIN_SISWA di bawah file ini (dibuat otomatis dari field explain),
//    tepat setelah soal itu dijawab (lihat studentExplainOf di quizzes.js). Mengubah explain berarti mengubah keduanya.
//
// Jenis soal di dokumen:
//  - Soal 1 sampai 16: pilihan ganda A sampai D, satu jawaban (pilihan E kosong di sumber sehingga memang tidak ada).
//  - Soal 17 sampai 23: pilihan ganda kompleks, pilih semua pernyataan yang benar (jumlahnya tertulis di soal, mis. "Pilihlah 3 pernyataan yang benar!").
//    Benar hanya jika pilihannya sama persis dengan kunci. Kunci: 17 = A, C, D; 18 = A, C, D; 19 = B, C, D; 20 = A, D; 21 = B, D; 22 = B, D; 23 = A, B, C.
//  - Soal 24 sampai 30: tabel pernyataan Benar / Salah (3 pernyataan). Website hanya mendukung pilihan ganda, jadi dijadikan pilihan ganda kompleks
//    seperti soal Benar/Salah pada quiz tka7: tiap pernyataan menjadi satu pilihan (pernyataan 1 = A, 2 = B, 3 = C), siswa memilih semua pernyataan
//    yang benar. Kalimat "Tentukan apakah setiap pernyataan berikut Benar atau Salah!" diganti "Pilih semua pernyataan berikut yang benar!".
//    Kunci: 24 = A, B; 25 = A, C; 26 = B, C; 28 = A, C; 30 = B, C. Soal 27 dan 29 hanya punya satu pernyataan benar (27 = C, 29 = A), jadi menjadi
//    pilihan tunggal dengan kalimat "Pilih pernyataan berikut yang benar!".
//
// Catatan penyesuaian dari dokumen:
//  - Dokumen mencatat bahwa semua kunci sudah dihitung ulang. Kunci di sini juga dihitung ulang satu per satu secara terpisah: 30 dari 30 cocok
//    dengan kunci di dokumen, dengan penanda jawaban di tiap soal, dan dengan tabel "Kunci Jawaban Cepat".
//  - Penanda jawaban benar di dokumen (tanda centang dan huruf tebal pada pilihan, kolom "Jawaban Benar" pada tabel pernyataan) tidak ikut tampil di soal.
//    Judul topik tiap soal (mis. "Eksponen & Pertumbuhan") dan label jenis soal tidak ditampilkan di soal; topik muncul di pembahasan ("Topik: ...").
//    Bagian pembuka dokumen ("Cara Membaca Pembahasan", petunjuk bagian, dan catatan pengecekan) tidak dimasukkan.
//  - Susunan pembahasan mengikuti dokumen: "Intinya soal ini" (kotak ungu), "Langkah mudah" (daftar bernomor), "Awas jebakan" (kotak jebakan).
//    Pada soal pilihan ganda kompleks dan Benar/Salah, langkah yang berupa penilaian tiap pernyataan ("A: ... -> BENAR") ditampilkan sebagai kotak
//    hijau (benar) atau merah muda (salah) per pilihan. Rujukan "Pernyataan 1/2/3" pada soal Benar/Salah diubah menjadi huruf pilihan.
//    Kotak "Jadi, jawaban yang tepat adalah ..." ditambahkan di akhir seperti quiz lain.
//  - Gambar diambil dari dokumen (19 gambar) dan diberi teks alternatif tanpa membocorkan jawaban: img/tka9-q02.png, q06, q07, q08, q09, q10, q11,
//    q14, q15, q16, q18, q19, q20, q23, q26, q27, q28, q29, dan q30 (nomor sesuai nomor soal). Semua ada di bagian soal, tidak ada di pembahasan.
//    Gambar soal 6 sudah memuat tinggi pantulan pertama dan kedua (6 m dan 4,5 m), seperti di dokumen.
//  - Tabel data (soal 4, 5, dan 13) ditulis ulang sebagai tabel HTML. Pecahan pada pilihan soal 12 digambar bertumpuk (field optionsHtml, tanpa KaTeX);
//    pecahan lain tetap ditulis dengan garis miring seperti di dokumen. Field text dan options berisi versi teks biasa.
//
// Kunci (soal 1 sampai 30): D | C | B | C | D | B | B | C | D | D | B | A | A | D | A | C | A,C,D | A,C,D | B,C,D | A,D | B,D | B,D | A,B,C | A,B | A,C | B,C | C | A,C | A | B,C
//
// File ini hanya dibaca server, jadi kunci dan pembahasan tidak dikirim ke siswa sebelum mereka menjawab.

export const QUESTIONS = [
  {
    "n": 1,
    "text": "Sebuah koloni bakteri di laboratorium membelah diri menjadi dua kali lipat setiap 15 menit. Setelah 2 jam pengamatan, jumlah bakteri dalam koloni tersebut mencapai 3.072 sel. Jika pengamatan dilanjutkan hingga 3 jam sejak awal, jumlah bakteri dalam koloni tersebut adalah ....",
    "html": "<div class=\"qp\">Sebuah koloni bakteri di laboratorium membelah diri menjadi dua kali lipat setiap 15 menit. Setelah 2 jam pengamatan, jumlah bakteri dalam koloni tersebut mencapai 3.072 sel. Jika pengamatan dilanjutkan hingga 3 jam sejak awal, jumlah bakteri dalam koloni tersebut adalah ....</div>",
    "options": [
      "6.144 sel",
      "12.288 sel",
      "24.576 sel",
      "49.152 sel"
    ],
    "answer": "D",
    "explain": "<p class=\"keystatus ok\"><b>Jawaban: D</b> · Topik: Eksponen &amp; Pertumbuhan</p>\n<section class=\"box awam\"><h4>Intinya soal ini</h4><p>Dalam 1 jam tambahan, bakteri membelah 4 kali, dan tiap membelah jumlahnya jadi 2 kali lipat.</p></section>\n<p><b>Langkah mudah</b></p>\n<ol><li>Berapa kali membelah dalam 1 jam? 60 menit ÷ 15 menit = <b>4 kali</b>.</li><li>Tiap membelah jumlahnya ×2, jadi 4 kali membelah = 2×2×2×2 = <b>16 kali lipat</b>.</li><li>Dari jam ke-2 ke jam ke-3 ada tambahan 1 jam: 3.072 × 16 = <b>49.152</b>.</li><li>Cek silang: awalnya 3.072 ÷ 256 = 12 sel. Setelah 3 jam (12 kali membelah) = 12 × 4.096 = 49.152</li></ol>\n<section class=\"box jebakan\"><h4>Awas jebakan</h4><p>Pilihan A–C muncul jika hanya mengalikan 2, 4, atau 8, yaitu salah menghitung banyaknya pembelahan per jam.</p></section>\n<section class=\"box jawab\"><p><b>Jadi, jawaban yang tepat adalah D.</b></p></section>"
  },
  {
    "n": 2,
    "text": "Sebuah tangki kosong dapat diisi penuh oleh Pipa A saja dalam 6 jam, atau oleh Pipa B saja dalam 12 jam. Pipa C dipasang di dasar tangki sebagai pembuang dan dapat mengosongkan tangki yang penuh dalam 24 jam. Jika ketiga pipa dibuka bersamaan sejak tangki kosong, tangki akan penuh dalam waktu ....",
    "html": "<div class=\"qp\">Sebuah tangki kosong dapat diisi penuh oleh Pipa A saja dalam 6 jam, atau oleh Pipa B saja dalam 12 jam. Pipa C dipasang di dasar tangki sebagai pembuang dan dapat mengosongkan tangki yang penuh dalam 24 jam. Jika ketiga pipa dibuka bersamaan sejak tangki kosong, tangki akan penuh dalam waktu ....</div><div class=\"qp\"><img class=\"qimg\" src=\"img/tka9-q02.png\" alt=\"Tangki dengan Pipa A (penuh 6 jam), Pipa B (penuh 12 jam), dan Pipa C pembuang (kosong 24 jam)\"></div>",
    "options": [
      "3 jam 26 menit",
      "4 jam",
      "4 jam 48 menit",
      "5 jam 30 menit"
    ],
    "answer": "C",
    "explain": "<p class=\"keystatus ok\"><b>Jawaban: C</b> · Topik: Perbandingan &amp; Debit</p>\n<section class=\"box awam\"><h4>Intinya soal ini</h4><p>Ubah waktu jadi \"kecepatan kerja\" per jam. Pipa pengisi menambah, pipa pembuang mengurangi.</p></section>\n<p><b>Langkah mudah</b></p>\n<ol><li>Anggap tangki = 1 bagian. Per jam: Pipa A isi <b>1/6</b>, Pipa B isi <b>1/12</b>, Pipa C buang <b>1/24</b>.</li><li>Samakan penyebut jadi 24: 4/24 + 2/24 − 1/24 = <b>5/24 tangki per jam</b>.</li><li>Waktu penuh = 1 ÷ 5/24 = 24/5 = <b>4,8 jam</b>.</li><li>0,8 jam × 60 = 48 menit, jadi <b>4 jam 48 menit</b>.</li></ol>\n<section class=\"box jebakan\"><h4>Awas jebakan</h4><p>Kalau Pipa C ikut dijumlahkan sebagai pengisi (4+2+1 = 7/24), hasilnya 24/7 jam ≈ 3 jam 26 menit (pilihan A). Padahal Pipa C itu pembuang!</p></section>\n<section class=\"box jawab\"><p><b>Jadi, jawaban yang tepat adalah C.</b></p></section>"
  },
  {
    "n": 3,
    "text": "Pak Budi membeli 200 buah jeruk seharga Rp1.500.000,00. Dalam perjalanan, 10% jeruk membusuk sehingga dibuang. Seluruh jeruk yang baik dijual agar Pak Budi memperoleh keuntungan 20% dari modal pembelian. Harga jual setiap jeruk yang baik adalah ....",
    "html": "<div class=\"qp\">Pak Budi membeli 200 buah jeruk seharga Rp1.500.000,00. Dalam perjalanan, 10% jeruk membusuk sehingga dibuang. Seluruh jeruk yang baik dijual agar Pak Budi memperoleh keuntungan 20% dari modal pembelian. Harga jual setiap jeruk yang baik adalah ....</div>",
    "options": [
      "Rp9.000,00",
      "Rp10.000,00",
      "Rp11.000,00",
      "Rp12.000,00"
    ],
    "answer": "B",
    "explain": "<p class=\"keystatus ok\"><b>Jawaban: B</b> · Topik: Aritmetika Sosial (Untung-Rugi)</p>\n<section class=\"box awam\"><h4>Intinya soal ini</h4><p>Yang dijual hanya jeruk yang tidak busuk, tetapi target uang yang harus kembali tetap modal + untung 20%.</p></section>\n<p><b>Langkah mudah</b></p>\n<ol><li>Jeruk busuk = 10% × 200 = 20 buah, sehingga yang dijual = 200 − 20 = <b>180 buah</b>.</li><li>Target hasil jual = 120% × Rp1.500.000 = <b>Rp1.800.000</b>.</li><li>Harga per jeruk = 1.800.000 ÷ 180 = <b>Rp10.000</b>.</li></ol>\n<section class=\"box jebakan\"><h4>Awas jebakan</h4><p>Membagi dengan 200 (bukan 180) menghasilkan Rp9.000 (pilihan A). Ingat: jeruk busuk tidak bisa dijual.</p></section>\n<section class=\"box jawab\"><p><b>Jadi, jawaban yang tepat adalah B.</b></p></section>"
  },
  {
    "n": 4,
    "text": "Taman Wisata Edukasi menerapkan tarif tiket yang berbeda untuk dewasa dan anak-anak. Data pembelian tiket dua rombongan disajikan pada tabel berikut.\nRombongan | Tiket Dewasa | Tiket Anak | Total Bayar\nA | 3 | 5 | Rp205.000,00\nB | 4 | 2 | Rp180.000,00\nKeluarga Rina akan membeli 2 tiket dewasa dan 6 tiket anak. Karena memiliki kartu anggota, keluarga Rina mendapat diskon 10% dari total harga tiket. Jumlah uang yang harus dibayar keluarga Rina adalah ....",
    "html": "<div class=\"qp\">Taman Wisata Edukasi menerapkan tarif tiket yang berbeda untuk dewasa dan anak-anak. Data pembelian tiket dua rombongan disajikan pada tabel berikut.</div><table class=\"qtable\"><thead><tr><th>Rombongan</th><th>Tiket Dewasa</th><th>Tiket Anak</th><th>Total Bayar</th></tr></thead><tbody><tr><th>A</th><td>3</td><td>5</td><td>Rp205.000,00</td></tr><tr><th>B</th><td>4</td><td>2</td><td>Rp180.000,00</td></tr></tbody></table><div class=\"qp\">Keluarga Rina akan membeli 2 tiket dewasa dan 6 tiket anak. Karena memiliki kartu anggota, keluarga Rina mendapat diskon 10% dari total harga tiket. Jumlah uang yang harus dibayar keluarga Rina adalah ....</div>",
    "options": [
      "Rp152.000,00",
      "Rp161.500,00",
      "Rp171.000,00",
      "Rp190.000,00"
    ],
    "answer": "C",
    "explain": "<p class=\"keystatus ok\"><b>Jawaban: C</b> · Topik: Sistem Persamaan Linear (SPLDV)</p>\n<section class=\"box awam\"><h4>Intinya soal ini</h4><p>Cari harga 1 tiket dewasa (x) dan 1 tiket anak (y) dari dua rombongan, lalu hitung keluarga Rina dan kurangi diskon.</p></section>\n<p><b>Langkah mudah</b></p>\n<ol><li>Tulis persamaan: 3x + 5y = 205.000 …(1) dan 4x + 2y = 180.000. Bagi 2: <b>2x + y = 90.000</b> …(2).</li><li>Dari (2): y = 90.000 − 2x. Masukkan ke (1): 3x + 450.000 − 10x = 205.000 → −7x = −245.000 → <b>x = 35.000</b> dan <b>y = 20.000</b>.</li><li>Harga keluarga Rina = 2(35.000) + 6(20.000) = 70.000 + 120.000 = <b>Rp190.000</b>.</li><li>Diskon 10% berarti bayar 90%: 90% × 190.000 = <b>Rp171.000</b>.</li></ol>\n<section class=\"box jebakan\"><h4>Awas jebakan</h4><p>Rp190.000 (pilihan D) muncul kalau diskon lupa dihitung.</p></section>\n<section class=\"box jawab\"><p><b>Jadi, jawaban yang tepat adalah C.</b></p></section>"
  },
  {
    "n": 5,
    "text": "Dian akan bepergian menggunakan taksi online dan ingin memilih layanan yang lebih murah. Tarif dua layanan taksi disajikan pada tabel berikut.\nLayanan | Tarif awal | Tarif per km\nTaksi A | Rp12.000,00 | Rp2.500,00\nTaksi B | Rp5.000,00 | Rp3.500,00\nJika jarak tempuh dinyatakan dalam bilangan bulat kilometer, Taksi A akan lebih murah daripada Taksi B apabila jarak tempuh minimal ....",
    "html": "<div class=\"qp\">Dian akan bepergian menggunakan taksi online dan ingin memilih layanan yang lebih murah. Tarif dua layanan taksi disajikan pada tabel berikut.</div><table class=\"qtable\"><thead><tr><th>Layanan</th><th>Tarif awal</th><th>Tarif per km</th></tr></thead><tbody><tr><th>Taksi A</th><td>Rp12.000,00</td><td>Rp2.500,00</td></tr><tr><th>Taksi B</th><td>Rp5.000,00</td><td>Rp3.500,00</td></tr></tbody></table><div class=\"qp\">Jika jarak tempuh dinyatakan dalam bilangan bulat kilometer, Taksi A akan lebih murah daripada Taksi B apabila jarak tempuh minimal ....</div>",
    "options": [
      "5 km",
      "6 km",
      "7 km",
      "8 km"
    ],
    "answer": "D",
    "explain": "<p class=\"keystatus ok\"><b>Jawaban: D</b> · Topik: Pertidaksamaan Linear</p>\n<section class=\"box awam\"><h4>Intinya soal ini</h4><p>Taksi A mahal di awal tapi murah per km. Cari jarak di mana Taksi A mulai \"menang\".</p></section>\n<p><b>Langkah mudah</b></p>\n<ol><li>Biaya A = 12.000 + 2.500x, biaya B = 5.000 + 3.500x (x = jarak dalam km).</li><li>A lebih murah: 12.000 + 2.500x &lt; 5.000 + 3.500x → 7.000 &lt; 1.000x → <b>x &gt; 7</b>.</li><li>Karena harus <b>lebih dari</b> 7 dan bilangan bulat, jarak minimal = <b>8 km</b>.</li></ol>\n<section class=\"box jebakan\"><h4>Awas jebakan</h4><p>Pada 7 km kedua taksi sama-sama Rp29.500, jadi Taksi A belum \"lebih murah\" (pilihan C keliru).</p></section>\n<section class=\"box jawab\"><p><b>Jadi, jawaban yang tepat adalah D.</b></p></section>"
  },
  {
    "n": 6,
    "text": "Sebuah bola dijatuhkan dari ketinggian 8 meter ke lantai. Setiap kali memantul, bola mencapai ketinggian 3/4 kali tinggi pantulan sebelumnya. Panjang lintasan yang ditempuh bola sejak dijatuhkan hingga menyentuh lantai untuk ketiga kalinya adalah ....",
    "html": "<div class=\"qp\">Sebuah bola dijatuhkan dari ketinggian 8 meter ke lantai. Setiap kali memantul, bola mencapai ketinggian 3/4 kali tinggi pantulan sebelumnya. Panjang lintasan yang ditempuh bola sejak dijatuhkan hingga menyentuh lantai untuk ketiga kalinya adalah ....</div><div class=\"qp\"><img class=\"qimg\" src=\"img/tka9-q06.png\" alt=\"Bola dijatuhkan dari ketinggian 8 m dan memantul setinggi 3/4 tinggi pantulan sebelumnya\"></div>",
    "options": [
      "18,5 meter",
      "29 meter",
      "32,375 meter",
      "35,75 meter"
    ],
    "answer": "B",
    "explain": "<p class=\"keystatus ok\"><b>Jawaban: B</b> · Topik: Barisan Geometri (Bola Memantul)</p>\n<section class=\"box awam\"><h4>Intinya soal ini</h4><p>Setelah jatuh pertama, setiap pantulan dihitung DUA kali (naik lalu turun).</p></section>\n<p><b>Langkah mudah</b></p>\n<ol><li>Jatuh pertama: <b>8 m</b> (menyentuh lantai ke-1).</li><li>Pantulan 1: naik 8 × 3/4 = 6 m, lalu turun 6 m → <b>12 m</b> (menyentuh lantai ke-2).</li><li>Pantulan 2: naik 6 × 3/4 = 4,5 m, lalu turun 4,5 m → <b>9 m</b> (menyentuh lantai ke-3).</li><li>Total = 8 + 12 + 9 = <b>29 m</b>.</li></ol>\n<section class=\"box jebakan\"><h4>Awas jebakan</h4><p>18,5 m hanya menghitung gerak turun (8+6+4,5). 32,375 m berhenti di puncak pantulan ke-3. 35,75 m sampai lantai ke-4.</p></section>\n<section class=\"box jawab\"><p><b>Jadi, jawaban yang tepat adalah B.</b></p></section>"
  },
  {
    "n": 7,
    "text": "Dua tandon air diamati selama beberapa menit. Tandon A sedang diisi dan Tandon B sedang dikuras, masing-masing dengan debit tetap. Hubungan antara waktu (t) dan tinggi air (h) kedua tandon disajikan pada grafik berikut.\nTinggi air kedua tandon akan sama pada ....",
    "html": "<div class=\"qp\">Dua tandon air diamati selama beberapa menit. Tandon A sedang diisi dan Tandon B sedang dikuras, masing-masing dengan debit tetap. Hubungan antara waktu (t) dan tinggi air (h) kedua tandon disajikan pada grafik berikut.</div><div class=\"qp\"><img class=\"qimg\" src=\"img/tka9-q07.png\" alt=\"Grafik tinggi air terhadap waktu untuk Tandon A (diisi) dan Tandon B (dikuras)\"></div><div class=\"qp\">Tinggi air kedua tandon akan sama pada ....</div>",
    "options": [
      "menit ke-8 dengan tinggi 42 cm",
      "menit ke-10 dengan tinggi 50 cm",
      "menit ke-12 dengan tinggi 58 cm",
      "menit ke-12 dengan tinggi 46 cm"
    ],
    "answer": "B",
    "explain": "<p class=\"keystatus ok\"><b>Jawaban: B</b> · Topik: Fungsi Linear &amp; Grafik</p>\n<section class=\"box awam\"><h4>Intinya soal ini</h4><p>Cari rumus tinggi tiap tandon, lalu cari kapan keduanya bertemu (garis berpotongan).</p></section>\n<p><b>Langkah mudah</b></p>\n<ol><li>Tandon A lewat (0,10) dan (5,30): naik 20 dalam 5 menit = <b>4 cm/menit</b> → h = 4t + 10.</li><li>Tandon B lewat (0,70) dan (5,60): turun 10 dalam 5 menit = <b>−2 cm/menit</b> → h = −2t + 70.</li><li>Tinggi sama: 4t + 10 = −2t + 70 → 6t = 60 → <b>t = 10 menit</b>.</li><li>Tinggi = 4(10) + 10 = <b>50 cm</b>. Cek di B: 70 − 20 = 50</li></ol>\n<section class=\"box jebakan\"><h4>Awas jebakan</h4><p>Pada menit ke-12 tinggi A = 58 cm dan B = 46 cm. Pilihan C dan D memasangkan dua tinggi yang berbeda.</p></section>\n<section class=\"box jawab\"><p><b>Jadi, jawaban yang tepat adalah B.</b></p></section>"
  },
  {
    "n": 8,
    "text": "Sebuah tangga sepanjang 25 m disandarkan pada dinding yang tegak lurus tanah. Jarak ujung bawah tangga ke dinding adalah 7 m. Karena licin, ujung atas tangga melorot turun sejauh 4 m sepanjang dinding sehingga ujung bawah tangga ikut bergeser menjauhi dinding. Ujung bawah tangga bergeser sejauh ....",
    "html": "<div class=\"qp\">Sebuah tangga sepanjang 25 m disandarkan pada dinding yang tegak lurus tanah. Jarak ujung bawah tangga ke dinding adalah 7 m. Karena licin, ujung atas tangga melorot turun sejauh 4 m sepanjang dinding sehingga ujung bawah tangga ikut bergeser menjauhi dinding. Ujung bawah tangga bergeser sejauh ....</div><div class=\"qp\"><img class=\"qimg\" src=\"img/tka9-q08.png\" alt=\"Tangga bersandar pada dinding, ujung atas melorot turun 4 m, ujung bawah berjarak 7 m dari dinding\"></div>",
    "options": [
      "4 m",
      "7 m",
      "8 m",
      "15 m"
    ],
    "answer": "C",
    "explain": "<p class=\"keystatus ok\"><b>Jawaban: C</b> · Topik: Teorema Pythagoras</p>\n<section class=\"box awam\"><h4>Intinya soal ini</h4><p>Dua kali pakai Pythagoras: sebelum melorot dan sesudah melorot. Lalu bandingkan jarak ke dinding.</p></section>\n<p><b>Langkah mudah</b></p>\n<ol><li>Awal: tinggi ujung atas = √(25² − 7²) = √576 = <b>24 m</b>.</li><li>Turun 4 m → tinggi sekarang <b>20 m</b>.</li><li>Jarak ujung bawah ke dinding sekarang = √(25² − 20²) = √225 = <b>15 m</b>.</li><li>Bergeser = 15 − 7 = <b>8 m</b>.</li></ol>\n<section class=\"box jebakan\"><h4>Awas jebakan</h4><p>4 m: mengira pergeseran sama dengan penurunan. 15 m: lupa mengurangi jarak awal 7 m.</p></section>\n<section class=\"box jawab\"><p><b>Jadi, jawaban yang tepat adalah C.</b></p></section>"
  },
  {
    "n": 9,
    "text": "Sebuah papan kayu berbentuk trapesium ABCD dengan AB // DC, AB = 24 cm, dan DC = 40 cm. Titik P pada AD dan titik Q pada BC sehingga PQ // AB dan AP : PD = 3 : 1. Papan tersebut akan dipotong menurut garis PQ. Panjang potongan PQ adalah ....",
    "html": "<div class=\"qp\">Sebuah papan kayu berbentuk trapesium ABCD dengan AB // DC, AB = 24 cm, dan DC = 40 cm. Titik P pada AD dan titik Q pada BC sehingga PQ // AB dan AP : PD = 3 : 1. Papan tersebut akan dipotong menurut garis PQ. Panjang potongan PQ adalah ....</div><div class=\"qp\"><img class=\"qimg\" src=\"img/tka9-q09.png\" alt=\"Trapesium ABCD dengan AB = 24 cm, DC = 40 cm, dan garis PQ sejajar AB\"></div>",
    "options": [
      "28 cm",
      "32 cm",
      "34 cm",
      "36 cm"
    ],
    "answer": "D",
    "explain": "<p class=\"keystatus ok\"><b>Jawaban: D</b> · Topik: Kesebangunan (Trapesium)</p>\n<section class=\"box awam\"><h4>Intinya soal ini</h4><p>P dekat D (karena AP : PD = 3 : 1), jadi PQ pasti lebih dekat ke sisi panjang DC = 40 cm daripada ke 24 cm.</p></section>\n<p><b>Langkah mudah</b></p>\n<ol><li>Tarik garis dari A sejajar BC, memotong PQ di R dan DC di S. Maka RQ = SC = AB = <b>24 cm</b>, sehingga DS = 40 − 24 = <b>16 cm</b>.</li><li>Segitiga APR sebangun dengan ADS: PR/DS = AP/AD = 3/4 → PR = 3/4 × 16 = <b>12 cm</b>.</li><li>PQ = PR + RQ = 12 + 24 = <b>36 cm</b>.</li><li>Rumus cepat: PQ = (PD×AB + AP×DC) ÷ AD = (1×24 + 3×40) ÷ 4 = <b>36 cm</b>.</li></ol>\n<section class=\"box jebakan\"><h4>Awas jebakan</h4><p>28 cm berasal dari perbandingan terbalik (1 : 3). 32 cm hanya rata-rata AB dan DC.</p></section>\n<section class=\"box jawab\"><p><b>Jadi, jawaban yang tepat adalah D.</b></p></section>"
  },
  {
    "n": 10,
    "text": "Sebuah lintasan lari berbentuk dua ruas lurus yang dihubungkan oleh dua setengah lingkaran di kedua ujungnya. Lintasan tersebut terdiri atas 4 lajur dengan lebar tiap lajur 1,4 m. Dua atlet masing-masing berlari satu putaran penuh sepanjang garis tepi dalam lajur 1 dan garis tepi dalam lajur 4. Selisih jarak yang ditempuh kedua atlet adalah .... (π = 22/7)",
    "html": "<div class=\"qp\">Sebuah lintasan lari berbentuk dua ruas lurus yang dihubungkan oleh dua setengah lingkaran di kedua ujungnya. Lintasan tersebut terdiri atas 4 lajur dengan lebar tiap lajur 1,4 m. Dua atlet masing-masing berlari satu putaran penuh sepanjang garis tepi dalam lajur 1 dan garis tepi dalam lajur 4. Selisih jarak yang ditempuh kedua atlet adalah .... (π = 22/7)</div><div class=\"qp\"><img class=\"qimg\" src=\"img/tka9-q10.png\" alt=\"Lintasan lari dengan 4 lajur, lebar tiap lajur 1,4 m\"></div>",
    "options": [
      "8,8 m",
      "13,2 m",
      "17,6 m",
      "26,4 m"
    ],
    "answer": "D",
    "explain": "<p class=\"keystatus ok\"><b>Jawaban: D</b> · Topik: Keliling Lingkaran</p>\n<section class=\"box awam\"><h4>Intinya soal ini</h4><p>Bagian lurus sama panjang, jadi selisihnya murni dari bagian lengkung. Dua setengah lingkaran = 1 lingkaran penuh.</p></section>\n<p><b>Langkah mudah</b></p>\n<ol><li>Dari tepi dalam lajur 1 ke tepi dalam lajur 4 melewati <b>3 lajur</b>. Selisih jari-jari = 3 × 1,4 = <b>4,2 m</b>.</li><li>Selisih jarak = keliling lingkaran dengan jari-jari 4,2 m = 2 × π × 4,2.</li><li>= 2 × 22/7 × 4,2 = <b>26,4 m</b>.</li></ol>\n<section class=\"box jebakan\"><h4>Awas jebakan</h4><p>8,8 m hanya memakai 1 lebar lajur, 17,6 m memakai 2 lebar lajur. Hitung lajurnya dengan teliti: 1 → 4 berarti 3 lajur.</p></section>\n<section class=\"box jawab\"><p><b>Jadi, jawaban yang tepat adalah D.</b></p></section>"
  },
  {
    "n": 11,
    "text": "Sebuah tabung terbuka berdiameter 14 cm dan tinggi 25 cm berisi air setinggi 12 cm. Ke dalam tabung dimasukkan tiga bola logam identik dengan jari-jari 3,5 cm sehingga semua bola tenggelam seluruhnya. Tinggi air dalam tabung sekarang adalah ....",
    "html": "<div class=\"qp\">Sebuah tabung terbuka berdiameter 14 cm dan tinggi 25 cm berisi air setinggi 12 cm. Ke dalam tabung dimasukkan tiga bola logam identik dengan jari-jari 3,5 cm sehingga semua bola tenggelam seluruhnya. Tinggi air dalam tabung sekarang adalah ....</div><div class=\"qp\"><img class=\"qimg\" src=\"img/tka9-q11.png\" alt=\"Tabung berdiameter 14 cm berisi air setinggi 12 cm, sebelum dan sesudah tiga bola logam dimasukkan\"></div>",
    "options": [
      "13,2 cm",
      "15,5 cm",
      "16,0 cm",
      "18,5 cm"
    ],
    "answer": "B",
    "explain": "<p class=\"keystatus ok\"><b>Jawaban: B</b> · Topik: Volume Bola &amp; Tabung</p>\n<section class=\"box awam\"><h4>Intinya soal ini</h4><p>Volume air yang naik = volume 3 bola. Bagi dengan luas alas tabung untuk tahu naik berapa cm.</p></section>\n<p><b>Langkah mudah</b></p>\n<ol><li>Volume 3 bola = 3 × 4/3 π r³ = 4π(3,5)³ = 4π(42,875) = <b>171,5π cm³</b>.</li><li>Luas alas tabung = π × 7² = <b>49π cm²</b>.</li><li>Kenaikan air = 171,5π ÷ 49π = <b>3,5 cm</b>.</li><li>Tinggi air sekarang = 12 + 3,5 = <b>15,5 cm</b>.</li><li>Cek: tumpukan 3 bola setinggi ± 13,1 cm, lebih rendah dari air, jadi semua terendam. Tinggi tabung 25 cm, air tidak tumpah</li></ol>\n<section class=\"box jebakan\"><h4>Awas jebakan</h4><p>13,2 cm muncul jika lupa mengalikan volume satu bola dengan 3 (hanya menghitung 1 bola).</p></section>\n<section class=\"box jawab\"><p><b>Jadi, jawaban yang tepat adalah B.</b></p></section>"
  },
  {
    "n": 12,
    "text": "Dalam sebuah kotak terdapat 5 bola merah, 4 bola biru, dan 3 bola hijau. Dua bola diambil satu per satu secara acak tanpa pengembalian. Peluang terambilnya dua bola dengan warna yang sama adalah ....",
    "html": "<div class=\"qp\">Dalam sebuah kotak terdapat 5 bola merah, 4 bola biru, dan 3 bola hijau. Dua bola diambil satu per satu secara acak tanpa pengembalian. Peluang terambilnya dua bola dengan warna yang sama adalah ....</div>",
    "options": [
      "19/66",
      "1/3",
      "25/66",
      "47/66"
    ],
    "optionsHtml": [
      "<span style=\"display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.2;margin:0 3px\"><span style=\"padding:0 5px;border-bottom:1.5px solid currentColor\">19</span><span style=\"padding:0 5px\">66</span></span>",
      "<span style=\"display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.2;margin:0 3px\"><span style=\"padding:0 5px;border-bottom:1.5px solid currentColor\">1</span><span style=\"padding:0 5px\">3</span></span>",
      "<span style=\"display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.2;margin:0 3px\"><span style=\"padding:0 5px;border-bottom:1.5px solid currentColor\">25</span><span style=\"padding:0 5px\">66</span></span>",
      "<span style=\"display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1.2;margin:0 3px\"><span style=\"padding:0 5px;border-bottom:1.5px solid currentColor\">47</span><span style=\"padding:0 5px\">66</span></span>"
    ],
    "answer": "A",
    "explain": "<p class=\"keystatus ok\"><b>Jawaban: A</b> · Topik: Peluang</p>\n<section class=\"box awam\"><h4>Intinya soal ini</h4><p>Hitung semua cara ambil 2 bola, lalu hitung cara yang warnanya kembar (merah-merah, biru-biru, hijau-hijau).</p></section>\n<p><b>Langkah mudah</b></p>\n<ol><li>Semua cara ambil 2 dari 12 bola = (12 × 11) ÷ 2 = <b>66</b>.</li><li>Dua merah = 10 cara, dua biru = 6 cara, dua hijau = 3 cara. Total kembar = <b>19</b>.</li><li>Peluang = <b>19/66</b>.</li><li>Cara lain: (5/12×4/11) + (4/12×3/11) + (3/12×2/11) = (20+12+6)/132 = 38/132 = 19/66</li></ol>\n<section class=\"box jebakan\"><h4>Awas jebakan</h4><p>47/66 adalah peluang kedua bola BERBEDA warna (1 − 19/66). Baca soal: yang ditanya warna yang sama.</p></section>\n<section class=\"box jawab\"><p><b>Jadi, jawaban yang tepat adalah A.</b></p></section>"
  },
  {
    "n": 13,
    "text": "Hasil ulangan matematika sekelompok siswa disajikan pada tabel frekuensi berikut.\nNilai | 5 | 6 | 7 | 8 | 9\nFrekuensi | 2 | 4 | p | 6 | 3\nRata-rata nilai ulangan tersebut adalah 7,2. Seorang siswa dinyatakan tuntas jika nilainya tidak kurang dari rata-rata. Banyak siswa yang tuntas adalah ....",
    "html": "<div class=\"qp\">Hasil ulangan matematika sekelompok siswa disajikan pada tabel frekuensi berikut.</div><table class=\"qtable\"><thead><tr><th>Nilai</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th></tr></thead><tbody><tr><th>Frekuensi</th><td>2</td><td>4</td><td>p</td><td>6</td><td>3</td></tr></tbody></table><div class=\"qp\">Rata-rata nilai ulangan tersebut adalah 7,2. Seorang siswa dinyatakan tuntas jika nilainya tidak kurang dari rata-rata. Banyak siswa yang tuntas adalah ....</div>",
    "options": [
      "9 siswa",
      "11 siswa",
      "14 siswa",
      "18 siswa"
    ],
    "answer": "A",
    "explain": "<p class=\"keystatus ok\"><b>Jawaban: A</b> · Topik: Statistika (Rata-rata)</p>\n<section class=\"box awam\"><h4>Intinya soal ini</h4><p>Cari dulu nilai p dari rata-rata 7,2. Setelah itu hitung siswa yang nilainya 7,2 atau lebih.</p></section>\n<p><b>Langkah mudah</b></p>\n<ol><li>Banyak siswa = 2 + 4 + p + 6 + 3 = <b>15 + p</b>.</li><li>Jumlah nilai = 5(2) + 6(4) + 7p + 8(6) + 9(3) = 10 + 24 + 7p + 48 + 27 = <b>109 + 7p</b>.</li><li>Rata-rata: (109 + 7p) ÷ (15 + p) = 7,2 → 109 + 7p = 108 + 7,2p → 1 = 0,2p → <b>p = 5</b> (jumlah siswa 20).</li><li>Tuntas = nilai <b>≥ 7,2</b>, yaitu yang bernilai 8 dan 9: 6 + 3 = <b>9 siswa</b>.</li></ol>\n<section class=\"box jebakan\"><h4>Awas jebakan</h4><p>Kalau batasnya dianggap \"≥ 7\", siswa bernilai 7 ikut dihitung (5 + 6 + 3 = 14, pilihan C). Padahal 7 &lt; 7,2.</p></section>\n<section class=\"box jawab\"><p><b>Jadi, jawaban yang tepat adalah A.</b></p></section>"
  },
  {
    "n": 14,
    "text": "Titik P(−3, 4) dirotasi 90° searah jarum jam dengan pusat O(0, 0), kemudian bayangannya didilatasi dengan pusat Z(1, 1) dan faktor skala 3. Koordinat bayangan akhir titik P adalah ....",
    "html": "<div class=\"qp\">Titik P(−3, 4) dirotasi 90° searah jarum jam dengan pusat O(0, 0), kemudian bayangannya didilatasi dengan pusat Z(1, 1) dan faktor skala 3. Koordinat bayangan akhir titik P adalah ....</div><div class=\"qp\"><img class=\"qimg\" src=\"img/tka9-q14.png\" alt=\"Bidang koordinat dengan titik P(−3, 4) dan titik pusat dilatasi Z(1, 1)\"></div>",
    "options": [
      "(−14, −11)",
      "(7, 10)",
      "(12, 9)",
      "(10, 7)"
    ],
    "answer": "D",
    "explain": "<p class=\"keystatus ok\"><b>Jawaban: D</b> · Topik: Transformasi Geometri</p>\n<section class=\"box awam\"><h4>Intinya soal ini</h4><p>Kerjakan berurutan: rotasi dulu, hasilnya baru didilatasi.</p></section>\n<p><b>Langkah mudah</b></p>\n<ol><li>Rotasi 90° searah jarum jam pusat O: (x, y) → (y, −x). Maka P(−3, 4) → <b>P′(4, 3)</b>.</li><li>Dilatasi pusat Z(1,1) skala 3: x″ = 1 + 3(4 − 1) = <b>10</b> dan y″ = 1 + 3(3 − 1) = <b>7</b>.</li><li>Bayangan akhir = <b>(10, 7)</b>.</li></ol>\n<section class=\"box jebakan\"><h4>Awas jebakan</h4><p>Rotasi berlawanan arah jarum jam menghasilkan (−4, −3) lalu (−14, −11) (pilihan A). Dilatasi berpusat di O menghasilkan (12, 9) (pilihan C).</p></section>\n<section class=\"box jawab\"><p><b>Jadi, jawaban yang tepat adalah D.</b></p></section>"
  },
  {
    "n": 15,
    "text": "Sebuah pabrik kecil membuat es krim cone berbentuk kerucut yang diisi es krim hingga penuh, dengan satu scoop es krim berbentuk setengah bola di atasnya. Diameter setengah bola sama dengan diameter cone, yaitu 12 cm, dan panjang garis pelukis cone 10 cm. Tersedia es krim sebanyak 7.536 cm³. Dengan π = 3,14, banyak es krim cone (isi cone dan scoop) yang dapat dibuat adalah ....",
    "html": "<div class=\"qp\">Sebuah pabrik kecil membuat es krim cone berbentuk kerucut yang diisi es krim hingga penuh, dengan satu scoop es krim berbentuk setengah bola di atasnya. Diameter setengah bola sama dengan diameter cone, yaitu 12 cm, dan panjang garis pelukis cone 10 cm. Tersedia es krim sebanyak 7.536 cm³. Dengan π = 3,14, banyak es krim cone (isi cone dan scoop) yang dapat dibuat adalah ....</div><div class=\"qp\"><img class=\"qimg\" src=\"img/tka9-q15.png\" alt=\"Es krim cone dengan scoop setengah bola berdiameter 12 cm dan garis pelukis 10 cm\"></div>",
    "options": [
      "10 buah",
      "12 buah",
      "16 buah",
      "25 buah"
    ],
    "answer": "A",
    "explain": "<p class=\"keystatus ok\"><b>Jawaban: A</b> · Topik: Bangun Ruang Sisi Lengkung</p>\n<section class=\"box awam\"><h4>Intinya soal ini</h4><p>Hitung volume 1 es krim = volume kerucut + volume setengah bola, lalu bagi total es krim dengan volume itu.</p></section>\n<p><b>Langkah mudah</b></p>\n<ol><li>Jari-jari r = 6 cm, garis pelukis s = 10 cm → tinggi cone t = √(10² − 6²) = √64 = <b>8 cm</b>.</li><li>Volume cone = 1/3 × π × 36 × 8 = <b>96π cm³</b>.</li><li>Volume setengah bola = 2/3 × π × 6³ = 2/3 × π × 216 = <b>144π cm³</b>.</li><li>Satu es krim = 96π + 144π = 240π = 240 × 3,14 = <b>753,6 cm³</b>.</li><li>Banyak es krim = 7.536 ÷ 753,6 = <b>10 buah</b>.</li></ol>\n<section class=\"box jebakan\"><h4>Awas jebakan</h4><p>Jika hanya menghitung volume cone (301,44 cm³), hasilnya 25 buah (pilihan D). Scoop es krim jangan terlupa!</p></section>\n<section class=\"box jawab\"><p><b>Jadi, jawaban yang tepat adalah A.</b></p></section>"
  },
  {
    "n": 16,
    "text": "Sebuah tenda berbentuk prisma segitiga sama kaki tanpa alas dengan panjang alas segitiga 6 m, panjang kaki segitiga 5 m, dan panjang tenda 3 m (lihat gambar). Seluruh permukaan tenda, yaitu dua sisi miring dan dua sisi segitiga di bagian depan dan belakang, dilapisi kain terpal seharga Rp45.000,00 per m². Biaya kain yang diperlukan adalah ....",
    "html": "<div class=\"qp\">Sebuah tenda berbentuk prisma segitiga sama kaki tanpa alas dengan panjang alas segitiga 6 m, panjang kaki segitiga 5 m, dan panjang tenda 3 m (lihat gambar). Seluruh permukaan tenda, yaitu dua sisi miring dan dua sisi segitiga di bagian depan dan belakang, dilapisi kain terpal seharga Rp45.000,00 per m². Biaya kain yang diperlukan adalah ....</div><div class=\"qp\"><img class=\"qimg\" src=\"img/tka9-q16.png\" alt=\"Tenda berbentuk prisma segitiga sama kaki: alas 6 m, kaki 5 m, panjang tenda 3 m\"></div>",
    "options": [
      "Rp1.890.000,00",
      "Rp2.160.000,00",
      "Rp2.430.000,00",
      "Rp3.240.000,00"
    ],
    "answer": "C",
    "explain": "<p class=\"keystatus ok\"><b>Jawaban: C</b> · Topik: Luas Permukaan Prisma</p>\n<section class=\"box awam\"><h4>Intinya soal ini</h4><p>Tenda tanpa alas. Jadi hitung 2 sisi miring + 2 segitiga (depan dan belakang), lalu kalikan harga per m².</p></section>\n<p><b>Langkah mudah</b></p>\n<ol><li>Tinggi segitiga = √(5² − 3²) = √16 = <b>4 m</b> (alas 6 m dibagi dua jadi 3 m).</li><li>Dua sisi miring (persegi panjang 5 × 3) = 2 × 15 = <b>30 m²</b>.</li><li>Dua segitiga depan-belakang = 2 × (1/2 × 6 × 4) = <b>24 m²</b>.</li><li>Luas kain = 30 + 24 = <b>54 m²</b> → biaya = 54 × 45.000 = <b>Rp2.430.000</b>.</li></ol>\n<section class=\"box jebakan\"><h4>Awas jebakan</h4><p>Menambahkan alas (6 × 3 = 18 m²) menghasilkan 72 m² atau Rp3.240.000 (pilihan D), padahal tenda tanpa alas.</p></section>\n<section class=\"box jawab\"><p><b>Jadi, jawaban yang tepat adalah C.</b></p></section>"
  },
  {
    "n": 17,
    "text": "Sebuah rental sepeda motor menetapkan biaya sewa yang terdiri atas biaya administrasi tetap dan tarif harian yang sama untuk setiap hari. Biaya sewa selama 2 hari adalah Rp175.000,00 dan selama 5 hari adalah Rp400.000,00.\nPilihlah 3 pernyataan yang benar!",
    "html": "<div class=\"qp\">Sebuah rental sepeda motor menetapkan biaya sewa yang terdiri atas biaya administrasi tetap dan tarif harian yang sama untuk setiap hari. Biaya sewa selama 2 hari adalah Rp175.000,00 dan selama 5 hari adalah Rp400.000,00.</div><div class=\"qp\"><b>Pilihlah 3 pernyataan yang benar!</b></div>",
    "options": [
      "Biaya administrasi tetap sebesar Rp25.000,00.",
      "Tarif sewa per hari sebesar Rp87.500,00.",
      "Biaya sewa selama 7 hari adalah Rp550.000,00.",
      "Menyewa 4 hari sekaligus lebih hemat Rp75.000,00 daripada menyewa 1 hari sebanyak 4 kali."
    ],
    "answer": "ACD",
    "explain": "<p class=\"keystatus ok\"><b>Jawaban: A, C, D (3 pernyataan benar)</b> · Topik: Fungsi Linear</p>\n<section class=\"box awam\"><h4>Intinya soal ini</h4><p>Cari dulu tarif per hari (a) dan biaya tetap (b). Setelah itu periksa pernyataan satu per satu.</p></section>\n<p><b>Langkah mudah</b></p>\n<ol><li>Rumus: biaya = a·(hari) + b. Dua data: 2a + b = 175.000 dan 5a + b = 400.000.</li><li>Kurangkan: 3a = 225.000 → <b>a = 75.000</b> (per hari) dan <b>b = 25.000</b> (administrasi).</li></ol>\n<p class=\"ev ok\"><b>A. Pernyataan benar.</b> Administrasi Rp25.000</p>\n<p class=\"ev no\"><b>B. Pernyataan salah.</b> Tarif per hari Rp75.000, bukan Rp87.500 (87.500 = 175.000 ÷ 2 lupa memisahkan administrasi)</p>\n<p class=\"ev ok\"><b>C. Pernyataan benar.</b> 7 hari = 75.000 × 7 + 25.000 = Rp550.000</p>\n<p class=\"ev ok\"><b>D. Pernyataan benar.</b> Sewa 4 hari = 75.000×4 + 25.000 = 325.000. Sewa 1 hari ×4 kali = 4 × 100.000 = 400.000. Selisih = Rp75.000</p>\n<section class=\"box jebakan\"><h4>Awas jebakan</h4><p>Pernyataan B menggoda karena 175.000 ÷ 2 = 87.500, tetapi cara itu mengabaikan biaya administrasi yang hanya dibayar sekali.</p></section>\n<section class=\"box jawab\"><p><b>Jadi, jawaban yang tepat adalah A, C, dan D.</b></p></section>"
  },
  {
    "n": 18,
    "text": "Titik P(−4, 6) ditransformasikan seperti pada pernyataan-pernyataan berikut (lihat gambar).\nPilihlah 3 pernyataan yang benar!",
    "html": "<div class=\"qp\">Titik P(−4, 6) ditransformasikan seperti pada pernyataan-pernyataan berikut (lihat gambar).</div><div class=\"qp\"><img class=\"qimg\" src=\"img/tka9-q18.png\" alt=\"Bidang koordinat dengan titik P(−4, 6), titik K(2, 2), dan garis x = 1\"></div><div class=\"qp\"><b>Pilihlah 3 pernyataan yang benar!</b></div>",
    "options": [
      "Bayangan P oleh pencerminan terhadap sumbu x adalah (−4, −6).",
      "Bayangan P oleh rotasi 90° berlawanan arah jarum jam dengan pusat O(0, 0) adalah (6, 4).",
      "Bayangan P oleh pencerminan terhadap garis x = 1 adalah (6, 6).",
      "Bayangan P oleh dilatasi dengan pusat K(2, 2) dan faktor skala 1/2 adalah (−1, 4)."
    ],
    "answer": "ACD",
    "explain": "<p class=\"keystatus ok\"><b>Jawaban: A, C, D (3 pernyataan benar)</b> · Topik: Transformasi Geometri</p>\n<section class=\"box awam\"><h4>Intinya soal ini</h4><p>Empat jenis transformasi, empat rumus. Terapkan satu per satu ke titik P(−4, 6).</p></section>\n<p><b>Periksa satu per satu</b></p>\n<p class=\"ev ok\"><b>A. Pernyataan benar.</b> Cermin sumbu x: (x, y) → (x, −y) = (−4, −6)</p>\n<p class=\"ev no\"><b>B. Pernyataan salah.</b> Rotasi 90° berlawanan jarum jam: (x, y) → (−y, x) = (−6, −4). Titik (6, 4) justru hasil rotasi searah jarum jam</p>\n<p class=\"ev ok\"><b>C. Pernyataan benar.</b> Cermin garis x = h: x′ = 2h − x = 2(1) − (−4) = 6, y tetap 6 → (6, 6)</p>\n<p class=\"ev ok\"><b>D. Pernyataan benar.</b> Dilatasi pusat (2,2), k = 1/2: x′ = 2 + 1/2(−4 − 2) = −1 dan y′ = 2 + 1/2(6 − 2) = 4 → (−1, 4)</p>\n<section class=\"box jebakan\"><h4>Awas jebakan</h4><p>Hati-hati arah rotasi: searah jarum jam (x, y) → (y, −x), berlawanan jarum jam (x, y) → (−y, x).</p></section>\n<section class=\"box jawab\"><p><b>Jadi, jawaban yang tepat adalah A, C, dan D.</b></p></section>"
  },
  {
    "n": 19,
    "text": "Diagram titik berikut menunjukkan waktu (dalam menit) yang dibutuhkan 10 siswa untuk menyelesaikan suatu tugas.\nPilihlah 3 pernyataan yang benar!",
    "html": "<div class=\"qp\">Diagram titik berikut menunjukkan waktu (dalam menit) yang dibutuhkan 10 siswa untuk menyelesaikan suatu tugas.</div><div class=\"qp\"><img class=\"qimg\" src=\"img/tka9-q19.png\" alt=\"Diagram titik waktu penyelesaian tugas 10 siswa\"></div><div class=\"qp\"><b>Pilihlah 3 pernyataan yang benar!</b></div>",
    "options": [
      "Jangkauan antarkuartil data tersebut adalah 4 menit.",
      "Rata-rata waktu penyelesaian tugas adalah 8 menit.",
      "Jika setiap data ditambah 2 menit, median data yang baru adalah 10 menit.",
      "Jika data terbesar (13 menit) diganti dengan 23 menit, rata-rata menjadi 9 menit sedangkan median tidak berubah."
    ],
    "answer": "BCD",
    "explain": "<p class=\"keystatus ok\"><b>Jawaban: B, C, D (3 pernyataan benar)</b> · Topik: Statistika (Diagram Titik)</p>\n<section class=\"box awam\"><h4>Intinya soal ini</h4><p>Baca titik-titiknya jadi daftar data terurut, lalu periksa tiap pernyataan.</p></section>\n<p><b>Langkah mudah</b></p>\n<ol><li>Data terurut: <b>5, 6, 6, 7, 8, 8, 8, 9, 10, 13</b> (n = 10, jumlah = 80).</li></ol>\n<p class=\"ev no\"><b>A. Pernyataan salah.</b> Q₁ = median 5,6,6,7,8 = 6 dan Q₃ = median 8,8,9,10,13 = 9. Jangkauan antarkuartil = 9 − 6 = 3 (bukan 4)</p>\n<p class=\"ev ok\"><b>B. Pernyataan benar.</b> Rata-rata = 80 ÷ 10 = 8 menit</p>\n<p class=\"ev ok\"><b>C. Pernyataan benar.</b> Median awal = (8 + 8) ÷ 2 = 8. Jika semua data +2, median ikut +2 menjadi 10</p>\n<p class=\"ev ok\"><b>D. Pernyataan benar.</b> Jumlah baru = 80 − 13 + 23 = 90 → rata-rata 9. Data ke-5 dan ke-6 tetap 8 dan 8, jadi median tetap 8</p>\n<section class=\"box jebakan\"><h4>Awas jebakan</h4><p>Mengganti nilai terbesar mengubah rata-rata, tetapi tidak mengubah median (median hanya bergantung pada data tengah).</p></section>\n<section class=\"box jawab\"><p><b>Jadi, jawaban yang tepat adalah B, C, dan D.</b></p></section>"
  },
  {
    "n": 20,
    "text": "Sebuah akuarium tanpa tutup berbentuk balok dengan panjang 80 cm, lebar 40 cm, dan tinggi 50 cm. Akuarium tersebut berisi air setinggi 3/4 tinggi akuarium (lihat gambar). (1 liter = 1.000 cm³)\nPilihlah 2 pernyataan yang benar!",
    "html": "<div class=\"qp\">Sebuah akuarium tanpa tutup berbentuk balok dengan panjang 80 cm, lebar 40 cm, dan tinggi 50 cm. Akuarium tersebut berisi air setinggi 3/4 tinggi akuarium (lihat gambar). (1 liter = 1.000 cm³)</div><div class=\"qp\"><img class=\"qimg\" src=\"img/tka9-q20.png\" alt=\"Akuarium balok 80 cm x 40 cm x 50 cm berisi air setinggi 3/4 tinggi akuarium\"></div><div class=\"qp\"><b>Pilihlah 2 pernyataan yang benar!</b></div>",
    "options": [
      "Volume air dalam akuarium adalah 120 liter.",
      "Luas kaca yang diperlukan untuk membuat akuarium adalah 14.400 cm².",
      "Jika sebuah batu bervolume 8 liter dimasukkan dan tenggelam seluruhnya, tinggi air menjadi 39 cm.",
      "Air masih dapat ditambahkan sebanyak 40 liter sampai akuarium penuh."
    ],
    "answer": "AD",
    "explain": "<p class=\"keystatus ok\"><b>Jawaban: A, D (2 pernyataan benar)</b> · Topik: Bangun Ruang Balok</p>\n<section class=\"box awam\"><h4>Intinya soal ini</h4><p>Tinggi air = 3/4 × 50 = 37,5 cm. Dari sini semua pernyataan bisa dicek.</p></section>\n<p><b>Periksa satu per satu</b></p>\n<p class=\"ev ok\"><b>A. Pernyataan benar.</b> Volume air = 80 × 40 × 37,5 = 120.000 cm³ = 120 liter</p>\n<p class=\"ev no\"><b>B. Pernyataan salah.</b> Kaca tanpa tutup = alas + 2 sisi panjang + 2 sisi lebar = 3.200 + 8.000 + 4.000 = <b>15.200 cm²</b> (bukan 14.400)</p>\n<p class=\"ev no\"><b>C. Pernyataan salah.</b> Kenaikan tinggi = 8.000 ÷ (80 × 40) = 2,5 cm → tinggi air jadi 37,5 + 2,5 = <b>40 cm</b> (bukan 39)</p>\n<p class=\"ev ok\"><b>D. Pernyataan benar.</b> Sisa tinggi = 50 − 37,5 = 12,5 cm → sisa volume = 3.200 × 12,5 = 40.000 cm³ = 40 liter</p>\n<section class=\"box jebakan\"><h4>Awas jebakan</h4><p>Karena akuarium tanpa tutup, luas kaca tidak memasukkan tutup atas (hanya 5 sisi).</p></section>\n<section class=\"box jawab\"><p><b>Jadi, jawaban yang tepat adalah A dan D.</b></p></section>"
  },
  {
    "n": 21,
    "text": "Dua dadu bersisi enam yang setimbang dilempar bersamaan satu kali.\nPilihlah 2 pernyataan yang benar!",
    "html": "<div class=\"qp\">Dua dadu bersisi enam yang setimbang dilempar bersamaan satu kali.</div><div class=\"qp\"><b>Pilihlah 2 pernyataan yang benar!</b></div>",
    "options": [
      "Peluang muncul dua mata dadu yang sama adalah 1/3.",
      "Peluang jumlah kedua mata dadu sama dengan 8 adalah 5/36.",
      "Peluang jumlah kedua mata dadu ganjil adalah 5/12.",
      "Peluang hasil kali kedua mata dadu sama dengan 12 adalah 1/9."
    ],
    "answer": "BD",
    "explain": "<p class=\"keystatus ok\"><b>Jawaban: B, D (2 pernyataan benar)</b> · Topik: Peluang (Dua Dadu)</p>\n<section class=\"box awam\"><h4>Intinya soal ini</h4><p>Dua dadu punya 6 × 6 = 36 kemungkinan. Hitung kejadian yang diminta, lalu bagi 36.</p></section>\n<p><b>Langkah mudah</b></p>\n<ol><li>Ruang sampel n(S) = 6 × 6 = <b>36</b>.</li></ol>\n<p class=\"ev no\"><b>A. Pernyataan salah.</b> Mata kembar (1,1) … (6,6) = 6 kejadian → 6/36 = <b>1/6</b> (bukan 1/3)</p>\n<p class=\"ev ok\"><b>B. Pernyataan benar.</b> Jumlah 8: (2,6), (3,5), (4,4), (5,3), (6,2) = 5 kejadian → <b>5/36</b></p>\n<p class=\"ev no\"><b>C. Pernyataan salah.</b> Jumlah ganjil jika satu dadu ganjil dan satu genap: 3×3 + 3×3 = 18 → 18/36 = <b>1/2</b> (bukan 5/12)</p>\n<p class=\"ev ok\"><b>D. Pernyataan benar.</b> Hasil kali 12: (2,6), (3,4), (4,3), (6,2) = 4 kejadian → 4/36 = <b>1/9</b></p>\n<section class=\"box jebakan\"><h4>Awas jebakan</h4><p>Urutan penting! (2,6) dan (6,2) dihitung sebagai dua kejadian yang berbeda.</p></section>\n<section class=\"box jawab\"><p><b>Jadi, jawaban yang tepat adalah B dan D.</b></p></section>"
  },
  {
    "n": 22,
    "text": "Sebuah ruang pertunjukan memiliki kursi yang disusun berbaris. Banyak kursi pada setiap baris bertambah dengan jumlah yang sama dari baris sebelumnya. Baris ke-3 memuat 11 kursi dan baris ke-7 memuat 27 kursi.\nPilihlah 2 pernyataan yang benar!",
    "html": "<div class=\"qp\">Sebuah ruang pertunjukan memiliki kursi yang disusun berbaris. Banyak kursi pada setiap baris bertambah dengan jumlah yang sama dari baris sebelumnya. Baris ke-3 memuat 11 kursi dan baris ke-7 memuat 27 kursi.</div><div class=\"qp\"><b>Pilihlah 2 pernyataan yang benar!</b></div>",
    "options": [
      "Baris pertama memuat 4 kursi.",
      "Setiap baris memuat 4 kursi lebih banyak daripada baris sebelumnya.",
      "Baris ke-20 memuat 83 kursi.",
      "Jumlah kursi pada 10 baris pertama adalah 210."
    ],
    "answer": "BD",
    "explain": "<p class=\"keystatus ok\"><b>Jawaban: B, D (2 pernyataan benar)</b> · Topik: Barisan &amp; Deret Aritmetika</p>\n<section class=\"box awam\"><h4>Intinya soal ini</h4><p>Cari tambahan kursi per baris (beda) dan kursi baris pertama, lalu buat rumusnya.</p></section>\n<p><b>Langkah mudah</b></p>\n<ol><li>U₃ = a + 2b = 11 dan U₇ = a + 6b = 27. Selisihnya: 4b = 16 → <b>b = 4</b>, lalu <b>a = 11 − 8 = 3</b>.</li><li>Rumus baris ke-n: Uₙ = 3 + 4(n − 1) = <b>4n − 1</b>.</li></ol>\n<p class=\"ev no\"><b>A. Pernyataan salah.</b> Baris pertama 3 kursi, bukan 4</p>\n<p class=\"ev ok\"><b>B. Pernyataan benar.</b> Beda = 4</p>\n<p class=\"ev no\"><b>C. Pernyataan salah.</b> U₂₀ = 4(20) − 1 = <b>79</b> (bukan 83)</p>\n<p class=\"ev ok\"><b>D. Pernyataan benar.</b> S₁₀ = 10/2 × (2×3 + 9×4) = 5 × 42 = <b>210</b></p>\n<section class=\"box jebakan\"><h4>Awas jebakan</h4><p>\"Baris pertama 4 kursi\" menggoda karena bedanya 4, padahal baris pertama adalah a = 3.</p></section>\n<section class=\"box jawab\"><p><b>Jadi, jawaban yang tepat adalah B dan D.</b></p></section>"
  },
  {
    "n": 23,
    "text": "Dua lingkaran berpusat di O₁ dan O₂ dengan jari-jari berturut-turut 11 cm dan 4 cm. Jarak O₁O₂ = 25 cm (lihat gambar).\nPilihlah 3 pernyataan yang benar!",
    "html": "<div class=\"qp\">Dua lingkaran berpusat di O₁ dan O₂ dengan jari-jari berturut-turut 11 cm dan 4 cm. Jarak O₁O₂ = 25 cm (lihat gambar).</div><div class=\"qp\"><img class=\"qimg\" src=\"img/tka9-q23.png\" alt=\"Dua lingkaran berpusat di O1 dan O2 dengan garis singgung persekutuan luar dan dalam\"></div><div class=\"qp\"><b>Pilihlah 3 pernyataan yang benar!</b></div>",
    "options": [
      "Panjang garis singgung persekutuan luar kedua lingkaran adalah 24 cm.",
      "Panjang garis singgung persekutuan dalam kedua lingkaran adalah 20 cm.",
      "Jumlah panjang garis singgung persekutuan luar dan dalam adalah 44 cm.",
      "Selisih panjang garis singgung persekutuan luar dan dalam adalah 6 cm."
    ],
    "answer": "ABC",
    "explain": "<p class=\"keystatus ok\"><b>Jawaban: A, B, C (3 pernyataan benar)</b> · Topik: Garis Singgung Persekutuan Lingkaran</p>\n<section class=\"box awam\"><h4>Intinya soal ini</h4><p>Dua rumus saja: luar memakai selisih jari-jari (R − r), dalam memakai jumlah jari-jari (R + r).</p></section>\n<p><b>Langkah mudah</b></p>\n<ol><li>Diketahui R = 11, r = 4, jarak pusat d = 25.</li></ol>\n<p class=\"ev ok\"><b>A. Pernyataan benar.</b> Luar = √(d² − (R − r)²) = √(625 − 49) = √576 = <b>24 cm</b></p>\n<p class=\"ev ok\"><b>B. Pernyataan benar.</b> Dalam = √(d² − (R + r)²) = √(625 − 225) = √400 = <b>20 cm</b></p>\n<p class=\"ev ok\"><b>C. Pernyataan benar.</b> Jumlah = 24 + 20 = <b>44 cm</b></p>\n<p class=\"ev no\"><b>D. Pernyataan salah.</b> Selisih = 24 − 20 = <b>4 cm</b> (bukan 6)</p>\n<section class=\"box jebakan\"><h4>Awas jebakan</h4><p>Jangan tertukar: garis singgung LUAR pakai (R − r), garis singgung DALAM pakai (R + r).</p></section>\n<section class=\"box jawab\"><p><b>Jadi, jawaban yang tepat adalah A, B, dan C.</b></p></section>"
  },
  {
    "n": 24,
    "text": "Seorang peneliti membandingkan ukuran beberapa objek mikroskopis. Diameter sel bakteri adalah 2 × 10⁻⁶ m, diameter sel darah merah adalah 7 × 10⁻⁶ m, dan diameter rambut manusia adalah 7 × 10⁻⁵ m.\nPilih semua pernyataan berikut yang benar!",
    "html": "<div class=\"qp\">Seorang peneliti membandingkan ukuran beberapa objek mikroskopis. Diameter sel bakteri adalah 2 × 10⁻⁶ m, diameter sel darah merah adalah 7 × 10⁻⁶ m, dan diameter rambut manusia adalah 7 × 10⁻⁵ m.</div><div class=\"qp\"><b>Pilih semua pernyataan berikut yang benar!</b></div>",
    "options": [
      "Diameter rambut manusia 10 kali diameter sel darah merah.",
      "Sebanyak 3,5 × 10³ sel bakteri yang disusun berjajar memiliki panjang 7 mm.",
      "Panjang 30 sel bakteri yang disusun berjajar melebihi diameter rambut manusia."
    ],
    "answer": "AB",
    "explain": "<p class=\"keystatus ok\"><b>Jawaban: A, B (2 pernyataan benar)</b> · Topik: Notasi Ilmiah</p>\n<section class=\"box awam\"><h4>Intinya soal ini</h4><p>Samakan dulu pangkat 10-nya, lalu bandingkan. Ingat 10⁻⁶ dan 10⁻⁵ berbeda 10 kali.</p></section>\n<p><b>Periksa satu per satu</b></p>\n<p class=\"ev ok\"><b>A. Pernyataan benar.</b> (7 × 10⁻⁵) ÷ (7 × 10⁻⁶) = 10</p>\n<p class=\"ev ok\"><b>B. Pernyataan benar.</b> 3,5 × 10³ × 2 × 10⁻⁶ = 7 × 10⁻³ m = 7 mm</p>\n<p class=\"ev no\"><b>C. Pernyataan salah.</b> 30 × 2 × 10⁻⁶ = 6 × 10⁻⁵ m, sedangkan rambut 7 × 10⁻⁵ m. Karena 6 &lt; 7, panjang 30 bakteri <b>tidak melebihi</b> diameter rambut</p>\n<section class=\"box jebakan\"><h4>Awas jebakan</h4><p>Pernyataan C menjebak: 6 × 10⁻⁵ terlihat besar, tetapi tetap lebih kecil dari 7 × 10⁻⁵.</p></section>\n<section class=\"box jawab\"><p><b>Jadi, jawaban yang tepat adalah A dan B.</b></p></section>"
  },
  {
    "n": 25,
    "text": "Sebuah kedai kopi menjual kopi seharga Rp15.000,00 per cup. Biaya tetap kedai setiap bulan (sewa dan gaji karyawan) adalah Rp2.000.000,00 dan biaya bahan untuk setiap cup adalah Rp6.000,00.\nPilih semua pernyataan berikut yang benar!",
    "html": "<div class=\"qp\">Sebuah kedai kopi menjual kopi seharga Rp15.000,00 per cup. Biaya tetap kedai setiap bulan (sewa dan gaji karyawan) adalah Rp2.000.000,00 dan biaya bahan untuk setiap cup adalah Rp6.000,00.</div><div class=\"qp\"><b>Pilih semua pernyataan berikut yang benar!</b></div>",
    "options": [
      "Kedai mulai memperoleh laba jika terjual minimal 223 cup dalam sebulan.",
      "Jika terjual 500 cup dalam sebulan, laba yang diperoleh kedai adalah Rp2.000.000,00.",
      "Agar memperoleh laba minimal Rp4.000.000,00 dalam sebulan, kedai harus menjual minimal 667 cup."
    ],
    "answer": "AC",
    "explain": "<p class=\"keystatus ok\"><b>Jawaban: A, C (2 pernyataan benar)</b> · Topik: Fungsi Linear (Laba Usaha)</p>\n<section class=\"box awam\"><h4>Intinya soal ini</h4><p>Laba tiap cup = 15.000 − 6.000 = Rp9.000. Rumus laba bulanan = 9.000 × (jumlah cup) − 2.000.000.</p></section>\n<p><b>Periksa satu per satu</b></p>\n<p class=\"ev ok\"><b>A. Pernyataan benar.</b> Laba &gt; 0 → 9.000q &gt; 2.000.000 → q &gt; 222,2 → minimal <b>223 cup</b>. (Di 222 cup masih rugi Rp2.000.)</p>\n<p class=\"ev no\"><b>B. Pernyataan salah.</b> q = 500 → 9.000 × 500 − 2.000.000 = <b>Rp2.500.000</b> (bukan Rp2.000.000)</p>\n<p class=\"ev ok\"><b>C. Pernyataan benar.</b> 9.000q − 2.000.000 ≥ 4.000.000 → q ≥ 666,7 → minimal <b>667 cup</b></p>\n<section class=\"box jebakan\"><h4>Awas jebakan</h4><p>Hasil pembagian berkoma selalu dibulatkan KE ATAS (222,2 → 223; 666,7 → 667), karena jumlah cup harus bulat dan targetnya harus tercapai.</p></section>\n<section class=\"box jawab\"><p><b>Jadi, jawaban yang tepat adalah A dan C.</b></p></section>"
  },
  {
    "n": 26,
    "text": "Dina mengukur tinggi sebuah pohon menggunakan cermin datar yang diletakkan di tanah. Tinggi mata Dina 1,6 m. Ia berdiri 2 m dari cermin dan tepat melihat puncak pohon pada cermin, sedangkan jarak cermin ke pohon 10 m (lihat gambar). Tanah dianggap datar.\nPilih semua pernyataan berikut yang benar!",
    "html": "<div class=\"qp\">Dina mengukur tinggi sebuah pohon menggunakan cermin datar yang diletakkan di tanah. Tinggi mata Dina 1,6 m. Ia berdiri 2 m dari cermin dan tepat melihat puncak pohon pada cermin, sedangkan jarak cermin ke pohon 10 m (lihat gambar). Tanah dianggap datar.</div><div class=\"qp\"><img class=\"qimg\" src=\"img/tka9-q26.png\" alt=\"Dina, cermin datar di tanah, dan pohon: jarak Dina ke cermin 2 m dan cermin ke pohon 10 m\"></div><div class=\"qp\"><b>Pilih semua pernyataan berikut yang benar!</b></div>",
    "options": [
      "Tinggi pohon tersebut adalah 7,5 m.",
      "Jika cermin dipindahkan sehingga jaraknya ke pohon menjadi 12,5 m, Dina harus berdiri 2,5 m dari cermin agar puncak pohon tetap terlihat pada cermin.",
      "Puncak pohon lain setinggi 9 m dapat dilihat Dina pada cermin (Dina tetap berdiri 2 m dari cermin) jika jarak cermin ke pohon tersebut 11,25 m."
    ],
    "answer": "BC",
    "explain": "<p class=\"keystatus ok\"><b>Jawaban: B, C (2 pernyataan benar)</b> · Topik: Kesebangunan (Cermin Datar)</p>\n<section class=\"box awam\"><h4>Intinya soal ini</h4><p>Cahaya memantul dengan sudut sama, sehingga terbentuk dua segitiga sebangun: tinggi mata ÷ jarak Dina = tinggi pohon ÷ jarak pohon.</p></section>\n<p><b>Langkah mudah</b></p>\n<ol><li>Rumus: tinggi mata/jarak Dina = tinggi pohon/jarak pohon.</li></ol>\n<p class=\"ev no\"><b>A. Pernyataan salah.</b> 1,6/2 = T/10 → T = 1,6 × 10 ÷ 2 = <b>8 m</b> (bukan 7,5)</p>\n<p class=\"ev ok\"><b>B. Pernyataan benar.</b> Jarak pohon 12,5 → 1,6/x = 8/12,5 → x = 1,6 × 12,5 ÷ 8 = <b>2,5 m</b></p>\n<p class=\"ev ok\"><b>C. Pernyataan benar.</b> Tinggi 9 m, Dina 2 m → 1,6/2 = 9/d → d = 9 × 2 ÷ 1,6 = <b>11,25 m</b></p>\n<section class=\"box jebakan\"><h4>Awas jebakan</h4><p>Perbandingannya sejenis: tinggi dengan tinggi, jarak dengan jarak. Jangan menukar posisi angka.</p></section>\n<section class=\"box jawab\"><p><b>Jadi, jawaban yang tepat adalah B dan C.</b></p></section>"
  },
  {
    "n": 27,
    "text": "Sebuah topi ulang tahun berbentuk kerucut memiliki jari-jari alas 7 cm dan tinggi 24 cm (lihat gambar). Gunakan π = 22/7.\nPilih pernyataan berikut yang benar!",
    "html": "<div class=\"qp\">Sebuah topi ulang tahun berbentuk kerucut memiliki jari-jari alas 7 cm dan tinggi 24 cm (lihat gambar). Gunakan π = 22/7.</div><div class=\"qp\"><img class=\"qimg\" src=\"img/tka9-q27.png\" alt=\"Topi ulang tahun berbentuk kerucut dengan tinggi 24 cm dan jari-jari alas 7 cm\"></div><div class=\"qp\"><b>Pilih pernyataan berikut yang benar!</b></div>",
    "options": [
      "Panjang garis pelukis topi tersebut adalah 31 cm.",
      "Luas permukaan topi (selimut dan alas) adalah 770 cm².",
      "Jika selimut topi dibuka, akan berbentuk juring lingkaran dengan sudut pusat 100,8°."
    ],
    "answer": "C",
    "explain": "<p class=\"keystatus ok\"><b>Jawaban: C (1 pernyataan benar)</b> · Topik: Kerucut</p>\n<section class=\"box awam\"><h4>Intinya soal ini</h4><p>Kerucut berjari-jari 7 dan tinggi 24 adalah \"segitiga 7-24-25\". Garis pelukisnya langsung 25.</p></section>\n<p><b>Periksa satu per satu</b></p>\n<p class=\"ev no\"><b>A. Pernyataan salah.</b> Garis pelukis s = √(7² + 24²) = √625 = <b>25 cm</b> (bukan 31)</p>\n<p class=\"ev no\"><b>B. Pernyataan salah.</b> Selimut = πrs = 22/7 × 7 × 25 = 550. Alas = πr² = 22/7 × 49 = 154. Total = <b>704 cm²</b> (bukan 770)</p>\n<p class=\"ev ok\"><b>C. Pernyataan benar.</b> Selimut dibuka jadi juring dengan sudut = r/s × 360° = 7/25 × 360° = <b>100,8°</b></p>\n<section class=\"box jebakan\"><h4>Awas jebakan</h4><p>Pernyataan A menjebak dengan menjumlahkan 7 + 24 = 31. Garis pelukis harus dicari dengan Pythagoras, bukan dijumlah.</p></section>\n<section class=\"box jawab\"><p><b>Jadi, jawaban yang tepat adalah C.</b></p></section>"
  },
  {
    "n": 28,
    "text": "Diagram lingkaran berikut menunjukkan pilihan ekstrakurikuler 240 siswa kelas IX. Setiap siswa memilih tepat satu ekstrakurikuler.\nPilih semua pernyataan berikut yang benar!",
    "html": "<div class=\"qp\">Diagram lingkaran berikut menunjukkan pilihan ekstrakurikuler 240 siswa kelas IX. Setiap siswa memilih tepat satu ekstrakurikuler.</div><div class=\"qp\"><img class=\"qimg\" src=\"img/tka9-q28.png\" alt=\"Diagram lingkaran pilihan ekstrakurikuler 240 siswa\"></div><div class=\"qp\"><b>Pilih semua pernyataan berikut yang benar!</b></div>",
    "options": [
      "Besar sudut juring untuk ekstrakurikuler Futsal adalah 108°.",
      "Selisih banyak peserta Futsal dan Pramuka adalah 30 siswa.",
      "Jika 12 siswa Futsal pindah ke Seni, banyak peserta Futsal sama dengan banyak peserta Basket."
    ],
    "answer": "AC",
    "explain": "<p class=\"keystatus ok\"><b>Jawaban: A, C (2 pernyataan benar)</b> · Topik: Diagram Lingkaran</p>\n<section class=\"box awam\"><h4>Intinya soal ini</h4><p>Satu lingkaran penuh = 360° = 100% = 240 siswa. Ubah persen jadi derajat atau jumlah siswa.</p></section>\n<p><b>Periksa satu per satu</b></p>\n<p class=\"ev ok\"><b>A. Pernyataan benar.</b> Futsal 30% → 30% × 360° = <b>108°</b></p>\n<p class=\"ev no\"><b>B. Pernyataan salah.</b> Futsal = 30% × 240 = 72 siswa. Pramuka = 20% × 240 = 48 siswa. Selisih = <b>24</b> (bukan 30)</p>\n<p class=\"ev ok\"><b>C. Pernyataan benar.</b> Futsal jadi 72 − 12 = 60. Basket = 25% × 240 = 60. Sama</p>\n<section class=\"box jebakan\"><h4>Awas jebakan</h4><p>Selisih persen (10%) harus diubah ke jumlah siswa: 10% × 240 = 24, bukan 30.</p></section>\n<section class=\"box jawab\"><p><b>Jadi, jawaban yang tepat adalah A dan C.</b></p></section>"
  },
  {
    "n": 29,
    "text": "Sebuah papan putar berbentuk lingkaran dibagi menjadi 8 juring sama besar dengan warna: 3 juring hijau, 2 juring biru, 2 juring kuning, dan 1 juring merah. Papan diputar dan penunjuk berhenti pada salah satu juring secara acak.\nPilih pernyataan berikut yang benar!",
    "html": "<div class=\"qp\">Sebuah papan putar berbentuk lingkaran dibagi menjadi 8 juring sama besar dengan warna: 3 juring hijau, 2 juring biru, 2 juring kuning, dan 1 juring merah. Papan diputar dan penunjuk berhenti pada salah satu juring secara acak.</div><div class=\"qp\"><img class=\"qimg\" src=\"img/tka9-q29.png\" alt=\"Papan putar berbentuk lingkaran dengan 8 juring berwarna\"></div><div class=\"qp\"><b>Pilih pernyataan berikut yang benar!</b></div>",
    "options": [
      "Peluang penunjuk tidak berhenti pada juring merah adalah 7/8.",
      "Jika papan diputar dua kali, peluang penunjuk berhenti pada juring biru keduanya adalah 1/8.",
      "Jika papan diputar 200 kali, frekuensi harapan penunjuk berhenti pada juring hijau adalah 60 kali."
    ],
    "answer": "A",
    "explain": "<p class=\"keystatus ok\"><b>Jawaban: A (1 pernyataan benar)</b> · Topik: Peluang (Papan Putar)</p>\n<section class=\"box awam\"><h4>Intinya soal ini</h4><p>Peluang satu putaran = jumlah juring yang diinginkan ÷ 8. Dua putaran dikalikan; frekuensi harapan = peluang × banyak putaran.</p></section>\n<p><b>Periksa satu per satu</b></p>\n<p class=\"ev ok\"><b>A. Pernyataan benar.</b> Peluang merah = 1/8, jadi tidak merah = 1 − 1/8 = <b>7/8</b></p>\n<p class=\"ev no\"><b>B. Pernyataan salah.</b> Biru = 2/8 = 1/4 tiap putaran. Dua kali biru = 1/4 × 1/4 = <b>1/16</b> (bukan 1/8)</p>\n<p class=\"ev no\"><b>C. Pernyataan salah.</b> Hijau = 3/8. Harapan = 3/8 × 200 = <b>75 kali</b> (bukan 60)</p>\n<section class=\"box jebakan\"><h4>Awas jebakan</h4><p>Kejadian berurutan dikalikan, bukan dijumlahkan atau diambil sama dengan peluang satu kali.</p></section>\n<section class=\"box jawab\"><p><b>Jadi, jawaban yang tepat adalah A.</b></p></section>"
  },
  {
    "n": 30,
    "text": "Pada segitiga ABC dengan AB = AC dan ∠BAC = 36°, garis BD adalah garis bagi ∠ABC dengan titik D pada AC (lihat gambar).\nPilih semua pernyataan berikut yang benar!",
    "html": "<div class=\"qp\">Pada segitiga ABC dengan AB = AC dan ∠BAC = 36°, garis BD adalah garis bagi ∠ABC dengan titik D pada AC (lihat gambar).</div><div class=\"qp\"><img class=\"qimg\" src=\"img/tka9-q30.png\" alt=\"Segitiga ABC sama kaki dengan AB = AC, sudut A = 36 derajat, dan garis bagi BD\"></div><div class=\"qp\"><b>Pilih semua pernyataan berikut yang benar!</b></div>",
    "options": [
      "Besar ∠ABD adalah 72°.",
      "Segitiga ABD adalah segitiga sama kaki.",
      "Jika BC = 10 cm, maka panjang AD = 10 cm."
    ],
    "answer": "BC",
    "explain": "<p class=\"keystatus ok\"><b>Jawaban: B, C (2 pernyataan benar)</b> · Topik: Segitiga Sama Kaki</p>\n<section class=\"box awam\"><h4>Intinya soal ini</h4><p>Cari sudut-sudutnya dulu. Segitiga dengan dua sudut sama pasti sama kaki, dan itu membuka semua jawaban.</p></section>\n<p><b>Langkah mudah</b></p>\n<ol><li>Sudut alas ABC = (180° − 36°) ÷ 2 = <b>72°</b>. BD membagi dua ∠ABC, jadi ∠ABD = ∠DBC = <b>36°</b>.</li></ol>\n<p class=\"ev no\"><b>A. Pernyataan salah.</b> ∠ABD = 36°, bukan 72°</p>\n<p class=\"ev ok\"><b>B. Pernyataan benar.</b> Pada segitiga ABD: ∠A = 36° dan ∠ABD = 36° (sama) → sama kaki, DA = DB</p>\n<p class=\"ev ok\"><b>C. Pernyataan benar.</b> Pada segitiga BCD: ∠C = 72°, ∠CBD = 36°, jadi ∠BDC = 72° = ∠C → BD = BC = 10. Karena DA = DB, maka <b>AD = 10 cm</b></p>\n<section class=\"box jebakan\"><h4>Awas jebakan</h4><p>72° adalah sudut alas ABC (seluruhnya), sedangkan ∠ABD hanya setengahnya karena dibagi garis bagi.</p></section>\n<section class=\"box jawab\"><p><b>Jadi, jawaban yang tepat adalah B dan C.</b></p></section>"
  }
];

// Pembahasan untuk siswa = pembahasan guru (field explain). Kunci peta adalah nomor soal.
export const EXPLAIN_SISWA = Object.fromEntries(QUESTIONS.map((q) => [String(q.n), q.explain]));
