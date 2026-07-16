const SUBJECTS = {
  matematika: {
    label: "Matematika ESPS",
    short: "Matematika",
    source: "Buku ESPS Erlangga diselaraskan dengan topik kelas 2 nasional.",
    lessons: [
      lesson("Bilangan Cacah sampai 100", "Core", "Membaca, menulis, membandingkan, mengurutkan, dan mengurai bilangan cacah sampai 100.", "Anak dapat menjelaskan puluhan dan satuan, memakai garis bilangan, serta membandingkan bilangan dua angka.", ["Nilai tempat", "Bandingkan bilangan", "Garis bilangan"], "Tulis 8 bilangan 0-100 dari kartu angka, lalu urutkan dari terkecil dan terbesar.", [
        qa("Angka 6 pada 64 bernilai ...", ["6", "60", "64", "4"], 1, "Pada 64, angka 6 ada di tempat puluhan, jadi bernilai 60."),
        qa("Bilangan terbesar adalah ...", ["38", "83", "73", "80"], 1, "83 lebih besar daripada 80, 73, dan 38."),
        qa("Urutan naik dari 45, 54, 39 adalah ...", ["39, 45, 54", "54, 45, 39", "45, 39, 54", "39, 54, 45"], 0, "Urutan naik dimulai dari bilangan paling kecil."),
        qa("70 + 5 = ...", ["57", "75", "705", "70"], 1, "70 + 5 membentuk 75.")
      ]),
      lesson("Tambah Kurang Bersusun", "Core", "Menjumlah dan mengurang bilangan dua sampai tiga angka dengan menyimpan atau meminjam.", "Anak teliti menaruh satuan di bawah satuan dan puluhan di bawah puluhan.", ["Tambah bersusun", "Kurang bersusun", "Cek ulang"], "Kerjakan 3 soal tambah dan 3 soal kurang di kertas kotak.", [
        qa("248 + 137 = ...", ["375", "385", "395", "405"], 1, "248 + 137 = 385."),
        qa("512 - 268 = ...", ["244", "254", "344", "354"], 0, "512 - 268 = 244."),
        qa("Hasil 476 + 89 adalah ...", ["555", "565", "575", "585"], 1, "476 + 89 = 565."),
        qa("900 - 451 = ...", ["449", "459", "549", "551"], 0, "900 - 451 = 449.")
      ]),
      lesson("Pengukuran dan Waktu", "Praktis", "Mengukur panjang, berat, waktu, dan membaca jadwal sederhana.", "Anak memilih satuan yang masuk akal dan menghitung durasi sederhana.", ["cm dan m", "kg dan g", "Jam dan menit"], "Ukur 3 benda dengan penggaris, lalu tulis mana yang paling panjang.", [
        qa("1 meter sama dengan ... cm.", ["10", "60", "100", "1000"], 2, "1 m = 100 cm."),
        qa("Belajar mulai 07.30 selesai 08.15. Lamanya ...", ["30 menit", "45 menit", "1 jam", "15 menit"], 1, "Dari 07.30 ke 08.15 adalah 45 menit."),
        qa("Benda yang paling tepat diukur dengan kilogram adalah ...", ["panjang pensil", "berat semangka", "lama tidur", "isi botol"], 1, "Berat semangka cocok diukur dengan kilogram."),
        qa("Panjang 45 cm lebih dekat dengan ...", ["panjang meja besar", "panjang penghapus", "panjang buku tulis", "tinggi rumah"], 2, "Buku tulis dapat mendekati puluhan cm.")
      ]),
      lesson("Data dan Diagram", "Lomba awal", "Membaca tabel, tally, dan diagram gambar sederhana.", "Anak dapat mengambil informasi dari data tanpa menebak.", ["Tabel", "Tally", "Picture graph"], "Buat tabel buah favorit anggota keluarga.", [
        qa("Tally |||| berarti jumlahnya ...", ["3", "4", "5", "6"], 1, "Ada empat garis tally."),
        qa("Jika apel 6 dan jeruk 9, buah yang lebih banyak adalah ...", ["apel", "jeruk", "sama", "tidak tahu"], 1, "9 lebih banyak daripada 6."),
        qa("Selisih 12 siswa suka bola dan 8 siswa suka renang adalah ...", ["2", "4", "8", "20"], 1, "12 - 8 = 4."),
        qa("Total data 7 kucing dan 5 kelinci adalah ...", ["2", "10", "12", "35"], 2, "7 + 5 = 12.")
      ])
    ]
  },
  math: {
    label: "Math Praxis SPC",
    short: "Math SPC",
    source: "Singapore Primary Mathematics P2: number, measurement, geometry, statistics, problem solving.",
    lessons: [
      lesson("Whole Numbers to 1000", "Core", "Place value, comparing numbers, and mental strategies in English math style.", "Anak memahami hundreds, tens, and ones.", ["Hundreds", "Tens", "Ones"], "Say 6 numbers in English, then write them in digits.", [
        qa("In 584, the digit 5 stands for ...", ["5", "50", "500", "580"], 2, "5 is in the hundreds place."),
        qa("Which number is smaller?", ["706", "760", "670", "607"], 3, "607 is the smallest."),
        qa("400 + 90 + 2 = ...", ["429", "492", "902", "4920"], 1, "400 + 90 + 2 = 492."),
        qa("The number after 699 is ...", ["690", "698", "700", "799"], 2, "After 699 comes 700.")
      ]),
      lesson("Multiplication and Division", "Core", "Equal groups, arrays, times tables 2, 3, 4, 5, and 10.", "Anak menghubungkan multiplication dengan division.", ["Equal groups", "Arrays", "Fact families"], "Draw 4 rows of 5 dots. Write the multiplication sentence.", [
        qa("4 groups of 5 = ...", ["9", "20", "25", "45"], 1, "4 x 5 = 20."),
        qa("24 divided by 3 = ...", ["6", "8", "9", "12"], 1, "3 x 8 = 24."),
        qa("Which is the same as 5 + 5 + 5 + 5?", ["5 x 3", "4 x 5", "5 + 4", "20 x 5"], 1, "There are 4 groups of 5."),
        qa("If 6 x 4 = 24, then 24 / 4 = ...", ["4", "5", "6", "8"], 2, "The related division fact is 24 / 4 = 6.")
      ]),
      lesson("Fractions, Money, Time", "Applied", "Halves, quarters, dollars/cents style thinking, and time duration.", "Anak bisa membaca soal dua langkah yang memakai satuan.", ["Half and quarter", "Money", "Time"], "Cut paper into halves and quarters, then label each part.", [
        qa("Which fraction is bigger?", ["1/2", "1/4", "They are equal", "Cannot compare"], 0, "A half is bigger than a quarter."),
        qa("Half of 18 is ...", ["6", "8", "9", "10"], 2, "18 divided by 2 is 9."),
        qa("$2 + $3 + $5 = ...", ["$8", "$9", "$10", "$11"], 2, "2 + 3 + 5 = 10."),
        qa("From 9.00 to 10.30 is ...", ["30 min", "1 h", "1 h 30 min", "2 h"], 2, "9.00 to 10.00 is 1 hour, then 30 minutes.")
      ]),
      lesson("Word Problems Model Method", "Lomba awal", "Memecah soal cerita dengan bar model sederhana.", "Anak tahu kapan memakai tambah, kurang, kali, atau bagi.", ["Read", "Draw", "Solve"], "Gambar bar model untuk soal: Ali has 12 more marbles than Ben.", [
        qa("Ben has 28 stickers. Ali has 15 more. Ali has ...", ["13", "33", "43", "53"], 2, "28 + 15 = 43."),
        qa("There are 6 bags. Each bag has 7 balls. Total balls ...", ["13", "36", "42", "49"], 2, "6 x 7 = 42."),
        qa("48 pencils are shared equally among 8 pupils. Each pupil gets ...", ["5", "6", "7", "8"], 1, "48 / 8 = 6."),
        qa("A rope is 90 cm. 35 cm is cut off. The rope left is ...", ["45 cm", "55 cm", "65 cm", "125 cm"], 1, "90 - 35 = 55 cm.")
      ])
    ]
  },
  math1: {
    label: "Math P1 Catch-up",
    short: "Math P1",
    source: "Primary 1 review path untuk menutup fondasi sebelum materi Math Primary 2.",
    lessons: [
      lesson("Solids", "Catch-up", "Mengenal 3D shapes: cube, cuboid, sphere, cylinder, cone, dan pyramid.", "Anak dapat menyebut nama solid, menghitung faces/edges/corners sederhana, dan memberi contoh benda nyata.", ["3D shapes", "Faces", "Real objects"], "Cari 5 benda di rumah. Cocokkan dengan cube, cuboid, sphere, cylinder, atau cone.", [
        qa("A ball has the shape of a ...", ["cube", "sphere", "cuboid", "cone"], 1, "A ball is shaped like a sphere."),
        qa("A dice is usually a ...", ["cube", "cylinder", "sphere", "pyramid"], 0, "A dice has 6 square faces, like a cube."),
        qa("A can of milk is close to a ...", ["cone", "cylinder", "cube", "pyramid"], 1, "A can has circular faces and a curved surface."),
        qa("A cuboid has ... rectangular faces.", ["2", "4", "6", "8"], 2, "A cuboid has 6 faces.")
      ]),
      lesson("Tessellations", "Catch-up", "Menyusun bentuk berulang tanpa celah dan tanpa tumpang tindih.", "Anak memahami pola ubin dan bentuk mana yang mudah menutup bidang.", ["Repeat pattern", "No gaps", "No overlaps"], "Gunakan kertas kotak. Warnai pola berulang dari persegi atau segitiga.", [
        qa("A tessellation has shapes with ...", ["many gaps", "no gaps", "only circles", "random spaces"], 1, "Tessellation covers a surface without gaps."),
        qa("Which shape tessellates easily on square paper?", ["circle", "square", "heart", "cloud"], 1, "Squares can tile a surface without gaps."),
        qa("If shapes overlap, it is ... tessellation.", ["a good", "not a proper", "always a", "a faster"], 1, "A tessellation should not overlap."),
        qa("A floor tile pattern is often an example of ...", ["temperature", "tessellation", "mass", "time"], 1, "Tiles often repeat and cover a surface.")
      ]),
      lesson("Numbers up to 100", "Foundation", "Membaca, menulis, membandingkan, dan mengurutkan bilangan sampai 100.", "Anak lancar tens and ones sebelum masuk numbers to 1000.", ["Tens and ones", "Compare", "Number line"], "Buat number line 0-100, lalu tandai 28, 54, 73, dan 91.", [
        qa("In 76, there are ... tens.", ["6", "7", "70", "76"], 1, "76 has 7 tens and 6 ones."),
        qa("Which number is greatest?", ["45", "54", "49", "50"], 1, "54 is the greatest."),
        qa("The number before 80 is ...", ["79", "81", "70", "89"], 0, "Before 80 comes 79."),
        qa("30 + 8 = ...", ["38", "83", "308", "30"], 0, "3 tens and 8 ones make 38.")
      ]),
      lesson("Addition and Subtraction within 100", "Foundation", "Menjumlah dan mengurang sampai 100 dengan mental math, number bond, dan cara bersusun sederhana.", "Anak menguasai operasi dasar sebelum soal cerita lebih panjang.", ["Number bonds", "Make ten", "Check with inverse"], "Latih 10 pasangan number bond untuk 20, lalu buat 3 soal cerita sendiri.", [
        qa("47 + 20 = ...", ["49", "57", "67", "77"], 2, "Adding 20 means adding 2 tens."),
        qa("83 - 30 = ...", ["50", "53", "63", "113"], 1, "83 - 30 = 53."),
        qa("28 + 7 = ...", ["34", "35", "36", "37"], 1, "28 + 2 = 30, then +5 = 35."),
        qa("60 - 18 = ...", ["32", "42", "48", "52"], 1, "60 - 18 = 42.")
      ]),
      lesson("Length", "Measurement", "Membandingkan panjang, mengukur dengan cm/m, dan memilih satuan yang tepat.", "Anak dapat membaca penggaris dan memakai kata longer/shorter.", ["Longer/shorter", "Centimetres", "Metres"], "Ukur pensil, buku, dan meja. Tulis dalam cm atau m.", [
        qa("A pencil is best measured in ...", ["cm", "kg", "litres", "degrees"], 0, "Small lengths are commonly measured in centimetres."),
        qa("1 m = ... cm.", ["10", "50", "100", "1000"], 2, "1 metre equals 100 centimetres."),
        qa("If ribbon A is 35 cm and ribbon B is 28 cm, A is ...", ["shorter", "longer", "heavier", "colder"], 1, "35 cm is longer than 28 cm."),
        qa("The height of a door is best measured in ...", ["mm only", "m", "kg", "minutes"], 1, "A door is tall enough to use metres.")
      ]),
      lesson("Mass", "Measurement", "Membandingkan berat benda dan memakai g/kg secara sederhana.", "Anak membedakan heavier/lighter dan memilih satuan massa.", ["Heavier/lighter", "Grams", "Kilograms"], "Bandingkan 4 benda di rumah. Urutkan dari paling ringan ke paling berat.", [
        qa("A watermelon is usually measured in ...", ["cm", "kg", "minutes", "degrees"], 1, "Heavy objects are often measured in kilograms."),
        qa("Which is likely lighter?", ["school bag", "eraser", "chair", "watermelon"], 1, "An eraser is usually lighter."),
        qa("1000 g = ... kg.", ["1", "10", "100", "1000"], 0, "1000 grams equal 1 kilogram."),
        qa("A balance scale helps compare ...", ["time", "mass", "temperature", "shape only"], 1, "A balance scale compares mass.")
      ]),
      lesson("Time", "Measurement", "Membaca jam tepat dan setengah jam, urutan kegiatan, dan durasi sederhana.", "Anak siap mengikuti soal waktu kelas 2 yang lebih panjang.", ["O'clock", "Half past", "Duration"], "Buat jadwal sore: makan, mandi, membaca, tidur. Tulis jamnya.", [
        qa("Half past 4 means ...", ["4.00", "4.15", "4.30", "5.30"], 2, "Half past 4 is 4.30."),
        qa("2 hours after 9.00 is ...", ["10.00", "11.00", "12.00", "9.30"], 1, "9.00 plus 2 hours is 11.00."),
        qa("Which comes first?", ["7.30", "8.00", "6.45", "7.00"], 2, "6.45 is the earliest time."),
        qa("1 hour = ... minutes.", ["30", "45", "60", "100"], 2, "1 hour has 60 minutes.")
      ]),
      lesson("Temperature", "Measurement", "Membaca suhu sederhana dan memakai kata hotter/colder.", "Anak memahami thermometer dan memilih keadaan panas/dingin dengan tepat.", ["Hotter/colder", "Thermometer", "Degrees Celsius"], "Lihat suhu cuaca hari ini. Tulis apakah terasa hot, warm, cool, atau cold.", [
        qa("Temperature tells us how ... something is.", ["heavy or light", "hot or cold", "long or short", "round or flat"], 1, "Temperature measures how hot or cold something is."),
        qa("A thermometer measures ...", ["mass", "time", "temperature", "length"], 2, "A thermometer is used to measure temperature."),
        qa("30°C is ... than 20°C.", ["colder", "hotter", "shorter", "lighter"], 1, "30°C is hotter than 20°C."),
        qa("Ice cream should be kept in a ... place.", ["hot", "warm", "cold", "boiling"], 2, "Ice cream needs a cold place so it does not melt.")
      ])
    ]
  },
  science: {
    label: "Science Praxis SPC",
    short: "Science",
    source: "Singapore Science inquiry approach: observe, classify, compare, predict, and explain.",
    lessons: [
      lesson("Living and Non-living Things", "Inquiry", "Mengamati ciri benda hidup dan benda tak hidup.", "Anak memakai bukti: tumbuh, butuh udara/air/makanan, berkembang biak.", ["Observe", "Classify", "Give evidence"], "Cari 5 benda di rumah. Kelompokkan living dan non-living.", [
        qa("Which is a living thing?", ["stone", "chair", "cat", "spoon"], 2, "A cat grows, needs food, and can reproduce."),
        qa("A plant is living because it ...", ["is green only", "can grow", "is in a pot", "is small"], 1, "Plants are living things because they grow and need air, water, and light."),
        qa("Which is non-living?", ["fish", "seedling", "book", "bird"], 2, "A book does not grow or need food."),
        qa("A good observation uses ...", ["guess only", "evidence", "copying", "magic"], 1, "Science answers should use evidence.")
      ]),
      lesson("Materials and Properties", "Core", "Mengenal bahan: plastic, wood, metal, glass, fabric, rubber.", "Anak memilih bahan sesuai sifatnya.", ["Hard/soft", "Waterproof", "Flexible"], "Tes 3 benda: apakah keras, lentur, atau tahan air?", [
        qa("A raincoat should be made from a material that is ...", ["waterproof", "fragile", "sweet", "heavy only"], 0, "Raincoat material should not let water pass through easily."),
        qa("Which material is usually transparent?", ["wood", "glass", "cloth", "rubber"], 1, "Glass is usually transparent."),
        qa("A metal spoon is useful because metal is ...", ["soft like cotton", "strong", "always light", "paper"], 1, "Metal is strong and suitable for spoons."),
        qa("Rubber bands can stretch because rubber is ...", ["flexible", "transparent", "magnetic", "edible"], 0, "Flexible materials can bend or stretch.")
      ]),
      lesson("Plants and Animals", "Inquiry", "Bagian tumbuhan, kebutuhan makhluk hidup, dan habitat sederhana.", "Anak menghubungkan struktur dengan fungsi.", ["Roots", "Leaves", "Habitat"], "Amati tanaman. Gambar akar/batang/daun dan tulis fungsinya.", [
        qa("Roots help a plant to ...", ["make sound", "absorb water", "fly", "read"], 1, "Roots absorb water and hold the plant in the soil."),
        qa("Leaves help plants make food using ...", ["light", "plastic", "metal", "sand only"], 0, "Leaves use light to help make food."),
        qa("A fish lives best in ...", ["water", "tree", "desert only", "book"], 0, "Fish are adapted to live in water."),
        qa("Animals need food because food gives ...", ["colour only", "energy", "numbers", "paper"], 1, "Food gives animals energy.")
      ]),
      lesson("Simple Experiments", "Lab", "Fair test sederhana: satu hal diubah, hal lain dibuat sama.", "Anak bisa membuat prediksi dan mencatat hasil.", ["Predict", "Fair test", "Record"], "Masukkan benda kecil ke air. Prediksi float/sink, lalu catat hasilnya.", [
        qa("Before testing, a scientist may make a ...", ["prediction", "shopping list", "song", "secret"], 0, "A prediction is a sensible guess before testing."),
        qa("In a fair test, we should change ... variable at a time.", ["one", "three", "many", "all"], 0, "Changing one variable makes the test fairer."),
        qa("If a pencil floats and a coin sinks, we should record it in a ...", ["table", "pillow", "snack", "door"], 0, "A table helps record results clearly."),
        qa("Science conclusion should match the ...", ["evidence", "favourite colour", "loudest friend", "longest word"], 0, "A conclusion should be based on evidence.")
      ])
    ]
  },
  english: {
    label: "WOW with English",
    short: "WOW English",
    source: "Aligned to WOW with English public product notes: English as a Foreign Language, Cambridge standards plus Singapore approach, Learn-Try-Apply, explicit grammar/vocabulary, speaking, and writing support. Exact Grade 2 unit order should be confirmed from the school book contents page.",
    lessons: [
      lesson("Reading and Viewing: Who, What, Where, Why", "Core", "Membaca dan melihat teks pendek untuk memahami makna literal dan inferens sederhana.", "Anak dapat menjawab who, what, where, when, why dengan bukti dari teks/gambar.", ["Question words", "Details", "Evidence"], "Read a short storybook page. Answer who, what, where, and why using clues.", [
        qa("Tom packed an umbrella because the sky was dark. Why did Tom pack it?", ["He was hungry", "It might rain", "He lost a book", "It was sunny"], 1, "A dark sky suggests rain."),
        qa("In 'The puppy ran under the table', who ran?", ["the table", "the puppy", "the room", "the book"], 1, "The puppy is the one doing the action."),
        qa("A main idea tells us ...", ["one tiny detail", "what the text is mostly about", "only the last word", "a page number"], 1, "The main idea is what the text is mostly about."),
        qa("Where question asks about ...", ["place", "person", "reason", "time"], 0, "Where asks about a place.")
      ]),
      lesson("Vocabulary Builder", "Core", "Menguatkan kata sifat, kata kerja, sinonim sederhana, dan lawan kata.", "Anak memakai kata yang lebih tepat dalam kalimat.", ["Adjectives", "Verbs", "Opposites"], "Choose 5 objects and describe each with two adjectives.", [
        qa("The opposite of 'hot' is ...", ["warm", "cold", "big", "fast"], 1, "Cold is the opposite of hot."),
        qa("Which word is an action?", ["jump", "blue", "table", "soft"], 0, "Jump is a verb/action word."),
        qa("A better adjective for 'very big' is ...", ["tiny", "huge", "thin", "slow"], 1, "Huge means very big."),
        qa("Choose the describing word: 'The red ball bounced.'", ["red", "ball", "bounced", "the"], 0, "Red describes the ball.")
      ]),
      lesson("Grammar and Sentences", "Core", "Capital letters, full stops, nouns, verbs, and simple tenses.", "Anak menulis kalimat lengkap yang jelas.", ["Nouns", "Verbs", "Punctuation"], "Write 4 sentences about your holiday. Check capital letters and full stops.", [
        qa("Which sentence is correct?", ["i like math.", "I like math.", "I like math", "i Like Math."], 1, "A sentence starts with a capital letter and ends with a full stop."),
        qa("In 'Sara reads a book', the verb is ...", ["Sara", "reads", "a", "book"], 1, "Reads is the action."),
        qa("The plural of 'box' is ...", ["boxs", "boxies", "boxes", "box"], 2, "Box becomes boxes."),
        qa("Yesterday, I ... to school.", ["walk", "walked", "walking", "walks"], 1, "Yesterday uses past tense: walked.")
      ]),
      lesson("Speaking and Representing", "Oral", "Berbicara jelas, runtut, dan percaya diri untuk menceritakan pengalaman atau menjelaskan gambar.", "Anak dapat menyusun ide sebelum berbicara dan memakai suara yang jelas.", ["Plan", "Speak clearly", "Share"], "Tell a 3-sentence story: beginning, middle, ending.", [
        qa("A story usually has ...", ["beginning, middle, ending", "only numbers", "only a title", "no order"], 0, "A clear story has a beginning, middle, and ending."),
        qa("Which connector shows order?", ["first", "because", "under", "green"], 0, "First helps show order."),
        qa("A good speaking voice should be ...", ["clear", "hidden", "too fast", "silent"], 0, "A clear voice helps listeners understand."),
        qa("Which sentence adds detail?", ["I saw a bird.", "I saw a small yellow bird on the fence.", "Bird.", "Saw."], 1, "It gives size, colour, and place details.")
      ])
    ]
  }
};

