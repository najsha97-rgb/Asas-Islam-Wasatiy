window.WASATIYYAH_QUIZ_GROUPS = [
  {
    id: "g1",
    title: "Bahagian 1: Konsep Asas & 6 Makna Teras",
    desc: "Bab 1 & Bab 2 — Definisi al-Wasaṭiyyah, neraca keseimbangan kosmos, serta enam makna utama al-Wasaṭiyyah.",
    range: "Soalan 1 – 10"
  },
  {
    id: "g2",
    title: "Bahagian 2: Manifestasi dalam Sistem Islam",
    desc: "Bab 3 — Keseimbangan dalam akidah, ibadah, akhlak, perundangan, dan hubungan individu–masyarakat.",
    range: "Soalan 11 – 20"
  },
  {
    id: "g3",
    title: "Bahagian 3: Sejarah Dakwah & Mercu Tanda 1–15",
    desc: "Bab 4, Bab 5 & Bab 6 — Pengalaman al-Qaraḍāwī, dua kutub ancaman, serta mercu tanda pertama hingga ke-15.",
    range: "Soalan 21 – 30"
  },
  {
    id: "g4",
    title: "Bahagian 4: Mercu Tanda 16–30 & Lapan Fiqh Baharu",
    desc: "Bab 7 & Bab 8 — Akal saintifik, syura, minoriti, larangan takfīr, kelestarian, serta turāth keilmuan.",
    range: "Soalan 31 – 40"
  }
];