addDetailedLessons();

const PLAN = buildSemesterPlan();

function lesson(title, level, concept, target, skills, practice, questions) {
  return { title, level, concept, target, skills, practice, questions };
}

function qa(text, choices, correct, explain) {
  return { text, choices, correct, explain };
}

function addDetailedLessons() {
  SUBJECTS.matematika.lessons.push(
    lesson("Perkalian dan Pembagian Dasar", "Core", "Memahami perkalian sebagai penjumlahan berulang dan pembagian sebagai berbagi sama banyak.", "Anak lancar tabel 2, 3, 4, 5, dan 10 serta tahu hubungan perkalian-pembagian.", ["Kelompok sama", "Tabel perkalian", "Pembagian"], "Susun 24 benda menjadi beberapa kelompok sama banyak, lalu tulis 2 kalimat perkalian dan 2 kalimat pembagian.", [
      qa("6 kelompok berisi 4 benda. Jumlah benda adalah ...", ["10", "20", "24", "30"], 2, "6 x 4 = 24."),
      qa("35 : 5 = ...", ["5", "6", "7", "8"], 2, "5 x 7 = 35."),
      qa("4 + 4 + 4 + 4 + 4 sama dengan ...", ["4 x 4", "5 x 4", "5 + 5", "20 x 4"], 1, "Ada 5 kelompok berisi 4."),
      qa("Jika 8 x 3 = 24, maka 24 : 3 = ...", ["3", "6", "8", "12"], 2, "Fakta kebalikannya adalah 24 : 3 = 8.")
    ]),
    lesson("Pecahan Sederhana", "Core", "Mengenal 1/2, 1/3, 1/4 sebagai bagian sama besar dari benda atau kumpulan.", "Anak dapat membandingkan pecahan sederhana dan mencari bagian dari jumlah kecil.", ["Bagian sama", "Setengah", "Seperempat"], "Lipat kertas menjadi 2 dan 4 bagian sama, lalu warnai satu bagian.", [
      qa("1/4 artinya 1 dari ... bagian sama besar.", ["2", "3", "4", "5"], 2, "Seperempat adalah 1 dari 4 bagian sama besar."),
      qa("Mana yang lebih besar?", ["1/2", "1/4", "Sama", "Tidak bisa"], 0, "Setengah lebih besar dari seperempat."),
      qa("1/2 dari 16 adalah ...", ["4", "6", "8", "10"], 2, "16 : 2 = 8."),
      qa("1/4 dari 20 adalah ...", ["4", "5", "10", "16"], 1, "20 : 4 = 5.")
    ]),
    lesson("Uang dan Kembalian", "Praktis", "Menjumlah harga barang dan menghitung sisa uang atau kembalian.", "Anak membaca soal uang dengan teliti dan memakai rupiah dengan benar.", ["Harga", "Total", "Kembalian"], "Buat toko kecil berisi 5 barang dan harga. Latih membeli 2 barang.", [
      qa("Rp4.000 + Rp7.500 = ...", ["Rp10.500", "Rp11.000", "Rp11.500", "Rp12.500"], 2, "4.000 + 7.500 = 11.500."),
      qa("Bayar Rp20.000 untuk barang Rp13.000. Kembalian ...", ["Rp5.000", "Rp6.000", "Rp7.000", "Rp8.000"], 2, "20.000 - 13.000 = 7.000."),
      qa("3 pensil masing-masing Rp2.000. Total ...", ["Rp5.000", "Rp6.000", "Rp8.000", "Rp9.000"], 1, "3 x 2.000 = 6.000."),
      qa("Uang Rp15.000 dipakai Rp6.500. Sisa ...", ["Rp7.500", "Rp8.500", "Rp9.500", "Rp10.500"], 1, "15.000 - 6.500 = 8.500.")
    ]),
    lesson("Bangun Datar dan Bangun Ruang", "Visual", "Mengenal sisi, sudut, pola bentuk, serta contoh benda ruang.", "Anak membedakan persegi, persegi panjang, segitiga, lingkaran, kubus, balok, bola, tabung.", ["Sisi dan sudut", "Bangun datar", "Bangun ruang"], "Gambar 4 bangun datar dan cari 4 benda ruang di rumah.", [
      qa("Bangun datar yang memiliki 3 sisi adalah ...", ["persegi", "segitiga", "lingkaran", "balok"], 1, "Segitiga memiliki 3 sisi."),
      qa("Bola termasuk bangun ...", ["datar", "ruang", "garis", "sudut"], 1, "Bola adalah bangun ruang."),
      qa("Persegi memiliki ... sisi sama panjang.", ["2", "3", "4", "5"], 2, "Persegi memiliki 4 sisi sama panjang."),
      qa("Kaleng susu berbentuk seperti ...", ["tabung", "kubus", "bola", "kerucut"], 0, "Kaleng mirip tabung.")
    ])
  );

  SUBJECTS.math.lessons.push(
    lesson("Addition and Subtraction to 1000", "Core", "Add and subtract 3-digit numbers using place value and regrouping.", "Learner can solve two-step word problems with units.", ["Place value", "Regrouping", "Word problems"], "Make 4 vertical sums: two additions and two subtractions with 3-digit numbers.", [
      qa("356 + 278 = ...", ["624", "634", "644", "654"], 1, "356 + 278 = 634."),
      qa("804 - 359 = ...", ["435", "445", "455", "465"], 1, "804 - 359 = 445."),
      qa("A shop has 245 red pens and 168 blue pens. Total pens ...", ["403", "413", "423", "433"], 1, "245 + 168 = 413."),
      qa("There are 700 stickers. 286 are used. Stickers left ...", ["404", "414", "424", "514"], 1, "700 - 286 = 414.")
    ]),
    lesson("Length, Mass, and Volume", "Measurement", "Use m/cm, kg/g, and litre/ml to solve practical measurement questions.", "Learner chooses suitable units and compares measurements.", ["Length", "Mass", "Volume"], "Measure one length, estimate one mass, and compare two bottle capacities.", [
      qa("A bottle of water is best measured in ...", ["cm", "kg", "litres", "minutes"], 2, "Capacity is measured in litres or millilitres."),
      qa("2 m 30 cm = ... cm.", ["32", "203", "230", "300"], 2, "2 m = 200 cm; 200 + 30 = 230 cm."),
      qa("Which is heavier?", ["900 g", "1 kg", "500 g", "90 g"], 1, "1 kg = 1000 g, which is heavier than 900 g."),
      qa("A jug has 1 litre. A cup has 250 ml. Four cups make ...", ["500 ml", "750 ml", "1 litre", "2 litres"], 2, "250 ml x 4 = 1000 ml = 1 litre.")
    ]),
    lesson("Time to 5 Minutes", "Measurement", "Read time to 5-minute intervals and calculate simple duration.", "Learner reads analogue/digital time and solves schedule problems.", ["Analogue clock", "5 minutes", "Duration"], "Draw a clock showing 3.25, 6.40, and 8.55.", [
      qa("The minute hand on 3 means ... minutes.", ["3", "10", "15", "30"], 2, "Each number is 5 minutes; 3 x 5 = 15."),
      qa("From 2.15 to 3.00 is ...", ["35 min", "45 min", "50 min", "1 h"], 1, "2.15 to 3.00 is 45 minutes."),
      qa("10 minutes after 7.50 is ...", ["7.60", "8.00", "8.10", "7.40"], 1, "7.50 plus 10 minutes is 8.00."),
      qa("Which time is latest?", ["4.05", "4.50", "4.15", "4.45"], 1, "4.50 is the latest.")
    ]),
    lesson("Shapes, Patterns, and Graphs", "Visual", "Recognise 2D/3D shapes, repeating patterns, and picture graphs.", "Learner interprets visual information accurately.", ["2D and 3D", "Patterns", "Graphs"], "Create a repeating shape pattern and a small picture graph of family snacks.", [
      qa("Cube, cuboid, cone are ... shapes.", ["2D", "3D", "flat", "lines"], 1, "They are solid 3D shapes."),
      qa("Pattern: circle, square, circle, square, ... Next is ...", ["circle", "triangle", "square", "star"], 0, "The pattern repeats circle, square."),
      qa("If one picture means 2 pupils and there are 4 pictures, pupils = ...", ["4", "6", "8", "10"], 2, "4 pictures x 2 pupils = 8 pupils."),
      qa("A rectangle has ... sides.", ["2", "3", "4", "5"], 2, "A rectangle has 4 sides.")
    ])
  );

  SUBJECTS.science.lessons.push(
    lesson("Science Process Skills", "Inquiry", "Observe, compare, classify, measure, predict, and communicate findings.", "Anak memakai keterampilan proses sains sebelum menjawab konsep.", ["Observe", "Compare", "Communicate"], "Amati dua benda. Tulis 2 persamaan dan 2 perbedaan.", [
      qa("To compare two leaves, we look for ...", ["only names", "similarities and differences", "prices", "stories"], 1, "Compare means finding similarities and differences."),
      qa("A table is useful to ... results.", ["hide", "record", "erase", "guess"], 1, "Tables help record results clearly."),
      qa("A prediction is made ... an experiment.", ["before", "after only", "never", "one year after"], 0, "A prediction is made before testing."),
      qa("A fair test changes ... thing at a time.", ["one", "all", "five", "no"], 0, "A fair test changes one variable at a time.")
    ]),
    lesson("Cycles Around Us", "Concept", "Mengenal siklus sederhana seperti life cycle dan day-night routine.", "Anak dapat mengurutkan tahap dalam siklus sederhana.", ["Life cycle", "Order", "Repeat"], "Gambar siklus: seed, seedling, plant, flower/fruit.", [
      qa("A plant life cycle may start from a ...", ["stone", "seed", "book", "spoon"], 1, "Many plants grow from seeds."),
      qa("A cycle is something that ...", ["repeats", "stops forever", "has no order", "is always square"], 0, "A cycle repeats."),
      qa("After a seedling grows, it becomes a bigger ...", ["plant", "chair", "cloud", "metal"], 0, "A seedling grows into a plant."),
      qa("Day and night happen in a repeating ...", ["cycle", "mass", "material", "shape"], 0, "Day and night repeat in a cycle.")
    ]),
    lesson("Light, Heat, and Simple Energy", "Concept", "Mengenal sumber cahaya, panas, dan penggunaan energi sederhana.", "Anak membedakan source of light dan benda yang hanya memantulkan cahaya.", ["Light source", "Heat", "Energy use"], "Cari 3 sumber cahaya di rumah dan 2 benda yang terasa hangat karena energi.", [
      qa("Which is a source of light?", ["moon", "mirror", "lamp", "book"], 2, "A lamp gives out its own light."),
      qa("The Sun gives us light and ...", ["heat", "plastic", "cloth", "sound only"], 0, "The Sun gives light and heat."),
      qa("A shadow forms when light is ...", ["blocked", "eaten", "weighed", "frozen"], 0, "An object blocks light to make a shadow."),
      qa("A fan needs ... to work.", ["electricity", "sand", "paper", "soil"], 0, "A fan uses electrical energy.")
    ]),
    lesson("Body and Senses", "Inquiry", "Mengenal pancaindra dan cara mengamati dengan aman.", "Anak tahu fungsi mata, telinga, hidung, lidah, kulit dan batas keselamatan.", ["Senses", "Safety", "Function"], "Pilih benda aman. Catat apa yang bisa dilihat, disentuh, dan didengar.", [
      qa("We use our eyes to ...", ["hear", "see", "smell", "taste"], 1, "Eyes are used to see."),
      qa("We should not taste unknown substances because it may be ...", ["unsafe", "funny", "square", "heavy"], 0, "Unknown substances may be unsafe."),
      qa("Skin helps us feel ...", ["rough and smooth", "numbers", "grammar", "money"], 0, "Skin helps us feel texture and temperature."),
      qa("Ears help us detect ...", ["light", "sound", "mass", "length"], 1, "Ears detect sound.")
    ])
  );

  SUBJECTS.english.lessons.push(
    lesson("Listening and Viewing Closely", "Core", "Mendengarkan dan melihat teks/gambar/video pendek dengan sikap positif, lalu menangkap kata kunci dan informasi utama.", "Anak dapat mendengar instruksi pendek, mengenali kata kunci, dan memberi respons yang tepat.", ["Listen attentively", "Key words", "Respond"], "Listen to a short instruction from a parent, then repeat the key words and do the action.", [
      qa("When listening, we should ...", ["talk loudly", "look away", "pay attention", "run around"], 2, "Good listening starts with paying attention."),
      qa("In 'Please put the red book on the table', the object is ...", ["red", "book", "table", "please"], 1, "The object to put is the book."),
      qa("A key word helps us understand ...", ["the important idea", "only the last letter", "nothing", "the page colour"], 0, "Key words carry important meaning."),
      qa("If we do not understand an instruction, we can ...", ["guess wildly", "ask politely", "ignore it", "shout"], 1, "Asking politely helps clarify meaning.")
    ]),
    lesson("Word Recognition and Reading Fluency", "Reading", "Mengenali kata umum, membaca dengan akurat, dan mulai membaca lancar dengan intonasi sederhana.", "Anak dapat membaca kalimat pendek tanpa mengeja semua kata satu per satu.", ["Sight words", "Accuracy", "Fluency"], "Read 5 short sentences aloud. Mark words you can read quickly.", [
      qa("Which is a common sight word?", ["the", "xqz", "blorf", "zzp"], 0, "The is a common sight word."),
      qa("Reading fluency means reading ...", ["accurately and smoothly", "with eyes closed", "only one word", "backwards"], 0, "Fluency means accurate and smooth reading."),
      qa("A full stop tells us to ...", ["pause", "shout", "skip", "draw"], 0, "A full stop shows the end of a sentence."),
      qa("Which sentence is easier to read clearly?", ["The cat sat.", "Cat the sat", "Sat cat the", "The sat cat"], 0, "The words are in a clear order.")
    ]),
    lesson("Phonics and Spelling", "Core", "Practise common sounds, blends, and spelling patterns for reading fluency.", "Learner can decode and spell common Primary 2 words.", ["Sounds", "Blends", "Spelling"], "Pick 8 words from a storybook and group them by beginning sound.", [
      qa("Which word starts with the same sound as 'ship'?", ["shop", "cap", "thin", "map"], 0, "Ship and shop start with /sh/."),
      qa("Choose the word with 'ch'.", ["chair", "share", "thin", "phone"], 0, "Chair starts with ch."),
      qa("Which is spelled correctly?", ["becos", "because", "becaus", "becuase"], 1, "Because is the correct spelling."),
      qa("The word 'play' has the blend ...", ["pl", "sh", "th", "ch"], 0, "Play starts with pl.")
    ]),
    lesson("Handwriting, Spelling, and Editing", "Writing Mechanics", "Menulis rapi, memakai ejaan umum dengan benar, serta mengecek capital letter, spacing, dan full stop.", "Anak dapat menyalin dan menulis kalimat pendek yang mudah dibaca.", ["Handwriting", "Spelling", "Editing"], "Copy 4 sentences neatly, then circle capital letters and full stops.", [
      qa("A sentence should begin with ...", ["a capital letter", "a comma", "a number only", "no space"], 0, "A sentence begins with a capital letter."),
      qa("Which needs a full stop?", ["I like cats", "Wow!", "Where are you?", "Stop!"], 0, "I like cats is a statement and needs a full stop."),
      qa("When editing, we check ...", ["capital letters and punctuation", "only colour", "only page number", "nothing"], 0, "Editing checks spelling, punctuation, and clarity."),
      qa("Which word is spelled correctly?", ["frend", "friend", "freind", "friand"], 1, "Friend is the correct spelling.")
    ]),
    lesson("Prepositions and Connectors", "Grammar", "Use in, on, under, beside, because, and, but to make clearer sentences.", "Learner writes sentences that show place and reason.", ["Prepositions", "Because", "And/but"], "Write 5 sentences using in, on, under, beside, and because.", [
      qa("The cat is ___ the table.", ["under", "quickly", "blue", "jump"], 0, "Under shows place."),
      qa("I wore a raincoat ___ it was raining.", ["and", "because", "but", "under"], 1, "Because gives a reason."),
      qa("Choose a connector: I like apples ___ oranges.", ["in", "and", "under", "beside"], 1, "And joins similar ideas."),
      qa("The book is ___ the shelf.", ["on", "run", "happy", "because"], 0, "On shows position.")
    ]),
    lesson("Comprehension Skills", "Reading", "Find main idea, sequence events, infer simple feelings, and use text evidence.", "Learner answers questions using clues from the passage.", ["Sequence", "Infer", "Evidence"], "Read a short paragraph and underline the clue for each answer.", [
      qa("If a character smiles and claps, she is probably ...", ["sad", "happy", "sleepy", "angry"], 1, "Smiling and clapping are clues for happiness."),
      qa("Which word shows order?", ["then", "blue", "chair", "soft"], 0, "Then shows sequence."),
      qa("Evidence means ...", ["a clue from the text", "a random guess", "a drawing only", "a title only"], 0, "Evidence is a clue that supports an answer."),
      qa("The main idea is what the text is ... about.", ["mostly", "never", "lastly", "loudly"], 0, "Main idea is what it is mostly about.")
    ]),
    lesson("Paragraph Writing", "Writing", "Plan and write short paragraphs with topic sentence, details, and closing.", "Learner writes a clear 4-5 sentence paragraph.", ["Topic sentence", "Details", "Closing"], "Write one paragraph about your favourite school subject.", [
      qa("A topic sentence tells ...", ["the main idea", "only the date", "a spelling list", "a random word"], 0, "A topic sentence tells the main idea."),
      qa("Details should ... the topic sentence.", ["support", "hide", "erase", "replace"], 0, "Details support the topic sentence."),
      qa("A paragraph is made of ...", ["sentences about one idea", "only numbers", "unrelated words", "only punctuation"], 0, "A paragraph has related sentences about one idea."),
      qa("Which is a better closing?", ["That is why I enjoy Science.", "Book table run.", "Because.", "The and is."], 0, "It closes the paragraph clearly.")
    ]),
    lesson("Simple Text Types: Recount and Instructions", "Writing", "Mengenal teks sederhana untuk menceritakan pengalaman dan memberi instruksi berurutan.", "Anak dapat memakai first, next, then, finally untuk menyusun urutan.", ["Recount", "Instructions", "Sequence"], "Write 4 steps for brushing teeth using first, next, then, finally.", [
      qa("A recount tells about ...", ["something that happened", "only a shopping price", "a random list", "a shape"], 0, "A recount tells an experience or event."),
      qa("Which word helps sequence?", ["finally", "green", "soft", "under"], 0, "Finally shows order."),
      qa("An instruction should be ...", ["clear and in order", "hidden", "mixed up", "only one letter"], 0, "Instructions should be clear and ordered."),
      qa("Which is an instruction?", ["Wash your hands.", "The sky is blue.", "I am happy.", "My cat is cute."], 0, "Wash your hands tells someone what to do.")
    ])
  );
  const englishOrder = [
    "Listening and Viewing Closely",
    "Word Recognition and Reading Fluency",
    "Phonics and Spelling",
    "Reading and Viewing: Who, What, Where, Why",
    "Vocabulary Builder",
    "Grammar and Sentences",
    "Prepositions and Connectors",
    "Speaking and Representing",
    "Handwriting, Spelling, and Editing",
    "Comprehension Skills",
    "Paragraph Writing",
    "Simple Text Types: Recount and Instructions"
  ];
  SUBJECTS.english.lessons.sort((a, b) => englishOrder.indexOf(a.title) - englishOrder.indexOf(b.title));
  const englishThemes = [
    { name: "At School", context: "Theme: classroom routines, friends, teachers, instructions, and school objects.", vocab: "school words" },
    { name: "In the Park", context: "Theme: outdoor play, park signs, actions, places, and safety.", vocab: "park words" },
    { name: "At the Zoo", context: "Theme: animals, habitats, descriptions, and caring for living things.", vocab: "animal words" },
    { name: "My Family and Home", context: "Theme: family members, rooms, daily routines, and helping at home.", vocab: "home words" },
    { name: "Food and Health", context: "Theme: food, meals, healthy habits, likes, and polite requests.", vocab: "food words" },
    { name: "Weather and Clothes", context: "Theme: weather, seasons, clothes, feelings, and suitable choices.", vocab: "weather words" },
    { name: "Around Town", context: "Theme: places, directions, transport, signs, and simple maps.", vocab: "place words" },
    { name: "Celebrations", context: "Theme: birthdays, festivals, invitations, cards, and greetings.", vocab: "celebration words" },
    { name: "Stories and Feelings", context: "Theme: characters, feelings, problems, events, and endings.", vocab: "feeling words" },
    { name: "Helping Our World", context: "Theme: plants, animals, recycling, kindness, and responsible actions.", vocab: "care words" },
    { name: "My Hobbies", context: "Theme: games, sports, music, art, and personal preferences.", vocab: "hobby words" },
    { name: "Making Things", context: "Theme: instructions, materials, steps, and sequencing.", vocab: "instruction words" }
  ];
  SUBJECTS.english.lessons.forEach((lesson, index) => {
    const theme = englishThemes[index % englishThemes.length];
    lesson.skillTitle = lesson.title;
    lesson.theme = theme.name;
    lesson.title = `${theme.name}: ${lesson.skillTitle}`;
    lesson.concept = `${theme.context} ${lesson.concept}`;
    lesson.target = `${lesson.target} Tema sementara ini membantu latihan vocabulary, sentence patterns, reading/viewing, speaking, dan writing dalam konteks nyata sampai daftar isi WOW with English Grade 2 bisa dicocokkan.`;
    lesson.skills = [theme.vocab, ...lesson.skills].slice(0, 3);
    lesson.practice = `${lesson.practice} Use the theme "${theme.name}" so the practice feels like a real unit.`;
  });
}

function buildSemesterPlan() {
  const order = ["math1", "matematika", "math", "science", "english"];
  const maxLessons = Math.max(...order.map((subject) => SUBJECTS[subject].lessons.length));
  const plan = [];
  for (let index = 0; index < maxLessons; index += 1) {
    order.forEach((subject) => {
      if (SUBJECTS[subject].lessons[index]) {
        plan.push([subject, index]);
      }
    });
  }
  return plan;
}

const state = {
  day: 0,
  subject: PLAN[0][0],
  lessonIndex: PLAN[0][1],
  qIndex: 0,
  score: 0,
  answered: false,
  assessmentType: "ph1",
  assessmentQIndex: 0,
  assessmentScore: 0,
  assessmentAnswered: false,
  progress: JSON.parse(localStorage.getItem("academy4Progress") || "{}"),
  reflections: JSON.parse(localStorage.getItem("academy4Reflections") || "[]")
};

const el = {
  totalStars: document.querySelector("#totalStars"),
  resetBtn: document.querySelector("#resetBtn"),
  subjectButtons: [...document.querySelectorAll(".subject")],
  dayGrid: document.querySelector("#dayGrid"),
  subjectLabel: document.querySelector("#subjectLabel"),
  lessonTitle: document.querySelector("#lessonTitle"),
  lessonLevel: document.querySelector("#lessonLevel"),
  conceptText: document.querySelector("#conceptText"),
  targetText: document.querySelector("#targetText"),
  selfStudy: document.querySelector("#selfStudy"),
  skillCards: document.querySelector("#skillCards"),
  mindMap: document.querySelector("#mindMap"),
  lessonIllustration: document.querySelector("#lessonIllustration"),
  illustrationCaption: document.querySelector("#illustrationCaption"),
  tabs: {
    learn: document.querySelector("#learnTab"),
    mind: document.querySelector("#mindTab"),
    quiz: document.querySelector("#quizTab"),
    practice: document.querySelector("#practiceTab"),
    assessment: document.querySelector("#assessmentTab"),
    source: document.querySelector("#sourceTab")
  },
  panels: {
    learn: document.querySelector("#learnPanel"),
    mind: document.querySelector("#mindPanel"),
    quiz: document.querySelector("#quizPanel"),
    practice: document.querySelector("#practicePanel"),
    assessment: document.querySelector("#assessmentPanel"),
    source: document.querySelector("#sourcePanel")
  },
  quizCount: document.querySelector("#quizCount"),
  quizScore: document.querySelector("#quizScore"),
  quizVisual: document.querySelector("#quizVisual"),
  questionText: document.querySelector("#questionText"),
  choices: document.querySelector("#choices"),
  feedback: document.querySelector("#feedback"),
  nextQuestionBtn: document.querySelector("#nextQuestionBtn"),
  finishLessonBtn: document.querySelector("#finishLessonBtn"),
  practiceText: document.querySelector("#practiceText"),
  reflectionInput: document.querySelector("#reflectionInput"),
  saveReflectionBtn: document.querySelector("#saveReflectionBtn"),
  reflectionList: document.querySelector("#reflectionList"),
  assessmentTypes: [...document.querySelectorAll(".assessment-type")],
  assessmentIntro: document.querySelector("#assessmentIntro"),
  assessmentCount: document.querySelector("#assessmentCount"),
  assessmentScore: document.querySelector("#assessmentScore"),
  assessmentVisual: document.querySelector("#assessmentVisual"),
  assessmentQuestion: document.querySelector("#assessmentQuestion"),
  assessmentChoices: document.querySelector("#assessmentChoices"),
  assessmentFeedback: document.querySelector("#assessmentFeedback"),
  nextAssessmentBtn: document.querySelector("#nextAssessmentBtn"),
  restartAssessmentBtn: document.querySelector("#restartAssessmentBtn")
};