window.WASATIYYAH_QUIZ = [
  // ================= GROUP 1 (Q1 - Q10) =================
  {
    id: "q1",
    group: "g1",
    type: "single",
    question: "Menurut Mukadimah Cetakan Kedua (Bab 1), kebinasaan sesebuah umat berpunca daripada terjebak dalam dua ekstrem yang bertentangan, iaitu:",
    options: [
      "Al-ghuluw (melampaui batas) dan al-tafrīṭ (cuai serta longgar)",
      "Al-ijtihād (berusaha mencari hukum) dan al-qiyās (analogi)",
      "Al-syūrā (musyawarah) dan al-‘adl (keadilan sosial)",
      "Al-taysīr (memudahkan) dan al-tadarruj (beransur-ansur)"
    ],
    answer: 0,
    explanation: "Pengarang menegaskan kebinasaan berpunca daripada dua ekstrem: al-ghuluw/al-tanaṭṭu‘ di satu sisi dan al-inḥilāl/al-tafrīṭ di sisi yang bertentangan.",
    refChap: 0,
    refSub: 0
  },
  {
    id: "q2",
    group: "g1",
    type: "tf",
    question: "Penulisan risalah Kalimāt fī al-Wasaṭiyyah al-Islāmiyyah bertujuan mengawal makna istilah al-wasaṭiyyah agar tidak dimanipulasi mengikut kehendak peribadi.",
    answer: true,
    explanation: "Betul. Dalam Bab 1, pengarang menjelaskan keperluan menetapkan kawalan makna istilah al-wasaṭiyyah supaya tidak disalahgunakan oleh aliran pembaratan mahupun pelampau.",
    refChap: 0,
    refSub: 0
  },
  {
    id: "q3",
    group: "g1",
    type: "multi",
    question: "Pilih TIGA pasangan kutub berhadapan yang diseimbangkan oleh manhaj al-wasaṭiyyah menurut Bab 2:",
    options: [
      "Ketuhanan (al-rabbāniyyah) dan kemanusiaan (al-insāniyyah)",
      "Ketekalan prinsip (al-tsabāt) dan perubahan semasa (al-taghayyur)",
      "Kerohanian dan kebendaan / dunia dan akhirat",
      "Penghapusan harta individu dan kasta bangsawan mutlak"
    ],
    answer: [0, 1, 2],
    explanation: "Bab 2 menyatakan Islam mengimbangi al-rabbāniyyah dengan al-insāniyyah, al-tsabāt dengan al-taghayyur, serta rohani dengan kebendaan secara adil.",
    refChap: 1,
    refSub: 0
  },
  {
    id: "q4",
    group: "g1",
    type: "single",
    question: "Apakah maksud istilah 'ummatan wasaṭan' dalam Surah al-Baqarah ayat 143 menurut riwayat sahih al-Bukhārī (3339) serta tafsiran al-Ṭabarī dan Ibn Kathīr?",
    options: [
      "Umat yang bersikap pasif dan berkecuali daripada sejarah",
      "Umat yang adil (al-‘adl) lagi pertengahan sehingga layak menjadi saksi ke atas manusia",
      "Umat yang terasing di kawasan pergunungan daripada tamadun",
      "Umat yang menggabungkan agama-agama purba secara eklektik"
    ],
    answer: 1,
    explanation: "Hadis sahih daripada Abū Sa‘īd al-Khudrī mentafsirkan 'wasaṭan' sebagai adil ('adl), manakala ahli tafsir menggandingkannya dengan kelurusan dan keunggulan.",
    refChap: 1,
    refSub: 1
  },
  {
    id: "q5",
    group: "g1",
    type: "fill",
    question: "Lengkapkan istilah Arab bagi makna al-Wasaṭiyyah yang membawa erti 'kelurusan pada jalan yang benar tanpa menyimpang ke kiri atau kanan': al-...",
    answers: ["istiqamah", "istiqāmah", "al-istiqamah", "al-istiqāmah"],
    displayAnswer: "al-Istiqāmah",
    explanation: "Al-Istiqāmah merujuk kepada keteguhan di atas al-Ṣirāṭ al-Mustaqīm sebagaimana doa dalam Surah al-Fātiḥah sekurang-kurangnya 17 kali sehari.",
    refChap: 1,
    refSub: 1
  },
  {
    id: "q6",
    group: "g1",
    type: "match",
    question: "Padankan enam makna teras al-Wasaṭiyyah (Bab 2) dengan huraian tepatnya:",
    pairs: [
      { left: "Al-‘Adl", right: "Keadilan dan kesaksamaan saksama (al-Qisṭ)" },
      { left: "Al-Khayriyyah", right: "Keunggulan terbaik seperti ‘awsaṭuhum’" },
      { left: "Al-Amān", right: "Jauh daripada ancaman dua bahaya ekstrem" },
      { left: "Al-Quwwah", right: "Puncak kestabilan seperti matahari di tengah langit" }
    ],
    explanation: "Bab 2 menghimpunkan enam makna utama al-Wasaṭiyyah iaitu al-‘Adl, al-Istiqāmah, al-Khayriyyah, al-Amān, al-Quwwah, dan al-Siyādah.",
    refChap: 1,
    refSub: 1
  },
  {
    id: "q7",
    group: "g1",
    type: "single",
    question: "Mengapakah umat Islam dididik membaca Surah al-Fātiḥah sekurang-kurangnya tujuh belas (17) kali sehari dalam solat fardu?",
    options: [
      "Untuk memohon kekayaan dunia semata-mata",
      "Agar sentiasa berdoa memohon petunjuk al-Ṣirāṭ al-Mustaqīm, iaitu jalan pertengahan jauh daripada al-maghḍūb ‘alayhim dan al-ḍāllīn",
      "Sebagai syarat sah jual beli dan kontrak kewangan",
      "Untuk menggantikan tuntutan menuntut ilmu akli"
    ],
    answer: 1,
    explanation: "Bab 2 menjelaskan bahawa doa 'Ihdina al-Ṣirāṭ al-Mustaqīm' mendidik Muslim agar istiqamah di jalan tengah antara kemurkaan akibat keingkaran berilmu dan kesesatan akibat kejahilan melampau.",
    refChap: 1,
    refSub: 1
  },
  {
    id: "q8",
    group: "g1",
    type: "tf",
    question: "Ahli falsafah Yunani Aristotle menyamakan keutamaan akhlak (al-faḍīlah) sebagai titik tengah antara dua sifat tercela, seperti keberanian di antara sifat pengecut dengan melulu.",
    answer: true,
    explanation: "Betul. Pengarang memetik kata-kata hikmah Arab dan pandangan Aristotle dalam Bab 2 bahawa keutamaan merupakan jalan pertengahan antara dua keburukan.",
    refChap: 1,
    refSub: 1
  },
  {
    id: "q9",
    group: "g1",
    type: "single",
    question: "Antara Surah al-Qalam ayat 28 yang dijadikan hujah tafsir oleh Ibn Kathīr dan al-Rāzī menyebut lafaz 'awsaṭuhum', yang membawa maksud:",
    options: [
      "Orang yang paling muda usianya",
      "Orang yang paling adil, paling seimbang akalnya, dan terbaik pendapatnya",
      "Orang yang paling kaya kebunnya",
      "Orang yang mendiamkan diri"
    ],
    answer: 1,
    explanation: "Para ahli tafsir seperti al-Ṭabarī, Ibn Kathīr, al-Qurṭubī, dan al-Rāzī mentafsirkan 'awsaṭuhum' sebagai yang paling adil dan paling baik buah fikirannya.",
    refChap: 1,
    refSub: 1
  },
  {
    id: "q10",
    group: "g1",
    type: "multi",
    question: "Mengapakah sistem ciptaan akal manusia semata-mata sering gagal mencapai keseimbangan mutlak menurut Bab 2?",
    options: [
      "Pengetahuan manusia amat terbatas dan bersifat juz’ī",
      "Keputusan manusia mudah dipengaruhi kepentingan diri, kepartian, atau perkauman",
      "Akal manusia bebas daripada sebarang kelemahan naluri",
      "Hanya Pencipta alam Yang Maha Mengetahui dapat menggubal neraca syariat yang sepadan dengan keteraturan kosmos"
    ],
    answer: [0, 1, 3],
    explanation: "Bab 2 menerangkan bahawa akal manusia terbatas dan terikat oleh bias diri atau puak, sedangkan wahyu Allah datang daripada Pencipta yang menegakkan neraca langit dan bumi.",
    refChap: 1,
    refSub: 0
  },

  // ================= GROUP 2 (Q11 - Q20) =================
  {
    id: "q11",
    group: "g2",
    type: "single",
    question: "Bagaimanakah kedudukan akal manusia dalam neraca Wasaṭiyyah akidah Islam (Bab 3)?",
    options: [
      "Akal diharamkan memikirkan ayat-ayat penciptaan alam",
      "Akal menjadi sandaran tunggal melebihi nas wahyu yang qat‘ī",
      "Akal dituntut menggunakan dalil serta pembuktian (al-burhān), dan tiada pertentangan antara wahyu sahih dengan akal sihat",
      "Akal hanya berfungsi dalam urusan adat harian tanpa kaitan dengan keimanan"
    ],
    answer: 2,
    explanation: "Dalam Bab 3(a), Islam membina keimanan atas hujah al-burhān dan menolak baik aliran yang membutakan akal mahupun yang mempertuhankan akal melebihi wahyu.",
    refChap: 2,
    refSub: 0
  },
  {
    id: "q12",
    group: "g2",
    type: "tf",
    question: "Dalam ibadah, Islam menyatukan hubungan rohani dengan kehidupan dunia, sebagaimana perintah Surah al-Jumu‘ah ayat 9–10 agar mencari kurnia rezeki sesudah solat Jumaat.",
    answer: true,
    explanation: "Betul. Bab 3(b) menjadikan ayat Surah al-Jumu‘ah sebagai contoh nyata bagaimana ibadah yang teratur waktunya menggerakkan ikhtiar ekonomi duniawi.",
    refChap: 2,
    refSub: 1
  },
  {
    id: "q13",
    group: "g2",
    type: "match",
    question: "Padankan pendirian pertengahan Islam dengan dua aliran ekstrem yang ditolaknya dalam Bab 3:",
    pairs: [
      { left: "Akidah Tauhid", right: "Antara ateisme menafi Tuhan dengan politeisme menyekutukan-Nya" },
      { left: "Kedudukan Manusia", right: "Antara jabariyyah tiada ikhtiar dengan fahaman menuhankan manusia" },
      { left: "Akhlak Insan", right: "Antara idealisme malaikat mutlak dengan kebinatangan bebas" },
      { left: "Halal & Harām", right: "Antara pengharaman melampau dengan menghalalkan segala sesuatu" }
    ],
    explanation: "Kesemua manifestasi ini membuktikan Islam berdiri teguh pada titik pertengahan merentasi akidah, tabiat manusia, akhlak, dan perundangan.",
    refChap: 2,
    refSub: 2
  },
  {
    id: "q14",
    group: "g2",
    type: "single",
    question: "Apakah asas pembinaan akhlak pertengahan Islam berhubung hakikat kejadian manusia dalam Bab 3(c)?",
    options: [
      "Manusia terdiri daripada roh semata-mata tanpa jasad",
      "Manusia ialah gabungan unsur jasad daripada tanah dan unsur roh tiupan Ilahi yang memerlukan keseimbangan",
      "Syahwat manusia mesti dimatikan melalui kerahiban mutlak",
      "Kemuliaan akhirat hanya dicapai dengan meninggalkan pembangunan bumi"
    ],
    answer: 1,
    explanation: "Islam mengiktiraf fitrah dua unsur manusia (jasad dan roh) serta potensi takwa dan kefasikan, justeru memakmurkan dunia dengan niat yang benar turut menjadi ibadah.",
    refChap: 2,
    refSub: 2
  },
  {
    id: "q15",
    group: "g2",
    type: "multi",
    question: "Pilih DUA prinsip perundangan kekeluargaan yang membuktikan keseimbangan syariat Islam dalam Bab 3(d):",
    options: [
      "Mengawal amalan poligami dengan syarat keadilan, keperluan sah, dan kemampuan nafkah (had maksimum empat)",
      "Mengharamkan perkahwinan secara mutlak bagi golongan ahli ibadah",
      "Mensyariatkan talak sebagai jalan penyelesaian terakhir apabila islah gagal, namun tetap membuka ruang rujuk",
      "Menafikan sebarang hak rujuk atau tempoh idah selepas perceraian"
    ],
    answer: [0, 2],
    explanation: "Bab 3(d) menghuraikan bahawa syariat mengelakkan keterbukaan tanpa batas mahupun penutupan mutlak pintu perkahwinan dan perceraian.",
    refChap: 2,
    refSub: 3
  },
  {
    id: "q16",
    group: "g2",
    type: "single",
    question: "Siapakah tokoh aliran Parsi silam dalam Bab 3(e) yang menyeru kepada pemilikan bersama secara ekstrem ke atas harta benda dan wanita (komunisme melampau)?",
    options: [
      "Mānī",
      "Mazdak",
      "Aristotle",
      "Abū al-Su‘ūd"
    ],
    answer: 1,
    explanation: "Mazdak menyeru kepada fahaman kolektivisme/komunisme harta dan wanita yang meruntuhkan institusi keluarga, berlawanan dengan Mānī yang mewakili asketik individualisme ekstrem.",
    refChap: 2,
    refSub: 4
  },
  {
    id: "q17",
    group: "g2",
    type: "fill",
    question: "Dalam perbandingan falsafah Yunani (Bab 3e), Aristotle menyokong sistem ____ sedangkan Plato cenderung kepada pemilikan bersama kaum penjaga dalam bukunya al-Jumhūriyyah.",
    answers: ["perhambaan", "hamba"],
    displayAnswer: "perhambaan",
    explanation: "Pengarang mengkritik kepincangan pemikiran manusia apabila Aristotle mempertahankan perhambaan sedangkan Plato menganjurkan penghapusan milik keluarga bagi golongan pemerintah.",
    refChap: 2,
    refSub: 4
  },
  {
    id: "q18",
    group: "g2",
    type: "tf",
    question: "Menurut Bab 3(e), sistem kapitalisme moden mengorbankan hak masyarakat demi kerakusan individu, manakala sosialisme/komunisme menindas fitrah kebebasan individu atas nama kolektiviti.",
    answer: true,
    explanation: "Betul. Kedua-dua ideologi moden itu gagal mewujudkan keadilan kerana menyalahi fitrah duaan manusia yang memerlukan kebebasan peribadi dan solidariti sosial serentak.",
    refChap: 2,
    refSub: 4
  },
  {
    id: "q19",
    group: "g2",
    type: "single",
    question: "Apakah kitab karya Dr. Yūsuf al-Qaraḍāwī yang dirujuk sendiri dalam nota kaki Bab 3(e) hlm. 30 yang mengandungi fasal khas mengenai al-Wasaṭiyyah?",
    options: [
      "Al-Khaṣā’iṣ al-‘Āmmah li al-Islām",
      "Talbīs Iblīs",
      "Majma‘ al-Zawā’id",
      "Irsyād al-‘Aql al-Salīm"
    ],
    answer: 0,
    explanation: "Nota kaki hlm. 30 merujuk karya pengarang berjudul 'al-Khaṣā’iṣ al-‘Āmmah li al-Islām', fasal 'al-Wasaṭiyyah' (hlm. 125).",
    refChap: 2,
    refSub: 4
  },
  {
    id: "q20",
    group: "g2",
    type: "multi",
    question: "Bagaimanakah Islam menyelaraskan hak dan tanggungjawab dalam Bab 3(e)?",
    options: [
      "Menggabungkan hak individu dengan kewajipan terhadap keluarga dan masyarakat secara adil",
      "Menggubal taklif syarak mengikut kadar kemampuan manusia",
      "Membebankan semua orang dengan hukum yang mustahil dipikul",
      "Memelihara kehormatan pemilikan sah di samping mewajibkan zakat dan infak sosial"
    ],
    answer: [0, 1, 3],
    explanation: "Syariat Islam mengakui hak peribadi dan pemilikan yang halal sambil menunaikan hak masyarakat menerusi zakat, keadilan sosial, dan keutamaan kemaslahatan umum.",
    refChap: 2,
    refSub: 4
  },

  // ================= GROUP 3 (Q21 - Q30) =================
  {
    id: "q21",
    group: "g3",
    type: "single",
    question: "Sejak kitab manakah Dr. Yūsuf al-Qaraḍāwī (1960M) menegaskan pendirian menolak kedua-dua kecenderungan silau terhadap pembaratan dan kejumudan taqlid mazhab?",
    options: [
      "Al-Ḥalāl wa al-Ḥarām fī al-Islām",
      "Kalimāt fī al-Wasaṭiyyah",
      "Mafātīḥ al-Ghayb",
      "Al-Adab al-Mufrad"
    ],
    answer: 0,
    explanation: "Dalam Bab 4, pengarang menceritakan bagaimana kitabnya al-Ḥalāl wa al-Ḥarām fī al-Islām (1960M) sejak mukadimahnya sudah membentangkan manhaj pertengahan berlandaskan kekuatan dalil.",
    refChap: 3,
    refSub: 0
  },
  {
    id: "q22",
    group: "g3",
    type: "tf",
    question: "Dalam Bab 4, Dr. Yūsuf al-Qaraḍāwī menukilkan peringatan Imam Ibn al-Jawzī daripada kitab Talbīs Iblīs tentang tipu daya syaitan melalui pintu berlebih-lebihan atau pintu meremehkan.",
    answer: true,
    explanation: "Betul. Kitab Talbīs Iblīs hlm. 81 dipetik sebagai penguat hujah bahawa keseimbangan memelihara insan daripada dua jerat yang bertentangan.",
    refChap: 3,
    refSub: 0
  },
  {
    id: "q23",
    group: "g3",
    type: "single",
    question: "Apakah sabda Nabi Muhammad SAW yang diulang tiga kali dan diriwayatkan oleh Imam Muslim (2670) dalam Bab 5 sebagai amaran terhadap golongan pelampau?",
    options: [
      "Yassirū wa lā tu‘assirū",
      "Halaka al-mutanaṭṭi‘ūn (Binasalah golongan yang berlebih-lebihan)",
      "Khayr al-nās qarnī",
      "Buniya al-Islām ‘alā khams"
    ],
    answer: 1,
    explanation: "Hadis 'Halaka al-mutanaṭṭi‘ūn' (Muslim no. 2670 daripada Ibn Mas‘ūd) diulang Baginda tiga kali untuk memberi amaran keras terhadap sikap keras melampau dalam agama.",
    refChap: 4,
    refSub: 0
  },
  {
    id: "q24",
    group: "g3",
    type: "fill",
    question: "Dokumen 'Dua Puluh Mercu Tanda al-Wasaṭiyyah' asalnya diedarkan pada penubuhan Kesatuan Ulama Muslimin Sedunia (IUMS) di kota ____ pada bulan Julai tahun 2004M.",
    answers: ["london", "London"],
    displayAnswer: "London",
    explanation: "Bab 6 menceritakan bahawa draf awal 20 mercu tanda dibentangkan ketika perhimpunan penubuhan Kesatuan Ulama Muslimin Sedunia di London pada Julai 2004M sebelum diperluas kepada 30 mercu tanda.",
    refChap: 5,
    refSub: 0
  },
  {
    id: "q25",
    group: "g3",
    type: "multi",
    question: "Antara ciri utama al-Wasaṭiyyah (Mercu Tanda 1–8) dalam Bab 6(b) termasuklah:",
    options: [
      "Kefahaman Islam yang syumul meliputi akidah, syariat, akhlak, dan kenegaraan",
      "Menjadikan al-Quran dan al-Sunnah sahihah sebagai sumber rujukan primer dalam kerangka maqāṣid",
      "Menolak sepenuhnya bahasa Arab dan warisan tafsir ulama silam",
      "Mengamalkan manhaj al-taysīr (memudahkan) dalam fatwa tanpa melampaui prinsip thawābit"
    ],
    answer: [0, 1, 3],
    explanation: "Sebaliknya, Mercu Tanda ke-3 menuntut penguasaan bahasa Arab, balaghah, dan aliran pemikiran agar nas difahami dengan tepat.",
    refChap: 5,
    refSub: 1
  },
  {
    id: "q26",
    group: "g3",
    type: "match",
    question: "Padankan istilah manhaj dalam Mercu Tanda 7–11 dengan maksudnya yang tepat:",
    pairs: [
      { left: "Al-Thawābit", right: "Prinsip dasar syarak yang kekal dan tidak berubah" },
      { left: "Al-Mutaghayyirāt", right: "Cabang ijtihadi dan wasilah yang berubah mengikut realiti" },
      { left: "Al-Taysīr", right: "Memberi keringanan dan kemudahan sah dalam fatwa" },
      { left: "Al-Tadarruj al-Ḥakīm", right: "Dakwah serta pengislahan berperingkat secara bijaksana" }
    ],
    explanation: "Keempat-empat prinsip ini ialah tunjang kefahaman fiqh dan dakwah yang mengelakkan kekakuan serta kecuaian.",
    refChap: 5,
    refSub: 1
  },
  {
    id: "q27",
    group: "g3",
    type: "single",
    question: "Apakah dalil al-Quran yang dikemukakan dalam Mercu Tanda ke-10 bagi membuktikan kebijaksanaan pendekatan beransur-ansur (al-tadarruj al-ḥakīm)?",
    options: [
      "Penurunan al-Quran secara berperingkat dalam tempoh 23 tahun mengikut keperluan peristiwa",
      "Kewajipan solat Jumaat sekali seminggu",
      "Pengharaman riba secara serentak tanpa pengenalan akidah",
      "Kisah perdebatan Aristotle mengenai etika"
    ],
    answer: 0,
    explanation: "Bab 6(c) menyatakan Allah SWT menurunkan al-Quran secara berperingkat sepanjang 23 tahun agar terpahat kukuh di hati dan realiti ummah.",
    refChap: 5,
    refSub: 2
  },
  {
    id: "q28",
    group: "g3",
    type: "tf",
    question: "Menurut Mercu Tanda ke-12 dan ke-13, asas hubungan Islam dengan bangsa lain ialah perdamaian sejagat, manakala jihad disyariatkan untuk mempertahankan kebenaran serta golongan lemah.",
    answer: true,
    explanation: "Betul. Islam mendahulukan keamanan dan tidak memulakan peperangan sesuka hati, sebaliknya jihad wujud demi keadilan dan menghapuskan penindasan.",
    refChap: 5,
    refSub: 2
  },
  {
    id: "q29",
    group: "g3",
    type: "single",
    question: "Bagaimanakah kedudukan golongan minoriti bukan Islam menurut Mercu Tanda ke-14 dalam Bab 6(c)?",
    options: [
      "Mereka diwajibkan meninggalkan kepercayaan peribadi mereka",
      "Mereka diiktiraf sebagai warganegara (muwāṭinūn) yang terpelihara hak akidah, ibadah, dan urusan peribadi mereka",
      "Mereka dilarang menyertai urusan kemasyarakatan",
      "Mereka tiada sebarang perlindungan undang-undang"
    ],
    answer: 1,
    explanation: "Mercu Tanda ke-14 menegaskan pengiktirafan hak-hak warga minoriti agama (muwāṭinūn) dalam kerangka keadilan negara.",
    refChap: 5,
    refSub: 2
  },
  {
    id: "q30",
    group: "g3",
    type: "multi",
    question: "Pilih DUA hadis sahih yang menjadi dalil utama pendekatan dakwah al-taysīr dan al-tabsyīr dalam Bab 6(c):",
    options: [
      "«Yassirū wa lā tu‘assirū, wa basysyirū wa lā tunaffirū» (HR al-Bukhārī 69 & Muslim 1734)",
      "«Innamā bu‘ithtum muyassirīna wa lam tub‘athū mu‘assirīn» (HR al-Bukhārī 220)",
      "«Halaka al-mutanaṭṭi‘ūn»",
      "Kisah Mānī dan Mazdak dari Parsi"
    ],
    answer: [0, 1],
    explanation: "Kedua-dua hadis sahih daripada Anas r.a. dan Abū Hurayrah r.a. tersebut dipetik dalam nota kaki Bab 6(c) bagi meneguhkan manhaj kemudahan dan berita gembira.",
    refChap: 5,
    refSub: 2
  },

  // ================= GROUP 4 (Q31 - Q40) =================
  {
    id: "q31",
    group: "g4",
    type: "single",
    question: "Apakah prinsip asas yang diangkat dalam Mercu Tanda ke-16 mengenai hubungan ilmu wahyu dan akal?",
    options: [
      "Wahyu dan akal sentiasa bertentangan dan mesti dipisahkan",
      "Tiada pertentangan antara nas naqli yang sahih (al-naql al-ṣaḥīḥ) dengan hujah akal yang sihat (al-‘aql al-ṣarīḥ)",
      "Sains moden tidak diperlukan dalam pembinaan tamadun Islam",
      "Akal hanya boleh menerima hukum tanpa kefahaman maqāṣid"
    ],
    answer: 1,
    explanation: "Mercu Tanda ke-16 (dan 15) menegaskan penghormatan Islam terhadap akal serta keharmonian antara wahyu sahih dengan kajian saintifik.",
    refChap: 6,
    refSub: 0
  },
  {
    id: "q32",
    group: "g4",
    type: "tf",
    question: "Mercu Tanda ke-18 menolak kedua-dua aliran melampau terhadap wanita: golongan pelampau yang mahu mengurung wanita sepenuhnya serta golongan yang mahu menghapuskan perbezaan fitrah pasangan.",
    answer: true,
    explanation: "Betul. Berpandukan Surah al-Tawbah: 71 dan al-Dhāriyāt: 49, Islam memuliakan wanita dalam ilmu dan masyarakat sambil memelihara fitrah berpasangan dan institusi keluarga.",
    refChap: 6,
    refSub: 0
  },
  {
    id: "q33",
    group: "g4",
    type: "single",
    question: "Dalam Mercu Tanda ke-19 (Bab 7), apakah hak politik rakyat berhubung kepimpinan negara?",
    options: [
      "Rakyat wajib taat secara membuta tanpa hak menegur pemerintah",
      "Rakyat berhak memilih, memuhasabah, dan menukar pemerintah secara aman berpandukan syariat serta mekanisme syura/demokrasi terkawal",
      "Rakyat tidak dibenarkan membentuk masyarakat sivil",
      "Pemerintah hanya dilantik secara paksaan bersenjata"
    ],
    answer: 1,
    explanation: "Mercu Tanda ke-17 dan 19 menegakkan nilai keadilan, syura, kebebasan sivil, serta hak rakyat memilih dan menyemak imbang pemerintah secara aman.",
    refChap: 6,
    refSub: 0
  },
  {
    id: "q34",
    group: "g4",
    type: "multi",
    question: "Apakah pendirian al-Wasaṭiyyah terhadap kesetiaan ummah dan kepelbagaian masyarakat dalam Mercu Tanda ke-21 dan ke-22?",
    options: [
      "Beriman dengan kesatuan umat Islam serta kesetiaan (al-walā’) merentasi sempadan",
      "Memperakui kepelbagaian (al-ta‘addudiyyah) agama, adat, bahasa, dan tamadun sebagai realiti yang menuntut dialog (al-ta‘āyusy)",
      "Menolak segala bentuk kerjasama dengan kelompok berlainan bangsa",
      "Mengamalkan keterbukaan yang memelihara jati diri akidah sambil beradab dengan kemajmukan"
    ],
    answer: [0, 1, 3],
    explanation: "Kesatuan dan kesetiaan (al-walā’) sesama Muslim digandingkan dengan pengiktirafan ta‘addudiyyah serta kehidupan bersama yang harmoni (al-ta‘āyusy).",
    refChap: 6,
    refSub: 0
  },
  {
    id: "q35",
    group: "g4",
    type: "single",
    question: "Mengapakah Mercu Tanda ke-23 melarang keras sikap bermudah-mudah mengkafirkan (takfīr) dan memfasikkan (tafsīq) sesama Muslim?",
    options: [
      "Kerana dua kalimah syahadah tidak membawa apa-apa kesan hukum",
      "Kerana asal bagi seseorang yang mengucap syahadah dan bersolat ialah bersangka baik, dan takfīr tanpa bukti qat‘ī ialah kesalahan agama serta ilmiah yang mencetuskan fitnah",
      "Kerana perbezaan pendapat furū‘ membatalkan iman seseorang",
      "Kerana tiada istilah ma‘lūm min al-dīn bi al-ḍarūrah dalam Islam"
    ],
    answer: 1,
    explanation: "Mercu Tanda ke-23 mewajibkan husnuzan terhadap pengamal syahadah selagi tidak mengingkari perkara asas yang diketahui pasti dalam agama (ma‘lūm min al-dīn bi al-ḍarūrah).",
    refChap: 6,
    refSub: 1
  },
  {
    id: "q36",
    group: "g4",
    type: "fill",
    question: "Cabang fiqh baharu dalam Mercu Tanda ke-29 yang mengkaji kesan dan kesudahan jangka panjang sesuatu hukum atau fatwa dinamakan Fiqh al-...",
    answers: ["ma'alat", "ma’ālāt", "maalat", "al-ma'alat", "al-ma’ālāt"],
    displayAnswer: "al-Ma’ālāt",
    explanation: "Fiqh al-Ma’ālāt meneliti akibat jangka panjang sesuatu tindakan atau fatwa, seiring dengan Fiqh al-Muwāzanāt, Fiqh Maqāṣid al-Syar‘, dan Fiqh al-Wāqi‘.",
    refChap: 6,
    refSub: 1
  },
  {
    id: "q37",
    group: "g4",
    type: "match",
    question: "Padankan lapan cabang fiqh baharu (Mercu Tanda ke-29 & Bab 8) dengan fokus masing-masing:",
    pairs: [
      { left: "Fiqh Sunan al-Kawn", right: "Hukum sebab-akibat perubahan sejarah dan alam" },
      { left: "Fiqh al-Muwāzanāt", right: "Timbangan maslahah mengatasi mafsadah" },
      { left: "Fiqh al-Ikhtilāf wa al-I’tilāf", right: "Mengurus khilaf ke arah perpaduan" },
      { left: "Al-Fiqh al-Ḥaḍārī", right: "Pembinaan tamadun dan daya maju ummah" }
    ],
    explanation: "Kesemua lapan fiqh baharu ini dirumuskan dalam Mercu Tanda ke-29 dan diulang tegas dalam Bab 8 bagi memperbaharui fiqh al-Quran dan fiqh kenabian.",
    refChap: 6,
    refSub: 1
  },
  {
    id: "q38",
    group: "g4",
    type: "single",
    question: "Bagaimanakah sikap adil manhaj al-Wasaṭiyyah terhadap warisan keilmuan silam (al-turāth) dalam Mercu Tanda ke-30?",
    options: [
      "Menerima semua pandangan silam sebagai maksum tanpa tapisan ilmiah",
      "Menolak seluruh kitab turāth kerana dianggap lapuk",
      "Menghargai dan memanfaatkannya secara selektif serta kritis, mengambil yang sahih bertepatan nas dan meninggalkan yang tidak relevan dengan zaman",
      "Membakar semua kitab tafsir klasik dan hanya bergantung pada terjemahan baharu"
    ],
    answer: 2,
    explanation: "Mercu Tanda ke-30 menolak kedua-dua ekstrem terhadap turāth: sikap taqdis (mensucikan semua kitab lampau) dan sikap menolak mutlak. Sebaliknya kita menapisnya dengan neraca al-Quran dan al-Sunnah.",
    refChap: 6,
    refSub: 1
  },
  {
    id: "q39",
    group: "g4",
    type: "tf",
    question: "Mercu Tanda ke-24 membela keperluan fiqh khusus bagi golongan minoriti Islam agar dapat beristiqamah dengan agama tanpa keterasingan serta berintegrasi secara positif dalam masyarakat majmuk.",
    answer: true,
    explanation: "Betul. Fiqh minoriti Muslim membantu komuniti Muslim di luar negara majoriti Islam kekal berpegang pada identiti syarak sambil menjadi warga yang menyumbang.",
    refChap: 6,
    refSub: 1
  },
  {
    id: "q40",
    group: "g4",
    type: "multi",
    question: "Apakah isi penting yang dirumuskan dalam Bab 8 (Ringkasan 30 Mercu Tanda al-Wasaṭiyyah) bagi tujuan penghayatan amali?",
    options: [
      "Pembaharuan fiqh melalui ijtihad berwibawa dan keseimbangan thawābit–mutaghayyirāt",
      "Komitmen terhadap pemeliharaan alam sekitar dan pembangunan lestari (ke-27)",
      "Menjadikan pertentangan sesama gerakan dakwah sebagai matlamat utama",
      "Memulakan perubahan masyarakat dari dalam diri insan berpandukan Surah al-Ra‘d ayat 11"
    ],
    answer: [0, 1, 3],
    explanation: "Bab 8 merangkumkan kesemua 30 mercu tanda termasuk menyantuni semua gerakan dakwah yang ikhlas secara adil, bukan mempertentangkannya.",
    refChap: 7,
    refSub: 1
  }
];