function currentLesson() {
  return SUBJECTS[state.subject].lessons[state.lessonIndex];
}

function save() {
  localStorage.setItem("academy4Progress", JSON.stringify(state.progress));
  localStorage.setItem("academy4Reflections", JSON.stringify(state.reflections));
}

function renderStats() {
  const stars = Object.values(state.progress).reduce((sum, item) => sum + (item.stars || 0), 0);
  el.totalStars.textContent = stars;
}

function renderPlan() {
  el.dayGrid.innerHTML = "";
  PLAN.forEach(([subjectKey, lessonIndex], index) => {
    const subj = SUBJECTS[subjectKey];
    const item = subj.lessons[lessonIndex];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "day-btn";
    if (index === state.day) btn.classList.add("active");
    if (state.progress[index]?.done) btn.classList.add("done");
    btn.innerHTML = `
      <span class="day-no">${index + 1}</span>
      <span class="day-text"><strong>${subj.short}</strong><span>${item.title}</span></span>
      <span>${state.progress[index]?.done ? "OK" : ""}</span>
    `;
    btn.addEventListener("click", () => selectDay(index));
    el.dayGrid.appendChild(btn);
  });
}

function selectDay(dayIndex) {
  const [subject, lessonIndex] = PLAN[dayIndex];
  state.day = dayIndex;
  state.subject = subject;
  state.lessonIndex = lessonIndex;
  resetQuiz();
  resetAssessment();
  setPanel("learn");
  render();
}

function selectSubject(subject) {
  state.subject = subject;
  state.lessonIndex = 0;
  state.day = PLAN.findIndex(([key]) => key === subject);
  resetQuiz();
  resetAssessment();
  setPanel("learn");
  render();
}

function renderSubjectButtons() {
  el.subjectButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.subject === state.subject);
  });
}

function renderLesson() {
  const subj = SUBJECTS[state.subject];
  const lesson = currentLesson();
  el.subjectLabel.textContent = subj.label;
  el.lessonTitle.textContent = lesson.title;
  el.lessonLevel.textContent = lesson.level;
  el.conceptText.textContent = lesson.concept;
  el.targetText.textContent = lesson.target;
  el.practiceText.textContent = lesson.practice;
  renderSelfStudy();
  el.skillCards.innerHTML = lesson.skills.map((skill, index) => `
    <article class="skill">
      <b>${index + 1}. ${skill}</b>
      <p>${skillHint(skill)}</p>
    </article>
  `).join("");
  renderMindMap();
  renderIllustration();
}

function renderSelfStudy() {
  const lesson = currentLesson();
  const guide = studyGuideFor(lesson);
  const themeBlock = lesson.theme ? `
    <div class="worked-example theme-example">
      <b>Provisional WOW-Style Theme: ${lesson.theme}</b>
      <p>Belajar English melalui tema ini dengan alur Learn-Try-Apply: kumpulkan 8-10 kosakata tema, baca teks/gambar pendek, latih sentence pattern, lalu tulis atau ceritakan 3-5 kalimat. Nanti tema ini bisa diganti persis mengikuti daftar isi buku WOW with English.</p>
    </div>
  ` : "";
  el.selfStudy.innerHTML = `
    <article class="study-main">
      <h3>Materi Mandiri</h3>
      <p>${guide.explain}</p>
      ${themeBlock}
      <div class="worked-example">
        <b>Contoh dikerjakan</b>
        <p>${guide.example}</p>
      </div>
    </article>
    <aside class="study-side">
      <h3>Kata Kunci</h3>
      <div class="keyword-row">${guide.keywords.map((item) => `<span class="keyword">${item}</span>`).join("")}</div>
      <h3>Langkah Belajar</h3>
      <ol class="study-list">${guide.steps.map((item) => `<li>${item}</li>`).join("")}</ol>
      <h3>Sudah Menguasai Jika...</h3>
      <ul class="study-list">${guide.mastery.map((item) => `<li>${item}</li>`).join("")}</ul>
    </aside>
  `;
}

function studyGuideFor(lesson) {
  const title = lesson.title.toLowerCase();
  const base = {
    explain: `${lesson.concept} Pelajari pelan-pelan dengan membaca contoh, menggambar bila perlu, lalu kerjakan soal pendek sebelum masuk soal cerita.`,
    example: `Ambil satu soal dari kuis. Tulis informasi penting, pilih operasi atau konsep yang cocok, kerjakan, lalu cek jawaban dengan cara lain.`,
    keywords: lesson.skills,
    steps: ["Baca konsep inti sampai paham.", "Salin satu contoh di buku latihan.", "Kerjakan 3 soal mudah, lalu 2 soal cerita.", "Tulis satu kesalahan yang perlu dihindari."],
    mastery: ["Bisa menjelaskan konsep dengan kata sendiri.", "Bisa mengerjakan soal tanpa menebak.", "Bisa memperbaiki kesalahan setelah melihat pembahasan."]
  };
  const guides = [
    {
      match: ["bilangan cacah sampai 100"],
      explain: "Bilangan cacah sampai 100 dipahami dengan puluhan dan satuan. Anak belajar membaca bilangan, menulis lambang bilangan, mengurai bilangan, membandingkan, dan mengurutkan.",
      example: "64 terdiri dari 6 puluhan dan 4 satuan. Nilainya 60 + 4. Karena 83 punya 8 puluhan, 83 lebih besar daripada 73 yang punya 7 puluhan.",
      keywords: ["puluhan", "satuan", "garis bilangan", "lebih besar", "lebih kecil"],
      steps: ["Baca bilangan dengan suara jelas.", "Pisahkan puluhan dan satuan.", "Letakkan di garis bilangan.", "Bandingkan dari puluhannya dulu."],
      mastery: ["Bisa mengurai bilangan sampai 100.", "Bisa mengurutkan 3-5 bilangan.", "Bisa memakai tanda lebih besar dan lebih kecil."]
    },
    {
      match: ["solids", "bangun ruang"],
      explain: "Solids adalah bangun ruang yang memiliki bentuk 3D. Benda seperti dadu, kotak susu, bola, kaleng, dan topi pesta bisa dipakai untuk belajar cube, cuboid, sphere, cylinder, cone, dan pyramid.",
      example: "Dadu berbentuk cube karena semua sisinya berupa persegi. Kaleng berbentuk cylinder karena punya dua sisi lingkaran dan satu permukaan melengkung.",
      keywords: ["cube", "cuboid", "sphere", "cylinder", "cone", "faces"],
      steps: ["Pegang benda nyata.", "Cocokkan dengan nama solid.", "Hitung face atau permukaannya.", "Sebutkan contoh lain di rumah."],
      mastery: ["Bisa menyebut 5 solid.", "Bisa membedakan cube dan cuboid.", "Bisa memberi contoh benda nyata."]
    },
    {
      match: ["tessellation"],
      explain: "Tessellation adalah susunan bentuk yang menutup bidang tanpa celah dan tanpa tumpang tindih. Ubin lantai sering menjadi contoh tessellation.",
      example: "Persegi bisa disusun berulang seperti lantai: square, square, square. Karena tidak ada celah, itu tessellation.",
      keywords: ["repeat", "no gaps", "no overlaps", "pattern"],
      steps: ["Pilih satu bentuk.", "Susun berulang di kertas.", "Cek apakah ada celah.", "Cek apakah ada bentuk yang bertumpuk."],
      mastery: ["Bisa membuat pola ubin.", "Bisa menjelaskan no gaps.", "Bisa mengenali pola yang bukan tessellation."]
    },
    {
      match: ["numbers", "bilangan", "whole numbers"],
      explain: "Bilangan dipahami lewat nilai tempat. Untuk dua angka gunakan tens dan ones; untuk tiga angka gunakan hundreds, tens, dan ones.",
      example: "584 berarti 5 hundreds, 8 tens, dan 4 ones. Jadi nilainya 500 + 80 + 4.",
      keywords: ["hundreds", "tens", "ones", "compare", "order"],
      steps: ["Pisahkan angka sesuai nilai tempat.", "Bandingkan dari nilai tempat terbesar.", "Gunakan number line bila ragu.", "Baca bilangan dengan suara jelas."],
      mastery: ["Bisa mengurai bilangan.", "Bisa mengurutkan naik/turun.", "Bisa menentukan angka terbesar dan terkecil."]
    },
    {
      match: ["addition", "subtraction", "tambah", "kurang"],
      explain: "Tambah berarti menggabungkan. Kurang berarti mengambil, mencari sisa, atau mencari selisih. Untuk bilangan besar, susun satuan di bawah satuan, puluhan di bawah puluhan.",
      example: "356 + 278: satuan 6+8=14 tulis 4 simpan 1; puluhan 5+7+1=13 tulis 3 simpan 1; ratusan 3+2+1=6. Hasil 634.",
      keywords: ["add", "subtract", "regroup", "inverse"],
      steps: ["Baca soal sampai tahu yang ditanya.", "Tulis angka sejajar.", "Kerjakan dari satuan.", "Cek dengan operasi kebalikan."],
      mastery: ["Bisa menyimpan/meminjam.", "Bisa memilih tambah atau kurang.", "Bisa mengecek jawaban."]
    },
    {
      match: ["multiplication", "division", "perkalian", "pembagian"],
      explain: "Perkalian adalah kelompok sama banyak. Pembagian adalah membagi sama banyak atau mencari banyak kelompok.",
      example: "4 groups of 5 means 5 + 5 + 5 + 5 = 20, so 4 x 5 = 20. Related fact: 20 divided by 5 = 4.",
      keywords: ["equal groups", "times", "divide", "fact family"],
      steps: ["Gambar kelompok sama banyak.", "Tulis kalimat perkalian.", "Balik menjadi pembagian.", "Latih tabel 2, 3, 4, 5, 10."],
      mastery: ["Bisa menjelaskan arti 4 x 5.", "Bisa membagi benda sama banyak.", "Bisa memakai fact family."]
    },
    {
      match: ["fraction", "pecahan"],
      explain: "Pecahan menunjukkan bagian dari satu benda atau satu kelompok. Bagian harus sama besar.",
      example: "Jika pizza dibagi 4 sama besar, satu potong adalah 1/4. Jika ada 20 apel, 1/4 dari 20 adalah 20 dibagi 4 = 5.",
      keywords: ["equal parts", "half", "quarter", "whole"],
      steps: ["Gambar satu benda utuh.", "Bagi sama besar.", "Warnai bagian yang diminta.", "Untuk kelompok, bagi jumlahnya."],
      mastery: ["Bisa membedakan 1/2 dan 1/4.", "Bisa mencari setengah dari jumlah.", "Bisa menjelaskan bagian sama besar."]
    },
    {
      match: ["money", "uang", "kembalian"],
      explain: "Soal uang biasanya menanyakan total harga, sisa uang, atau kembalian. Tulis rupiah/dollar dengan teliti.",
      example: "Bayar Rp20.000 untuk barang Rp13.000. Kembalian = 20.000 - 13.000 = Rp7.000.",
      keywords: ["price", "total", "change", "remaining"],
      steps: ["Tandai harga tiap barang.", "Jumlahkan total belanja.", "Kurangkan dari uang yang dibayar.", "Tulis satuan uang."],
      mastery: ["Bisa menghitung total.", "Bisa menghitung kembalian.", "Tidak lupa satuan uang."]
    },
    {
      match: ["length", "mass", "volume", "measurement", "pengukuran"],
      explain: "Pengukuran memakai satuan. Length memakai cm/m, mass memakai g/kg, volume atau capacity memakai ml/l.",
      example: "2 m 30 cm = 200 cm + 30 cm = 230 cm. 1 kg = 1000 g.",
      keywords: ["cm", "m", "g", "kg", "ml", "l"],
      steps: ["Tentukan benda yang diukur.", "Pilih satuan yang cocok.", "Bandingkan angka dengan satuan sama.", "Ubah satuan sederhana bila perlu."],
      mastery: ["Bisa memilih satuan.", "Bisa membandingkan ukuran.", "Bisa membaca penggaris/timbangan sederhana."]
    },
    {
      match: ["time"],
      explain: "Waktu dibaca dari jam dan menit. Untuk duration, hitung dari waktu mulai sampai waktu selesai.",
      example: "From 2.15 to 3.00: dari 2.15 ke 2.45 ada 30 menit, ke 3.00 tambah 15 menit. Total 45 menit.",
      keywords: ["o'clock", "half past", "minutes", "duration"],
      steps: ["Baca jam mulai.", "Baca jam selesai.", "Hitung lompat per 5/10/30 menit.", "Tulis lama waktunya."],
      mastery: ["Bisa membaca jam.", "Bisa menghitung durasi.", "Bisa mengurutkan waktu."]
    },
    {
      match: ["temperature"],
      explain: "Temperature menunjukkan panas atau dingin. Alat ukurnya thermometer dan satuan yang sering dipakai adalah derajat Celsius.",
      example: "30°C lebih panas daripada 20°C karena angkanya lebih besar pada satuan yang sama.",
      keywords: ["hotter", "colder", "thermometer", "°C"],
      steps: ["Lihat angka suhu.", "Pastikan satuannya sama.", "Bandingkan angka.", "Hubungkan dengan keadaan sehari-hari."],
      mastery: ["Bisa memakai kata hotter/colder.", "Bisa membaca suhu sederhana.", "Bisa memberi contoh benda panas/dingin."]
    },
    {
      match: ["graph", "data", "diagram"],
      explain: "Data membantu kita menjawab pertanyaan dari tabel, tally, bar chart, atau picture graph.",
      example: "Jika satu gambar mewakili 2 siswa dan ada 4 gambar, jumlah siswa adalah 4 x 2 = 8.",
      keywords: ["table", "tally", "graph", "more", "less"],
      steps: ["Baca judul data.", "Cek nilai tiap gambar/bar.", "Hitung total atau selisih.", "Jawab sesuai pertanyaan."],
      mastery: ["Bisa membaca tabel.", "Bisa menghitung selisih.", "Bisa menjelaskan data terbanyak."]
    },
    {
      match: ["living", "materials", "plants", "experiments", "science", "cycles", "light", "body"],
      explain: "Science belajar dari pengamatan. Jawaban yang baik memakai bukti, bukan hanya tebakan.",
      example: "Tanaman termasuk living thing karena tumbuh, membutuhkan air, udara, dan cahaya. Kesimpulan ini memakai ciri makhluk hidup.",
      keywords: ["observe", "classify", "predict", "evidence"],
      steps: ["Amati dengan aman.", "Catat ciri yang terlihat.", "Kelompokkan atau bandingkan.", "Tulis kesimpulan berdasarkan bukti."],
      mastery: ["Bisa memberi bukti.", "Bisa membuat prediksi.", "Bisa mencatat hasil pengamatan."]
    },
    {
      match: ["reading and viewing"],
      explain: "Reading and viewing di kelas bawah fokus pada membaca teks/gambar pendek untuk memahami makna langsung dan inferens sederhana. Anak belajar mencari clue dari kata dan gambar.",
      example: "Kalimat: 'Tom took an umbrella because the sky was dark.' Clue 'sky was dark' membantu menjawab why: because it might rain.",
      keywords: ["who", "what", "where", "why", "evidence"],
      steps: ["Lihat judul dan gambar.", "Baca kalimat perlahan.", "Cari kata kunci.", "Jawab dengan bukti dari teks/gambar."],
      mastery: ["Bisa menjawab who/what/where/why.", "Bisa menunjuk clue.", "Bisa menceritakan isi teks pendek."]
    },
    {
      match: ["reading", "vocabulary", "grammar", "writing", "phonics", "comprehension", "paragraph", "prepositions"],
      explain: "English dipelajari lewat bunyi kata, arti kata, susunan kalimat, membaca teks, dan menulis ide sendiri.",
      example: "Kalimat 'I like Science because experiments are fun.' punya capital letter, verb, reason connector because, dan full stop.",
      keywords: ["phonics", "vocabulary", "grammar", "reading", "writing"],
      steps: ["Baca kalimat dengan suara jelas.", "Cari kata kunci.", "Perhatikan grammar dan punctuation.", "Tulis satu kalimat sendiri."],
      mastery: ["Bisa membaca teks pendek.", "Bisa menjawab who/what/where/why.", "Bisa menulis kalimat lengkap."]
    },
    {
      match: ["listening and viewing"],
      explain: "Listening and viewing melatih anak memahami instruksi, cerita pendek, gambar, dan video pendek. Fokusnya adalah mendengar dengan perhatian, menangkap kata kunci, dan memberi respons tepat.",
      example: "Instruksi: 'Put the red book under the chair.' Kata kuncinya adalah red book dan under the chair. Anak perlu melakukan tindakan sesuai kata kunci.",
      keywords: ["listen", "view", "key words", "respond"],
      steps: ["Dengarkan tanpa memotong.", "Cari kata kunci.", "Ulangi instruksi dengan kata sendiri.", "Berikan respons atau tindakan."],
      mastery: ["Bisa mengikuti instruksi pendek.", "Bisa menyebut kata kunci.", "Bisa bertanya sopan jika belum paham."]
    },
    {
      match: ["word recognition", "reading fluency"],
      explain: "Word recognition berarti mengenali kata dengan cepat. Reading fluency berarti membaca akurat, lancar, dan cukup ekspresif sehingga makna kalimat terdengar jelas.",
      example: "Kalimat 'The cat sat on the mat.' dibaca lancar dengan jeda di akhir kalimat, bukan mengeja setiap huruf satu per satu.",
      keywords: ["sight words", "accuracy", "fluency", "pause"],
      steps: ["Latih sight words.", "Baca kalimat pendek.", "Ulangi sampai lancar.", "Perhatikan full stop dan question mark."],
      mastery: ["Bisa membaca kata umum cepat.", "Bisa membaca kalimat pendek lancar.", "Bisa berhenti di tanda baca."]
    },
    {
      match: ["handwriting", "spelling", "editing"],
      explain: "Writing mechanics adalah dasar menulis: tulisan rapi, ejaan cukup tepat, jarak antar kata jelas, huruf besar di awal kalimat, dan tanda baca di akhir.",
      example: "'i like english' perlu diedit menjadi 'I like English.' karena kalimat butuh capital letter dan full stop.",
      keywords: ["handwriting", "spelling", "capital letter", "full stop"],
      steps: ["Tulis perlahan dan rapi.", "Cek jarak antar kata.", "Cek huruf besar.", "Cek tanda baca dan spelling."],
      mastery: ["Tulisan mudah dibaca.", "Kalimat punya capital letter.", "Kalimat punya tanda baca akhir."]
    },
    {
      match: ["simple text types", "recount", "instructions"],
      explain: "Text types membantu anak tahu tujuan menulis. Recount menceritakan pengalaman. Instructions memberi langkah yang harus dilakukan.",
      example: "Instructions: First, wet your hands. Next, use soap. Then, rinse. Finally, dry your hands.",
      keywords: ["recount", "instructions", "first", "next", "finally"],
      steps: ["Tentukan tujuan teks.", "Susun ide berurutan.", "Pakai connector.", "Baca ulang apakah urutannya jelas."],
      mastery: ["Bisa membedakan recount dan instruction.", "Bisa memakai first/next/finally.", "Bisa menulis 3-4 langkah sederhana."]
    }
  ];
  const found = [...guides].reverse().find((guide) => guide.match.some((word) => title.includes(word)));
  return found || base;
}

function renderMindMap() {
  const lesson = currentLesson();
  el.mindMap.innerHTML = `
    <div class="mind-node core">${lesson.title}</div>
    <div class="mind-node leaf">${lesson.skills[0] || "Konsep"}</div>
    <div class="mind-node leaf">${lesson.skills[1] || "Latihan"}</div>
    <div class="mind-node leaf">${lesson.skills[2] || "Aplikasi"}</div>
    <div class="mind-node leaf">Target: ${lesson.level}</div>
    <div class="mind-node leaf">Kuis</div>
    <div class="mind-node leaf">Praktik</div>
  `;
}

function renderIllustration() {
  const lesson = currentLesson();
  const captions = {
    matematika: "Ilustrasi membantu melihat pola bilangan, data, dan pengukuran sebelum menghitung.",
    math: "Visual model membantu memahami Math SPC: equal groups, bar model, fraction, money, dan time.",
    math1: "Review P1 dibuat visual supaya solids, tessellations, measurement, dan numbers terasa konkret.",
    science: "Science dimulai dari mengamati benda nyata, mengelompokkan, lalu menjelaskan dengan bukti.",
    english: "English dilatih lewat kata, kalimat, dan cerita pendek yang tersusun jelas."
  };
  const symbols = {
    matematika: ["100", "+", "cm"],
    math: ["10s", "x", "1/2"],
    math1: ["□", "○", ""],
    science: ["leaf", "H2O", "test"],
    english: ["A", "verb", "."]
  };
  const [one, two, three] = symbols[state.subject] || ["1", "2", "3"];
  el.lessonIllustration.className = `lesson-illustration ${state.subject}`;
  el.lessonIllustration.innerHTML = `
    <div class="shape one">${one}</div>
    <div class="shape two">${two}</div>
    <div class="shape three">${three}</div>
  `;
  el.illustrationCaption.textContent = `${lesson.title}: ${captions[state.subject]}`;
}

function skillHint(skill) {
  const hints = {
    "Nilai tempat": "Pisahkan ratusan, puluhan, dan satuan sebelum menghitung.",
    "Bandingkan bilangan": "Bandingkan dari ratusan, lalu puluhan, lalu satuan.",
    "Urutan naik-turun": "Naik berarti kecil ke besar; turun berarti besar ke kecil.",
    "Tambah bersusun": "Susun angka sesuai nilai tempat.",
    "Kurang bersusun": "Pinjam dari nilai tempat di sebelah kiri bila perlu.",
    "Cek ulang": "Gunakan operasi kebalikan untuk memeriksa jawaban.",
    "cm dan m": "Gunakan cm untuk benda kecil, m untuk benda lebih panjang.",
    "kg dan g": "Gunakan kg untuk benda berat, g untuk benda ringan.",
    "Jam dan menit": "Hitung durasi dengan garis waktu.",
    "Tabel": "Baca judul kolom sebelum mengambil angka.",
    "Tally": "Hitung garis tally satu per satu.",
    "Picture graph": "Cek nilai satu gambar sebelum menghitung.",
    "Hundreds": "Hundreds show groups of one hundred.",
    "Tens": "Tens show groups of ten.",
    "Ones": "Ones show single units.",
    "Equal groups": "Each group must have the same number.",
    "Arrays": "Rows and columns help multiplication.",
    "Fact families": "Multiplication and division can be related.",
    "Half and quarter": "Equal parts are important.",
    "Money": "Add prices first, then find change.",
    "Time": "Count from start time to end time.",
    "Read": "Read the question before calculating.",
    "Draw": "Use a bar or picture to show the problem.",
    "Solve": "Write the equation after the model is clear.",
    "3D shapes": "3D shapes are solids that take up space.",
    "Faces": "Faces are flat or curved surfaces on a solid.",
    "Real objects": "Connect each solid to objects you can touch at home.",
    "Repeat pattern": "A pattern repeats in a clear order.",
    "No gaps": "The shapes should cover the surface fully.",
    "No overlaps": "Shapes should not sit on top of each other.",
    "Tens and ones": "A two-digit number is made from tens and ones.",
    "Compare": "Compare tens first, then ones.",
    "Number line": "A number line helps show order and distance between numbers.",
    "Number bonds": "Number bonds split a number into helpful parts.",
    "Make ten": "Make ten first to add or subtract faster.",
    "Check with inverse": "Use subtraction to check addition, or addition to check subtraction.",
    "Longer/shorter": "Compare endpoints carefully before deciding.",
    "Centimetres": "Centimetres are useful for smaller lengths.",
    "Metres": "Metres are useful for longer lengths.",
    "Heavier/lighter": "Heavier objects have more mass.",
    "Grams": "Grams are useful for lighter objects.",
    "Kilograms": "Kilograms are useful for heavier objects.",
    "O'clock": "O'clock means the minute hand points to 12.",
    "Half past": "Half past means 30 minutes after the hour.",
    "Duration": "Duration is how long something lasts.",
    "Hotter/colder": "Compare temperatures using the number and the unit.",
    "Thermometer": "A thermometer measures temperature.",
    "Degrees Celsius": "Degrees Celsius is written as °C.",
    "Observe": "Use senses safely: look, touch if allowed, listen, smell carefully.",
    "Classify": "Group things by shared properties.",
    "Give evidence": "Say the clue that supports your answer.",
    "Hard/soft": "Hard things keep their shape more easily.",
    "Waterproof": "Waterproof materials do not let water pass through easily.",
    "Flexible": "Flexible materials can bend or stretch.",
    "Roots": "Roots hold the plant and absorb water.",
    "Leaves": "Leaves help plants make food.",
    "Habitat": "A habitat is where a living thing lives.",
    "Predict": "Make a sensible guess before testing.",
    "Fair test": "Change one thing and keep others the same.",
    "Record": "Write results clearly in a table.",
    "Main idea": "Ask: what is this mostly about?",
    "Details": "Details support the main idea.",
    "Question words": "Who, what, where, when, why guide the answer.",
    "Adjectives": "Adjectives describe nouns.",
    "Verbs": "Verbs show actions or states.",
    "Opposites": "Opposites have very different meanings.",
    "Nouns": "Nouns name people, places, animals, or things.",
    "Punctuation": "Use capital letters and full stops.",
    "Plan": "Plan before writing.",
    "Write": "Use complete sentences.",
    "Share": "Speak clearly and in order."
  };
  return hints[skill] || SUBJECTS[state.subject].source;
}

function resetQuiz() {
  state.qIndex = 0;
  state.score = 0;
  state.answered = false;
}

function resetAssessment() {
  state.assessmentQIndex = 0;
  state.assessmentScore = 0;
  state.assessmentAnswered = false;
}

function renderQuiz() {
  const lesson = currentLesson();
  const question = lesson.questions[state.qIndex];
  el.quizCount.textContent = `Soal ${state.qIndex + 1} dari ${lesson.questions.length}`;
  el.quizScore.textContent = `${state.score} benar`;
  renderQuestionVisual(el.quizVisual, question.text, lesson.title, question.choices);
  el.questionText.textContent = question.text;
  el.feedback.textContent = "Pilih jawaban.";
  el.nextQuestionBtn.disabled = true;
  el.finishLessonBtn.classList.add("hidden");
  el.choices.innerHTML = "";
  state.answered = false;

  question.choices.forEach((choice, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice";
    btn.textContent = choice;
    btn.addEventListener("click", () => answerQuestion(index));
    el.choices.appendChild(btn);
  });
}

function answerQuestion(index) {
  if (state.answered) return;
  state.answered = true;
  const lesson = currentLesson();
  const question = lesson.questions[state.qIndex];
  const buttons = [...el.choices.querySelectorAll(".choice")];
  buttons.forEach((btn, choiceIndex) => {
    btn.disabled = true;
    if (choiceIndex === question.correct) btn.classList.add("correct");
  });
  if (index === question.correct) {
    state.score += 1;
    el.feedback.textContent = `Benar. ${question.explain}`;
  } else {
    buttons[index].classList.add("wrong");
    el.feedback.textContent = `Belum tepat. Jawaban benar: ${question.choices[question.correct]}. ${question.explain}`;
  }
  el.quizScore.textContent = `${state.score} benar`;
  const last = state.qIndex === lesson.questions.length - 1;
  el.nextQuestionBtn.disabled = last;
  el.finishLessonBtn.classList.toggle("hidden", !last);
}

function nextQuestion() {
  if (state.qIndex < currentLesson().questions.length - 1) {
    state.qIndex += 1;
    renderQuiz();
  }
}

function finishLesson() {
  const stars = Math.max(1, state.score);
  state.progress[state.day] = { done: true, stars };
  save();
  renderPlan();
  renderStats();
  el.feedback.textContent = `Misi selesai. Kamu mendapat ${stars} bintang.`;
  el.finishLessonBtn.classList.add("hidden");
}

function assessmentQuestions() {
  const lessons = SUBJECTS[state.subject].lessons;
  const midpoint = Math.ceil(lessons.length / 2);
  const questionSets = {
    ph1: lessons.slice(0, Math.max(1, midpoint - 1)),
    asts: lessons.slice(0, midpoint),
    ph2: lessons.slice(midpoint),
    asas: lessons
  };
  const selected = questionSets[state.assessmentType].flatMap((lesson) =>
    lesson.questions.map((question) => ({
      ...question,
      lessonTitle: lesson.title
    }))
  );
  const fallback = lessons.flatMap((lesson) => lesson.questions.map((question) => ({ ...question, lessonTitle: lesson.title })));
  return (selected.length ? selected : fallback).slice(0, state.assessmentType === "asas" ? 12 : 8);
}

function assessmentTitle() {
  const titles = {
    ph1: "Penilaian Harian 1",
    asts: "ASTS Semester 1",
    ph2: "Penilaian Harian 2",
    asas: "ASAS Semester 1"
  };
  return titles[state.assessmentType];
}

function renderAssessment() {
  const questions = assessmentQuestions();
  const question = questions[state.assessmentQIndex];
  el.assessmentIntro.textContent = `${assessmentTitle()} untuk ${SUBJECTS[state.subject].label}.`;
  el.assessmentTypes.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.assessment === state.assessmentType);
  });
  el.assessmentCount.textContent = `${assessmentTitle()} - Soal ${state.assessmentQIndex + 1} dari ${questions.length}`;
  el.assessmentScore.textContent = `${state.assessmentScore} benar`;
  renderQuestionVisual(el.assessmentVisual, question.text, question.lessonTitle || currentLesson().title, question.choices);
  el.assessmentQuestion.textContent = question.text;
  el.assessmentFeedback.textContent = "Pilih jawaban.";
  el.nextAssessmentBtn.disabled = true;
  el.restartAssessmentBtn.classList.add("hidden");
  el.assessmentChoices.innerHTML = "";
  state.assessmentAnswered = false;

  question.choices.forEach((choice, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice";
    btn.textContent = choice;
    btn.addEventListener("click", () => answerAssessment(index));
    el.assessmentChoices.appendChild(btn);
  });
}

function answerAssessment(index) {
  if (state.assessmentAnswered) return;
  state.assessmentAnswered = true;
  const questions = assessmentQuestions();
  const question = questions[state.assessmentQIndex];
  const buttons = [...el.assessmentChoices.querySelectorAll(".choice")];
  buttons.forEach((btn, choiceIndex) => {
    btn.disabled = true;
    if (choiceIndex === question.correct) btn.classList.add("correct");
  });
  if (index === question.correct) {
    state.assessmentScore += 1;
    el.assessmentFeedback.textContent = `Benar. ${question.explain}`;
  } else {
    buttons[index].classList.add("wrong");
    el.assessmentFeedback.textContent = `Belum tepat. Jawaban benar: ${question.choices[question.correct]}. ${question.explain}`;
  }
  el.assessmentScore.textContent = `${state.assessmentScore} benar`;
  const last = state.assessmentQIndex === questions.length - 1;
  el.nextAssessmentBtn.disabled = last;
  el.restartAssessmentBtn.classList.toggle("hidden", !last);
}

function nextAssessment() {
  if (state.assessmentQIndex < assessmentQuestions().length - 1) {
    state.assessmentQIndex += 1;
    renderAssessment();
  }
}

function selectAssessment(type) {
  state.assessmentType = type;
  resetAssessment();
  renderAssessment();
}

function renderQuestionVisual(container, questionText, lessonTitle, choices = []) {
  const choiceText = choices.join(" ");
  const visualText = `${questionText} ${choiceText}`;
  const questionLower = questionText.toLowerCase();
  const questionChoiceText = `${questionText} ${choiceText}`.toLowerCase();
  const lessonLower = lessonTitle.toLowerCase();
  const promptText = `${questionText} ${lessonTitle} ${state.subject}`.toLowerCase();
  const allText = `${visualText} ${lessonTitle} ${state.subject}`.toLowerCase();
  container.className = "question-visual";
  container.dataset.kind = "general";

  const setVisual = (kind, svg) => {
    container.dataset.kind = kind;
    container.innerHTML = svg;
  };

  if (promptText.includes("bernilai") || promptText.includes("stands for") || promptText.includes("puluhan") || promptText.includes("satuan") || promptText.includes("tens") || promptText.includes("ones")) {
    setVisual("place-value", svgPlaceValue(visualText));
    return;
  }
  if (promptText.includes("temperature") || promptText.includes("thermometer") || promptText.includes("°c") || promptText.includes("hotter") || promptText.includes("colder") || promptText.includes("hot or cold")) {
    setVisual("temperature", svgTemperature());
    return;
  }
  if (promptText.includes("fraction") || promptText.includes("pecahan") || promptText.includes("1/2") || promptText.includes("1/3") || promptText.includes("1/4") || promptText.includes("half") || promptText.includes("quarter") || promptText.includes("setengah") || promptText.includes("seperempat")) {
    setVisual("fraction", svgFraction());
    return;
  }
  if (allText.includes("terbesar") || allText.includes("terkecil") || allText.includes("greatest") || allText.includes("smallest") || allText.includes("smaller") || allText.includes("bigger") || allText.includes("lebih besar") || allText.includes("lebih kecil")) {
    setVisual("compare", svgCompare(visualText));
    return;
  }
  if (allText.includes("urutan") || allText.includes("order")) {
    setVisual("order", svgOrder(visualText));
    return;
  }
  if (questionLower.includes("time") || questionLower.includes("hour") || questionLower.includes("minute") || questionLower.includes("pukul") || questionLower.includes("jam") || /\d{1,2}\.\d{2}/.test(questionLower) || lessonLower === "time" || lessonLower.includes("time to")) {
    setVisual("time", svgClock());
    return;
  }
  if (questionChoiceText.includes("litre") || questionChoiceText.includes("liter") || questionChoiceText.includes(" ml") || questionChoiceText.includes("volume") || questionChoiceText.includes("capacity") || questionChoiceText.includes("cup") || questionChoiceText.includes("jug") || questionChoiceText.includes("bottle") || questionChoiceText.includes("botol")) {
    setVisual("capacity", svgCapacity());
    return;
  }
  if (/\b\d+\s*(g|kg)\b|\bgrams?\b|\bkilograms?\b|\bkg\b/.test(questionChoiceText) || questionLower.includes("mass") || questionLower.includes("heavier") || questionLower.includes("lighter") || questionLower.includes("watermelon") || questionLower.includes("balance scale") || lessonLower === "mass") {
    setVisual("mass", svgScale());
    return;
  }
  if (questionChoiceText.includes("cm") || questionChoiceText.includes("metre") || questionChoiceText.includes("meter") || questionLower.includes("length") || questionLower.includes("longer") || questionLower.includes("shorter") || questionLower.includes("ribbon") || questionLower.includes("rope") || questionLower.includes("height") || lessonLower === "length") {
    setVisual("length", svgRuler());
    return;
  }
  if (/\brp\b|\$/.test(promptText) || promptText.includes("money") || promptText.includes("kembalian") || promptText.includes("harga")) {
    setVisual("money", svgMoney());
    return;
  }
  if (promptText.includes("graph") || promptText.includes("tally") || promptText.includes("data") || promptText.includes("picture")) {
    setVisual("graph", svgGraph());
    return;
  }
  if (promptText.includes("tessellation") || promptText.includes("tile") || promptText.includes("no gaps") || promptText.includes("overlap")) {
    setVisual("tessellation", svgTessellation());
    return;
  }
  if (promptText.includes("multiplication") || promptText.includes("division") || promptText.includes("groups") || promptText.includes("group") || promptText.includes("kelompok") || promptText.includes("dibagi") || promptText.includes("divided") || promptText.includes("shared") || promptText.includes("each") || promptText.includes("tiap") || promptText.includes(" x ")) {
    setVisual("groups", svgGroups());
    return;
  }
  if (promptText.includes("shape") || promptText.includes("solid") || promptText.includes("cube") || promptText.includes("sphere") || promptText.includes("cuboid") || promptText.includes("cylinder") || promptText.includes("cone") || promptText.includes("bangun")) {
    setVisual("shapes", svgShapes());
    return;
  }
  if (state.subject === "science") {
    if (promptText.includes("material") || promptText.includes("rubber") || promptText.includes("glass") || promptText.includes("metal") || promptText.includes("wood") || promptText.includes("waterproof") || promptText.includes("transparent") || promptText.includes("flexible")) {
      setVisual("materials", svgMaterials());
      return;
    }
    if (promptText.includes("plant") || promptText.includes("roots") || promptText.includes("leaves") || promptText.includes("seed") || promptText.includes("habitat") || promptText.includes("fish")) {
      setVisual("plants", svgPlant());
      return;
    }
    if (promptText.includes("living") || promptText.includes("non-living") || promptText.includes("cat") || promptText.includes("stone") || promptText.includes("book")) {
      setVisual("living", svgLiving());
      return;
    }
    if (promptText.includes("fair test") || promptText.includes("prediction") || promptText.includes("experiment") || promptText.includes("record") || promptText.includes("evidence") || promptText.includes("table")) {
      setVisual("experiment", svgExperiment());
      return;
    }
    if (promptText.includes("cycle") || promptText.includes("day and night")) {
      setVisual("cycle", svgCycle());
      return;
    }
    if (promptText.includes("light") || promptText.includes("shadow") || promptText.includes("sun") || promptText.includes("heat") || promptText.includes("electricity") || promptText.includes("fan")) {
      setVisual("light", svgLightHeat());
      return;
    }
    if (promptText.includes("eyes") || promptText.includes("ears") || promptText.includes("skin") || promptText.includes("senses") || promptText.includes("taste") || promptText.includes("sound")) {
      setVisual("senses", svgSenses());
      return;
    }
    setVisual("science", svgScience());
    return;
  }
  if (state.subject === "english") {
    if (promptText.includes("in the park") || promptText.includes("park")) {
      setVisual("theme-park", svgThemePark());
      return;
    }
    if (promptText.includes("at the zoo") || promptText.includes("zoo") || promptText.includes("animal")) {
      setVisual("theme-zoo", svgThemeZoo());
      return;
    }
    if (promptText.includes("at school") || promptText.includes("school") || promptText.includes("classroom")) {
      setVisual("theme-school", svgThemeSchool());
      return;
    }
    if (promptText.includes("home") || promptText.includes("family")) {
      setVisual("theme-home", svgThemeHome());
      return;
    }
    if (promptText.includes("food") || promptText.includes("health")) {
      setVisual("theme-food", svgThemeFood());
      return;
    }
    if (promptText.includes("weather") || promptText.includes("clothes")) {
      setVisual("theme-weather", svgThemeWeather());
      return;
    }
    if (promptText.includes("listen") || promptText.includes("key word")) {
      setVisual("listening", svgListening());
      return;
    }
    if (promptText.includes("handwriting") || promptText.includes("full stop") || promptText.includes("capital") || promptText.includes("editing") || promptText.includes("punctuation")) {
      setVisual("editing", svgEditing());
      return;
    }
    if (promptText.includes("recount") || promptText.includes("instruction") || promptText.includes("first") || promptText.includes("next") || promptText.includes("finally") || promptText.includes("sequence")) {
      setVisual("sequence", svgSequence());
      return;
    }
    if (promptText.includes("phonics") || promptText.includes("sound") || promptText.includes("blend") || promptText.includes("starts with") || promptText.includes("spelling") || promptText.includes("sight word")) {
      setVisual("phonics", svgPhonics());
      return;
    }
    if (promptText.includes("preposition") || promptText.includes("under") || promptText.includes("beside") || promptText.includes(" on ") || promptText.includes("shelf")) {
      setVisual("preposition", svgPreposition());
      return;
    }
    if (promptText.includes("speaking") || promptText.includes("voice") || promptText.includes("speak")) {
      setVisual("speaking", svgSpeaking());
      return;
    }
    setVisual("english-reading", svgEnglish());
    return;
  }
  if (promptText.includes("number") || promptText.includes("bilangan") || promptText.includes("before") || promptText.includes("after") || promptText.includes("greater") || promptText.includes("small")) {
    setVisual("number-line", svgNumberLine(visualText));
    return;
  }
  if (promptText.includes("+") || promptText.includes("-") || promptText.includes("total") || promptText.includes("sisa") || promptText.includes("left") || promptText.includes("more") || promptText.includes("less")) {
    setVisual("operation", svgOperation());
    return;
  }
  setVisual("general", svgGeneral());
}

function svgWrap(content) {
  return `<svg viewBox="0 0 720 180" role="img" aria-hidden="true">${content}</svg>`;
}

function svgPlaceValue(questionText) {
  const numbers = extractNumbers(questionText);
  const value = numbers.find((number) => number >= 10 && number <= 999) || 64;
  const hundreds = Math.floor(value / 100);
  const tens = Math.floor((value % 100) / 10);
  const ones = value % 10;
  const rods = Array.from({ length: Math.min(tens, 9) }, (_, i) => {
    const x = 245 + (i % 5) * 34;
    const y = i < 5 ? 54 : 104;
    return `<rect x="${x}" y="${y}" width="22" height="58" rx="6" fill="#bfdbfe" stroke="#1f3a5f" stroke-width="3"/>`;
  }).join("");
  const cubes = Array.from({ length: Math.min(ones, 9) }, (_, i) => {
    const x = 505 + (i % 5) * 28;
    const y = i < 5 ? 66 : 104;
    return `<rect x="${x}" y="${y}" width="20" height="20" rx="5" fill="#fff4df" stroke="#d88a10" stroke-width="3"/>`;
  }).join("");
  const hundredBlock = hundreds ? `<rect x="92" y="48" width="96" height="96" rx="12" fill="#dcfce7" stroke="#16875d" stroke-width="5"/><text x="140" y="104" text-anchor="middle" font-size="28" font-weight="900" fill="#16875d">${hundreds}H</text>` : "";
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    ${hundredBlock}
    <text x="140" y="32" text-anchor="middle" font-size="22" font-weight="900" fill="#16875d">hundreds</text>
    <text x="330" y="32" text-anchor="middle" font-size="22" font-weight="900" fill="#1f3a5f">tens = ${tens * 10}</text>
    <text x="565" y="32" text-anchor="middle" font-size="22" font-weight="900" fill="#d88a10">ones = ${ones}</text>
    ${rods || `<text x="330" y="96" text-anchor="middle" font-size="22" font-weight="900" fill="#647087">0 tens</text>`}
    ${cubes || `<text x="565" y="96" text-anchor="middle" font-size="22" font-weight="900" fill="#647087">0 ones</text>`}
    <text x="360" y="166" text-anchor="middle" font-size="26" font-weight="900" fill="#172033">${value} = ${hundreds ? `${hundreds * 100} + ` : ""}${tens * 10} + ${ones}</text>
  `);
}

function svgNumberLine(questionText = "") {
  const numbers = extractNumbers(questionText).filter((number) => number >= 0 && number <= 100);
  const marker = numbers.length ? numbers[0] : null;
  const markerX = marker === null ? "" : 70 + (marker / 100) * 580;
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    <line x1="70" y1="105" x2="650" y2="105" stroke="#1f3a5f" stroke-width="8" stroke-linecap="round"/>
    ${[0, 25, 50, 75, 100].map((n, i) => {
      const x = 70 + i * 145;
      return `<line x1="${x}" y1="82" x2="${x}" y2="128" stroke="#1f3a5f" stroke-width="5"/><text x="${x}" y="154" text-anchor="middle" font-size="24" font-weight="800" fill="#172033">${n}</text>`;
    }).join("")}
    ${marker === null ? `<text x="360" y="62" text-anchor="middle" font-size="24" font-weight="900" fill="#647087">use the line to compare</text>` : `<circle cx="${markerX}" cy="105" r="15" fill="#e85d4f"/><text x="${markerX}" y="68" text-anchor="middle" font-size="24" font-weight="900" fill="#e85d4f">${marker}</text>`}
  `);
}

function extractNumbers(text) {
  return (text.match(/\d+/g) || []).map(Number);
}

function svgCompare(questionText) {
  const nums = extractNumbers(questionText).filter((number) => number <= 999).slice(0, 4);
  const shown = nums.length ? nums : ["?", "?", "?"];
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    <text x="360" y="38" text-anchor="middle" font-size="26" font-weight="900" fill="#172033">compare from the biggest place value</text>
    ${shown.map((n, i) => {
      const x = 120 + i * 150;
      const color = ["#1f3a5f", "#d88a10", "#16875d", "#e85d4f"][i % 4];
      return `<rect x="${x}" y="62" width="112" height="78" rx="16" fill="white" stroke="${color}" stroke-width="5"/><text x="${x + 56}" y="112" text-anchor="middle" font-size="34" font-weight="900" fill="${color}">${n}</text>`;
    }).join("")}
  `);
}

function svgOrder(questionText) {
  const nums = extractNumbers(questionText).filter((number) => number <= 999).slice(0, 5);
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    <text x="360" y="38" text-anchor="middle" font-size="26" font-weight="900" fill="#172033">arrange in order</text>
    <line x1="110" y1="105" x2="610" y2="105" stroke="#1f3a5f" stroke-width="7" stroke-linecap="round"/>
    <path d="M610 105 L586 90 L586 120 Z" fill="#1f3a5f"/>
    ${nums.map((n, i) => {
      const x = 130 + i * 92;
      return `<rect x="${x}" y="64" width="68" height="56" rx="12" fill="white" stroke="#d88a10" stroke-width="4"/><text x="${x + 34}" y="101" text-anchor="middle" font-size="24" font-weight="900" fill="#d88a10">${n}</text>`;
    }).join("")}
    <text x="360" y="154" text-anchor="middle" font-size="22" font-weight="900" fill="#647087">small to big or big to small?</text>
  `);
}

function svgOperation() {
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    <g font-size="40" font-weight="900" text-anchor="middle">
      <rect x="95" y="48" width="100" height="84" rx="16" fill="#eaf2ff" stroke="#1f3a5f" stroke-width="5"/><text x="145" y="103" fill="#1f3a5f">part</text>
      <text x="245" y="105" fill="#172033">+</text>
      <rect x="295" y="48" width="100" height="84" rx="16" fill="#fff4df" stroke="#d88a10" stroke-width="5"/><text x="345" y="103" fill="#d88a10">?</text>
      <text x="445" y="105" fill="#172033">=</text>
      <rect x="495" y="48" width="120" height="84" rx="16" fill="#ecfdf5" stroke="#16875d" stroke-width="5"/><text x="555" y="103" fill="#16875d">total</text>
    </g>
  `);
}

function svgGeneral() {
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    <rect x="156" y="48" width="408" height="86" rx="18" fill="white" stroke="#1f3a5f" stroke-width="5"/>
    <circle cx="218" cy="91" r="23" fill="#eaf2ff" stroke="#1f3a5f" stroke-width="4"/>
    <text x="218" y="101" text-anchor="middle" font-size="30" font-weight="900" fill="#1f3a5f">?</text>
    <line x1="270" y1="72" x2="520" y2="72" stroke="#dce5ef" stroke-width="8" stroke-linecap="round"/>
    <line x1="270" y1="108" x2="470" y2="108" stroke="#dce5ef" stroke-width="8" stroke-linecap="round"/>
    <text x="360" y="158" text-anchor="middle" font-size="22" font-weight="900" fill="#647087">read the question carefully</text>
  `);
}

function svgFraction() {
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    <circle cx="240" cy="88" r="58" fill="#fff4df" stroke="#d88a10" stroke-width="6"/>
    <path d="M240 88 L240 30 A58 58 0 0 1 298 88 Z" fill="#f9735b"/>
    <line x1="240" y1="30" x2="240" y2="146" stroke="#d88a10" stroke-width="4"/>
    <line x1="182" y1="88" x2="298" y2="88" stroke="#d88a10" stroke-width="4"/>
    <rect x="410" y="40" width="128" height="96" rx="12" fill="white" stroke="#1f3a5f" stroke-width="5"/>
    <line x1="474" y1="40" x2="474" y2="136" stroke="#1f3a5f" stroke-width="4"/>
    <rect x="410" y="40" width="64" height="96" rx="12" fill="#bfdbfe" opacity="0.9"/>
    <text x="360" y="166" text-anchor="middle" font-size="24" font-weight="900" fill="#172033">equal parts make fractions</text>
  `);
}

function svgGroups() {
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    ${[0, 1, 2, 3].map((g) => {
      const x = 100 + g * 135;
      return `<rect x="${x}" y="46" width="96" height="92" rx="18" fill="white" stroke="#1f3a5f" stroke-width="4"/>
        <circle cx="${x + 30}" cy="78" r="10" fill="#d88a10"/><circle cx="${x + 64}" cy="78" r="10" fill="#d88a10"/>
        <circle cx="${x + 30}" cy="108" r="10" fill="#d88a10"/><circle cx="${x + 64}" cy="108" r="10" fill="#d88a10"/>`;
    }).join("")}
    <text x="360" y="164" text-anchor="middle" font-size="24" font-weight="900" fill="#172033">equal groups</text>
  `);
}

function svgTessellation() {
  const tiles = [];
  for (let r = 0; r < 3; r += 1) {
    for (let c = 0; c < 7; c += 1) {
      const x = 126 + c * 68;
      const y = 34 + r * 42;
      const fill = (r + c) % 2 ? "#eaf2ff" : "#fff4df";
      tiles.push(`<path d="M${x} ${y} L${x + 64} ${y} L${x + 48} ${y + 38} L${x - 16} ${y + 38} Z" fill="${fill}" stroke="#1f3a5f" stroke-width="3"/>`);
    }
  }
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    ${tiles.join("")}
    <text x="360" y="166" text-anchor="middle" font-size="24" font-weight="900" fill="#172033">no gaps, no overlaps</text>
  `);
}

function svgCapacity() {
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    <path d="M188 42 L278 42 L260 142 L206 142 Z" fill="white" stroke="#1f3a5f" stroke-width="6"/>
    <path d="M205 96 L263 96 L255 142 L212 142 Z" fill="#7dd3fc"/>
    <path d="M398 50 L506 50 L506 142 L398 142 Z" fill="white" stroke="#16875d" stroke-width="6"/>
    <path d="M410 92 L494 92 L494 142 L410 142 Z" fill="#bbf7d0"/>
    <text x="232" y="166" text-anchor="middle" font-size="24" font-weight="900" fill="#1f3a5f">ml</text>
    <text x="452" y="166" text-anchor="middle" font-size="24" font-weight="900" fill="#16875d">litre</text>
  `);
}

function svgTemperature() {
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    <rect x="330" y="34" width="44" height="100" rx="22" fill="white" stroke="#1f3a5f" stroke-width="6"/>
    <circle cx="352" cy="132" r="30" fill="#e85d4f" stroke="#1f3a5f" stroke-width="6"/>
    <rect x="342" y="70" width="20" height="62" rx="10" fill="#e85d4f"/>
    <text x="235" y="96" text-anchor="middle" font-size="28" font-weight="900" fill="#0b8ea0">colder</text>
    <text x="485" y="96" text-anchor="middle" font-size="28" font-weight="900" fill="#e85d4f">hotter</text>
    <text x="360" y="166" text-anchor="middle" font-size="22" font-weight="900" fill="#172033">temperature shows hot or cold</text>
  `);
}

function svgShapes() {
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    <rect x="88" y="52" width="82" height="82" rx="10" fill="#eaf2ff" stroke="#1f3a5f" stroke-width="5"/>
    <circle cx="270" cy="93" r="43" fill="#fff4df" stroke="#d88a10" stroke-width="5"/>
    <path d="M425 45 L485 138 L365 138 Z" fill="#ecfdf5" stroke="#16875d" stroke-width="5"/>
    <g transform="translate(555 48)">
      <path d="M0 22 L42 0 L96 28 L52 52 Z" fill="#dbeafe" stroke="#1f3a5f" stroke-width="4"/>
      <path d="M0 22 L0 86 L52 120 L52 52 Z" fill="#bfdbfe" stroke="#1f3a5f" stroke-width="4"/>
      <path d="M52 52 L96 28 L96 88 L52 120 Z" fill="#93c5fd" stroke="#1f3a5f" stroke-width="4"/>
    </g>
  `);
}

function svgClock() {
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    <circle cx="360" cy="90" r="66" fill="white" stroke="#1f3a5f" stroke-width="7"/>
    <text x="360" y="39" text-anchor="middle" font-size="20" font-weight="900" fill="#172033">12</text>
    <text x="414" y="98" text-anchor="middle" font-size="20" font-weight="900" fill="#172033">3</text>
    <text x="360" y="150" text-anchor="middle" font-size="20" font-weight="900" fill="#172033">6</text>
    <text x="306" y="98" text-anchor="middle" font-size="20" font-weight="900" fill="#172033">9</text>
    <line x1="360" y1="90" x2="360" y2="48" stroke="#1f3a5f" stroke-width="7" stroke-linecap="round"/>
    <line x1="360" y1="90" x2="405" y2="90" stroke="#e85d4f" stroke-width="6" stroke-linecap="round"/>
    <circle cx="360" cy="90" r="7" fill="#d88a10"/>
    <text x="140" y="101" text-anchor="middle" font-size="28" font-weight="900" fill="#1f3a5f">start</text>
    <text x="580" y="101" text-anchor="middle" font-size="28" font-weight="900" fill="#16875d">finish</text>
  `);
}

function svgRuler() {
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    <rect x="88" y="95" width="545" height="44" rx="8" fill="#fff4df" stroke="#d88a10" stroke-width="5"/>
    ${Array.from({ length: 11 }, (_, i) => {
      const x = 110 + i * 48;
      const h = i % 5 === 0 ? 34 : 22;
      return `<line x1="${x}" y1="98" x2="${x}" y2="${98 + h}" stroke="#7a4b00" stroke-width="4"/>`;
    }).join("")}
    <rect x="155" y="50" width="355" height="24" rx="12" fill="#16875d"/>
    <circle cx="155" cy="62" r="12" fill="#16875d"/><circle cx="510" cy="62" r="12" fill="#16875d"/>
    <text x="360" y="38" text-anchor="middle" font-size="26" font-weight="900" fill="#16875d">measure carefully</text>
  `);
}

function svgScale() {
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    <line x1="360" y1="42" x2="360" y2="132" stroke="#1f3a5f" stroke-width="8"/>
    <line x1="250" y1="70" x2="470" y2="70" stroke="#1f3a5f" stroke-width="8" stroke-linecap="round"/>
    <path d="M230 80 L290 80 L270 128 L250 128 Z" fill="#fff4df" stroke="#d88a10" stroke-width="5"/>
    <path d="M430 80 L490 80 L470 128 L450 128 Z" fill="#ecfdf5" stroke="#16875d" stroke-width="5"/>
    <text x="260" y="116" text-anchor="middle" font-size="22" font-weight="900" fill="#d88a10">g</text>
    <text x="460" y="116" text-anchor="middle" font-size="22" font-weight="900" fill="#16875d">kg</text>
    <rect x="318" y="132" width="84" height="18" rx="9" fill="#1f3a5f"/>
  `);
}

function svgMoney() {
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    <rect x="115" y="48" width="190" height="92" rx="14" fill="#dcfce7" stroke="#16875d" stroke-width="6"/>
    <circle cx="210" cy="94" r="28" fill="#bbf7d0" stroke="#16875d" stroke-width="4"/>
    <text x="210" y="103" text-anchor="middle" font-size="24" font-weight="900" fill="#16875d">Rp</text>
    <circle cx="425" cy="94" r="42" fill="#fff4df" stroke="#d88a10" stroke-width="6"/>
    <circle cx="515" cy="94" r="42" fill="#fff4df" stroke="#d88a10" stroke-width="6"/>
    <text x="470" y="158" text-anchor="middle" font-size="24" font-weight="900" fill="#172033">total / change</text>
  `);
}

function svgGraph() {
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    <line x1="105" y1="142" x2="625" y2="142" stroke="#1f3a5f" stroke-width="6"/>
    <line x1="105" y1="38" x2="105" y2="142" stroke="#1f3a5f" stroke-width="6"/>
    <rect x="155" y="92" width="58" height="50" rx="8" fill="#0b8ea0"/>
    <rect x="275" y="66" width="58" height="76" rx="8" fill="#d88a10"/>
    <rect x="395" y="48" width="58" height="94" rx="8" fill="#16875d"/>
    <rect x="515" y="80" width="58" height="62" rx="8" fill="#e85d4f"/>
    <text x="365" y="28" text-anchor="middle" font-size="26" font-weight="900" fill="#172033">read the data</text>
  `);
}

function svgScience() {
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    <path d="M168 126 C168 86 202 62 242 54 C232 94 206 124 168 126 Z" fill="#86efac" stroke="#16875d" stroke-width="5"/>
    <line x1="168" y1="126" x2="230" y2="66" stroke="#16875d" stroke-width="4"/>
    <path d="M358 44 L358 92 L328 142 L438 142 L408 92 L408 44 Z" fill="#e0f2fe" stroke="#1f3a5f" stroke-width="6"/>
    <path d="M346 112 L420 112 L438 142 L328 142 Z" fill="#7dd3fc"/>
    <circle cx="520" cy="68" r="25" fill="#fde68a" stroke="#d88a10" stroke-width="5"/>
    <line x1="520" y1="104" x2="520" y2="142" stroke="#d88a10" stroke-width="6"/>
    <text x="360" y="166" text-anchor="middle" font-size="24" font-weight="900" fill="#172033">observe - test - explain</text>
  `);
}

function svgLiving() {
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    <text x="205" y="36" text-anchor="middle" font-size="24" font-weight="900" fill="#16875d">living</text>
    <circle cx="205" cy="92" r="38" fill="#dcfce7" stroke="#16875d" stroke-width="5"/>
    <circle cx="192" cy="84" r="5" fill="#172033"/><circle cx="218" cy="84" r="5" fill="#172033"/>
    <path d="M190 104 Q205 116 220 104" fill="none" stroke="#172033" stroke-width="4"/>
    <text x="515" y="36" text-anchor="middle" font-size="24" font-weight="900" fill="#647087">non-living</text>
    <rect x="475" y="64" width="80" height="72" rx="10" fill="#e5e7eb" stroke="#647087" stroke-width="5"/>
    <text x="360" y="164" text-anchor="middle" font-size="22" font-weight="900" fill="#172033">grows, needs air/water/food</text>
  `);
}

function svgMaterials() {
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    <rect x="92" y="62" width="90" height="72" rx="10" fill="#bfdbfe" stroke="#1f3a5f" stroke-width="5"/><text x="137" y="154" text-anchor="middle" font-size="20" font-weight="900" fill="#1f3a5f">plastic</text>
    <rect x="235" y="62" width="90" height="72" rx="10" fill="#fde68a" stroke="#d88a10" stroke-width="5"/><text x="280" y="154" text-anchor="middle" font-size="20" font-weight="900" fill="#d88a10">wood</text>
    <rect x="378" y="62" width="90" height="72" rx="10" fill="#e5e7eb" stroke="#647087" stroke-width="5"/><text x="423" y="154" text-anchor="middle" font-size="20" font-weight="900" fill="#647087">metal</text>
    <rect x="521" y="62" width="90" height="72" rx="10" fill="#ecfeff" stroke="#0b8ea0" stroke-width="5"/><text x="566" y="154" text-anchor="middle" font-size="20" font-weight="900" fill="#0b8ea0">glass</text>
    <text x="360" y="34" text-anchor="middle" font-size="24" font-weight="900" fill="#172033">choose by property</text>
  `);
}

function svgPlant() {
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    <line x1="360" y1="132" x2="360" y2="58" stroke="#16875d" stroke-width="8" stroke-linecap="round"/>
    <path d="M360 78 C316 50 286 68 274 108 C316 106 346 100 360 78 Z" fill="#86efac" stroke="#16875d" stroke-width="5"/>
    <path d="M360 88 C404 54 444 70 456 112 C410 112 380 104 360 88 Z" fill="#bbf7d0" stroke="#16875d" stroke-width="5"/>
    <path d="M360 132 C336 148 320 152 300 158 M360 132 C386 148 404 153 426 158" stroke="#8b5e34" stroke-width="6" stroke-linecap="round"/>
    <text x="188" y="92" font-size="24" font-weight="900" fill="#16875d">leaves</text>
    <text x="460" y="154" font-size="24" font-weight="900" fill="#8b5e34">roots</text>
  `);
}

function svgExperiment() {
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    <rect x="118" y="50" width="140" height="96" rx="10" fill="white" stroke="#1f3a5f" stroke-width="5"/>
    <line x1="142" y1="82" x2="236" y2="82" stroke="#dce5ef" stroke-width="5"/><line x1="142" y1="112" x2="236" y2="112" stroke="#dce5ef" stroke-width="5"/>
    <path d="M382 40 L382 92 L350 146 L460 146 L428 92 L428 40 Z" fill="#e0f2fe" stroke="#1f3a5f" stroke-width="6"/>
    <path d="M368 114 L444 114 L460 146 L350 146 Z" fill="#7dd3fc"/>
    <text x="580" y="82" text-anchor="middle" font-size="26" font-weight="900" fill="#16875d">predict</text>
    <text x="580" y="118" text-anchor="middle" font-size="26" font-weight="900" fill="#d88a10">record</text>
  `);
}

function svgCycle() {
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    <path d="M250 94 A110 58 0 1 1 470 94" fill="none" stroke="#1f3a5f" stroke-width="7" stroke-linecap="round"/>
    <path d="M470 94 L444 78 L448 110 Z" fill="#1f3a5f"/>
    <circle cx="250" cy="94" r="26" fill="#fde68a" stroke="#d88a10" stroke-width="5"/>
    <path d="M360 120 C360 88 384 72 408 68 C402 98 386 118 360 120 Z" fill="#86efac" stroke="#16875d" stroke-width="5"/>
    <circle cx="470" cy="94" r="26" fill="#dcfce7" stroke="#16875d" stroke-width="5"/>
    <text x="360" y="160" text-anchor="middle" font-size="24" font-weight="900" fill="#172033">cycles repeat</text>
  `);
}

function svgLightHeat() {
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    <circle cx="210" cy="80" r="38" fill="#fde68a" stroke="#d88a10" stroke-width="6"/>
    ${Array.from({ length: 8 }, (_, i) => {
      const a = i * Math.PI / 4;
      const x1 = 210 + Math.cos(a) * 54;
      const y1 = 80 + Math.sin(a) * 54;
      const x2 = 210 + Math.cos(a) * 72;
      const y2 = 80 + Math.sin(a) * 72;
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#d88a10" stroke-width="5" stroke-linecap="round"/>`;
    }).join("")}
    <rect x="430" y="72" width="88" height="62" rx="10" fill="#e5e7eb" stroke="#647087" stroke-width="5"/>
    <ellipse cx="552" cy="140" rx="72" ry="18" fill="#cbd5e1"/>
    <text x="360" y="34" text-anchor="middle" font-size="24" font-weight="900" fill="#172033">light can make shadows</text>
  `);
}

function svgSenses() {
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    <circle cx="160" cy="92" r="36" fill="#eaf2ff" stroke="#1f3a5f" stroke-width="5"/><text x="160" y="102" text-anchor="middle" font-size="26" font-weight="900" fill="#1f3a5f">eye</text>
    <circle cx="300" cy="92" r="36" fill="#fff4df" stroke="#d88a10" stroke-width="5"/><text x="300" y="102" text-anchor="middle" font-size="26" font-weight="900" fill="#d88a10">ear</text>
    <circle cx="440" cy="92" r="36" fill="#ecfdf5" stroke="#16875d" stroke-width="5"/><text x="440" y="102" text-anchor="middle" font-size="26" font-weight="900" fill="#16875d">skin</text>
    <text x="360" y="160" text-anchor="middle" font-size="24" font-weight="900" fill="#172033">observe safely with senses</text>
  `);
}

function svgEnglish() {
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    <rect x="115" y="38" width="170" height="104" rx="10" fill="white" stroke="#e85d4f" stroke-width="6"/>
    <line x1="145" y1="70" x2="255" y2="70" stroke="#e85d4f" stroke-width="5"/>
    <line x1="145" y1="96" x2="245" y2="96" stroke="#d88a10" stroke-width="5"/>
    <line x1="145" y1="122" x2="260" y2="122" stroke="#16875d" stroke-width="5"/>
    <text x="420" y="73" font-size="28" font-weight="900" fill="#1f3a5f">Who?</text>
    <text x="420" y="108" font-size="28" font-weight="900" fill="#d88a10">What?</text>
    <text x="420" y="143" font-size="28" font-weight="900" fill="#16875d">Why?</text>
  `);
}

function svgListening() {
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    <circle cx="210" cy="90" r="42" fill="#eaf2ff" stroke="#1f3a5f" stroke-width="6"/>
    <path d="M196 76 Q214 58 232 76 Q246 92 226 110" fill="none" stroke="#1f3a5f" stroke-width="7" stroke-linecap="round"/>
    <path d="M360 62 L468 62 L468 118 L392 118 L360 146 Z" fill="white" stroke="#d88a10" stroke-width="6"/>
    <line x1="384" y1="84" x2="444" y2="84" stroke="#d88a10" stroke-width="5"/>
    <line x1="384" y1="104" x2="430" y2="104" stroke="#d88a10" stroke-width="5"/>
    <text x="360" y="166" text-anchor="middle" font-size="24" font-weight="900" fill="#172033">listen for key words</text>
  `);
}

function svgPhonics() {
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    <rect x="120" y="52" width="112" height="86" rx="14" fill="white" stroke="#1f3a5f" stroke-width="5"/><text x="176" y="107" text-anchor="middle" font-size="34" font-weight="900" fill="#1f3a5f">sh</text>
    <rect x="304" y="52" width="112" height="86" rx="14" fill="white" stroke="#d88a10" stroke-width="5"/><text x="360" y="107" text-anchor="middle" font-size="34" font-weight="900" fill="#d88a10">ch</text>
    <rect x="488" y="52" width="112" height="86" rx="14" fill="white" stroke="#16875d" stroke-width="5"/><text x="544" y="107" text-anchor="middle" font-size="34" font-weight="900" fill="#16875d">pl</text>
    <text x="360" y="166" text-anchor="middle" font-size="24" font-weight="900" fill="#172033">sounds build words</text>
  `);
}

function svgPreposition() {
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    <rect x="250" y="88" width="220" height="26" rx="8" fill="#8b5e34"/>
    <rect x="278" y="114" width="18" height="42" fill="#8b5e34"/><rect x="424" y="114" width="18" height="42" fill="#8b5e34"/>
    <circle cx="360" cy="62" r="28" fill="#e85d4f" stroke="#172033" stroke-width="5"/>
    <circle cx="360" cy="138" r="24" fill="#0b8ea0" stroke="#172033" stroke-width="5"/>
    <text x="250" y="44" text-anchor="middle" font-size="24" font-weight="900" fill="#e85d4f">on</text>
    <text x="488" y="146" text-anchor="middle" font-size="24" font-weight="900" fill="#0b8ea0">under</text>
  `);
}

function svgEditing() {
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    <rect x="156" y="42" width="408" height="96" rx="12" fill="white" stroke="#1f3a5f" stroke-width="5"/>
    <text x="198" y="92" font-size="30" font-weight="900" fill="#e85d4f">I</text>
    <text x="230" y="92" font-size="30" font-weight="900" fill="#172033">like English</text>
    <circle cx="494" cy="86" r="6" fill="#172033"/>
    <path d="M188 116 L532 116" stroke="#d88a10" stroke-width="5" stroke-linecap="round"/>
    <text x="360" y="164" text-anchor="middle" font-size="24" font-weight="900" fill="#172033">capital letter + full stop</text>
  `);
}

function svgSequence() {
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    ${["First", "Next", "Then", "Finally"].map((word, i) => {
      const x = 90 + i * 150;
      return `<rect x="${x}" y="62" width="116" height="62" rx="14" fill="white" stroke="#1f3a5f" stroke-width="5"/><text x="${x + 58}" y="101" text-anchor="middle" font-size="22" font-weight="900" fill="#1f3a5f">${word}</text>${i < 3 ? `<path d="M${x + 124} 93 L${x + 146} 93" stroke="#d88a10" stroke-width="5" stroke-linecap="round"/><path d="M${x + 146} 93 L${x + 134} 84 L${x + 134} 102 Z" fill="#d88a10"/>` : ""}`;
    }).join("")}
    <text x="360" y="162" text-anchor="middle" font-size="24" font-weight="900" fill="#172033">put ideas in order</text>
  `);
}

function svgSpeaking() {
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    <circle cx="250" cy="88" r="38" fill="#eaf2ff" stroke="#1f3a5f" stroke-width="5"/>
    <path d="M310 58 L482 58 L482 118 L350 118 L310 148 Z" fill="white" stroke="#16875d" stroke-width="6"/>
    <line x1="342" y1="84" x2="452" y2="84" stroke="#16875d" stroke-width="5"/>
    <line x1="342" y1="104" x2="430" y2="104" stroke="#16875d" stroke-width="5"/>
    <path d="M196 130 Q250 156 304 130" fill="none" stroke="#d88a10" stroke-width="6" stroke-linecap="round"/>
    <text x="360" y="166" text-anchor="middle" font-size="24" font-weight="900" fill="#172033">clear voice, clear ideas</text>
  `);
}

function svgThemeSchool() {
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    <rect x="120" y="48" width="150" height="92" rx="12" fill="#eaf2ff" stroke="#1f3a5f" stroke-width="6"/>
    <line x1="145" y1="78" x2="245" y2="78" stroke="#1f3a5f" stroke-width="5"/>
    <line x1="145" y1="104" x2="225" y2="104" stroke="#1f3a5f" stroke-width="5"/>
    <rect x="360" y="72" width="190" height="58" rx="10" fill="#fff4df" stroke="#d88a10" stroke-width="6"/>
    <text x="455" y="109" text-anchor="middle" font-size="24" font-weight="900" fill="#d88a10">classroom</text>
    <text x="360" y="164" text-anchor="middle" font-size="24" font-weight="900" fill="#172033">At School</text>
  `);
}

function svgThemePark() {
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    <rect x="110" y="120" width="500" height="18" rx="9" fill="#86efac"/>
    <circle cx="190" cy="78" r="36" fill="#bbf7d0" stroke="#16875d" stroke-width="5"/>
    <rect x="184" y="106" width="12" height="38" fill="#8b5e34"/>
    <path d="M360 94 Q392 54 424 94 T488 94" fill="none" stroke="#1f3a5f" stroke-width="7" stroke-linecap="round"/>
    <line x1="360" y1="94" x2="488" y2="94" stroke="#1f3a5f" stroke-width="6"/>
    <circle cx="390" cy="120" r="12" fill="#e85d4f"/><circle cx="458" cy="120" r="12" fill="#e85d4f"/>
    <text x="360" y="164" text-anchor="middle" font-size="24" font-weight="900" fill="#172033">In the Park</text>
  `);
}

function svgThemeZoo() {
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    <rect x="96" y="44" width="528" height="104" rx="16" fill="white" stroke="#1f3a5f" stroke-width="6"/>
    ${[150, 220, 290, 360, 430, 500, 570].map((x) => `<line x1="${x}" y1="46" x2="${x}" y2="146" stroke="#dce5ef" stroke-width="5"/>`).join("")}
    <circle cx="245" cy="92" r="30" fill="#fde68a" stroke="#d88a10" stroke-width="5"/>
    <circle cx="235" cy="84" r="4" fill="#172033"/><circle cx="255" cy="84" r="4" fill="#172033"/>
    <path d="M392 118 C392 76 420 58 454 58 C480 58 498 78 498 114" fill="#bbf7d0" stroke="#16875d" stroke-width="5"/>
    <text x="360" y="168" text-anchor="middle" font-size="24" font-weight="900" fill="#172033">At the Zoo</text>
  `);
}

function svgThemeHome() {
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    <path d="M230 88 L360 34 L490 88 V146 H230 Z" fill="#fff4df" stroke="#d88a10" stroke-width="6"/>
    <rect x="330" y="100" width="58" height="46" rx="8" fill="#eaf2ff" stroke="#1f3a5f" stroke-width="5"/>
    <circle cx="260" cy="86" r="20" fill="#dcfce7" stroke="#16875d" stroke-width="5"/>
    <circle cx="460" cy="86" r="20" fill="#dcfce7" stroke="#16875d" stroke-width="5"/>
    <text x="360" y="170" text-anchor="middle" font-size="24" font-weight="900" fill="#172033">My Family and Home</text>
  `);
}

function svgThemeFood() {
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    <circle cx="260" cy="92" r="56" fill="white" stroke="#1f3a5f" stroke-width="6"/>
    <circle cx="244" cy="88" r="16" fill="#e85d4f"/>
    <rect x="278" y="70" width="28" height="42" rx="10" fill="#86efac"/>
    <path d="M430 48 C480 56 490 122 438 140 C396 124 392 70 430 48 Z" fill="#fde68a" stroke="#d88a10" stroke-width="5"/>
    <text x="360" y="166" text-anchor="middle" font-size="24" font-weight="900" fill="#172033">Food and Health</text>
  `);
}

function svgThemeWeather() {
  return svgWrap(`
    <rect width="720" height="180" fill="#f8fbff"/>
    <circle cx="210" cy="70" r="34" fill="#fde68a" stroke="#d88a10" stroke-width="5"/>
    <path d="M360 88 C372 58 420 58 432 88 C462 88 480 106 480 128 H322 C322 106 338 90 360 88 Z" fill="#e0f2fe" stroke="#0b8ea0" stroke-width="5"/>
    <path d="M380 140 L370 162 M425 140 L415 162 M465 140 L455 162" stroke="#0b8ea0" stroke-width="5" stroke-linecap="round"/>
    <text x="360" y="36" text-anchor="middle" font-size="24" font-weight="900" fill="#172033">Weather and Clothes</text>
  `);
}

function setPanel(name) {
  Object.entries(el.tabs).forEach(([key, tab]) => tab.classList.toggle("active", key === name));
  Object.entries(el.panels).forEach(([key, panel]) => panel.classList.toggle("hidden", key !== name));
}

function saveReflection() {
  const text = el.reflectionInput.value.trim();
  if (!text) return;
  el.reflectionInput.value = "";
  state.reflections.unshift({
    day: state.day,
    subject: SUBJECTS[state.subject].short,
    lesson: currentLesson().title,
    text
  });
  save();
  renderReflections();
}

function renderReflections() {
  const list = state.reflections.filter((item) => item.day === state.day);
  if (!list.length) {
    el.reflectionList.innerHTML = "<li>Belum ada catatan untuk misi ini.</li>";
    return;
  }
  el.reflectionList.innerHTML = list.map((item) => `
    <li><b>${escapeHtml(item.subject)} - ${escapeHtml(item.lesson)}</b><br>${escapeHtml(item.text)}</li>
  `).join("");
}

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function resetProgress() {
  if (!confirm("Hapus semua progres dan catatan?")) return;
  state.progress = {};
  state.reflections = [];
  save();
  render();
}

function render() {
  renderStats();
  renderPlan();
  renderSubjectButtons();
  renderLesson();
  renderQuiz();
  renderAssessment();
  renderReflections();
}

el.subjectButtons.forEach((btn) => btn.addEventListener("click", () => selectSubject(btn.dataset.subject)));
el.tabs.learn.addEventListener("click", () => setPanel("learn"));
el.tabs.mind.addEventListener("click", () => setPanel("mind"));
el.tabs.quiz.addEventListener("click", () => setPanel("quiz"));
el.tabs.practice.addEventListener("click", () => setPanel("practice"));
el.tabs.assessment.addEventListener("click", () => setPanel("assessment"));
el.tabs.source.addEventListener("click", () => setPanel("source"));
el.nextQuestionBtn.addEventListener("click", nextQuestion);
el.finishLessonBtn.addEventListener("click", finishLesson);
el.assessmentTypes.forEach((btn) => btn.addEventListener("click", () => selectAssessment(btn.dataset.assessment)));
el.nextAssessmentBtn.addEventListener("click", nextAssessment);
el.restartAssessmentBtn.addEventListener("click", () => {
  resetAssessment();
  renderAssessment();
});
el.saveReflectionBtn.addEventListener("click", saveReflection);
el.resetBtn.addEventListener("click", resetProgress);

render();
